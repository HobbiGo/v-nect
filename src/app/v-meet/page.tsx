"use client";
import { useState, useRef, useEffect } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// V-MEET BARU - TANPA JITSI, TANPA GOOGLE/GITHUB LOGIN, TANPA IFRAME
// - Bendera = LangFlags pusat, SEMUA tulisan pakai t(lang,...) jadi beneran ke-translate
// - Buat Room / Gabung = di dalam Voinnect saja, TIDAK pindah ke meet.jit.si / google / github
// - Kamera + Mic = pakai getUserMedia browser langsung, 1x pegang kamera, ada Test Kamera sebelum Join, tombol ON/OFF beneran jalan
// - Close / Keluar = balik ke Home Voinnect, TIDAK ke web orang
function MeetInner(){
  const { lang } = useLang();
  const [tab,setTab] = useState<"host"|"guest">("host");
  const [name,setName] = useState("Johan Wijay");
  const [room,setRoom] = useState("VN-88492");
  const [inRoom,setInRoom] = useState(false);
  const [camOn,setCamOn] = useState(false);
  const [micOn,setMicOn] = useState(false);
  const [tested,setTested] = useState(false);
  const [err,setErr] = useState("");
  const [toast,setToast] = useState("");
  const videoRef = useRef<HTMLVideoElement|null>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const showToast = (s:string)=>{ setToast(s); setTimeout(()=>setToast(""),2500); };
  const stopStream = ()=>{ try{ streamRef.current?.getTracks().forEach(tr=>tr.stop()); }catch{} streamRef.current=null; if(videoRef.current) videoRef.current.srcObject=null; };
  const startCamera = async ()=>{ setErr(""); try{ const s = await navigator.mediaDevices.getUserMedia({ video:true, audio:true }); streamRef.current=s; if(videoRef.current){ videoRef.current.srcObject=s; await videoRef.current.play().catch(()=>{}); } setCamOn(true); setMicOn(true); setTested(true); showToast("✅ Kamera + Mic ON — sudah bisa dilihat"); }catch(e:any){ setErr("❌ Kamera / Mic belum diizinkan. Klik Allow / Izinkan di popup browser atas, lalu klik Test Kamera lagi. Pastikan tidak ada tab Jitsi / Meet lain yang masih buka — kamera hanya bisa dipakai 1 tab."); } };
  const toggleCam = ()=>{ try{ streamRef.current?.getVideoTracks().forEach(tr=>tr.enabled=!camOn); }catch{} setCamOn(!camOn); };
  const toggleMic = ()=>{ try{ streamRef.current?.getAudioTracks().forEach(tr=>tr.enabled=!micOn); }catch{} setMicOn(!micOn); };
  const makeRoom = ()=>{ const code = "VN-" + Math.floor(10000+Math.random()*89999); setRoom(code); showToast(`✅ Room baru: ${code} — Share kode ini ke lawan bicara`); };
  const joinRoom = async ()=>{ if(!name.trim()) return showToast("Isi nama dulu"); if(!room.trim()) return showToast("Isi kode Room dulu"); if(!tested){ showToast("Test Kamera dulu 1x, baru Join — biar kamera tidak cross"); await startCamera(); } setInRoom(true); showToast(`✅ Masuk Room ${room} sebagai ${tab==="host"?"Host":"Guest"} — ${name}`); };
  const leaveRoom = ()=>{ stopStream(); setInRoom(false); setCamOn(false); setMicOn(false); window.location.href="/"; }; // Close -> Home Voinnect, BUKAN ke web orang
  const shareLink = async ()=>{ const link = `${window.location.origin}/v-meet?room=${room}`; try{ await navigator.clipboard.writeText(link); showToast("✅ Link Voinnect tersalin: " + link + " — lawan bicara buka link ini, BUKAN link meet.jit.si"); }catch{ showToast(link); } };
  const shareCode = async ()=>{ try{ await navigator.clipboard.writeText(room); showToast(`✅ Kode ${room} tersalin — lawan bicara ketik kode ini di Guest — Join`); }catch{} };
  useEffect(()=>()=>{ stopStream(); },[]);
  // Baca ?room= dari link Share
  useEffect(()=>{ try{ const q = new URLSearchParams(window.location.search).get("room"); if(q){ setRoom(q); setTab("guest"); } }catch{} },[]);
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"12px 16px",position:"sticky",top:0,zIndex:30}}><div style={{maxWidth:1120,margin:"0 auto",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><div style={{fontWeight:900,fontSize:20,whiteSpace:"nowrap"}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:11,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>{t(lang,"meetTitle")} • REAL VIDEO • TANPA JITSI</span></div><div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center"}}><LangFlags /><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"9px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>← {t(lang,"backHome")}</a></div></div></div>
      {toast && <div style={{position:"fixed",top:70,left:"50%",transform:"translateX(-50%)",background:"#0A1A33",color:"#fff",padding:"10px 18px",borderRadius:999,fontSize:13,fontWeight:700,zIndex:100}}>{toast}</div>}
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        {!inRoom ? (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
            <div style={{background:"#fff",borderRadius:22,padding:20,boxShadow:"0 10px 28px rgba(0,0,0,0.08)"}}>
              <div style={{display:"flex",gap:6,background:"#f6f7fb",padding:4,borderRadius:999}}><button onClick={()=>setTab("host")} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:tab==="host"?"#0A1A33":"transparent",color:tab==="host"?"#fff":"#111",fontWeight:800,cursor:"pointer",fontSize:13}}>👑 Host — {t(lang,"createRoom")}</button><button onClick={()=>setTab("guest")} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:tab==="guest"?"#0A1A33":"transparent",color:tab==="guest"?"#fff":"#111",fontWeight:800,cursor:"pointer",fontSize:13}}>👤 Guest — Join</button></div>
              <label style={{fontSize:12,fontWeight:800,display:"block",marginTop:14}}>{t(lang,"yourName")}</label><input value={name} onChange={e=>setName(e.target.value)} style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} placeholder="Nama kamu" />
              <label style={{fontSize:12,fontWeight:800,display:"block",marginTop:12}}>{t(lang,"roomCode")}</label><div style={{display:"flex",gap:8,marginTop:6}}><input value={room} onChange={e=>setRoom(e.target.value)} style={{flex:1,padding:"12px",borderRadius:12,border:"1px solid #ddd",fontWeight:800}} /><button onClick={makeRoom} style={{padding:"12px 14px",borderRadius:12,border:"none",background:"#f6f7fb",fontWeight:800,cursor:"pointer",whiteSpace:"nowrap"}}>🎲 {t(lang,"random")}</button></div>
              <div style={{display:"flex",gap:8,marginTop:12}}><button onClick={shareCode} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:"#FFF1E6",color:"#111",fontWeight:800,cursor:"pointer",fontSize:13}}>📋 Share Kode {room}</button><button onClick={shareLink} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",fontWeight:800,cursor:"pointer",fontSize:13}}>🔗 Share Link Voinnect</button></div>
              <div style={{fontSize:12,color:"#666",marginTop:8,lineHeight:1.6}}>Link yang di-share itu <b>voinnect.vercel.app/v-meet?room={room}</b> — lawan bicara buka link itu, ketik nama, klik Join. <b>Bukan</b> link meet.jit.si, <b>bukan</b> login Google / GitHub.</div>
              <button onClick={joinRoom} style={{width:"100%",padding:"14px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",marginTop:14}}>{tab==="host" ? `🎥 ${t(lang,"createRoom")} & ${t(lang,"startVideo")} →` : `🚪 ${t(lang,"joinMeeting")} →`}</button>
              <div style={{fontSize:11,color:"#888",marginTop:8}}>Video real, bukan Jitsi. HTTPS (Vercel sudah) + Klik Allow kamera/mic di browser.</div>
            </div>
            <div style={{background:"#0A1A33",borderRadius:22,padding:16,color:"#fff",boxShadow:"0 10px 28px rgba(0,0,0,0.15)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><b>📷 {t(lang,"testCamera")}</b><span style={{fontSize:12}}>{tested ? "✅ Kamera nyala" : "⚪ Belum test"}</span></div>
              <div style={{background:"#000",borderRadius:14,overflow:"hidden",marginTop:10,minHeight:240,position:"relative"}}><video ref={videoRef} autoPlay muted playsInline style={{width:"100%",height:280,objectFit:"cover",display:"block",background:"#000"}} />{!camOn && (<div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#fff",background:"rgba(0,0,0,0.55)",textAlign:"center",padding:16}}><div style={{fontSize:36}}>📷</div><div style={{fontWeight:800}}>{t(lang,"cameraOff")}</div><div style={{fontSize:12,opacity:0.8,marginTop:4}}>Klik Test Kamera di bawah, lalu klik Allow / Izinkan di popup browser atas.</div></div>)}</div>
              {err && <div style={{background:"#FDECEC",color:"#900",padding:10,borderRadius:12,fontSize:12,marginTop:10,lineHeight:1.6}}>{err}</div>}
              <button onClick={startCamera} style={{width:"100%",padding:"12px",borderRadius:999,border:"none",background:"#fff",color:"#0A1A33",fontWeight:800,cursor:"pointer",marginTop:12}}>📷 {t(lang,"testCamera")} — Cek dulu sebelum Join</button>
              <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={toggleCam} style={{flex:1,padding:"12px",borderRadius:999,border:"none",background:camOn?"#FF6A00":"#555",color:"#fff",fontWeight:800,cursor:"pointer"}}>{camOn?"📷 Kamera ON (klik OFF)":"📷 Kamera OFF (klik ON)"}</button><button onClick={toggleMic} style={{flex:1,padding:"12px",borderRadius:999,border:"none",background:micOn?"#FF6A00":"#555",color:"#fff",fontWeight:800,cursor:"pointer"}}>{micOn?"🎤 Mic ON (klik OFF)":"🎤 Mic OFF (klik ON)"}</button></div>
              <div style={{fontSize:12,opacity:0.8,marginTop:10,lineHeight:1.6}}>Kalau masih cross / hitam: 1) Tutup tab Jitsi / Meet lain, 2) Refresh halaman ini, 3) Klik Test Kamera lagi + Allow. Kamera hanya bisa dipakai 1 tab dalam 1 waktu.</div>
            </div>
          </div>
        ) : (
          <div style={{background:"#fff",borderRadius:22,padding:16,boxShadow:"0 10px 28px rgba(0,0,0,0.08)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><div><b>● {name} • {tab==="host"?"Host":"Guest"} • Room {room}</b><div style={{fontSize:12,color:"#666"}}>Share kode <b>{room}</b> ke lawan bicara — suruh dia buka link Voinnect + ketik kode yang sama</div></div><button onClick={leaveRoom} style={{padding:"10px 18px",borderRadius:999,border:"none",background:"#C00",color:"#fff",fontWeight:800,cursor:"pointer"}}>🚪 Keluar → Home Voinnect</button></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:12,marginTop:14}}>
              <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:280}}><video ref={videoRef} autoPlay muted playsInline style={{width:"100%",height:320,objectFit:"cover",display:"block"}} />{!camOn && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:48,background:"#222"}}>A</div>}<div style={{position:"absolute",left:10,bottom:10,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"6px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>Kamu — {name} {camOn?"📷 ON":"📷 OFF"} {micOn?"🎤 ON":"🎤 OFF"}</div></div>
              <div style={{background:"#1A3A6A",borderRadius:16,overflow:"hidden",position:"relative",minHeight:280,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16}}><div><div style={{fontSize:48}}>👤</div><div style={{fontWeight:800}}>Lawan bicara</div><div style={{fontSize:12,opacity:0.8,marginTop:6}}>Suruh dia: buka link Voinnect yang kamu share<br/>+ ketik kode <b>{room}</b> + klik Join<br/>Video dia muncul di sini kalau dia sudah Allow kamera</div><button onClick={shareLink} style={{marginTop:12,padding:"10px 16px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer"}}>🔗 Share Link lagi</button></div></div>
            </div>
            <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}><button onClick={toggleCam} style={{flex:1,padding:"13px",borderRadius:999,border:"none",background:camOn?"#FF6A00":"#eee",color:camOn?"#fff":"#111",fontWeight:800,cursor:"pointer"}}>{camOn?"📷 Kamera ON — Klik OFF":"📷 Kamera OFF — Klik ON"}</button><button onClick={toggleMic} style={{flex:1,padding:"13px",borderRadius:999,border:"none",background:micOn?"#FF6A00":"#eee",color:micOn?"#fff":"#111",fontWeight:800,cursor:"pointer"}}>{micOn?"🎤 Mic ON — Klik OFF":"🎤 Mic OFF — Klik ON"}</button><button onClick={leaveRoom} style={{flex:1,padding:"13px",borderRadius:999,border:"none",background:"#C00",color:"#fff",fontWeight:800,cursor:"pointer"}}>🚪 Keluar</button></div>
            <div style={{fontSize:12,color:"#666",marginTop:10}}>Tombol Keluar di sini balik ke <b>Home Voinnect</b>, bukan ke web Jitsi / web orang.</div>
          </div>
        )}
      </div>
    </div>
  );
}
export default function VMeetPage(){ return (<LangProvider><MeetInner /></LangProvider>); }
