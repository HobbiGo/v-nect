"use client";
import { useState, useRef, useEffect } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// V-MEET REAL VIDEO - Host buat Room, Guest join pakai Kode yang sama. Video REAL via Jitsi (HTTPS, kamera+mic).
// Cara pakai: Host isi Nama + buat ID Room -> Share kode ke Guest -> Guest pilih Guest, isi Kode yang sama -> Join -> Video nyala.
function MeetInner(){
  const { lang } = useLang();
  const [mode,setMode] = useState<"Host"|"Guest">("Host");
  const [name,setName] = useState("Johan Wijay");
  const [room,setRoom] = useState("VN-88492");
  const [joined,setJoined] = useState(false);
  const [camOn,setCamOn] = useState(true);
  const [micOn,setMicOn] = useState(true);
  const [err,setErr] = useState("");
  const localRef = useRef<HTMLVideoElement>(null);
  const [localOk,setLocalOk] = useState(false);
  const startLocal = async ()=>{
    try{
      const s = await navigator.mediaDevices.getUserMedia({ video:true, audio:false });
      if(localRef.current){ localRef.current.srcObject = s; setLocalOk(true); setErr(""); }
    }catch(e:any){ setErr("❌ Kamera belum diizinkan — klik Allow / Izinkan di atas browser, lalu klik Test Kamera lagi. Video real butuh HTTPS + izin kamera."); }
  };
  useEffect(()=>{ startLocal(); },[]);
  const join = ()=>{
    if(!room.trim()){ setErr("❌ Isi Kode Room dulu"); return; }
    if(!name.trim()){ setErr("❌ Isi Nama dulu"); return; }
    setErr(""); setJoined(true);
  };
  const leave = ()=>{ setJoined(false); };
  const roomId = "VNECT-"+room.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
  const jitsiUrl = `https://meet.jit.si/${roomId}#config.disableDeepLinking=true&config.prejoinPageEnabled=false&config.disableInviteFunctions=true&interfaceConfig.SHOW_JITSI_WATERMARK=false&interfaceConfig.SHOW_WATERMARK_FOR_GUESTS=false&userInfo.displayName=${encodeURIComponent(name)}`;
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1120,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}><div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>MEET • REAL VIDEO</span></div><div style={{display:"flex",gap:8,alignItems:"center"}}><LangFlags /><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a></div></div></div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        {!joined ? (
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <div style={{flex:1,minWidth:300,background:"#fff",borderRadius:22,padding:20,boxShadow:"0 8px 24px rgba(0,0,0,0.07)"}}>
              <div style={{display:"flex",background:"#f6f7fb",borderRadius:999,padding:4}}><button onClick={()=>setMode("Host")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="Host"?"#0A1A33":"transparent",color:mode==="Host"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>👑 Host — Buat Room</button><button onClick={()=>setMode("Guest")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="Guest"?"#FF6A00":"transparent",color:mode==="Guest"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>👤 Guest — Join</button></div>
              <label style={{display:"block",marginTop:16,fontWeight:700,fontSize:13}}>Nama Kamu</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Johan Wijay" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
              <label style={{display:"block",marginTop:12,fontWeight:700,fontSize:13}}>{mode==="Host"?"Buat Kode Room (kasih ke Guest)":"Kode Room dari Host"}</label><div style={{display:"flex",gap:8,marginTop:6}}><input value={room} onChange={e=>setRoom(e.target.value)} placeholder="Contoh: VN-88492" style={{flex:1,padding:"12px",borderRadius:12,border:"1px solid #ddd"}} /><button onClick={()=>setRoom("VN-"+Math.floor(10000+Math.random()*89999))} style={{padding:"12px 14px",borderRadius:12,border:"1px solid #ddd",background:"#fff",cursor:"pointer",fontWeight:700}}>🎲 Acak</button></div>
              <div style={{background:"#FFF7ED",borderRadius:14,padding:12,marginTop:12,fontSize:13,lineHeight:1.6}}><b>{mode==="Host"?"Host:":"Guest:"}</b> {mode==="Host"?`Buat kode ${room}, share ke Guest, Guest isi kode yang sama, kalian ketemu di room yang sama.`:`Isi kode dari Host (${room}), klik Join, langsung ketemu Host di video yang sama.`}<br/>Room ID: <b>{roomId}</b></div>
              {err && <div style={{marginTop:12,padding:"12px",borderRadius:12,background:"#FDECEC",fontSize:13}}>{err}</div>}
              <button onClick={join} style={{width:"100%",marginTop:14,padding:"13px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",fontSize:15}}>{mode==="Host"?"🎥 Buat Room & Mulai Video →":"🎥 Join Video →"}</button>
              <div style={{fontSize:12,color:"#888",textAlign:"center",marginTop:10}}>Video real butuh HTTPS (Vercel udah HTTPS) + klik Allow kamera/mic di browser.</div>
            </div>
            <div style={{flex:1,minWidth:300,background:"#0A1A33",borderRadius:22,padding:16,color:"#fff"}}>
              <b>📹 Test Kamera Kamu (sebelum Join)</b><div style={{fontSize:12,opacity:0.8,marginTop:4}}>{localOk?"✅ Kamera nyala — siap Join": "Klik Test Kamera, izinkan kamera di browser"}</div>
              <video ref={localRef} autoPlay playsInline muted style={{width:"100%",height:260,objectFit:"cover",borderRadius:16,background:"#000",marginTop:12}} />
              <button onClick={startLocal} style={{width:"100%",marginTop:12,padding:"12px",borderRadius:999,border:"none",background:"#fff",color:"#0A1A33",fontWeight:800,cursor:"pointer"}}>📹 Test Kamera</button>
              <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>setCamOn(!camOn)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:camOn?"#FF6A00":"#333",color:"#fff",fontWeight:700,cursor:"pointer"}}>{camOn?"📹 Kamera ON":"📹 Kamera OFF"}</button><button onClick={()=>setMicOn(!micOn)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:micOn?"#FF6A00":"#333",color:"#fff",fontWeight:700,cursor:"pointer"}}>{micOn?"🎤 Mic ON":"🎤 Mic OFF"}</button></div>
            </div>
          </div>
        ) : (
          <div style={{background:"#fff",borderRadius:22,overflow:"hidden",boxShadow:"0 8px 24px rgba(0,0,0,0.07)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 16px",flexWrap:"wrap",gap:8}}><div><b>🔴 LIVE — {roomId}</b><div style={{fontSize:12,color:"#666"}}>{name} • {mode} • Share kode <b>{room}</b> ke lawan bicara, suruh dia Join pakai kode yang sama</div></div><button onClick={leave} style={{padding:"10px 16px",borderRadius:999,border:"none",background:"#E00",color:"#fff",fontWeight:800,cursor:"pointer"}}>📞 Keluar</button></div>
            <iframe src={jitsiUrl} allow="camera; microphone; fullscreen; display-capture; autoplay" style={{width:"100%",height:"70vh",border:"none",background:"#000"}} title="VNECT Meet Real Video" />
            <div style={{padding:"12px 16px",fontSize:12,color:"#666"}}>Kalau video orang lain belum muncul, suruh dia buka link yang sama + isi kode <b>{room}</b> + klik Allow kamera/mic. Kalian harus di Room ID yang sama persis: <b>{roomId}</b></div>
          </div>
        )}
      </div>
    </div>
  );
}
export default function MeetPage(){ return (<LangProvider><MeetInner /></LangProvider>); }
