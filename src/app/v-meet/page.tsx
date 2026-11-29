"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet v15 FIX VIDEO HITAM + MIC - File: src/app/v-meet/page.tsx - paste total
// Host WAJIB kamera jalan dulu baru bisa Terima. Tamu kalau video teman hitam -> muncul tombol Refresh Video, bukan LIVE palsu.

declare global { interface Window { Peer:any; webkitSpeechRecognition:any; SpeechRecognition:any; } }
type Guest = { id:string; name:string; conn:any; call:any; stream:MediaStream|null; hasVideo:boolean; hasAudio:boolean };
export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const recogRef = useRef<any>(null);
  const hostConnRef = useRef<any>(null);
  const [name,setName]=useState("");
  const [room,setRoom]=useState("");
  const [isInvite,setIsInvite]=useState(false);
  const [roomActive,setRoomActive]=useState(false);
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [remoteVoice,setRemoteVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [debug,setDebug]=useState("");
  const [connected,setConnected]=useState(false);
  const [peerReady,setPeerReady]=useState(false);
  const [busy,setBusy]=useState(false);
  const [waiting,setWaiting]=useState(false);
  const [pending,setPending]=useState<{id:string; name:string; conn:any; call?:any}[]>([]);
  const [guests,setGuests]=useState<Guest[]>([]);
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
      if(r){ setRoom(r); setIsInvite(true); setStatus("👋 Kamu diundang ke Room: "+r+" - Isi nama, klik HIJAU, tunggu Host Terima!"); }
      const n=u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);
  useEffect(()=>{ if(window.Peer){ setPeerReady(true); return; } const load=(src:string,next?:()=>void)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>setPeerReady(true); s.onerror=()=>{ if(next) next(); }; document.head.appendChild(s); }; load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")); },[]);
  useEffect(()=>{ if(!tested||!streamRef.current) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(streamRef.current); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100,Math.round(sum/d.length))); },150);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[tested]);
  // Cek suara teman kalau ada stream teman
  useEffect(()=>{ const g=guests.find(x=>x.stream); if(!g?.stream) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(g.stream); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setRemoteVoice(Math.min(100,Math.round(sum/d.length))); },200);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[guests]);

  async function translateText(text:string, from:string, to:string){ if(!text||from===to) return text; try{ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`); const j=await r.json(); return j?.responseData?.translatedText||text; }catch{ return text; } }
  function startCaption(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; if(recogRef.current){ try{ recogRef.current.stop(); }catch{} } const rec=new SR(); recogRef.current=rec; rec.lang=capLang==="id"?"id-ID":capLang==="en"?"en-US":capLang==="zh"?"zh-CN":capLang==="ja"?"ja-JP":"ko-KR"; rec.continuous=true; rec.interimResults=true; rec.onstart=()=>{ setListening(true); }; rec.onend=()=>{ if(capOn){ try{ rec.start(); }catch{} } else setListening(false); }; rec.onresult=async (e:any)=>{ let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) txt+=e.results[i][0].transcript; } if(txt.trim()){ const tr=await translateText(txt.trim(),capLang,transLang); setCaps(p=>[...p.slice(-9),{who:name||"Kamu",orig:txt.trim(),trans:tr}]); } }; try{ rec.start(); }catch{} }
  function toggleCaption(){ if(capOn){ setCapOn(false); setListening(false); try{ recogRef.current?.stop(); }catch{} } else { setCapOn(true); setTimeout(()=>startCaption(),100); } }

  async function doTestCamera(): Promise<MediaStream|null>{
    try{
      try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{}
      const s=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:true});
      // Pastikan track benar-benar hidup
      const v=s.getVideoTracks()[0]; const a=s.getAudioTracks()[0];
      if(!v) throw new Error("no-video");
      v.enabled=true; if(a) a.enabled=true;
      streamRef.current=s; setCamOn(true); setMicOn(true);
      if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); }
      setTested(true);
      setDebug(`✅ Kamera kamu: video ${v.label.slice(0,20)} • mic ${a?a.label.slice(0,20):"tidak ada"}`);
      return s;
    }catch{ setStatus("❌ GAGAL: Klik 🔒 di atas → Allow Kamera + Mic → klik lagi!"); setBusy(false); return null; }
  }

  function handleRemoteStream(id:string, rs:MediaStream){
    const hasV = rs.getVideoTracks().length>0 && rs.getVideoTracks().some(tr=>tr.enabled && tr.readyState==="live");
    const hasA = rs.getAudioTracks().length>0;
    setDebug(`📥 Stream dari ${id}: video=${rs.getVideoTracks().length} (hidup=${hasV}) • audio=${rs.getAudioTracks().length} (hidup=${hasA})`);
    if(!hasV){
      setStatus("⚠️ Video teman/Host KOSONG! Suruh dia klik Allow Kamera + klik Refresh Video di bawah. Kamu tetap tunggu, jangan tutup!");
      // Tetap simpan tapi tandai hasVideo=false, jadi di layar muncul pesan bukan LIVE palsu
      setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:false, hasAudio:hasA}:g));
      return;
    }
    setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:true, hasAudio:hasA}:g));
    setConnected(true); setStatus("🟢 LIVE! Video + mic jalan!");
  }

  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current){ onOpen(); return; }
    const p=new window.Peer(myId,{debug:0}); peerRef.current=p;
    p.on("open",()=>{ onOpen(); });
    p.on("connection",(conn:any)=>{
      conn.on("data",(d:any)=>{
        if(d?.type==="join-request"){
          setPending(prev=>{ if(prev.find(x=>x.id===d.fromId) || guests.find(g=>g.id===d.fromId)) return prev; return [...prev, {id:d.fromId, name:d.name||"Tamu", conn}]; });
          setStatus(`🔔 ${d.name||"Tamu"} minta join! Klik Terima di bawah!`);
          try{ conn.send({type:"waiting"}); }catch{}
        }
        if(d?.type==="refresh-request"){
          // Teman minta Host nelpon ulang karena videonya hitam
          setStatus("🔄 Teman minta Refresh Video, nelpon ulang...");
          const g = guests.find(x=>x.id===d.fromId);
          if(g && streamRef.current){ const call=p.call(d.fromId, streamRef.current); if(call) call.on("stream",(rs:MediaStream)=>handleRemoteStream(d.fromId, rs)); }
        }
        if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]);
      });
    });
    p.on("call",(call:any)=>{
      const fromId = call.peer;
      const already = guests.find(g=>g.id===fromId);
      if(already){
        if(!streamRef.current){ setStatus("⚠️ Kamera kamu belum jalan! Klik Tes Kamera dulu, baru Terima!"); return; }
        call.answer(streamRef.current);
        call.on("stream",(rs:MediaStream)=>handleRemoteStream(fromId, rs));
      } else {
        const pend = pending.find(x=>x.id===fromId);
        if(pend){ setPending(prev=>prev.map(x=>x.id===fromId?{...x, call}:x)); }
        else { try{ call.close(); }catch{} }
      }
    });
    p.on("error",(e:any)=>{ if(String(e?.type)==="unavailable-id") setStatus("❌ Room sudah dipakai! Host klik Acak, Buat Room lagi."); else if(String(e?.type)==="peer-unavailable") setStatus("❌ Host belum Buat Room / belum online! Suruh Host klik Buat Room dulu!"); else setStatus("❌ "+(e?.message||"Koneksi gagal.")); setBusy(false); setWaiting(false); });
  }

  async function oneClickCreate(){
    if(busy) return; if(!name.trim()){ setStatus("⚠️ Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); setStatus("⏳ Meminta izin kamera... klik Allow di atas!");
    const s = await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu loading 2 detik, klik lagi."); setBusy(false); return; }
    const code=(room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"")||("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId="VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code);
    ensurePeer(peerId, ()=>{ setRoomActive(true); setStatus("✅ ROOM AKTIF! Room: "+code+" - Kamera kamu SUDAH jalan. Kirim LINK, tunggu minta join, klik Terima!"); setBusy(false); });
  }

  async function oneClickJoin(){
    if(busy) return; if(!name.trim()){ setStatus("⚠️ Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); setStatus("⏳ Meminta izin kamera... klik Allow di atas!");
    const s = await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu loading 2 detik, klik lagi."); setBusy(false); return; }
    const myId="VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase();
    ensurePeer(myId, ()=>{
      const hostId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
      const conn = peerRef.current.connect(hostId); hostConnRef.current=conn;
      conn.on("open",()=>{ conn.send({type:"join-request", fromId: myId, name: name}); setWaiting(true); setStatus("⏳ Permintaan join dikirim! Tunggu Host klik Terima... jangan tutup!"); setBusy(false); });
      conn.on("data",(d:any)=>{
        if(d?.type==="accepted"){
          setWaiting(false); setStatus("✅ Host Terima! Menyambung video...");
          const call = peerRef.current.call(hostId, streamRef.current);
          if(call){ call.on("stream",(rs:MediaStream)=>{ // Tambah Host dulu baru handle
            setGuests(prev=>{ if(prev.find(g=>g.id===hostId)) return prev; return [...prev, {id:hostId, name:"Host", conn, call, stream:null, hasVideo:false, hasAudio:false}]; });
            setTimeout(()=>handleRemoteStream(hostId, rs),50);
          }); }
        }
        if(d?.type==="rejected"){ setWaiting(false); setStatus("❌ Host Tolak join kamu."); setBusy(false); }
        if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]);
      });
    });
  }

  function acceptGuest(p:{id:string; name:string; conn:any; call?:any}){
    if(!tested || !streamRef.current){ setStatus("⚠️ Kamera Host belum jalan! Klik Buat Room / Tes Kamera dulu sampai video kamu keliatan, baru Terima!"); alert("Kamera kamu belum jalan! Klik Buat Room dulu sampai video kamu keliatan!"); return; }
    setPending(prev=>prev.filter(x=>x.id!==p.id));
    try{ p.conn.send({type:"accepted"}); }catch{}
    setStatus(`✅ ${p.name} diterima! Menunggu videonya...`);
    setGuests(prev=>{ if(prev.find(g=>g.id===p.id)) return prev; return [...prev, {id:p.id, name:p.name, conn:p.conn, call:(p as any).call||null, stream:null, hasVideo:false, hasAudio:false}]; });
    if((p as any).call){
      const call=(p as any).call;
      call.answer(streamRef.current);
      call.on("stream",(rs:MediaStream)=>handleRemoteStream(p.id, rs));
    }
  }
  function rejectGuest(p:{id:string; name:string; conn:any}){
    setPending(prev=>prev.filter(x=>x.id!==p.id));
    try{ p.conn.send({type:"rejected"}); }catch{}
    setStatus(`❌ ${p.name} ditolak.`);
  }
  // Tamu: video Host hitam -> minta Host nelpon ulang
  function refreshVideo(){
    if(!isInvite) return;
    const hostId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    setStatus("🔄 Minta Host kirim video lagi...");
    try{ hostConnRef.current?.send({type:"refresh-request", fromId: peerRef.current?.id}); }catch{}
    // Coba nelpon ulang juga
    try{ const call=peerRef.current.call(hostId, streamRef.current); if(call) call.on("stream",(rs:MediaStream)=>handleRemoteStream(hostId, rs)); }catch{}
  }

  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu sampai ✅ ROOM AKTIF!"); alert("Klik Buat Room dulu!"); return; } const msg=`Hai, join V-Meet aku ya! Klik LINK ini: ${link} - Buka link, isi nama, klik tombol HIJAU 1x, klik Allow, tunggu aku Terima, langsung LIVE. Room: ${room}`; window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank"); }
  function copyLink(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("✅ LINK TERSALIN!"); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); peerRef.current?.destroy(); peerRef.current=null; recogRef.current?.stop(); }catch{} setConnected(false); setTested(false); setRoomActive(false); setCapOn(false); setListening(false); setGuests([]); setPending([]); setWaiting(false); setBusy(false); setStatus(""); setDebug(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"16px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:18};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33",fontSize:16};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 8px",borderRadius:999}}>VIDEOCALL • 5-10 ORANG</span></div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":roomActive?"#22C55E":tested?"#FF6A00":"#666",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?`🟢 LIVE - ${guests.filter(g=>g.hasVideo).length+1} orang`:roomActive?"🟢 ROOM AKTIF - TUNGGU PERMINTAAN JOIN":tested?"🟡 SIAP":"🔴 BELUM TES"}</div>
      {isInvite ? <div style={{marginTop:10,background:"#22C55E",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>👋 KAMU TAMU Room: {room}<br/>Isi nama → klik HIJAU → tunggu Host Terima → LIVE!</div>
      : <div style={{marginTop:10,background:"#FF6A00",padding:12,borderRadius:12,fontSize:14,fontWeight:900}}>🏠 KAMU HOST — Room: {room||"(isi Room dulu)"}<br/>Buat Room → kirim Link → Terima yang minta join!</div>}
    </div>

    {pending.length>0 && !isInvite && <div style={{background:"#FFF7ED",border:"3px solid #FF6A00",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{fontWeight:900,fontSize:16}}>🔔 Ada {pending.length} orang minta join!</div>
      {pending.map(p=><div key={p.id} style={{display:"flex",gap:8,alignItems:"center",marginTop:10,background:"#fff",padding:10,borderRadius:12}}><div style={{flex:1,fontWeight:800}}>👤 {p.name}</div><button onClick={()=>acceptGuest(p)} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:10,padding:"10px 16px",fontWeight:900,cursor:"pointer"}}>✅ Terima</button><button onClick={()=>rejectGuest(p)} style={{background:"#ccc",color:"#333",border:"none",borderRadius:10,padding:"10px 16px",fontWeight:800,cursor:"pointer"}}>❌ Tolak</button></div>)}
    </div>}

    {waiting && isInvite && <div style={{background:"#FFF7ED",border:"3px solid #FF6A00",borderRadius:16,padding:14,marginTop:12,textAlign:"center",fontWeight:900}}>⏳ Menunggu Host Terima...<br/><span style={{fontWeight:400,fontSize:13}}>Jangan tutup! Host akan klik Terima, video langsung muncul.</span></div>}

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block",background:"#000"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu"}{tested?" • ✅":""}</div>{!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:14,padding:16,textAlign:"center",fontWeight:800}}>Video kamu muncul setelah Allow</div>}</div>
      {guests.filter(g=>g.hasVideo).length===0 ? <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}><div>{isInvite?"Video Host muncul di sini setelah Host Terima":"Video teman muncul di sini setelah kamu Terima"}</div>{guests.length>0 && guests.some(g=>!g.hasVideo) && <div style={{marginTop:8,background:"#FF6A00",padding:"8px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>⚠️ Video teman KOSONG / HITAM — Host belum nyalakan kamera!</div>}{isInvite && guests.length>0 && <button onClick={refreshVideo} style={{marginTop:10,background:"#22C55E",color:"#fff",border:"none",borderRadius:10,padding:"10px 16px",fontWeight:900,cursor:"pointer"}}>🔄 Refresh Video Teman</button>}</div>
      : guests.filter(g=>g.hasVideo).slice(0,9).map((g,i)=><div key={g.id} style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}><video ref={(el)=>{ if(el && el.srcObject!==g.stream){ el.srcObject=g.stream; el.play().catch(()=>{}); } }} playsInline autoPlay style={{width:"100%",height:200,objectFit:"cover",display:"block"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 {g.name} • 🟢 LIVE</div></div>)}
    </div>
    {debug && <div style={{marginTop:8,background:"#fff",border:"1px solid #ddd",padding:10,borderRadius:10,fontSize:12,fontWeight:700}}>{debug}</div>}

    <div style={{background:"#000",borderRadius:16,padding:14,marginTop:12,color:"#fff"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><div style={{fontWeight:900}}>💬 Live Translate — Running Teks</div><button onClick={toggleCaption} style={{background:capOn?"#22C55E":"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer"}}>{capOn?"🟢 ON":"⚪ OFF"}</button></div>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}><label style={{fontSize:12}}>Aku ngomong:<select value={capLang} onChange={e=>setCapLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="id">🇮🇩 Indonesia</option><option value="en">🇺🇸 English</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label><label style={{fontSize:12}}>Translate ke:<select value={transLang} onChange={e=>setTransLang(e.target.value as any)} style={{marginLeft:6,padding:8,borderRadius:8}}><option value="en">🇺🇸 English</option><option value="id">🇮🇩 Indonesia</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label></div>
      <div style={{marginTop:10,minHeight:80,background:"#111",borderRadius:12,padding:12}}>{caps.length===0 ? <div style={{opacity:0.6,fontSize:13}}>Belum ada percakapan. Klik ON, lalu ngomong.</div> : caps.map((c,i)=><div key={i} style={{marginBottom:10,borderBottom:"1px solid #333",paddingBottom:8}}><div style={{fontSize:12,color:"#FF6A00",fontWeight:800}}>{c.who}</div><div style={{fontSize:15}}>{c.orig}</div><div style={{fontSize:14,color:"#7CFF9A"}}>→ {c.trans}</div></div>)} {listening && <div style={{fontSize:12,opacity:0.7}}>● Mendengarkan...</div>}</div>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:16,marginTop:12,border:"3px solid #22C55E"}}>
      <div style={{fontWeight:900,fontSize:16}}>{isInvite ? "TAMU - 1 KLIK, TUNGGU DITERIMA" : "HOST - 1 KLIK BUAT ROOM"}</div>
      <div style={{marginTop:12,display:"grid",gap:10}}><input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu"/>
      {isInvite ? <div style={{padding:12,background:"#F0FDF4",borderRadius:12,border:"2px solid #22C55E"}}><div style={{fontSize:12,fontWeight:800}}>Room dari link:</div><div style={{fontSize:18,fontWeight:900}}>{room}</div></div>
      : <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room"/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 Acak</button></div>}
      </div>
      {isInvite ? <button onClick={oneClickJoin} style={{...btn,background:"#22C55E",marginTop:12,padding:"20px",fontSize:20}}>{busy?"⏳ MENGIRIM PERMINTAAN...": waiting ? "⏳ MENUNGGU HOST TERIMA..." : "🟢 1 KLIK - MINTA JOIN"}</button>
      : <button onClick={oneClickCreate} style={{...btn,marginTop:12,padding:"20px",fontSize:20}}>{busy?"⏳ MEMBUAT...": roomActive ? "✅ ROOM SUDAH AKTIF - KIRIM LINK!" : "🟠 1 KLIK - BUAT ROOM"}</button>}
      <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1,fontSize:14,padding:"10px"}}>{camOn?"Kamera Nyala":"Kamera Mati"}</button><button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1,fontSize:14,padding:"10px"}}>{micOn?"Mic Nyala":"Mic Mati"}</button></div>
      <div style={{marginTop:10,fontSize:14,fontWeight:700}}>🎤 Suara Kamu — {tested?`${voice}%`:"0% (klik Allow dulu)"}</div>
      <div style={{height:12,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E"}}/></div>
      <div style={{marginTop:6,fontSize:14,fontWeight:700}}>🔊 Suara Teman — {remoteVoice}% {remoteVoice>5?"(✅ mic teman jalan)":guests.filter(g=>g.hasVideo).length>0?"(❌ mic teman belum jalan / dia belum ngomong)":""}</div>
      <div style={{height:12,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${remoteVoice}%`,height:"100%",background:"#FF6A00"}}/></div>
      <div style={{marginTop:10,background:"#000",color:"#fff",padding:14,borderRadius:12,fontSize:15,fontWeight:800,lineHeight:1.5,minHeight:50}}>{status||"Isi nama, lalu klik tombol besar!"}</div>
      <button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"10px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🚪 Keluar</button>
    </div>

    {!isInvite && <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}><div style={{fontWeight:900}}>🔗 LINK UNTUK 5-10 TEMAN</div><div style={{marginTop:8,background: roomActive?"#F0FDF4":"#FFF7ED",border:"2px dashed #22C55E",padding:12,borderRadius:12}}><div style={{fontWeight:900,fontSize:13}}>{roomActive?`✅ ROOM AKTIF: ${room}`:"⚠️ Klik tombol orange dulu!"}</div><div style={{wordBreak:"break-all",background:"#fff",padding:10,borderRadius:8,marginTop:8,fontSize:13,fontWeight:700}}>{link}</div><div style={{display:"flex",gap:8,marginTop:8}}><button onClick={copyLink} style={{...btn2,flex:1}}>📋 Salin Link</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 Kirim WA</button></div></div></div>}
  </div>
}
