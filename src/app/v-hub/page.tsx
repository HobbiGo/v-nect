"use client";
import { useState } from "react";
// HUB FINAL - VNect HUB - PREMIUM V2 (yang dipilih, tanpa Revenue) - File: src/app/v-hub/page.tsx - paste total - TANPA REVENUE
// Fix dari foto hasil deploy: tulisan hitam pekat, ikon berwarna di lingkaran, 3 kartu sejajar, jarak rapat, bayangan tebal.

export default function Hub(){
  const [orders,setOrders]=useState(1240);
  const [chats,setChats]=useState(34);
  const [meets,setMeets]=useState(8);
  const [notif,setNotif]=useState("");
  const cards = [
    { icon:"📈", title:"Market", desc:"Discover suppliers, products & market insights", href:"/v-market", bg:"#FFE8D6", ic:"#FF6A00" },
    { icon:"📹", title:"V-Meet", desc:"Schedule and join video meetings with partners", href:"/v-meet", bg:"#DCE8FF", ic:"#1E40AF" },
    { icon:"💬", title:"Chat", desc:"Message suppliers and manage conversations", href:"/chat", bg:"#D1F4D9", ic:"#15803D" },
    { icon:"🏠", title:"Business Feed", desc:"Latest updates, news and industry activities", href:"/#feed", bg:"#E9D5FF", ic:"#7C3AED" },
    { icon:"👥", title:"Circle", desc:"Join business communities and networking circles", href:"/v-circle", bg:"#FBCFE8", ic:"#BE185D" },
    { icon:"✉️", title:"Inbox", desc:"View notifications, requests and alerts", href:"/chat", bg:"#CCFBF1", ic:"#0F766E" },
  ];
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",color:"#0A0A0A"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1080,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontSize:24,fontWeight:900,letterSpacing:0.5}}>VNect <span style={{fontSize:12,border:"1.5px solid #FF6A00",color:"#FF6A00",padding:"3px 10px",borderRadius:999,marginLeft:6}}>HUB</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"9px 16px",borderRadius:999,fontWeight:900,fontSize:14}}>← Back Home</a></div></div>
    <div style={{maxWidth:1080,margin:"0 auto",padding:16}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {/* PROFIL - kiri */}
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)"}}>
          <div style={{display:"flex",gap:12,alignItems:"center"}}><div style={{width:64,height:64,borderRadius:16,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:24}}>BSJ</div><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" style={{width:64,height:64,borderRadius:"50%",objectFit:"cover"}} alt="" /></div>
          <div style={{fontWeight:900,fontSize:24,marginTop:12,color:"#000"}}>Johan Wijay</div><div style={{fontSize:15,color:"#111",fontWeight:600}}>Operations Manager</div>
          <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}><span style={{background:"#D1FADF",color:"#065F46",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>✓ Indonesia Verified</span><span style={{background:"#0A1A33",color:"#fff",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>★ Premium Supplier</span><span style={{background:"#FEF3C7",color:"#92400E",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>⭐ 4.9 Gold Rating</span></div>
        </div>
        {/* 3 KARTU SEJAJAR - TANPA REVENUE */}
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #FF6A00"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#FFE8D6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>📦</span><span style={{background:"#16A34A",color:"#fff",fontSize:12,fontWeight:900,padding:"5px 10px",borderRadius:999}}>+12% ↗</span></div>
          <div style={{fontSize:40,fontWeight:900,color:"#000",marginTop:10,lineHeight:1}}>{orders.toLocaleString("id-ID")}</div><div style={{fontSize:16,fontWeight:800,color:"#000",marginTop:6}}>Total Orders</div>
          <button onClick={()=>{ setOrders(o=>o+1); setNotif("Order baru masuk! Total jadi "+(orders+1)); }} style={{marginTop:10,background:"#FFF7ED",border:"1px solid #FF6A00",color:"#FF6A00",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>Klik untuk +1 →</button>
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #16A34A"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#D1F4D9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>💬</span><span style={{background:"#EF4444",color:"#fff",fontSize:12,fontWeight:900,padding:"5px 10px",borderRadius:999}}>2 unread</span></div>
          <div style={{fontSize:40,fontWeight:900,color:"#000",marginTop:10,lineHeight:1}}>{chats}</div><div style={{fontSize:16,fontWeight:800,color:"#000",marginTop:6}}>Chat</div>
          <button onClick={()=>{ setChats(c=>Math.max(0,c-1)); setNotif("Chat dibuka!"); }} style={{marginTop:10,background:"#F0FDF4",border:"1px solid #16A34A",color:"#16A34A",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>Buka Chat →</button>
        </div>
      </div>
      {/* V-MEET - baris kedua, lebar penuh tapi rapat, bukan melar kosong */}
      <div style={{background:"#fff",borderRadius:20,padding:16,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #2563EB",marginTop:14,display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
        <span style={{width:52,height:52,borderRadius:"50%",background:"#DCE8FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>🎥</span>
        <div style={{flex:1,minWidth:180}}><div style={{fontSize:28,fontWeight:900,color:"#000",lineHeight:1}}>{meets} <span style={{fontSize:16}}>V-Meet Hari Ini</span></div><div style={{fontSize:13,color:"#111",fontWeight:600}}>Jadwal video meeting hari ini — klik untuk tambah jadwal</div></div>
        <button onClick={()=>{ setMeets(m=>m+1); setNotif("V-Meet baru dijadwalkan! Total: "+(meets+1)); }} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:999,padding:"11px 18px",fontWeight:900,cursor:"pointer"}}>+ Jadwal V-Meet</button>
      </div>
      {notif && <div style={{background:"#FFF7ED",border:"1px solid #FF6A00",padding:12,borderRadius:12,marginTop:12,fontSize:14,color:"#000",fontWeight:800}}>{notif}</div>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:14}}>
        {cards.map(c=><a key={c.title} href={c.href} style={{background:"#fff",borderRadius:18,padding:18,textDecoration:"none",boxShadow:"0 8px 24px rgba(0,0,0,0.10)",display:"flex",gap:14,alignItems:"center"}}><span style={{width:58,height:58,borderRadius:"50%",background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{c.icon}</span><span><span style={{display:"block",fontSize:19,fontWeight:900,color:"#000"}}>{c.title}</span><span style={{display:"block",fontSize:13,color:"#111",fontWeight:500,marginTop:4,lineHeight:1.4}}>{c.desc}</span><span style={{display:"block",fontSize:14,color:"#FF6A00",fontWeight:900,marginTop:8}}>Explore All →</span></span></a>)}
      </div>
    </div>
  </div>
}
