"use client";
import { useState } from "react";
import { useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// V-MEET - Fix setelah Chat: Host/Guest beda, Foto+Nama+Company tiap peserta, Share Code, Add Person, translate pusat
type P = { name:string; company:string; logo:string; photo:string; role:string };
const PARTS: P[] = [
  { name:"Johan Wijay", company:"PT. Batik Solo Jaya", logo:"BSJ", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", role:"Host • You" },
  { name:"Ava Chen", company:"NovaLabs", logo:"NL", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80", role:"Guest" },
  { name:"Marcus Lee", company:"Orion Works", logo:"OW", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80", role:"Guest" },
  { name:"Priya Sharma", company:"Flux & Co", logo:"FC", photo:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80", role:"Guest" },
];
export default function VMeet(){
  const { lang } = useLang();
  const [code,setCode] = useState("VM-88492");
  const [muted,setMuted] = useState(false);
  const [camOff,setCamOff] = useState(false);
  const [showAdd,setShowAdd] = useState(false);
  const [copied,setCopied] = useState(false);
  return (
    <div style={{background:"#0A1A33",minHeight:"100vh",fontFamily:"system-ui",color:"#fff"}}>
      <div style={{padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>MEET</span> <span style={{fontSize:12,opacity:0.7}}>Team Standup • 09:14</span></div>
        <div style={{display:"flex",gap:8}}><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a><button onClick={()=>{ try{ navigator.clipboard.writeText(code); }catch(e){} setCopied(true); setTimeout(()=>setCopied(false),2000); }} style={{background:"#FF6A00",color:"#fff",border:"none",padding:"8px 14px",borderRadius:999,fontWeight:800,cursor:"pointer",fontSize:13}}>{copied?"✓ Copied!":"📋 Share Code: "+code}</button></div>
      </div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:"0 16px 16px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
          {PARTS.map((p,i)=>(
            <div key={p.name} style={{background:"#132A52",borderRadius:20,overflow:"hidden",border:i===0?"2px solid #FF6A00":"1px solid rgba(255,255,255,0.15)"}}>
              <img src={p.photo} style={{width:"100%",height:180,objectFit:"cover",display:"block",filter:camOff&&i===0?"grayscale(1) brightness(0.4)":"none"}} alt="" />
              <div style={{padding:12}}><div style={{fontWeight:800}}>{p.name} <span style={{fontSize:11,background:"#FF6A00",padding:"2px 6px",borderRadius:999}}>{p.role}</span></div><div style={{fontSize:12,opacity:0.8,marginTop:4}}>{p.logo} • {p.company}</div><div style={{fontSize:11,opacity:0.6,marginTop:4}}>{i===0?"Host bisa Add / Mute All / Kick":"Guest: Join + Chat saja"}</div></div>
            </div>
          ))}
        </div>
        <div style={{background:"#fff",color:"#111",borderRadius:20,padding:14,marginTop:14}}>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
            <button onClick={()=>setMuted(!muted)} style={{padding:"11px 16px",borderRadius:999,border:"none",background:muted?"#FF6A00":"#0A1A33",color:"#fff",fontWeight:800,cursor:"pointer"}}>{muted?"🔇 Unmute":"🎤 Mute"}</button>
            <button onClick={()=>setCamOff(!camOff)} style={{padding:"11px 16px",borderRadius:999,border:"none",background:camOff?"#FF6A00":"#0A1A33",color:"#fff",fontWeight:800,cursor:"pointer"}}>{camOff?"📹 Camera On":"📷 Camera Off"}</button>
            <button onClick={()=>setShowAdd(!showAdd)} style={{padding:"11px 16px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer"}}>👥 Add Person</button>
            <button style={{padding:"11px 16px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer",fontWeight:700}}>💬 Chat</button>
            <button style={{padding:"11px 16px",borderRadius:999,border:"none",background:"#e33",color:"#fff",fontWeight:800,cursor:"pointer"}}>Leave</button>
          </div>
          {showAdd && (<div style={{marginTop:12,background:"#FFF7ED",padding:14,borderRadius:14}}><b>Add Person — Host only</b><div style={{fontSize:13,color:"#666",marginTop:4}}>Kirim Kode / Link ini ke tamu: <b>{code}</b> — Tamu masukin kode → masuk sebagai Guest. Host bisa Mute All / Kick.</div><div style={{display:"flex",gap:8,marginTop:10}}><input value={code} onChange={e=>setCode(e.target.value)} placeholder="Custom Room ID, misal VM-88492" style={{flex:1,padding:"11px",borderRadius:12,border:"1px solid #ddd"}} /><button onClick={()=>{ try{ navigator.clipboard.writeText("https://voinnect.vercel.app/v-meet?code="+code); }catch(e){} alert("Link copied: /v-meet?code="+code); }} style={{background:"#0A1A33",color:"#fff",border:"none",padding:"11px 16px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>Copy Link</button></div></div>)}
          <div style={{fontSize:12,color:"#888",marginTop:10,textAlign:"center"}}>VNECT MEET — No Jitsi watermark. Room ID bisa custom. Host / Guest sudah dibedain.</div>
        </div>
      </div>
    </div>
  );
}
