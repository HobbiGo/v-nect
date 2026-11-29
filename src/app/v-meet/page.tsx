"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet v13 AUTO-JOIN kayak Zoom - File: src/app/v-meet/page.tsx - paste total
// TAMU: Klik link WA -> browser kebuka -> klik 1x dimana saja -> otomatis Tes Kamera + Gabung, tidak ada tombol terkunci.
// HOST: Klik 1 tombol orange -> Room aktif -> kirim link. 5-10 orang + Live Translate tetap ada.

declare global { interface Window { Peer:any; webkitSpeechRecognition:any; SpeechRecognition:any; } }
export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRefs = useRef<(HTMLVideoElement|null)[]>([]);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const recogRef = useRef<any>(null);
  const retryRef = useRef(0);
  const joinedRef = useRef(false);
  const [name,setName]=useState("Tamu");
  const [room,setRoom]=useState("");
  const [isInvite,setIsInvite]=useState(false);
  const [roomActive,setRoomActive]=useState(false);
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [connected,setConnected]=useState(false);
  const [peerReady,setPeerReady]=useState(false);
  const [busy,setBusy]=useState(false);
  const [showJoinOverlay,setShowJoinOverlay]=useState(false);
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
      if(r){ setRoom(r); setIsInvite(true); setShowJoinOverlay(true); setStatus("👋 Kamu diundang! Klik layar 1x untuk langsung JOIN!"); }
      const n=u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);
  useEffect(()=>{ if(window.Peer){ setPeerReady(true); return; } const load=(src:string,next?:()=>void)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>setPeerReady(true); s.onerror=()=>{ if(next) next(); }; document.head.appendChild(s); }; load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")); },[]);
  useEffect(()=>{ if(!tested||!streamRef.current) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(streamRef.current); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100,Math.round(sum/d.length))); },150);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[tested]);

  function addRemoteStream(rs:MediaStream){ setRemoteStreams(prev=>{ if(prev.find(s=>s.id===rs.id)) return prev; return [...prev, rs]; }); setConnected(true); }
  useEffect(()=>{ remoteStreams.forEach((s,i)=>{ const v=remoteRefs.current[i]; if(v && v.srcObject!==s){ v.srcObject=s; v.play().catch(()=>{}); } }); },[remoteStreams]);

  async function translateText(text:string, from:string, to:string){ if(!text||from===to) return text; try{ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`); const j=await r.json(); return j?.responseData?.translatedText||text; }catch{ return text; } }
  function startCaption(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; if(recogRef.current){ try{ recogRef.current.stop(); }catch{} } const rec=new SR(); recogRef.current=rec; rec.lang=capLang==="id"?"id-ID":capLang==="en"?"en-US":capLang==="zh"?"zh-CN":capLang==="ja"?"ja-JP":"ko-KR"; rec.continuous=true; rec.interimResults=true; rec.onstart=()=>{ setListening(true); }; rec.onend=()=>{ if(capOn){ try{ rec.start(); }catch{} } else setListening(false); }; rec.onresult=async (e:any)=>{ let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) txt+=e.results[i][0].transcript; } if(txt.trim()){ const tr=await translateText(txt.trim(),capLang,transLang); setCaps(p=>[...p.slice(-9),{who:name||"Tamu",orig:txt.trim(),trans:tr}]); } }; try{ rec.start(); }catch{} }
  function toggleCaption(){ if(capOn){ setCapOn(false); setListening(false); try{ recogRef.current?.stop(); }catch{} } else { setCapOn(true); setTimeout(()=>startCaption(),100); } }

  async function doTestCamera(): Promise<MediaStream|null>{
    try{
      try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{}
      const s=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:true});
      streamRef.current=s; setCamOn(true); setMicOn(true); s.getVideoTracks().forEach(t=>t.enabled=true); s.getAudioTracks().forEach(t=>t.enabled=true);
      if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); }
      setTested(true); return s;
    }catch{ setStatus("❌ GAGAL: Klik 🔒 di atas → Allow Kamera + Mic → klik layar lagi!"); setBusy(false); return null; }
  }
  function attachCall(call:any){ call.on("stream",(rs:MediaStream)=>{ addRemoteStream(rs); setStatus("🟢 LIVE!"); }); }
  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current && peerRef.current.id===myId){ onOpen(); return; }
    try{ peerRef.current?.destroy(); }catch{}
    const p=new window.Peer(myId,{debug:0}); peerRef.current=p;
    p.on("open",()=>{ onOpen(); });
    p.on("call",(call:any)=>{ if(streamRef.current){ call.answer(streamRef.current); attachCall(call); } });
    p.on("connection",(conn:any)=>{ conn.on("data",(d:any)=>{ if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); }); });
    p.on("error",(e:any)=>{ if(String(e?.type)==="unavailable-id") setStatus("❌ Room sudah dipakai! Host klik Acak, Buat Room lagi."); else if(String(e?.type)==="peer-unavailable"){ retryRef.current+=1; if(retryRef.current<6){ setStatus(`⏳ Host belum ketemu... mencoba lagi ${retryRef.current}/5, jangan tutup...`); setTimeout(()=>{ if(isInvite) doJoinGuest(); }, 3000); } else { setStatus("❌ HOST BELUM BUAT ROOM! Bilang ke Host: klik Buat Room dulu!"); setBusy(false); } } else { setStatus("❌ "+(e?.message||"Koneksi gagal.")); setBusy(false); } });
  }
  async function doJoinGuest(stream?:MediaStream){
    if(!room) return;
    const peerId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    const myId="VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase();
    ensurePeer(myId, ()=>{ const s=stream||streamRef.current; if(!s) return; setStatus("⏳ Menyambung ke Host Room: "+room+" ..."); const call=peerRef.current.call(peerId,s); if(call) attachCall(call); try{ const conn=peerRef.current.connect(peerId); conn.on("open",()=>{ conn.on("data",(d:any)=>{ if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); }); }); }catch{} });
  }
  // ★ AUTO-JOIN: Tamu klik layar 1x -> langsung Tes Kamera + Gabung, nama default Tamu kalau kosong
  async function autoJoin(){
    if(joinedRef.current || busy) return;
    joinedRef.current=true; setBusy(true); setShowJoinOverlay(false); retryRef.current=0;
    setStatus("⏳ Klik Allow / Izinkan di atas untuk kamera + mic...");
    const s = await doTestCamera();
    if(!s){ joinedRef.current=false; setShowJoinOverlay(true); return; }
    setStatus("✅ Kamera OK! Menyambung ke Host...");
    await doJoinGuest(s);
    setTimeout(()=>{ setBusy(false); joinedRef.current=false; }, 5000);
  }
  async function oneClickCreate(){
    if(busy) return; setBusy(true);
    setStatus("⏳ Meminta izin kamera... klik Allow di atas!");
    const s = await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu loading 2 detik, klik lagi."); setBusy(false); return; }
    const code=(room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"")||("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId="VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code); retryRef.current=0;
    ensurePeer(peerId, ()=>{ setRoomActive(true); setStatus("✅ ROOM AKTIF! Room: "+code+" - JANGAN KELUAR! Kirim LINK ke teman!"); setBusy(false); });
  }
  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu sampai ✅ ROOM AKTIF!"); alert("Klik Buat Room dulu!"); return; } const msg=`Hai, join V-Meet aku ya! Klik LINK ini aja, langsung JOIN otomatis, tidak perlu klik apa-apa lagi: ${link} - Room: ${room} - Bisa 5-10 orang!`; window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank"); }
  function copyLink(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("✅ LINK TERSALIN!"); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); peerRef.current?.destroy(); recogRef.current?.stop(); }catch{} setConnected(false); setTested(false); setRoomActive(false); setCapOn(false); setListening(false); setRemoteStreams([]); setBusy(false); setShowJoinOverlay(isInvite); setStatus(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"16px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:18};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33",fontSize:16};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui",position:"relative"}}>
    {/* OVERLAY AUTO-JOIN - TAMU: Klik dimana saja untuk JOIN, kayak Zoom */}
    {showJoinOverlay && isInvite && <div onClick={autoJoin} style={{position:"fixed",inset:0,zIndex:50,background:"rgba(10,26,51,0.96)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,textAlign:"center",cursor:"pointer"}}>
      <div style={{fontSize:48}}>📹</div>
      <div style={{color:"#fff",fontSize:26,fontWeight:900,marginTop:12}}>Kamu Diundang V-Meet!</div>
      <div style={{color:"#FF6A00",fontSize:18,fontWeight:800,marginTop:8}}>Room: {room}</div>
      <div style={{color:"#fff",fontSize:15,marginTop:12,lineHeight:1.6}}>Host sudah Buat Room.<br/>Klik layar ini 1x → klik Allow → langsung LIVE!<br/>Tidak perlu klik Buat Room, tidak perlu klik Gabung lagi.</div>
      <div style={{background:"#22C55E",color:"#fff",padding:"18px 28px",borderRadius:16,fontSize:20,fontWeight:900,marginTop:20}}>{busy?"⏳ MENYAMBUNG...":"🟢 KLIK DISINI UNTUK JOIN"}</div>
      <div style={{color:"#fff",opacity:0.7,fontSize:12,marginTop:12}}>Kalau sudah punya Voinnect di HP, link ini juga langsung buka V-Meet ini.<br/>Bisa join 5-10 orang.</div>
      <div style={{marginTop:16}}><input onClick={e=>e.stopPropagation()} style={{...input,maxWidth:280,textAlign:"center"}} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu (boleh kosong)"/></div>
    </div>}

    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 8px",borderRadius:999}}>AUTO-JOIN • 5-10 ORANG</span></div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":roomActive?"#22C55E":tested?"#FF6A00":"#666",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?`🟢 LIVE - ${remoteStreams.length+1} orang`:roomActive?"🟢 ROOM AKTIF":tested?"🟡 SIAP":"🔴 BELUM TES"}{!peerReady?" • ⏳ Loading...":""}</div>
      {isInvite ? <div style={{marginTop:10,background:"#22C55E",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>👋 KAMU TAMU Room: {room}<br/>Klik layar / tombol hijau → otomatis JOIN!</div>
      : <div style={{marginTop:10,background:"#FF6A00",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>🏠 KAMU HOST — Room: {room||"(isi Room dulu)"}<br/>Klik tombol orange → Buat Room → kirim Link!</div>}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block",background:"#000"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu"}{tested?" • ✅":""}</div>{!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:14,padding:16,textAlign:"center",fontWeight:800}}>Video kamu muncul di sini setelah Allow</div>}</div>
      {remoteStreams.length===0 ? <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}>Video teman muncul di sini<br/>(bisa 5-10 orang)</div>
      : remoteStreams.slice(0,9).map((s,i)=><div key={s.id} style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={(el)=>{ remoteRefs.current[i]=el; }} playsInline autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 Teman {i+1} • 🟢 LIVE</div></div>)}
    </div>

    <div style={{background:"#000",borderRadius:16,padding:14,marginTop:12,color:"#fff"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><div style={{fontWeight:900}}>💬 Live Translate — Running Teks</div><button onClick={toggleCaption} style={{background:capOn?"#22C55E":"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer"}}>{capOn?"🟢 ON":"⚪ OFF"}</button></div>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}><label style={{fontSize:12}}>Aku ngomong:<select value={capLang} onChange={e=>setCapLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="id">🇮🇩 Indonesia</option><option value="en">🇺🇸 English</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label><label style={{fontSize:12}}>Translate ke:<select value={transLang} onChange={e=>setTransLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="en">🇺🇸 English</option><option value="id">🇮🇩 Indonesia</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label></div>
      <div style={{marginTop:10,minHeight:80,background:"#111",borderRadius:12,padding:12}}>{caps.length===0 ? <div style={{opacity:0.6,fontSize:13}}>Belum ada percakapan. Klik ON, lalu ngomong.</div> : caps.map((c,i)=><div key={i} style={{marginBottom:10,borderBottom:"1px solid #333",paddingBottom:8}}><div style={{fontSize:12,color:"#FF6A00",fontWeight:800}}>{c.who}</div><div style={{fontSize:15}}>{c.orig}</div><div style={{fontSize:14,color:"#7CFF9A"}}>→ {c.trans}</div></div>)} {listening && <div style={{fontSize:12,opacity:0.7}}>● Mendengarkan...</div>}</div>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:16,marginTop:12,border:"3px solid #22C55E"}}>
      <div style={{fontWeight:900,fontSize:16}}>{isInvite ? "TAMU - OTOMATIS JOIN" : "HOST - 1 KLIK"}</div>
      <div style={{marginTop:12,display:"grid",gap:10}}><input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu"/>
      {isInvite ? <div style={{padding:12,background:"#F0FDF4",borderRadius:12,border:"2px solid #22C55E"}}><div style={{fontSize:12,fontWeight:800}}>Room dari link (jangan diganti):</div><div style={{fontSize:18,fontWeight:900}}>{room}</div></div>
      : <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room"/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 Acak</button></div>}
      </div>
      {isInvite ? <button onClick={autoJoin} style={{...btn,background:"#22C55E",marginTop:12,padding:"20px",fontSize:20}}>{busy?"⏳ MENYAMBUNG...":"🟢 KLIK UNTUK JOIN OTOMATIS"}</button>
      : <button onClick={oneClickCreate} style={{...btn,marginTop:12,padding:"20px",fontSize:20}}>{busy?"⏳ MEMBUAT...": roomActive ? "✅ ROOM SUDAH AKTIF - KIRIM LINK!" : "🟠 1 KLIK - BUAT ROOM"}</button>}
      <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1,fontSize:14,padding:"10px"}}>{camOn?"Kamera Nyala":"Kamera Mati"}</button><button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1,fontSize:14,padding:"10px"}}>{micOn?"Mic Nyala":"Mic Mati"}</button></div>
      <div style={{marginTop:10,fontSize:14,fontWeight:700}}>Suara Masuk — {tested?`${voice}%`:"0%"}</div>
      <div style={{height:12,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E"}}/></div>
      <div style={{marginTop:10,background:"#000",color:"#fff",padding:14,borderRadius:12,fontSize:15,fontWeight:800,lineHeight:1.5,minHeight:50}}>{status||"Isi nama, lalu klik tombol besar!"}</div>
      <button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"10px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🚪 Keluar</button>
    </div>

    {!isInvite && <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}><div style={{fontWeight:900}}>🔗 LINK UNTUK 5-10 TEMAN — Klik link langsung JOIN!</div><div style={{marginTop:8,background: roomActive?"#F0FDF4":"#FFF7ED",border:"2px dashed #22C55E",padding:12,borderRadius:12}}><div style={{fontWeight:900,fontSize:13}}>{roomActive?`✅ ROOM AKTIF: ${room}`:"⚠️ Klik tombol orange dulu sampai ROOM AKTIF!"}</div><div style={{wordBreak:"break-all",background:"#fff",padding:10,borderRadius:8,marginTop:8,fontSize:13,fontWeight:700}}>{link}</div><div style={{display:"flex",gap:8,marginTop:8}}><button onClick={copyLink} style={{...btn2,flex:1}}>📋 Salin Link</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 Kirim WA</button></div><div style={{fontSize:12,marginTop:8}}>💡 Kalau teman sudah punya Voinnect di Home Screen / sudah download browser app, link ini tetap buka V-Meet ini di browser itu, langsung JOIN. Belum ada app Play Store, jadi pakai browser dulu ya.</div></div></div>}
  </div>
}
