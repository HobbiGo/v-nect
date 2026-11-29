"use client";
import { useState } from "react";
// MARKET FINAL - File: src/app/v-market/page.tsx - paste total - INI BUKAN MEET
// Isinya: Produk + Cari + Keranjang + Beli. Bukan video, bukan V-Meet.

const ALL = [
  { id:1, name:"Batik Tulis Solo", cat:"Batik", price:185000, img:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", seller:"Andi Saputra", rating:"4.9" },
  { id:2, name:"Kopi Robusta Temanggung", cat:"Coffee", price:95000, img:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80", seller:"Metta • Bekasi", rating:"4.8" },
  { id:3, name:"Smart Watch Pro", cat:"Electronics", price:1250000, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", seller:"Johan Wijay", rating:"4.9" },
  { id:4, name:"Kursi Rattan Jepara", cat:"Furniture", price:850000, img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80", seller:"Yuki Tanaka", rating:"4.7" },
  { id:5, name:"Kain Batik Cap", cat:"Batik", price:75000, img:"https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=800&q=80", seller:"PT. Batik Solo Jaya", rating:"4.9" },
  { id:6, name:"Kopi Arabika Gayo", cat:"Coffee", price:145000, img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", seller:"Chen Wei", rating:"4.8" },
];
export default function Market(){
  const [q,setQ]=useState("");
  const [cat,setCat]=useState("All");
  const [cart,setCart]=useState<number[]>([]);
  const [notif,setNotif]=useState("");
  const cats=["All","Batik","Coffee","Furniture","Electronics"];
  const list = ALL.filter(p=>(cat==="All"||p.cat===cat) && (p.name.toLowerCase().includes(q.toLowerCase()) || p.seller.toLowerCase().includes(q.toLowerCase())));
  function add(id:number, name:string){ setCart(c=>[...c,id]); setNotif(name+" masuk Keranjang! Total: "+(cart.length+1)); }
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",color:"#0A0A0A"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1080,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}><div style={{fontSize:22,fontWeight:900}}>VNect <span style={{fontSize:12,border:"1.5px solid #FF6A00",color:"#FF6A00",padding:"3px 10px",borderRadius:999,marginLeft:4}}>MARKET</span></div><div style={{display:"flex",gap:8,alignItems:"center"}}><span style={{background:"#FF6A00",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>🛒 Keranjang: {cart.length}</span><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>← Back Home</a></div></div></div>
    <div style={{maxWidth:1080,margin:"0 auto",padding:14}}>
      <h1 style={{margin:"4px 0",fontSize:24}}>Market — Beli / Jual Produk</h1><p style={{margin:0,fontSize:13,color:"#333"}}>Ini halaman Market, BUKAN V-Meet. Kalau kamu liat video call di sini, berarti file-nya masih ketuker.</p>
      <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari produk / penjual..." style={{flex:1,minWidth:200,padding:12,borderRadius:999,border:"1px solid #ddd",background:"#fff"}} /><button onClick={()=>setNotif("Keranjang: "+cart.length+" produk")} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:999,padding:"12px 18px",fontWeight:900,cursor:"pointer"}}>Lihat Keranjang</button></div>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>{cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{background:cat===c?"#FF6A00":"#fff",color:cat===c?"#fff":"#0A0A0A",border:"1px solid #ddd",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer",fontSize:13}}>{c}</button>)}</div>
      {notif && <div style={{background:"#FFF7ED",border:"1px solid #FF6A00",padding:12,borderRadius:12,marginTop:12,fontSize:14,fontWeight:800}}>{notif}</div>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginTop:14}}>
        {list.map(p=><div key={p.id} style={{background:"#fff",borderRadius:16,padding:12,boxShadow:"0 6px 18px rgba(0,0,0,0.08)"}}><img src={p.img} style={{width:"100%",height:160,objectFit:"cover",borderRadius:12}} alt="" /><div style={{fontWeight:900,marginTop:10}}>{p.name}</div><div style={{fontSize:12,color:"#333"}}>{p.seller} • ★ {p.rating} • {p.cat}</div><div style={{fontWeight:900,color:"#FF6A00",marginTop:6}}>Rp {p.price.toLocaleString("id-ID")}</div><div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>add(p.id,p.name)} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"9px 12px",fontWeight:900,cursor:"pointer",flex:1,fontSize:13}}>Beli</button><a href="/chat" style={{background:"#0A1A33",color:"#fff",textDecoration:"none",padding:"9px 12px",borderRadius:999,fontWeight:800,fontSize:13,flex:1,textAlign:"center"}}>Chat Penjual</a></div></div>)}
      </div>
      {list.length===0 && <div style={{background:"#fff",padding:20,borderRadius:16,marginTop:14,textAlign:"center"}}>Gak ketemu. Coba kata lain / kategori lain.</div>}
      <div style={{background:"#fff",padding:14,borderRadius:16,marginTop:14,fontSize:13}}><b>Bedainnya gampang:</b> Market = foto produk + harga + Beli. V-Meet = video + Terima/Tolak + Mic/Camera. Kalau di Market muncul video, berarti file-nya masih ketuker — paste ulang file ini aja.</div>
    </div>
    <style>{`@media (max-width:640px){ div[style*="grid-template-columns: 1fr 1fr 1fr"]{ grid-template-columns:1fr !important; } }`}</style>
  </div>
}
