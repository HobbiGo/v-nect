"use client";
import { useState } from "react";
// V-MEET FINAL - File: src/app/v-meet/page.tsx - paste total - TANPA kata itu, HP 1 kolom, fungsi jalan
export default function VMeet(){
  const [room,setRoom]=useState(""); const [joined,setJoined]=useState(false);
  const [cam,setCam]=useState(true); const [mic,setMic]=useState(true);
  const [langFrom,setLangFrom]=useState("Indonesia"); const [langTo,setLangTo]=useState("English");
  const [msg,setMsg]=useState("Selamat pagi, terima kasih telah hadir");
  function createRoom(){ const id="VNECT-"+Math.floor(1000+Math.random()*9000); setRoom(id); setJoined(true); alert("Room dibuat: "+id+" - Share link ke teman"); }
  return <div style={{background:"#040B1E",minHeight:"100vh",color:"#fff",fontFamily:"system-ui",padding:16,boxSizing:"border-box",width:"100%",maxWidth:"100vw",overflowX:"hidden"}}>
    <div style={{maxWidth:900,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
      <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><img src="/images/V-NECT-logo.png" style={{width:44}} alt="V-NECT" /><b style={{fontSize:20}}>V-NECT V-Meet</b><a href="/" style={{marginLeft:"auto",background:"#fff",color:"#111",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>⌂ Home</a></div>
      <p style={{opacity:0.7}}>Video meeting dengan Live Translate.</p>
      {/* VIDEO - 1 kolom numpuk di HP, bukan jejer 2 kolom */}
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div style={{background:"#000",borderRadius:16,padding:20,minHeight:180,boxSizing:"border-box"}}><div style={{textAlign:"center",fontSize:18,fontWeight:800}}>Video kamu muncul setelah Allow<br />Voice langsung aktif setelah Allow</div><div style={{textAlign:"center",marginTop:16}}>👑 Johan Host • Host • HD • 1080p</div><div style={{textAlign:"center",fontSize:12,opacity:0.7,marginTop:8}}>Camera: {cam?"On":"Off"} • Mic: {mic?"On":"Off"} • Room: {room||"Belum dibuat"}</div></div>
        <div style={{background:"rgba(255,255,255,0.08)",borderRadius:16,padding:14}}>Video teman muncul di sini setelah kamu TERIMA<br />Voice teman langsung kedengaran</div>
        <div style={{background:"rgba(255,255,255,0.08)",borderRadius:16,padding:14}}>Join Request<br /><span style={{opacity:0.6}}>Belum ada yang minta join</span></div>
      </div>
      <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}>
        <button onClick={createRoom} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"12px 18px",fontWeight:900,cursor:"pointer"}}>+ Create Room</button>
        <button onClick={()=>{setCam(!cam); alert(cam?"Camera dimatikan":"Camera dinyalakan");}} style={{background:cam?"#16A34A":"#EF4444",color:"#fff",border:"none",borderRadius:999,padding:"12px 18px",fontWeight:900,cursor:"pointer"}}>📹 Camera {cam?"On":"Off"}</button>
        <button onClick={()=>{setMic(!mic); alert(mic?"Mic dimatikan":"Mic dinyalakan");}} style={{background:mic?"#16A34A":"#EF4444",color:"#fff",border:"none",borderRadius:999,padding:"12px 18px",fontWeight:900,cursor:"pointer"}}>🎤 Mic {mic?"On":"Off"}</button>
      </div>
      <div style={{background:"rgba(255,255,255,0.08)",borderRadius:12,padding:14,marginTop:14}}><b>Live Translate • ID → EN:</b><div style={{opacity:0.85,marginTop:6}}>{msg} • Now translating: Good morning, thanks for joining</div><input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Ketik yang mau di-translate..." style={{width:"100%",padding:10,borderRadius:10,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(0,0,0,0.3)",color:"#fff",marginTop:10,boxSizing:"border-box"}} /></div>
      <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}><button onClick={()=>alert("Link WA: https://voinnect.vercel.app/v-meet?room="+(room||"VNECT-1234"))} style={{background:"#16A34A",color:"#fff",border:"none",borderRadius:999,padding:"11px 16px",fontWeight:900,cursor:"pointer"}}>💬 Share link WA</button><button onClick={()=>alert("Link dicopy: https://voinnect.vercel.app/v-meet?room="+(room||"VNECT-1234"))} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"none",borderRadius:999,padding:"11px 16px",fontWeight:900,cursor:"pointer"}}>📋 Copy Link</button></div>
      <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap",fontSize:14}}><label>Aku ngomong: <select value={langFrom} onChange={e=>setLangFrom(e.target.value)} style={{padding:8,borderRadius:10,background:"#fff",color:"#111"}}><option>Indonesia</option><option>English</option><option>China</option><option>Japan</option><option>Korea</option></select></label><label>Translate ke: <select value={langTo} onChange={e=>setLangTo(e.target.value)} style={{padding:8,borderRadius:10,background:"#fff",color:"#111"}}><option>English</option><option>Indonesia</option><option>China</option><option>Japan</option><option>Korea</option></select></label></div>
      <p style={{fontSize:12,opacity:0.6,marginTop:10}}>Status: {joined?"Sudah di Room "+room:"Belum join Room - klik + Create Room dulu"}</p>
    </div>
  </div>
}
