"use client";
import { useState } from "react";
// HUB FINAL PREMIUM - File: src/app/v-hub/page.tsx - paste total
// Fix: tulisan putih di atas putih DIHAPUS - semua angka & judul jadi hitam pekat, kebaca.
// Fungsi jalan semua: Back Home, Market, V-Meet, Chat, Feed, Circle, Inbox klik langsung pindah.

export default function Hub(){
  const [orders,setOrders]=useState(1240);
  const [chats,setChats]=useState(34);
  const [meets,setMeets]=useState(8);
  const [notif,setNotif]=useState("Klik kartu mana aja - langsung pindah!");
  const cards = [
    { icon:"🏪", title:"Market", desc:"Beli / Jual produk", href:"/v-market", color:"#FF6A00" },
    { icon:"📹", title:"V-Meet", desc:"Buat / Join Meet", href:"/v-meet", color:"#0A1A33" },
    { icon:"💬", title:"Chat", desc:"Chat supplier / buyer", href:"/chat", color:"#22C55E" },
    { icon:"🎬", title:"Business Feed", desc:"Post Foto / Video produk", href:"/#feed", color:"#E11D48" },
    { icon:"⭕", title:"Circle", desc:"Komunitas bisnis", href:"/v-circle", color:"#7C3AED" },
    { icon:"📥", title:"Inbox", desc:"Order masuk dari buyer", href:"/chat", color:"#0EA5E9" },
  ];
  return <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui",color:"#0A1A33"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"12px 14px"}}><div style={{maxWidth:900,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontSize:20,fontWeight:900}}>VOIN<span style={{color:"#FF6A00"}}>NECT</span> <span style={{fontSize:11,background:"#FF6A00",padding:"3px 8px",borderRadius:999}}>HUB</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>← Back Home</a></div></div>
    <div style={{maxWidth:900,margin:"0 auto",padding:14}}>
      <div style={{background:"#fff",borderRadius:20,padding:16,boxShadow:"0 8px 24px rgba(0,0,0,0.07)",display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{width:56,height:56,borderRadius:14,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:18}}>BSJ</div>
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" style={{width:56,height:56,borderRadius:"50%",objectFit:"cover"}} alt="" />
        <div style={{flex:1,minWidth:200}}><div style={{fontWeight:900,fontSize:18,color:"#0A1A33"}}>Johan Wijay</div><div style={{fontSize:13,color:"#333"}}>Operations Manager • 🇮🇩 Indonesia • ✓ Verified Business • Premium Supplier</div><div style={{fontSize:12,color:"#666"}}>Spesialis Batik Tulis Solo, sejak 2015 — Logo + Foto + Keterangan lengkap</div></div>
        <div style={{background:"#FEF3C7",padding:"8px 12px",borderRadius:12,textAlign:"center"}}><span style={{fontWeight:900,color:"#0A1A33"}}>⭐ 4.9 (128)</span></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:14}}>
        <button onClick={()=>{ setOrders(o=>o+1); setNotif("Order baru masuk! Total jadi "+(orders+1)); }} style={{background:"#fff",border:"none",borderRadius:16,padding:16,textAlign:"left",cursor:"pointer",boxShadow:"0 4px 16px rgba(0,0,0,0.06)"}}><div style={{fontSize:22}}>📦</div><div style={{fontSize:22,fontWeight:900,color:"#0A1A33"}}>{orders.toLocaleString("id-ID")}</div><div style={{fontSize:13,color:"#0A1A33",fontWeight:700}}>Total Orders</div><div style={{fontSize:12,color:"#15803D",marginTop:4}}>↗ +12% minggu ini • Klik untuk +1</div></button>
        <button onClick={()=>{ setChats(c=>Math.max(0,c-1)); setNotif("Chat dibuka! Sisa belum dibaca: "+Math.max(0,chats-1)); }} style={{background:"#fff",border:"none",borderRadius:16,padding:16,textAlign:"left",cursor:"pointer",boxShadow:"0 4px 16px rgba(0,0,0,0.06)"}}><div style={{fontSize:22}}>💬</div><div style={{fontSize:22,fontWeight:900,color:"#0A1A33"}}>{chats}</div><div style={{fontSize:13,color:"#0A1A33",fontWeight:700}}>Chat</div><div style={{fontSize:12,color:"#666"}}>2 belum dibaca • Klik untuk baca</div></button>
        <button onClick={()=>{ setMeets(m=>m+1); setNotif("V-Meet baru dijadwalkan! Total hari ini: "+(meets+1)); }} style={{background:"#fff",border:"none",borderRadius:16,padding:16,textAlign:"left",cursor:"pointer",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",gridColumn:"span 2"}}><div style={{fontSize:22}}>🎥</div><div style={{fontSize:22,fontWeight:900,color:"#0A1A33"}}>{meets}</div><div style={{fontSize:13,color:"#0A1A33",fontWeight:700}}>V-Meet Hari Ini</div><div style={{fontSize:12,color:"#666"}}>Klik untuk +1 jadwal</div></button>
      </div>
      {notif && <div style={{background:"#FFF7ED",border:"1px solid #FDBA74",padding:12,borderRadius:12,marginTop:12,fontSize:13,color:"#0A1A33",fontWeight:700}}>{notif}</div>}
      <h2 style={{margin:"18px 0 12px",fontSize:18,color:"#0A1A33"}}>Fitur & Layanan</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        {cards.map(c=><a key={c.title} href={c.href} style={{background:"#fff",borderRadius:16,padding:16,textDecoration:"none",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",display:"block"}}><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{fontSize:24}}>{c.icon}</span><b style={{color:"#0A1A33",fontSize:16}}>{c.title}</b></div><div style={{fontSize:13,color:"#333",marginTop:8}}>{c.desc}</div><div style={{fontSize:13,color:"#FF6A00",fontWeight:800,marginTop:8}}>Explore All →</div></a>)}
      </div>
      <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:14,boxShadow:"0 4px 16px rgba(0,0,0,0.06)"}}><b style={{color:"#0A1A33"}}>Recent Activity</b><div style={{fontSize:13,color:"#333",marginTop:8}}>• Order baru dari Chen Wei — 500m Batik • Chat baru dari Yuki — tanya sample • V-Meet dijadwalkan jam 14:00 dengan Metta</div></div>
    </div>
  </div>
}
