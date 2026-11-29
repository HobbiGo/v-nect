"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
// V-Meet v18 SIMPLE PERSIS GAMBAR - 1 LAYAR SAJA - File: src/app/v-meet/page.tsx - paste total
// Atas: logo + LIVE + peserta + bendera. Tengah: video gede kiri + 3 kotak kanan (2 teman + Join Request). Bawah: 1 bar kontrol saja.

declare global { interface Window { Peer:any; webkitSpeechRecognition:any; SpeechRecognition:any; } }
type Guest = { id:string; name:string; conn:any; call:any; stream:MediaStream|null; hasVideo:boolean };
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
  const [status,setStatus]=useState("");
  const [peerReady,setPeerReady]=useState(false);
  const [busy,setBusy]=useState(false);
  const [waiting,setWaiting]=useState(false);
  const [pending,setPending]=useState<{id:string; name:string; conn:any; call?:any}[]>([]);
  const [guests,setGuests]=useState<Guest[]>([]);
  const [capOn,setCapOn]=useState(false);
  const [capLang,setCapLang]=useState<"id"|"en"|"zh"|"ja"|"ko">("id");
  const [transLang,setTransLang]=useState<"id"|"en"|"zh"|"ja"|"ko">("en");
  const [lastTrans,setLastTrans]=useState("");
  const [lastOrig,setLastOrig]=useState("");
  const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : "";

  useEffect(()=>{ try{ const u=new URL(window.location.href); const r=(u.searchParams.get("room")||"").replace(/[^A-Za-z0-9-]/g,"").toUpperCase(); if(r){ setRoom(r); setIsInvite(true); } const n=u.searchParams.get("name"); if(n) setName(n); }catch{} },[]);
  useEffect(()=>{ if(window.Peer){ setPeerReady(true); return; } const load=(src:string,next?:()=>void)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>setPeerReady(true); s.onerror=()=>{ if(next) next(); }; document.head.appendChild(s); }; load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")); },[]);
  async function translateText(text:string, from:string, to:string){ if(!text||from===to) return text; try{ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`); const j=await r.json(); return j?.responseData?.translatedText||text; }catch{ return text; } }
  function startCaption(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; if(recogRef.current){ try{ recogRef.current.stop(); }catch{} } const rec=new SR(); recogRef.current=rec; rec.lang=capLang==="id"?"id-ID":capLang==="en"?"en-US":capLang==="zh"?"zh-CN":capLang==="ja"?"ja-JP":"ko-KR"; rec.continuous=true; rec.interimResults=true; rec.onresult=async (e:any)=>{ let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ if(e.results[i].isFinal) txt+=e.results[i][0].transcript; } if(txt.trim()){ const tr=await translateText(txt.trim(),capLang,transLang); setLastOrig(txt.trim()); setLastTrans(tr); } }; try{ rec.start(); }catch{} }
  function toggleCaption(){ if(capOn){ setCapOn(false); try{ recogRef.current?.stop(); }catch{} } else { setCapOn(true); setTimeout(()=>startCaption(),100); } }
  async function doTestCamera(): Promise<MediaStream|null>{
    try{ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{} const s=await navigator.mediaDevices.getUserMedia({video:{width:1280,height:720},audio:true}); const v=s.getVideoTracks()[0]; const a=s.getAudioTracks()[0]; if(!v) throw new Error("no-video"); v.enabled=true; if(a) a.enabled=true; streamRef.current=s; setCamOn(true); setMicOn(true); if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); } setTested(true); return s; }catch{ setStatus("Klik 🔒 di atas → Allow Kamera + Mic → klik lagi!"); setBusy(false); return null; }
  }
  function handleRemoteStream(id:string, rs:MediaStream){
    const hasV = rs.getVideoTracks().length>0 && rs.getVideoTracks().some(tr=>tr.enabled && tr.readyState==="live");
    if(!hasV){ setStatus("Video teman kosong — suruh dia Allow Kamera!"); setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:false}:g)); return; }
    setGuests(prev=>prev.map(g=>g.id===id?{...g, stream:rs, hasVideo:true}:g)); setStatus("LIVE!");
  }
  function addPending(id:string, nm:string, conn:any, call?:any){
    setPending(prev=>{ if(prev.find(x=>x.id===id) || guests.find(g=>g.id===id)) return prev.map(x=>x.id===id?{...x, conn: conn||x.conn, call: call||(x as any).call}:x); try{ (navigator as any).vibrate?.([200,100,200]); }catch{} return [...prev, {id, name:nm||"Tamu", conn, call}]; });
    setStatus(`${nm} minta join! Klik Terima!`);
  }
  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current){ onOpen(); return; }
    const p=new window.Peer(myId,{debug:0}); peerRef.current=p;
    p.on("open",()=>{ onOpen(); });
    p.on("connection",(conn:any)=>{ conn.on("open",()=>{ try{ conn.send({type:"host-ready"}); }catch{} }); conn.on("data",(d:any)=>{ if(d?.type==="join-request"){ addPending(d.fromId, d.name, conn); try{ conn.send({type:"waiting"}); }catch{} } if(d?.type==="caption"){ setLastOrig(d.orig); setLastTrans(d.trans); } }); });
    p.on("call",(call:any)=>{ const fromId=call.peer; const nm=(call.metadata?.name)||"Tamu"; const already=guests.find(g=>g.id===fromId); if(already){ if(!streamRef.current) return; call.answer(streamRef.current); call.on("stream",(rs:MediaStream)=>handleRemoteStream(fromId, rs)); } else { addPending(fromId, nm, null, call); } });
    p.on("error",(e:any)=>{ if(String(e?.type)==="unavailable-id") setStatus("Room dipakai di tab lain! Tutup tab lama, klik Acak!"); else if(String(e?.type)==="peer-unavailable") setStatus("Host belum Buat Room!"); else setStatus(""+(e?.message||"Koneksi gagal.")); setBusy(false); setWaiting(false); });
  }
  async function oneClickCreate(){
    if(busy) return; if(!name.trim()){ setStatus("Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); const s=await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("Tunggu 2 detik, klik lagi."); setBusy(false); return; }
    const code=(room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"")||("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId="VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,""); setRoom(code);
    ensurePeer(peerId, ()=>{ setRoomActive(true); setStatus("ROOM AKTIF! Kirim link, tunggu Terima!"); setBusy(false); });
  }
  async function oneClickJoin(){
    if(busy) return; if(!name.trim()){ setStatus("Isi nama dulu!"); alert("Isi nama dulu!"); return; }
    setBusy(true); const s=await doTestCamera(); if(!s) return;
    if(!peerReady||!window.Peer){ setStatus("Tunggu 2 detik, klik lagi."); setBusy(false); return; }
    const myId="VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase(); myGuestIdRef.current=myId;
    ensurePeer(myId, ()=>{ sendJoinRequest(myId); });
  }
  function sendJoinRequest(myId:string){
    const hostId="VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    const conn=peerRef.current.connect(hostId); hostConnRef.current=conn;
    conn.on("open",()=>{ conn.send({type:"join-request", fromId: myId, name: name}); setWaiting(true); setStatus("Menunggu Host TERIMA..."); setBusy(false); });
    conn.on("data",(d:any)=>{ if(d?.type==="accepted"){ setWaiting(false); setStatus("Host Terima!"); const call=peerRef.current.call(hostId, streamRef.current, {metadata:{name: name}}); if(call){ call.on("stream",(rs:MediaStream)=>{ setGuests(prev=>{ if(prev.find(g=>g.id===hostId)) return prev; return [...prev, {id:hostId, name:"Host", conn, call, stream:null, hasVideo:false}]; }); setTimeout(()=>handleRemoteStream(hostId, rs),50); }); } } if(d?.type==="rejected"){ setWaiting(false); setStatus("Host Tolak."); setBusy(false); } });
    setTimeout(()=>{ try{ const call2=peerRef.current.call(hostId, streamRef.current, {metadata:{name: name}}); call2.on("error",()=>{}); }catch{} }, 800);
  }
  function acceptGuest(p:{id:string; name:string; conn:any; call?:any}){
    if(!tested || !streamRef.current){ setStatus("Kamera Host belum jalan! Klik Buat Room dulu!"); alert("Kamera kamu belum jalan!"); return; }
    setPending(prev=>prev.filter(x=>x.id!==p.id)); try{ p.conn?.send({type:"accepted"}); }catch{} setStatus(`${p.name} diterima!`);
    setGuests(prev=>{ if(prev.find(g=>g.id===p.id)) return prev; return [...prev, {id:p.id, name:p.name, conn:p.conn, call:(p as any).call||null, stream:null, hasVideo:false}]; });
    if((p as any).call){ const call=(p as any).call; try{ call.answer(streamRef.current); }catch{} call.on("stream",(rs:MediaStream)=>handleRemoteStream(p.id, rs)); }
  }
  function rejectGuest(p:{id:string; name:string; conn:any}){ setPending(prev=>prev.filter(x=>x.id!==p.id)); try{ p.conn?.send({type:"rejected"}); }catch{} setStatus(`${p.name} ditolak.`); }
  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){ if(!roomActive){ setStatus("Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } const msg=`Hai, join V-Meet aku ya! Klik LINK ini: ${link} - Isi nama, klik HIJAU, Allow, tunggu aku Terima. Room: ${room}`; window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank"); }
  function copyLink(){ if(!roomActive){ setStatus("Klik BUAT ROOM dulu!"); alert("Klik Buat Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("LINK TERSALIN!"); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); peerRef.current?.destroy(); peerRef.current=null; recogRef.current?.stop(); }catch{} setTested(false); setRoomActive(false); setGuests([]); setPending([]); setWaiting(false); setBusy(false); setStatus(""); }

  const flag = (code:"id"|"en"|"zh"|"ja"|"ko", emoji:string) => (
    <button key={code} onClick={()=>{ setLang(code); setCapLang(code); }} style={{background: lang===code ? "#FF6A00" : "transparent", border:"none", borderRadius:999, padding:"4px", fontSize:18, cursor:"pointer", lineHeight:1}}>{emoji}</button>
  );
  const liveCount = guests.filter(g=>g.hasVideo).length + 1;

  return <div style={{background:"#0A1A33",minHeight:"100vh",padding:12,fontFamily:"system-ui",color:"#fff",boxSizing:"border-box" as any}}>
    <div style={{maxWidth:1080,margin:"0 auto"}}>
      {/* TOP BAR - persis gambar */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:"10px 14px",flexWrap:"wrap"}}>
        <a href="/" style={{textDecoration:"none",color:"#fff",display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:28,fontWeight:900,color:"#FF6A00"}}>V</span><span><span style={{fontSize:18,fontWeight:900}}>VNECT</span><br/><span style={{fontSize:12,opacity:0.8}}>V-Meet <span style={{color:"#FF6A00"}}>by Voinnect</span></span></span></a>
        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
          <span style={{background:"#E11D48",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:900}}>● LIVE</span>
          <span style={{fontSize:12}}>👥 {liveCount} of 10 participants</span>
          <span style={{display:"flex",gap:2}}>{flag("id","🇮🇩")}{flag("en","🇺🇸")}{flag("zh","🇨🇳")}{flag("ja","🇯🇵")}{flag("ko","🇰🇷")}</span>
          <a href="/" style={{color:"#fff",textDecoration:"none",fontSize:16}}>✕</a>
        </div>
      </div>

      {/* NAMA + ROOM - 1 baris kecil saja, hilang setelah LIVE */}
      {!tested && <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu" style={{flex:1,minWidth:140,padding:12,borderRadius:12,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:14}}/>
        {isInvite ? <div style={{padding:12,background:"rgba(34,197,94,0.2)",borderRadius:12,fontSize:14,fontWeight:800}}>Room: {room}</div>
        : <div style={{display:"flex",gap:8,flex:1,minWidth:200}}><input value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room" style={{flex:1,padding:12,borderRadius:12,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:14}}/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"none",borderRadius:12,padding:"0 14px",fontWeight:800,cursor:"pointer"}}>🎲</button></div>}
      </div>}
      {waiting && <div style={{marginTop:10,background:"#FF6A00",padding:10,borderRadius:12,textAlign:"center",fontWeight:800,fontSize:14}}>⏳ Menunggu Host TERIMA... jangan tutup!</div>}
      {status && <div style={{marginTop:10,fontSize:13,opacity:0.9}}>{status}</div>}

      {/* TENGAH - persis gambar: kiri gede, kanan 3 kotak */}
      <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:12,marginTop:12}}>
        <div style={{background:"#000",borderRadius:20,overflow:"hidden",position:"relative",minHeight:320}}>
          <video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:320,objectFit:"cover",display:"block"}}/>
          <div style={{position:"absolute",left:12,bottom:12,background:"rgba(0,0,0,0.6)",padding:"8px 14px",borderRadius:999,fontSize:13,fontWeight:800}}>👑 {name||"Kamu"} • {isInvite?"Tamu":"Host"}</div>
          <div style={{position:"absolute",right:12,bottom:12,background:"rgba(0,0,0,0.6)",padding:"5px 10px",borderRadius:999,fontSize:11}}>● HD • 1080p</div>
          {!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:20,fontWeight:800}}>Video kamu muncul setelah Allow</div>}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {/* Kotak 1 & 2: teman yang sudah LIVE */}
          {guests.filter(g=>g.hasVideo).slice(0,2).map(g=><div key={g.id} style={{flex:1,background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:100}}><video ref={(el)=>{ if(el && el.srcObject!==g.stream){ el.srcObject=g.stream; el.play().catch(()=>{}); } }} playsInline autoPlay style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/><div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",padding:"4px 8px",borderRadius:999,fontSize:11,fontWeight:800}}>👤 {g.name}</div></div>)}
          {guests.filter(g=>g.hasVideo).length===0 && <div style={{flex:1,background:"rgba(255,255,255,0.08)",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:12,fontSize:12,opacity:0.8,minHeight:100}}>Video teman muncul di sini<br/>setelah kamu TERIMA</div>}
          {guests.filter(g=>g.hasVideo).length===1 && <div style={{flex:1,background:"rgba(255,255,255,0.08)",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:12,fontSize:12,opacity:0.8,minHeight:100}}>Teman ke-2 muncul di sini</div>}
          {/* Kotak 3: Join Request - persis gambar */}
          <div style={{flex:1,background:"rgba(255,255,255,0.08)",borderRadius:16,padding:12,minHeight:100}}>
            {pending.length>0 ? <div><div style={{fontSize:12,fontWeight:900}}>Join Request</div><div style={{fontSize:12,opacity:0.85,marginTop:4}}>{pending[0].name} is requesting to join</div><div style={{display:"flex",gap:8,marginTop:8}}><button onClick={()=>acceptGuest(pending[0])} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontSize:12,fontWeight:900,cursor:"pointer"}}>✅ Terima</button><button onClick={()=>rejectGuest(pending[0])} style={{background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontSize:12,fontWeight:800,cursor:"pointer"}}>✕ Tolak</button></div></div>
            : <div style={{fontSize:12,opacity:0.7}}>Join Request<br/><span style={{opacity:0.6}}>Belum ada yang minta join</span></div>}
          </div>
        </div>
      </div>

      {/* BAWAH - 1 BAR SAJA persis gambar */}
      <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:10,marginTop:12,flexWrap:"wrap"}}>
        {isInvite
          ? <button onClick={oneClickJoin} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:999,padding:"10px 16px",fontWeight:900,cursor:"pointer",fontSize:14}}>{busy?"⏳...":waiting?"⏳ Menunggu...":"🟢 Minta Join"}</button>
          : <button onClick={oneClickCreate} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"10px 16px",fontWeight:900,cursor:"pointer",fontSize:14}}>{busy?"⏳...":roomActive?"✅ Room Aktif":"➕ Create Room"}</button>}
        <button onClick={toggleCam} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer",fontSize:12}}>{camOn?"📹 Camera On":"📹 Camera Off"}</button>
        <button onClick={toggleMic} style={{background:"#22C55E",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer",fontSize:12}}>{micOn?"🎤 Mic On":"🎤 Mic Off"}</button>
        <button onClick={toggleCaption} style={{background:capOn?"#22C55E":"rgba(255,255,255,0.15)",color:"#fff",border:"none",borderRadius:12,padding:"8px 12px",fontWeight:800,cursor:"pointer",fontSize:12,flex:1,minWidth:180,textAlign:"left"}}>Live Translate • {capLang.toUpperCase()} → {transLang.toUpperCase()}:<br/><span style={{fontWeight:400,fontSize:11}}>{capOn ? (lastOrig ? `${lastOrig} → ${lastTrans}` : "● Mendengarkan...") : "Klik untuk ON"}</span></button>
        <button onClick={shareWA} style={{background:"#25D366",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer",fontSize:12}}>💬 Share link WA</button>
        <button onClick={copyLink} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer",fontSize:12}}>📋 Copy Link</button>
      </div>
      {/* Pilih bahasa translate - kecil saja di bawah, tidak bikin kolom baru */}
      <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap",fontSize:12,opacity:0.9}}>
        <label>Aku ngomong: <select value={capLang} onChange={e=>{ setCapLang(e.target.value as any); setLang(e.target.value as any); }} style={{padding:6,borderRadius:8,background:"#0A1A33",color:"#fff",border:"1px solid rgba(255,255,255,0.2)"}}><option value="id">🇮🇩 Indonesia</option><option value="en">🇺🇸 English</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label>
        <label>Translate ke: <select value={transLang} onChange={e=>setTransLang(e.target.value as any)} style={{padding:6,borderRadius:8,background:"#0A1A33",color:"#fff",border:"1px solid rgba(255,255,255,0.2)"}}><option value="en">🇺🇸 English</option><option value="id">🇮🇩 Indonesia</option><option value="zh">🇨🇳 Chinese</option><option value="ja">🇯🇵 Japanese</option><option value="ko">🇰🇷 Korean</option></select></label>
        <button onClick={leave} style={{marginLeft:"auto",background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,0.3)",borderRadius:999,padding:"6px 14px",cursor:"pointer",fontSize:12}}>🚪 Keluar</button>
      </div>
    </div>
  </div>
}
