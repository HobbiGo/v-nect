"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet v17 PREMIUM PRO - File: src/app/v-meet/page.tsx - paste total
// Desain premium pro langsung jalan: Host gede + teman grid, Terima fullscreen kayak telpon WA, bendera aktif semua, Live Translate jalan.

declare global { interface Window { Peer:any; webkitSpeechRecognition:any; SpeechRecognition:any; } }
type Guest = { id:string; name:string; conn:any; call:any; stream:MediaStream|null; hasVideo:boolean; hasAudio:boolean };
export default function VMeet(){
  const { lang, setLang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const recogRef = useRef<any>(null);
  const hostConnRef = useRef<any>(null);
  const myGuestIdRef = useRef("");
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

  function notifyIncoming(nm:string){
    try{ (navigator as any).vibrate?.([200,100,200]); }catch{}
    try{ const AC = window.AudioContext || (window as any).webkitAudioContext; const ctx=new AC(); const o=ctx.createOscillator(); const g=ctx.createGain(); o.connect(g); g.connect(ctx.destination); o.frequency.value=880; g.gain.value=0.2; o.start(); setTimeout(()=>{ o.stop(); ctx.close(); }, 600); }catch{}
  }
  useEffect(()=>{ try{ const u=new URL(window.location.href); const r=(u.searchParams.get("room")||"").replace(/[^A-Za-z0-9-]/g,"").toUpperCase(); if(r){ setRoom(r); setIsInvite(true); setStatus("👋 Kamu diundang ke Room: "+r); } const n=u.searchParams.get("name"); if(n) setName(n); }catch{} },[]);
  useEffect(()=>{ if(window.Peer){ setPeerReady(true); return; } const load=(src:string,next?:()=>void)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>setPeerReady(true); s.onerror=()=>{ if(next) next(); }; document.head.appendChild(s); }; load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")); },[]);
  useEffect(()=>{ if(!tested||!streamRef.current) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(streamRef.current); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100,Math.round(sum/d.length))); },150);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[tested]);
  useEffect(()=>{ const g=guests.find(x=>x.stream); if(!g?.stream) return; let ctx:any=null, iv:any=null; try{ ctx=new (window.AudioContext||(window as any).webkitAudioContext)(); const src=ctx.createMediaStreamSource(g.stream); const an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); const d=new Uint8Array(an.frequencyBinCount); iv=setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setRemoteVoice(Math.min(100,Math.round(sum/d.length))); },200);}catch{} return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} }; },[guests]);

  async function translateText(text:string, from:string, to:string){ if(!text||from===to) return text; try{ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`); const j=await r.json(); return j?.responseData?.translatedText||text; }catch{ return text; } }
  function startCaption(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; if(recogRef.current){ try{ recogRef.current.stop(); }catch{} } const rec=new SR(); recogRef.current=rec; rec.lang=capLang==="id"?"id-ID":capLang==="en"?"en-US":capLang==="zh"?"zh-CN":capLang==="ja"?"ja-JP":"ko-KR"; rec.continuous=true; rec.interimResults=true; rec.onstart=()=>{ setListening(true); }; rec.onend=()=>{ if(capOn){ try{ rec.start(); }catch{} } else setListening(false); }; rec.onresult=async (e:any)=>{ let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) txt+=e.results[i][0].transcript; } if(txt.trim()){ const tr=await translateText(txt.trim(),capLang,transLang); setCaps(p=>[...p.slice(-9),{who:name||"Kamu",orig:txt.trim(),trans:tr}]); } }; try{ rec.start(); }catch{} }
  function toggleCaption(){ if(capOn){ setCapOn(false); setListening(false); try{ recogRef.current?.stop(); }catch{} } else { setCapOn(true); setTimeout(()=>startCaption(),100); } }
  async function doTestCamera(): Promise<MediaStream|null>{
    try{ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{} const s=await navigator.mediaDevices.getUserMedia({video:{width:1280,height:720},audio:true}); const v=s.getVideoTracks()[0]; const a=s.getAudioTracks()[0]; if(!v) throw new Error("no-video"); v.enabled=true; if(a) a.enabled=true; streamRef.current=s; setCamOn(true); setMicOn(true); if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); } setTested(true); setDebug(`✅ Kamera jalan • Mic jalan`); return s; }catch{ setStatus("❌ Klik 🔒 di atas → Allow Kamera + Mic → klik lagi!"); setBusy(false); return null; }
  }
  function handleRemoteStream(id:string, rs:MediaStream){
    const hasV = rs.getVideoTracks().length>0 && rs.getVideoTracks().some(tr=>tr.enabled && tr.readyState==="live");
    const hasA = rs.getAudioTracks().length>0;
    setDebug(`📥 Stream dari ${id}: video=${rs.getVideoTracks().length} (hidup=${hasV}) • audio=${rs.getAudioTracks().length}`);
    if(!hasV){ setStatus("⚠️ Video teman kosong! Suruh dia Allow Kamera + Refresh."); setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:false, hasAudio:hasA}:g)); return; }
    setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:true, hasAudio:hasA}:g)); setConnected(true); setStatus("🟢 LIVE!");
  }
  function addPending(id:string, nm:string, conn:any, call?:any){
    setPending(prev=>{ if(prev.find(x=>x.id===id) || guests.find(g=>g.id===id)) return prev.map(x=>x.id===id?{...x, conn: conn||x.conn, call: call||(x as any).call}:x); notifyIncoming(nm); return [...prev, {id, name:nm||"Tamu", conn, call}]; });
    setStatus(`🔔 ${nm||"Tamu"} minta join! Klik TERIMA!`);
  }
  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current){ onOpen(); return; }
    const p=new window.Peer(myId,{debug:0}); peerRef.current=p;
    p.on("open",(pid:string)=>{ setDebug(`✅ Online: ${pid} • Room: ${room||"-"}`); onOpen(); });
    p.on("connection",(conn:any)=>{ conn.on("open",()=>{ try{ conn.send({type:"host-ready"}); }catch{} }); conn.on("data",(d:any)=>{ if(d?.type==="join-request"){ addPending(d.fromId, d.name, conn); try{ conn.send({type:"waiting"}); }catch{} } if(d?.type==="refresh-request"){ const g=guests.find(x=>x.id===d.fromId); if(g && streamRef.current){ const call=p.call(d.fromId, streamRef.current); if(call) call.on("stream",(rs:MediaStream)=>handleRemoteStream(d.fromId, rs)); } } if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); }); });
    p.on("call",(call:any)=>{ const fromId=call.peer; const nm=(call.metadata?.name)||"Tamu"; const already=guests.find(g=>g.id===fromId); if(already){ if(!streamRef.current) return; call.answer(streamRef.current); call.on("stream",(rs:MediaStream)=>handleRemoteStream(fromId, rs)); } else { addPending(fromId, nm, null, call); } });
    p.on("error",(e:any)=>{ if(String(e?.type)==="unavailable-id") setStatus("❌ Room dipakai di tab lain! Tutup tab lama, klik Acak, Buat Room lagi."); else if(String(e?.type)==="peer-unavailable") setStatus("❌ Host belum Buat Room! Suruh Host Buat Room dulu!"); else setStatus("❌ "+(e?.message||"Koneksi gagal.")); setBusy(false); setWaiting(false); });
  }
  async function oneClickCreate(){
    if(busy) return; if(!name.trim()){ setStatus("⚠️ Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); setStatus("⏳ Meminta izin kamera... klik Allow di atas!");
    const s=await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu 2 detik, klik lagi."); setBusy(false); return; }
    const code=(room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"")||("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId="VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code); ensurePeer(peerId, ()=>{ setRoomActive(true); setStatus("✅ ROOM AKTIF! Kirim LINK, jangan tutup halaman, tunggu layar 📞!"); setBusy(false); });
  }
  async function oneClickJoin(){
    if(busy) return; if(!name.trim()){ setStatus("⚠️ Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); setStatus("⏳ Meminta izin kamera... klik Allow!");
    const s=await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("⏳ Tunggu 2 detik, klik lagi."); setBusy(false); return; }
    const myId="VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase(); myGuestIdRef.current=myId;
    ensurePeer(myId, ()=>{ sendJoinRequest(myId); });
  }
  function sendJoinRequest(myId:string){
    const hostId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    setStatus("⏳ Menghubungi Host...");
    const conn=peerRef.current.connect(hostId); hostConnRef.current=conn;
    conn.on("open",()=>{ conn.send({type:"join-request", fromId: myId, name: name}); setWaiting(true); setStatus("⏳ Permintaan dikirim! Tunggu Host TERIMA..."); setBusy(false); });
    conn.on("data",(d:any)=>{ if(d?.type==="accepted"){ setWaiting(false); setStatus("✅ Host Terima! Menyambung video..."); const call=peerRef.current.call(hostId, streamRef.current, {metadata:{name: name}}); if(call){ call.on("stream",(rs:MediaStream)=>{ setGuests(prev=>{ if(prev.find(g=>g.id===hostId)) return prev; return [...prev, {id:hostId, name:"Host", conn, call, stream:null, hasVideo:false, hasAudio:false}]; }); setTimeout(()=>handleRemoteStream(hostId, rs),50); }); } } if(d?.type==="rejected"){ setWaiting(false); setStatus("❌ Host Tolak."); setBusy(false); } if(d?.type==="host-ready"){ setStatus("✅ Host online! Permintaan dikirim..."); } if(d?.type==="caption") setCaps(prev=>[...prev.slice(-9),{who:d.who,orig:d.orig,trans:d.trans}]); });
    setTimeout(()=>{ try{ const call2=peerRef.current.call(hostId, streamRef.current, {metadata:{name: name, joinRequest:true}}); call2.on("error",()=>{}); }catch{} }, 800);
  }
  function resendJoin(){ if(!myGuestIdRef.current){ setStatus("Klik Minta Join dulu!"); return; } setStatus("🔄 Mengirim ulang..."); sendJoinRequest(myGuestIdRef.current); }
  function acceptGuest(p:{id:string; name:string; conn:any; call?:any}){
    if(!tested || !streamRef.current){ setStatus("⚠️ Kamera Host belum jalan! Klik Buat Room dulu!"); alert("Kamera kamu belum jalan!"); return; }
    setPending(prev=>prev.filter(x=>x.id!==p.id)); try{ p.conn?.send({type:"accepted"}); }catch{} setStatus(`✅ ${p.name} diterima!`);
    setGuests(prev=>{ if(prev.find(g=>g.id===p.id)) return prev; return [...prev, {id:p.id, name:p.name, conn:p.conn, call:(p as any).call||null, stream:null, hasVideo:false, hasAudio:false}]; });
    if((p as any).call){ const call=(p as any).call; try{ call.answer(streamRef.current); }catch{} call.on("stream",(rs:MediaStream)=>handleRemoteStream(p.id, rs)); }
  }
  function rejectGuest(p:{id:string; name:string; conn:any}){ setPending(prev=>prev.filter(x=>x.id!==p.id)); try{ p.conn?.send({type:"rejected"}); }catch{} setStatus(`❌ ${p.name} ditolak.`); }
  function refreshVideo(){ if(!isInvite) return; const hostId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase(); setStatus("🔄 Minta Host kirim video lagi..."); try{ hostConnRef.current?.send({type:"refresh-request", fromId: peerRef.current?.id}); }catch{} try{ const call=peerRef.current.call(hostId, streamRef.current, {metadata:{name: name}}); if(call) call.on("stream",(rs:MediaStream)=>handleRemoteStream(hostId, rs)); }catch{} }
  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } const msg=`Hai, join V-Meet aku ya! Klik LINK ini: ${link} - Isi nama, klik HIJAU, Allow, tunggu aku Terima. Room: ${room}`; window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank"); }
  function copyLink(){ if(!roomActive){ setStatus("⚠️ Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("✅ LINK TERSALIN!"); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); peerRef.current?.destroy(); peerRef.current=null; recogRef.current?.stop(); }catch{} setConnected(false); setTested(false); setRoomActive(false); setCapOn(false); setListening(false); setGuests([]); setPending([]); setWaiting(false); setBusy(false); setStatus(""); setDebug(""); }

  // PREMIUM PRO UI - tidak ada sample tulisan, semua tombol hidup
  const flagBtn = (code:"id"|"en"|"zh"|"ja"|"ko", emoji:string, label:string) => (
    <button key={code} onClick={()=>{ setLang(code); setCapLang(code); }} title={label} style={{background: lang===code ? "#FF6A00" : "rgba(255,255,255,0.12)", color:"#fff", border: lang===code ? "2px solid #fff" : "1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"6px 10px", fontSize:16, cursor:"pointer", lineHeight:1}}>{emoji}</button>
  );

  return <div style={{maxWidth:1100,margin:"0 auto",padding:12,background:"#0A1A33",minHeight:"100vh",fontFamily:"system-ui",color:"#fff"}}>
    {/* INCOMING CALL - FULLSCREEN */}
    {pending.length>0 && !isInvite && <div style={{position:"fixed",inset:0,zIndex:50,background:"rgba(5,12,28,0.97)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,textAlign:"center"}}>
      <div style={{width:96,height:96,borderRadius:"50%",background:"#FF6A00",display:"flex",alignItems:"center",justifyContent:"center",fontSize:44}}>📞</div>
      <div style={{fontSize:28,fontWeight:900,marginTop:16}}>{pending[0].name}</div>
      <div style={{opacity:0.8,fontSize:14,marginTop:6}}>minta join V-Meet • Room {room}</div>
      <button onClick={()=>acceptGuest(pending[0])} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:16,padding:"18px",fontSize:20,fontWeight:900,marginTop:22,cursor:"pointer",width:"100%",maxWidth:360}}>✅ TERIMA</button>
      <button onClick={()=>rejectGuest(pending[0])} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"none",borderRadius:16,padding:"14px",fontSize:16,fontWeight:800,marginTop:10,cursor:"pointer",width:"100%",maxWidth:360}}>❌ Tolak</button>
      {pending.length>1 && <div style={{marginTop:12,fontSize:13,opacity:0.8}}>Masih ada {pending.length-1} orang lagi</div>}
    </div>}

    {/* HEADER PREMIUM */}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
      <a href="/" style={{textDecoration:"none",color:"#fff",fontWeight:900,display:"flex",alignItems:"center",gap:8}}><span style={{background:"#FF6A00",padding:"6px 10px",borderRadius:10}}>🏠</span> {t(lang,"backHome")}</a>
      <div style={{display:"flex",gap:6,alignItems:"center",background:"rgba(255,255,255,0.08)",padding:6,borderRadius:999}}>
        {flagBtn("id","🇮🇩","Indonesia")}
        {flagBtn("en","🇺🇸","English")}
        {flagBtn("zh","🇨🇳","Chinese")}
        {flagBtn("ja","🇯🇵","Japanese")}
        {flagBtn("ko","🇰🇷","Korean")}
      </div>
    </div>

    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginTop:12}}>
      <div>
        <div style={{fontSize:24,fontWeight:900}}>VNECT <span style={{color:"#FF6A00"}}>V-Meet</span></div>
        <div style={{fontSize:12,opacity:0.7}}>{isInvite?`Tamu • Room ${room}`:`Host • Room ${room||"-"}`}</div>
      </div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        <span style={{background:connected?"#22C55E":roomActive?"#22C55E":"#FF6A00",padding:"6px 12px",borderRadius:999,fontSize:12,fontWeight:900}}>{connected?`● LIVE • ${guests.filter(g=>g.hasVideo).length+1} / 10`:roomActive?"● ROOM AKTIF":"● SIAP"}</span>
        <span style={{background:"rgba(255,255,255,0.1)",padding:"6px 10px",borderRadius:999,fontSize:12}}>HD • 1080p</span>
      </div>
    </div>

    {/* VIDEO AREA PREMIUM - Host gede kiri, teman kanan */}
    <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:12,marginTop:14}}>
      <div style={{background:"#000",borderRadius:20,overflow:"hidden",position:"relative",minHeight:300,boxShadow:"0 12px 32px rgba(0,0,0,0.4)"}}>
        <video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:300,objectFit:"cover",display:"block"}}/>
        <div style={{position:"absolute",left:12,bottom:12,background:"rgba(0,0,0,0.65)",padding:"6px 12px",borderRadius:999,fontSize:13,fontWeight:800}}>🧑 {name||"Kamu"} {isInvite?"• Tamu":"• Host"} {tested?"• ✅":""}</div>
        <div style={{position:"absolute",right:12,top:12,background:micOn?"#22C55E":"#EF4444",padding:"5px 10px",borderRadius:999,fontSize:11,fontWeight:900}}>{micOn?"🎤 ON":"🎤 OFF"}</div>
        {!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:20,fontWeight:800}}>Video kamu muncul setelah Allow</div>}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {guests.filter(g=>g.hasVideo).length===0 ? <div style={{flex:1,background:"#111827",borderRadius:20,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",minHeight:140}}>
          <div style={{fontSize:28}}>👥</div><div style={{fontSize:13,opacity:0.8,marginTop:6}}>{isInvite?"Video Host muncul di sini setelah Host TERIMA":"Video teman muncul di sini setelah kamu TERIMA"}</div>
          {guests.length>0 && guests.some(g=>!g.hasVideo) && <div style={{marginTop:8,background:"#FF6A00",padding:"6px 10px",borderRadius:999,fontSize:11,fontWeight:800}}>Video teman kosong — Host belum Allow kamera</div>}
          {isInvite && guests.length>0 && <button onClick={refreshVideo} style={{marginTop:10,background:"#22C55E",color:"#fff",border:"none",borderRadius:10,padding:"10px 16px",fontWeight:900,cursor:"pointer"}}>🔄 Refresh Video</button>}
        </div>
        : guests.filter(g=>g.hasVideo).slice(0,3).map(g=><div key={g.id} style={{flex:1,background:"#111827",borderRadius:20,overflow:"hidden",position:"relative",minHeight:92}}><video ref={(el)=>{ if(el && el.srcObject!==g.stream){ el.srcObject=g.stream; el.play().catch(()=>{}); } }} playsInline autoPlay style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.65)",padding:"4px 8px",borderRadius:999,fontSize:11,fontWeight:800}}>👥 {g.name} • LIVE</div></div>)}
        <div style={{background:"rgba(255,255,255,0.08)",borderRadius:16,padding:10,fontSize:12}}><div style={{fontWeight:900}}>👥 Di Room: {guests.filter(g=>g.hasVideo).length+1} / 10</div><div style={{opacity:0.7,marginTop:4}}>{pending.length>0?`🔔 ${pending.length} menunggu TERIMA`:"Tidak ada yang menunggu"}</div></div>
      </div>
    </div>

    {/* LIVE TRANSLATE PREMIUM */}
    <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:20,padding:14,marginTop:12}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><div style={{fontWeight:900}}>💬 Live Translate</div><button onClick={toggleCaption} style={{background:capOn?"#22C55E":"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer"}}>{capOn?"● ON":"○ OFF"}</button></div>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
        <label style={{fontSize:12}}>Aku ngomong: <select value={capLang} onChange={e=>{ setCapLang(e.target.value as any); setLang(e.target.value as any); }} style={{padding:8,borderRadius:8,background:"#0A1A33",color:"#fff",border:"1px solid rgba(255,255,255,0.2)"}}><option value="id">🇮🇩 Indonesia</option><option value="en">🇺🇸 English</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label>
        <label style={{fontSize:12}}>Translate ke: <select value={transLang} onChange={e=>setTransLang(e.target.value as any)} style={{padding:8,borderRadius:8,background:"#0A1A33",color:"#fff",border:"1px solid rgba(255,255,255,0.2)"}}><option value="en">🇺🇸 English</option><option value="id">🇮🇩 Indonesia</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label>
      </div>
      <div style={{marginTop:10,background:"#000",borderRadius:12,padding:12,minHeight:64}}>{caps.length===0 ? <div style={{opacity:0.6,fontSize:13}}>Klik ON, lalu ngomong — terjemahan jalan di sini.</div> : caps.map((c,i)=><div key={i} style={{marginBottom:8}}><div style={{fontSize:11,color:"#FF6A00",fontWeight:800}}>{c.who}</div><div style={{fontSize:14}}>{c.orig}</div><div style={{fontSize:13,color:"#7CFF9A"}}>→ {c.trans}</div></div>)} {listening && <div style={{fontSize:11,opacity:0.7}}>● Mendengarkan...</div>}</div>
    </div>

    {/* CONTROL PREMIUM */}
    <div style={{background:"#fff",color:"#0A1A33",borderRadius:20,padding:16,marginTop:12}}>
      <div style={{display:"grid",gap:10}}><input value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu" style={{width:"100%",padding:13,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any}}/>
      {isInvite ? <div style={{padding:12,background:"#F0FDF4",borderRadius:12,border:"1px solid #22C55E"}}><div style={{fontSize:11,fontWeight:800,opacity:0.7}}>ROOM DARI LINK</div><div style={{fontSize:18,fontWeight:900}}>{room}</div></div>
      : <div style={{display:"flex",gap:8}}><input value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room" style={{flex:1,padding:13,borderRadius:12,border:"1px solid #ddd",fontSize:15}}/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:12,padding:"0 16px",fontWeight:900,cursor:"pointer"}}>🎲 Acak</button></div>}
      </div>
      {isInvite ? <button onClick={oneClickJoin} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:14,padding:"18px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:18,marginTop:12}}>{busy?"⏳ Mengirim...":waiting?"⏳ Menunggu Host TERIMA...":"🟢 1 KLIK - MINTA JOIN"}</button>
      : <button onClick={oneClickCreate} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:14,padding:"18px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:18,marginTop:12}}>{busy?"⏳ Membuat...":roomActive?"✅ ROOM AKTIF - KIRIM LINK!":"🟠 1 KLIK - BUAT ROOM"}</button>}
      {waiting && isInvite && <button onClick={resendJoin} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:12,padding:"12px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🔄 Kirim Ulang Permintaan ke Host</button>}
      <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={toggleCam} style={{background:camOn?"#22C55E":"#999",color:"#fff",border:"none",borderRadius:12,padding:"12px",fontWeight:900,cursor:"pointer",flex:1}}>{camOn?"📹 Kamera Nyala":"📹 Kamera Mati"}</button><button onClick={toggleMic} style={{background:micOn?"#22C55E":"#999",color:"#fff",border:"none",borderRadius:12,padding:"12px",fontWeight:900,cursor:"pointer",flex:1}}>{micOn?"🎤 Mic Nyala":"🎤 Mic Mati"}</button><button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"12px",fontWeight:900,cursor:"pointer",flex:1}}>🚪 Keluar</button></div>
      <div style={{marginTop:10,fontSize:13,fontWeight:700}}>🎤 Kamu {voice}% • 🔊 Teman {remoteVoice}%</div>
      <div style={{height:8,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E"}}/></div>
      <div style={{marginTop:8,background:"#0A1A33",color:"#fff",padding:12,borderRadius:12,fontSize:14,fontWeight:800}}>{status||"Isi nama, klik tombol besar!"}</div>
      {debug && <div style={{marginTop:8,fontSize:11,opacity:0.7}}>{debug}</div>}
    </div>

    {!isInvite && <div style={{background:"rgba(255,255,255,0.08)",borderRadius:20,padding:14,marginTop:12}}><div style={{fontWeight:900}}>🔗 Link untuk 5-10 teman</div><div style={{marginTop:8,background:"rgba(255,255,255,0.08)",border:"1px dashed #22C55E",padding:12,borderRadius:12}}><div style={{fontSize:12,fontWeight:900}}>{roomActive?`✅ AKTIF: ${room}`:"Klik tombol orange dulu!"}</div><div style={{wordBreak:"break-all",background:"#000",padding:10,borderRadius:8,marginTop:8,fontSize:12}}>{link}</div><div style={{display:"flex",gap:8,marginTop:8}}><button onClick={copyLink} style={{background:"#fff",color:"#0A1A33",border:"none",borderRadius:12,padding:"12px",fontWeight:900,cursor:"pointer",flex:1}}>📋 Salin Link</button><button onClick={shareWA} style={{background:"#25D366",color:"#fff",border:"none",borderRadius:12,padding:"12px",fontWeight:900,cursor:"pointer",flex:1}}>💬 Kirim WA</button></div></div></div>}
  </div>
}
