"use client";
import { useState } from "react";
// INBOX FIX - File: src/app/chat/page.tsx - paste total - Fungsi + Bendera TIDAK dirubah
// Fix: Type a message kepotong kanan -> input area jadi flex rapi, input flex:1 minWidth:0, tombol kirim jelas
export default function Inbox(){
  const [msg,setMsg]=useState(""); const [list,setList]=useState(["Halo, mau sample 2 pcs untuk presentasi","Siap, saya kirim foto + video sample-nya ya"]);
  function send(){ const v=msg.trim(); if(!v) return; setList([...list,v]); setMsg(""); }
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",boxSizing:"border-box",width:"100%",maxWidth:"100vw",overflowX:"hidden"}}>
    <div style={{maxWidth:900,margin:"0 auto",padding:12,boxSizing:"border-box",width:"100%"}}>
      <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}><img src="/images/V-NECT-logo.png" style={{width:40}} alt="V-NECT" /><b style={{fontSize:18}}>V-NECT Inbox</b><span style={{display:"flex",gap:4}}> {["🇮🇩","🇺🇸","🇨🇳","🇯🇵","🇰🇷"].map(f=><span key={f} style={{background:"#fff",border:"1px solid #ddd",borderRadius:999,width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{f}</span>)} </span><a href="/" style={{marginLeft:"auto",background:"#0A1A33",color:"#fff",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>⌂ Home</a></div>
      {/* LIST CHAT - tetap */}
      <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:12}}>{[["Linda Chen","PE • Pacific Export Ltd • 🇨🇳 China","Sample sudah sampai, kualitas bagus!"],["Dedi H.","BN • Batik Nusantara • 🇮🇩 Indonesia","Bisa kirim katalog terbaru?"]].map(([n,d,m])=><div key={n} style={{background:"#fff",borderRadius:16,padding:12,display:"flex",gap:10,alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>{n[0]}</span><div style={{minWidth:0}}><b>{n}</b><div style={{fontSize:12,opacity:0.6}}>{d}</div><div style={{fontSize:13}}>{m}</div></div></div>)}</div>
      {/* CHAT WINDOW - tetap */}
      <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
        <div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>JW</span><div><b>Johan Wijay ✓</b><div style={{fontSize:12,opacity:0.6}}>NR • CV. Nusantara Retail • 🇮🇩 Indonesia • Online now</div></div><span style={{marginLeft:"auto",fontSize:20}}>📞</span><span style={{fontSize:20}}>📹</span></div>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:14}}>{list.map((m,i)=><div key={i} style={{background:i===0?"#eee":"#FF6A00",color:i===0?"#111":"#fff",padding:"10px 14px",borderRadius:16,alignSelf:i===0?"flex-start":"flex-end",maxWidth:"85%",fontSize:14,lineHeight:1.5}}>{m}</div>)}</div>
        {/* INPUT RAPI - TIDAK KEPOTONG LAGI */}
        <div style={{display:"flex",gap:8,alignItems:"center",marginTop:16,boxSizing:"border-box",width:"100%"}}>
          <button style={{width:44,height:44,borderRadius:"50%",border:"1px solid #ddd",background:"#fff",fontSize:18,cursor:"pointer",flexShrink:0}}>📷</button>
          <button style={{width:44,height:44,borderRadius:"50%",border:"1px solid #ddd",background:"#fff",fontSize:18,cursor:"pointer",flexShrink:0}}>🎬</button>
          <input value={msg} onChange={e=>setMsg(e.target.value)} onKeyDown={e=>{if(e.key==="Enter") send();}} placeholder="Type a message..." style={{flex:1,minWidth:0,padding:"12px 14px",borderRadius:999,border:"1px solid #ddd",fontSize:14,boxSizing:"border-box",outline:"none"}} />
          <button onClick={send} style={{width:44,height:44,borderRadius:"50%",border:"none",background:"#FF6A00",color:"#fff",fontSize:18,cursor:"pointer",flexShrink:0}}>➤</button>
        </div>
        <div style={{fontSize:12,opacity:0.5,marginTop:10}}>Chat nyambung ke Market / Inbox Supplier — dari chat bisa langsung buat Order. Ketik pesan lalu tekan Enter / ➤ untuk kirim.</div>
      </div>
    </div>
  </div>
}
