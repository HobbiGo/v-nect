"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet v11 - DARI v10 YANG UDAH JALAN + 5-10 JOIN + LIVE TRANSLATE TETAP ADA
// File: src/app/v-meet/page.tsx - paste total
// Perubahan dari v10: 1) Tamu Room DIKUNCI tidak bisa ketik/Acak, 2) Host terima banyak call (grid 5-10), 3) Tamu auto-retry 5x kalau Host belum online

declare global { interface Window { Peer:any; webkitSpeechRecognition:any; SpeechRecognition:any; } }
export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRefs = useRef<(HTMLVideoElement|null)[]>([]);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const recogRef = useRef<any>(null);
  const retryRef = useRef(0);
  const [name,setName]=useState("");
  const [room,setRoom]=useState("");
  const [mode,setMode]=useState<"host"|"guest">("host");
  const [isInvite,setIsInvite]=useState(false);
  const [roomActive,setRoomActive]=useState(false);
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [connected,setConnected]=useState(false);
  const [peerReady,setPeerReady]=useState(false);
  const [guestCount,setGuestCount]=useState(0);
  const [remoteStreams,setRemoteStreams]=useState<MediaStream[]>([]);
  const [capOn,setCapOn]=useState(false);
  const [capLang,setCapLang]=useState<"id"|"en"|"zh"|"ja"|"ko">("id");
  const [transLang,setTransLang]=useState<"id"|"en"|"zh"|"ja"|"ko">("en");
  const [caps,setCaps]=useState<{who:string; orig:string; trans:string}[]>([]);
  const [listening,setListening]=useState(false);
  const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : "";

  useEffect(()=>{
    try{
      const u=new URL(window.location.href);
      const r=(u.searchParams.get("room")||"").replace(/[^A-Za-z0-9-]/g,"").toUpperCase();
      if(r){ setRoom(r); setMode("guest"); setIsInvite(true); setStatus("👋 Kamu diundang ke Room: "+r+" - Kamu TAMU. Jangan ganti Room, jangan klik Buat Room. Isi nama, Tes Kamera, klik Gabung."); }
      const n=u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);
  useEffect(()=>{ if(window.Peer){ setPeerReady(true); return; } const load=(src:string,next?:()=>void)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>setPeerReady(true); s.onerror=()=>{ if(next) next(); }; document.head.appendChild(s); }; load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")); },[]);
  useEffect(()=>{ if(!tested||!streamRef.current) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(streamRef.current); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100,Math.round(sum/d.length))); },150);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[tested]);

  // Attach remote stream ke grid - untuk 5-10 orang
  function addRemoteStream(rs:MediaStream){
    setRemoteStreams(prev=>{ if(prev.find(s=>s.id===rs.id)) return prev; return [...prev, rs]; });
    setGuestCount(c=>c+1); setConnected(true);
  }
  useEffect(()=>{
    remoteStreams.forEach((s,i)=>{ const v=remoteRefs.current[i]; if(v && v.srcObject!==s){ v.srcObject=s; v.play().catch(()=>{}); } });
  },[remoteStreams]);

  async function translateText(text:string, from:string, to:string){ if(!text||from===to) return text; try{ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`); const j=await r.json(); return j?.responseData?.translatedText||text; }catch{ return text; } }
  function startCaption(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR){ setStatus("❌ Browser tidak support Live Translate. Pakai Chrome."); return; } if(recogRef.current){ try{ recogRef.current.stop(); }catch{} } const rec=new SR(); recogRef.current=rec; rec.lang=capLang==="id"?"id-ID":capLang==="en"?"en-US":capLang==="zh"?"zh-CN":capLang==="ja"?"ja-JP":"ko-KR"; rec.continuous=true; rec.interimResults=true; rec.onstart=()=>{ setListening(true); }; rec.onend=()=>{ if(capOn){ try{ rec.start(); }catch{} } else setListening(false); }; rec.onresult=async (e:any)=>{ let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) txt+=e.results[i][0].transcript; } if(txt.trim()){ const tr=await translateText(txt.trim(),capLang,transLang); setCaps(p=>[...p.slice(-9),{who:name||"Kamu",orig:txt.trim(),trans:tr}]); } }; try{ rec.start(); }catch{} }
  function toggleCaption(){ if(capOn){ setCapOn(false); setListening(false); try{ recogRef.current?.stop(); }catch{} setStatus("Live Translate OFF."); } else { setCapOn(true); setTimeout(()=>startCaption(),100); setStatus("🎙️ Live Translate ON - ngomong, teks jalan di bawah video!"); } }

  async function testCamera(){
    try{
      setStatus("⏳ Meminta izin kamera... klik Allow / Izinkan di atas!");
      try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{}
      const s=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:true});
      streamRef.current=s; setCamOn(true); setMicOn(true); s.getVideoTracks().forEach(t=>t.enabled=true); s.getAudioTracks().forEach(t=>t.enabled=true);
      if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); }
      setTested(true); setStatus(isInvite ? "✅ Kamera OK! Sekarang klik tombol HIJAU GABUNG!" : "✅ Kamera OK! Sekarang klik tombol ORANGE BUAT ROOM!");
      if(isInvite && room) setTimeout(()=>joinAsGuestAuto(s), 800);
    }catch{ setStatus("❌ GAGAL: Klik 🔒 di atas → Allow Kamera + Mic → Refresh → Tes lagi."); }
  }
  function attachCall(call:any){
    call.on("stream",(rs:MediaStream)=>{ addRemoteStream(rs); setStatus("🟢 LIVE! Ada "+(remoteStreams.length+1)+" orang di Room!"); });
    call.on("close",()=>{ setStatus("Ada yang keluar."); });
    call.on("error",()=>{ setStatus("❌ Koneksi 1 orang putus."); });
  }
  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current && peerRef.current.id===myId){ onOpen(); return; }
    try{ peerRef.current?.destroy(); }catch{}
    const p=new window.Peer(myId,{debug:0}); peerRef.current=p;
    p.on("open",()=>{ onOpen(); });
    // HOST: terima BANYAK call - 5-10 orang, tiap ada yang nelpon langsung jawab
    p.on("call",(call:any)=>{ if(streamRef.current){ call.answer(streamRef.current); attachCall(call); } });
    p.on("connection",(conn:any)=>{ conn.on("data",(d:any)=>{ if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); }); });
    p.on("error",(e:any)=>{ if(String(e?.type)==="unavailable-id") setStatus("❌ Room sudah dipakai! Klik Acak, Buat Room lagi."); else if(String(e?.type)==="peer-unavailable"){ retryRef.current+=1; if(retryRef.current<5){ setStatus(`⏳ Host belum ketemu... mencoba lagi ${retryRef.current}/5 (tunggu 3 detik, jangan tutup)...`); setTimeout(()=>{ if(isInvite) joinAsGuestAuto(); }, 3000); } else { setStatus("❌ HOST BELUM BUAT ROOM! Bilang ke Host: klik Buat Room dulu, JANGAN kirim link sebelum Buat Room. Kamu JANGAN klik Buat Room sendiri - Room kamu akan beda!"); } } else setStatus("❌ "+(e?.message||"Koneksi gagal.")); });
  }
  async function createRoom(){
    if(isInvite){ setStatus("❌ KAMU TAMU! Jangan klik Buat Room. Klik GABUNG!"); alert("Kamu Tamu! Klik GABUNG!"); return; }
    if(!tested){ setStatus("⚠️ KLIK TES KAMERA DULU!"); alert("Klik Tes Kamera dulu!"); return; }
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu loading 2 detik."); return; }
    const code=(room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"")||("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId="VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code); retryRef.current=0; ensurePeer(peerId, ()=>{ setRoomActive(true); setStatus("✅ ROOM AKTIF! Room: "+code+" - JANGAN KELUAR! Sekarang baru kirim LINK ke 5-10 teman!"); });
  }
  async function joinAsGuestAuto(stream?:MediaStream){
    if(!room) return;
    const peerId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    const myId="VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase();
    ensurePeer(myId, ()=>{ const s=stream||streamRef.current; if(!s){ setStatus("⚠️ KLIK TES KAMERA DULU!"); return; } setStatus("⏳ Menyambung ke Host Room: "+room+" ..."); const call=peerRef.current.call(peerId,s); if(call) attachCall(call); else setStatus("❌ Host belum online."); try{ const conn=peerRef.current.connect(peerId); conn.on("open",()=>{ conn.on("data",(d:any)=>{ if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); }); }); }catch{} });
  }
  function joinAsGuest(){ retryRef.current=0; if(!tested){ setStatus("⚠️ KLIK TES KAMERA DULU!"); alert("Klik Tes Kamera dulu!"); return; } if(!peerReady){ setStatus("⏳ Tunggu loading."); return; } joinAsGuestAuto(); }
  function toggleCam(){ if(!streamRef.current){ setStatus("⚠️ Klik Tes Kamera dulu!"); return; } const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current){ setStatus("⚠️ Klik Tes Kamera dulu!"); return; } const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){ if(!roomActive){ setStatus("⚠️ JANGAN KIRIM LINK DULU! Klik BUAT ROOM dulu sampai ✅ ROOM AKTIF, baru kirim link!"); alert("Klik Buat Room dulu sampai ROOM AKTIF!"); return; } const msg=`Hai, join V-Meet aku ya! Klik LINK ini (jangan screenshot, jangan ketik Room manual): ${link} - Buka link, isi nama, Tes Kamera (Allow), klik Gabung, langsung LIVE. Room: ${room} - Bisa join 5-10 orang!`; window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank"); }
  function copyLink(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu sampai ✅ ROOM AKTIF!"); alert("Klik Buat Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("✅ LINK TERSALIN! Paste ke WA."); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); peerRef.current?.destroy(); recogRef.current?.stop(); }catch{} setConnected(false); setTested(false); setRoomActive(false); setCapOn(false); setListening(false); setRemoteStreams([]); setGuestCount(0); setStatus(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"14px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:16};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33"};
  const btnDisabled:React.CSSProperties={...btn,background:"#ccc",color:"#666",cursor:"not-allowed"};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 8px",borderRadius:999}}>5-10 ORANG</span></div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":roomActive?"#22C55E":tested?"#FF6A00":"#666",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?`🟢 LIVE - ${guestCount+1} orang di Room`:roomActive?"🟢 ROOM AKTIF - BAGIKAN LINK":tested?"🟡 SIAP":"🔴 BELUM TES"}{!peerReady?" • ⏳ Loading...":""}</div>
      {isInvite ? <div style={{marginTop:10,background:"#22C55E",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>👋 KAMU TAMU Room: {room}<br/>JANGAN ganti Room, JANGAN klik Buat Room! Isi nama → Tes Kamera → GABUNG</div>
      : <div style={{marginTop:10,background:"#FF6A00",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>🏠 KAMU HOST — Room: {room||"(isi Room dulu)"}<br/>Tes Kamera → Buat Room → baru kirim Link ke 5-10 teman. Jangan keluar!</div>}
    </div>

    {/* GRID VIDEO - 1 KAMU + SAMPAI 10 TEMAN */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block",background:"#000"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu"}{tested?" • ✅":""}</div>{!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:14,padding:16,textAlign:"center",fontWeight:800}}>⬇️ KLIK TES KAMERA DI BAWAH</div>}</div>
      {remoteStreams.length===0 ? <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}>Video teman muncul di sini setelah nyambung<br/>(bisa 5-10 orang)</div>
      : remoteStreams.slice(0,9).map((s,i)=><div key={s.id} style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={(el)=>{ remoteRefs.current[i]=el; }} playsInline autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 Teman {i+1} • 🟢 LIVE</div></div>)}
    </div>
    {remoteStreams.length>0 && <div style={{marginTop:8,fontSize:13,fontWeight:800}}>👥 Di Room: {remoteStreams.length+1} orang (kamu + {remoteStreams.length} teman) — maks 10 orang</div>}

    <div style={{background:"#000",borderRadius:16,padding:14,marginTop:12,color:"#fff"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><div style={{fontWeight:900}}>💬 Live Translate — Running Teks</div><button onClick={toggleCaption} style={{background:capOn?"#22C55E":"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer"}}>{capOn?"🟢 ON":"⚪ OFF"}</button></div>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}><label style={{fontSize:12}}>Aku ngomong:<select value={capLang} onChange={e=>setCapLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="id">🇮🇩 Indonesia</option><option value="en">🇺🇸 English</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label><label style={{fontSize:12}}>Translate ke:<select value={transLang} onChange={e=>setTransLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="en">🇺🇸 English</option><option value="id">🇮🇩 Indonesia</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label></div>
      <div style={{marginTop:10,minHeight:80,background:"#111",borderRadius:12,padding:12}}>{caps.length===0 ? <div style={{opacity:0.6,fontSize:13}}>Belum ada percakapan. Klik ON, lalu ngomong.</div> : caps.map((c,i)=><div key={i} style={{marginBottom:10,borderBottom:"1px solid #333",paddingBottom:8}}><div style={{fontSize:12,color:"#FF6A00",fontWeight:800}}>{c.who}</div><div style={{fontSize:15}}>{c.orig}</div><div style={{fontSize:14,color:"#7CFF9A"}}>→ {c.trans}</div></div>)} {listening && <div style={{fontSize:12,opacity:0.7}}>● Mendengarkan...</div>}</div>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12,border: tested?"2px solid #22C55E":"3px solid #FF0000"}}>
      <div style={{fontWeight:900,fontSize:16,color: tested?"#22C55E":"#FF0000"}}>{tested?"✅ LANGKAH 1 SELESAI": isInvite ? "🔴 LANGKAH 1 - TAMU: KLIK TES KAMERA" : "🔴 LANGKAH 1 - HOST: KLIK TES KAMERA"}</div>
      <button onClick={testCamera} style={{...btn,background:"#0A1A33",marginTop:10,padding:"16px",fontSize:18}}>📷 {tested?"TES LAGI":"1️⃣ KLIK SINI - TES KAMERA"}</button>
      <div style={{display:"flex",gap:8,marginTop:8}}><button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1}}>{camOn?"Kamera Nyala":"Kamera Mati"}</button><button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1}}>{micOn?"Mic Nyala":"Mic Mati"}</button></div>
      <div style={{marginTop:10,fontSize:14,fontWeight:700}}>Suara Masuk — {tested?`${voice}%`:"0% (belum tes)"}</div>
      <div style={{height:12,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E"}}/></div>
      <div style={{marginTop:10,background:"#000",color:"#fff",padding:14,borderRadius:12,fontSize:15,fontWeight:800,lineHeight:1.5,minHeight:50}}>{status||"Belum Tes"}</div>
      <button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"10px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🚪 Keluar</button>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{fontWeight:900,fontSize:16}}>{isInvite ? "LANGKAH 2 - TAMU: GABUNG (Jangan Buat Room!)" : "LANGKAH 2 - HOST: BUAT ROOM (5-10 orang bisa join)"}</div>
      <div style={{marginTop:12,display:"grid",gap:10}}><input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu"/>
      {isInvite
        ? <div style={{padding:12,background:"#F0FDF4",borderRadius:12,border:"2px solid #22C55E"}}><div style={{fontSize:12,fontWeight:800}}>Room kamu DIKUNCI dari link (tidak bisa ganti):</div><div style={{fontSize:18,fontWeight:900,marginTop:4}}>{room}</div><div style={{fontSize:12,marginTop:4}}>Kalau Room di sini beda dengan Room Host, berarti link-nya salah / lama. Minta Host kirim link baru!</div></div>
        : <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room (misal: VNECT-U6SGR)"/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 Acak</button></div>
      }</div>
      {isInvite ? <><button onClick={joinAsGuest} style={tested?{...btn,background:"#22C55E"}:btnDisabled}>➡️ 2️⃣ GABUNG PERTEMUAN</button>{!tested && <div style={{fontSize:12,color:"#FF0000",fontWeight:700,marginTop:6}}>↑ Klik Tes Kamera dulu!</div>}<button onClick={joinAsGuest} style={{...btn2,marginTop:8}}>🔄 Coba Lagi / Retry</button></>
      : <><button onClick={createRoom} style={tested?btn:btnDisabled}>🚀 2️⃣ BUAT ROOM — Room Jadi Aktif</button><div style={{marginTop:12,background: roomActive?"#F0FDF4":"#FFF7ED",border:"2px dashed #22C55E",padding:12,borderRadius:12}}><div style={{fontWeight:900,fontSize:13}}>{roomActive?`✅ ROOM SUDAH AKTIF: ${room} - Baru kirim link ini ke 5-10 teman!`:"⚠️ ROOM BELUM AKTIF - Jangan kirim link dulu! Klik BUAT ROOM dulu!"}</div><div style={{wordBreak:"break-all",background:"#fff",padding:10,borderRadius:8,marginTop:8,fontSize:13,fontWeight:700}}>{link}</div><div style={{display:"flex",gap:8,marginTop:8}}><button onClick={copyLink} style={{...btn2,flex:1}}>📋 Salin Link</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 Kirim WA (5-10 orang)</button></div></div></>}
    </div>
  </div>
}
