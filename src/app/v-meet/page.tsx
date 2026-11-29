"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet v8 FIX KLIK - Tombol tidak bisa salah pencet, status HITAM BESAR, Link selalu kelihatan
// File: src/app/v-meet/page.tsx - paste total
declare global { interface Window { Peer:any; } }
export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const callRef = useRef<any>(null);
  const [name,setName]=useState("");
  const [room,setRoom]=useState("");
  const [mode,setMode]=useState<"host"|"guest">("host");
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [connected,setConnected]=useState(false);
  const [peerReady,setPeerReady]=useState(false);
  const [autoJoin,setAutoJoin]=useState(false);
  const L = (id:string,en:string,zh:string,ja:string,ko:string)=> lang==="id"?id:lang==="zh"?zh:lang==="ja"?ja:lang==="ko"?ko:en;
  const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : "";

  useEffect(()=>{
    try{
      const u = new URL(window.location.href);
      const r = (u.searchParams.get("room")||"").replace(/[^A-Za-z0-9-]/g,"").toUpperCase();
      if(r){ setRoom(r); setMode("guest"); setAutoJoin(true); }
      const n = u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);

  // Load PeerJS: coba jsdelivr dulu, kalau gagal coba unpkg
  useEffect(()=>{
    if(window.Peer){ setPeerReady(true); return; }
    const load = (src:string, next?:()=>void)=>{
      const s=document.createElement("script"); s.src=src;
      s.onload=()=>setPeerReady(true);
      s.onerror=()=>{ if(next) next(); else setStatus("❌ PeerJS gagal load - cek internet, refresh."); };
      document.head.appendChild(s);
    };
    load("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", ()=> load("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"));
  },[]);

  useEffect(()=>{
    if(!tested || !streamRef.current) return;
    let ctx:any=null; let iv:any=null;
    try{
      ctx = new (window.AudioContext||(window as any).webkitAudioContext)();
      const src = ctx.createMediaStreamSource(streamRef.current);
      const an = ctx.createAnalyser(); an.fftSize=256; src.connect(an);
      const d = new Uint8Array(an.frequencyBinCount);
      iv = setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100, Math.round(sum/d.length))); },150);
    }catch{}
    return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} };
  },[tested]);

  async function testCamera(){
    try{
      setStatus("⏳ Meminta izin kamera... klik Allow / Izinkan di atas!");
      try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{}
      const s = await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:true});
      streamRef.current=s; setCamOn(true); setMicOn(true);
      s.getVideoTracks().forEach(t=>t.enabled=true); s.getAudioTracks().forEach(t=>t.enabled=true);
      if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); }
      setTested(true);
      setStatus("✅ KAMERA + MIC OK! Sekarang tombol ORANGE / HIJAU di bawah sudah bisa diklik!");
      if(autoJoin && room) setTimeout(()=>joinAsGuestAuto(s), 800);
    }catch{
      setStatus("❌ GAGAL: Klik ikon 🔒 di atas → Allow Kamera + Mic → Refresh → Tes lagi. Harus HTTPS / Vercel, jangan buka file lokal.");
    }
  }
  function attachCall(call:any){
    callRef.current=call;
    call.on("stream",(rs:MediaStream)=>{
      if(remoteRef.current){ remoteRef.current.srcObject=rs; remoteRef.current.play().catch(()=>{}); }
      setConnected(true); setStatus("🟢 LIVE! Video teman sudah muncul!");
    });
    call.on("close",()=>{ setConnected(false); setStatus("Teman keluar."); });
    call.on("error",()=>{ setStatus("❌ Koneksi putus, klik Gabung lagi."); });
  }
  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current && peerRef.current.id===myId){ onOpen(); return; }
    try{ peerRef.current?.destroy(); }catch{}
    const p = new window.Peer(myId, {debug:0});
    peerRef.current=p;
    p.on("open",()=>{ onOpen(); });
    p.on("call",(call:any)=>{ if(streamRef.current){ call.answer(streamRef.current); attachCall(call); } });
    p.on("error",(e:any)=>{
      if(String(e?.type)==="unavailable-id") setStatus("❌ Room sudah dipakai orang lain! Klik Acak untuk ganti Room, lalu Buat Room lagi.");
      else if(String(e?.type)==="peer-unavailable") setStatus("❌ Host belum Buat Room / belum online! Suruh Host klik Buat Room dulu, baru kamu Gabung.");
      else setStatus("❌ "+(e?.message||"Koneksi gagal, coba lagi."));
    });
  }
  async function createRoom(){
    if(!tested){ setStatus("⚠️ KLIK TES KAMERA DULU! Tombol Buat Room terkunci sampai video kamu muncul."); alert("Klik Tes Kamera dulu!"); return; }
    if(!peerReady || !window.Peer){ setStatus("⏳ Tunggu PeerJS loading 2 detik, lalu klik Buat Room lagi."); return; }
    const code = (room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"") || ("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId = "VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code);
    ensurePeer(peerId, ()=>{ setStatus("✅ ROOM AKTIF! Sekarang kirim LINK di bawah ke teman lewat WA. Jangan kirim screenshot, kirim LINK teks!"); });
  }
  async function joinAsGuestAuto(stream?:MediaStream){
    if(!room) return;
    const peerId = "VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    const myId = "VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase();
    ensurePeer(myId, ()=>{
      const s = stream || streamRef.current;
      if(!s){ setStatus("⚠️ KLIK TES KAMERA DULU!"); return; }
      setStatus("⏳ Menyambung ke Host...");
      const call = peerRef.current.call(peerId, s);
      if(call) attachCall(call); else setStatus("❌ Host belum online. Suruh Host Buat Room dulu.");
    });
  }
  function joinAsGuest(){
    if(!tested){ setStatus("⚠️ KLIK TES KAMERA DULU! Tombol Gabung terkunci sampai video kamu muncul."); alert("Klik Tes Kamera dulu!"); return; }
    if(!peerReady){ setStatus("⏳ Tunggu PeerJS loading 2 detik, lalu klik Gabung lagi."); return; }
    joinAsGuestAuto();
  }
  function toggleCam(){ if(!streamRef.current){ setStatus("⚠️ Klik Tes Kamera dulu!"); return; } const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current){ setStatus("⚠️ Klik Tes Kamera dulu!"); return; } const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function shareWA(){
    if(!room){ setStatus("⚠️ Isi Room dulu, lalu Buat Room, baru Share!"); return; }
    const msg = `Hai, join V-Meet aku ya! Klik LINK ini (jangan screenshot): ${link} - Buka link, isi nama, Tes Kamera (klik Allow), langsung LIVE. Room: ${room}`;
    window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank");
  }
  function copyLink(){ if(!room){ setStatus("⚠️ Isi Room dulu!"); return; } try{ navigator.clipboard.writeText(link); setStatus("✅ LINK TERSALIN! Paste ke WA, kirim ke teman."); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); callRef.current?.close(); peerRef.current?.destroy(); }catch{} setConnected(false); setTested(false); setStatus(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"14px",fontWeight:900,cursor:"pointer",width:"100%",fontSize:16};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33"};
  const btnDisabled:React.CSSProperties={...btn,background:"#ccc",color:"#666",cursor:"not-allowed"};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span></div>
      <div style={{opacity:0.85,fontSize:13,marginTop:4}}>{t(lang,"meetTitle")}</div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":tested?"#FF6A00":"#666",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?"🟢 LIVE":tested?"🟡 SIAP - TOMBOL BAWAH SUDAH BISA DIKLIK":"🔴 BELUM TES - TOMBOL BAWAH TERKUNCI"}{!peerReady?" • ⏳ Loading Peer...":""}</div>
      {autoJoin && <div style={{marginTop:8,background:"#FF6A00",padding:"10px",borderRadius:10,fontSize:13,fontWeight:800}}>👋 Kamu diundang ke Room: {room} — isi nama, Tes Kamera, otomatis nyambung.</div>}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:220}}>
        <video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:220,objectFit:"cover",display:"block",background:"#000"}}/>
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu / You"}{tested?" • ✅":""}</div>
        {!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:14,padding:16,textAlign:"center",fontWeight:800}}>⬇️ KLIK TES KAMERA DI BAWAH</div>}
      </div>
      <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:220}}>
        <video ref={remoteRef} playsInline autoPlay style={{width:"100%",height:220,objectFit:"cover",display:"block",background:"#111"}}/>
        {!connected && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}>Video teman muncul di sini setelah nyambung</div>}
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 Teman{connected?" • 🟢 LIVE":""}</div>
      </div>
    </div>

    {/* LANGKAH 1 - PALING PENTING */}
    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12,border: tested?"2px solid #22C55E":"3px solid #FF0000"}}>
      <div style={{fontWeight:900,fontSize:16,color: tested?"#22C55E":"#FF0000"}}>{tested?"✅ LANGKAH 1 SELESAI - Lanjut ke Langkah 2 di bawah":"🔴 LANGKAH 1 - WAJIB DULU: KLIK TES KAMERA"}</div>
      <button onClick={testCamera} style={{...btn,background:"#0A1A33",marginTop:10,padding:"16px",fontSize:18,animation: tested?"none":"pulse 1s infinite"}}>📷 {tested?"TES LAGI / RETEST": "1️⃣ KLIK SINI - TES KAMERA"}</button>
      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1}}>{camOn?"Kamera Nyala":"Kamera Mati"}</button>
        <button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1}}>{micOn?"Mic Nyala":"Mic Mati"}</button>
      </div>
      <div style={{marginTop:10,fontSize:14,fontWeight:700,color:"#000"}}>Suara Masuk — {tested?`${voice}%`:"0% (belum tes)"}</div>
      <div style={{height:12,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E"}}/></div>
      {/* STATUS HITAM BESAR - BIAR KE BACA */}
      <div style={{marginTop:10,background:"#000",color:"#fff",padding:14,borderRadius:12,fontSize:15,fontWeight:800,lineHeight:1.5,minHeight:50}}>{status||"Belum Tes - Klik Tes Kamera di atas!"}</div>
      <button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"10px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🚪 Keluar</button>
    </div>

    {/* LANGKAH 2 */}
    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12,opacity: tested?1:0.6}}>
      <div style={{fontWeight:900,fontSize:16}}>LANGKAH 2 - {mode==="host"?"BUAT ROOM":"GABUNG"}</div>
      {!tested && <div style={{background:"#FF0000",color:"#fff",padding:10,borderRadius:10,marginTop:8,fontWeight:800,fontSize:13}}>⚠️ Tombol di bawah TERKUNCI sampai Langkah 1 selesai!</div>}
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button onClick={()=>setMode("host")} style={{...btn,background:mode==="host"?"#FF6A00":"#eee",color:mode==="host"?"#fff":"#333"}}>Host — Buat Room</button>
        <button onClick={()=>setMode("guest")} style={{...btn,background:mode==="guest"?"#FF6A00":"#eee",color:mode==="guest"?"#fff":"#333"}}>Guest — Gabung</button>
      </div>
      <div style={{marginTop:12,display:"grid",gap:10}}>
        <input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder="Nama Kamu (misal: Metya)"/>
        <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder="Kode Room (misal: VNECT-U6SGR)"/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 Acak</button></div>
      </div>
      {mode==="host" ? <>
        <button onClick={createRoom} style={tested?btn:btnDisabled}>🚀 2️⃣ BUAT ROOM — Room Jadi Aktif</button>
        {!tested && <div style={{fontSize:12,color:"#FF0000",fontWeight:700,marginTop:6}}>↑ Tombol ini belum bisa diklik sebelum Tes Kamera!</div>}
        {/* LINK SELALU KELIHATAN - JANGAN KIRIM SCREENSHOT */}
        <div style={{marginTop:12,background:"#F0FDF4",border:"2px dashed #22C55E",padding:12,borderRadius:12}}>
          <div style={{fontWeight:900,fontSize:13}}>🔗 LINK KAMU (kirim yang ini, BUKAN screenshot!):</div>
          <div style={{wordBreak:"break-all",background:"#fff",padding:10,borderRadius:8,marginTop:8,fontSize:13,fontWeight:700}}>{link}</div>
          <div style={{display:"flex",gap:8,marginTop:8}}><button onClick={copyLink} style={{...btn2,flex:1}}>📋 Salin Link</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 Kirim WA ke Teman</button></div>
        </div>
      </> : <>
        <button onClick={joinAsGuest} style={tested?{...btn,background:"#22C55E"}:btnDisabled}>➡️ 2️⃣ GABUNG PERTEMUAN</button>
        {!tested && <div style={{fontSize:12,color:"#FF0000",fontWeight:700,marginTop:6}}>↑ Tombol ini belum bisa diklik sebelum Tes Kamera!</div>}
        <div style={{fontSize:12,marginTop:8,background:"#FFF7ED",padding:10,borderRadius:10}}>Kalau kamu buka dari link undangan, Gabung otomatis jalan setelah Tes Kamera.</div>
      </>}
    </div>

    <div style={{background:"#0A1A33",color:"#fff",borderRadius:16,padding:14,marginTop:12,fontSize:13,lineHeight:1.6}}>
      <b style={{color:"#FF6A00"}}>📖 Cara Pakai — 3 Langkah</b><br/><br/>
      1. HOST: isi nama + Room, Tes Kamera (Allow), klik Buat Room, klik Kirim WA.<br/><br/>
      2. TEMAN: klik LINK teks dari WA (bukan gambar screenshot), isi nama, Tes Kamera (Allow) — langsung LIVE.<br/><br/>
      3. Kalau gagal: Host harus Buat Room DULU baru teman Gabung. Jangan refresh Host pas teman mau masuk.
    </div>
  </div>
}
