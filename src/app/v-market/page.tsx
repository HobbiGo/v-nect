"use client";
import { useState } from "react";
// MARKET No.3 - File: src/app/v-market/page.tsx - paste total
// Fitur: Add Product (nama, type, size, foto/video, harga) + Follow company + Beli -> Cart
// Market buka Market, bukan Meet. Header: V-NECT + Sign Out (kalau login).

const AWAL = [
  { id:1, name:"Batik Tulis Solo", owner:"Andi Saputra", type:"Fashion", size:"2m x 1.1m", price:"Rp 185.000", img:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", followed:false },
  { id:2, name:"Kopi Arabika Gayo", owner:"Sari Coffee", type:"Food & Beverage", size:"1kg / pack", price:"Rp 120.000", img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", followed:false },
];
export default function Market(){
  const [items,setItems]=useState(AWAL);
  const [showForm,setShowForm]=useState(false);
  const [name,setName]=useState("");
  const [type,setType]=useState("Fashion");
  const [size,setSize]=useState("");
  const [price,setPrice]=useState("");
  const [photo,setPhoto]=useState("");
  const [cart,setCart]=useState(0);
  const [q,setQ]=useState("");
  function addProduct(){
    if(!name.trim() || !price.trim()){ alert("Isi Nama Produk + Harga dulu!"); return; }
    setItems([{ id:Date.now(), name:name.trim(), owner:"Johan Wijay", type, size:size.trim()||"-", price:price.trim(), img:photo.trim()||"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", followed:false }, ...items]);
    setName(""); setSize(""); setPrice(""); setPhoto(""); setShowForm(false);
  }
  function toggleFollow(id:number){ setItems(ps=>ps.map(x=>x.id===id?{...x, followed:!x.followed}:x)); }
  const filtered = items.filter(x=>x.name.toLowerCase().includes(q.toLowerCase()) || x.owner.toLowerCase().includes(q.toLowerCase()));
  return <div style={{background:"#040B1E",minHeight:"100vh",color:"#fff",fontFamily:"system-ui",padding:14}}>
    <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}><a href="/" style={{color:"#fff",textDecoration:"none",fontWeight:900,fontSize:20}}>← V-NECT <span style={{fontSize:12,opacity:0.7}}>MARKET</span></a><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari produk / company..." style={{flex:1,minWidth:180,padding:"10px 14px",borderRadius:999,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)",color:"#fff"}} /><span style={{fontSize:13}}>🛒 Cart: {cart}</span><button onClick={()=>setShowForm(!showForm)} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"10px 16px",fontWeight:900,cursor:"pointer"}}>{showForm?"✕ Tutup":"＋ Add Product"}</button></div>
    {showForm && <div style={{background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:16,marginTop:14}}>
      <h3 style={{margin:"0 0 12px"}}>Add Product — isi semua, langsung muncul di Market</h3>
      <label style={{fontSize:12,fontWeight:700}}>Nama Produk *</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Batik Tulis Solo" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",margin:"6px 0 12px",color:"#000"}} />
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}><div><label style={{fontSize:12,fontWeight:700}}>Type</label><select value={type} onChange={e=>setType(e.target.value)} style={{width:"100%",padding:12,borderRadius:12,marginTop:6,color:"#000"}}><option>Fashion</option><option>Food & Beverage</option><option>Handicraft</option><option>Electronics</option><option>Furniture</option><option>Other</option></select></div><div><label style={{fontSize:12,fontWeight:700}}>Size / Dimensi</label><input value={size} onChange={e=>setSize(e.target.value)} placeholder="Contoh: 2m x 1.1m / 1kg" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:6,color:"#000"}} /></div></div>
      <label style={{fontSize:12,fontWeight:700,display:"block",marginTop:12}}>Foto / Video (link URL)</label><input value={photo} onChange={e=>setPhoto(e.target.value)} placeholder="Paste link foto / video produk" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",margin:"6px 0 12px",color:"#000"}} />
      <label style={{fontSize:12,fontWeight:700}}>Harga *</label><input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Contoh: Rp 185.000" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",margin:"6px 0 12px",color:"#000"}} />
      <button onClick={addProduct} style={{width:"100%",padding:13,borderRadius:999,border:"none",background:"#2563EB",color:"#fff",fontWeight:900,cursor:"pointer"}}>Publish ke Market →</button>
    </div>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14,marginTop:16}}>{filtered.map(p=>(
      <div key={p.id} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:16,overflow:"hidden"}}>
        <img src={p.img} style={{width:"100%",height:160,objectFit:"cover"}} alt="" />
        <div style={{padding:12}}><div style={{fontWeight:900}}>{p.name}</div><div style={{fontSize:12,opacity:0.8}}>{p.owner} • {p.type} • Size: {p.size}</div><div style={{fontWeight:900,color:"#FF6A00",marginTop:6}}>{p.price}</div>
        <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>toggleFollow(p.id)} style={{flex:1,padding:"9px",borderRadius:999,border:"none",background:p.followed?"#22C55E":"#fff",color:p.followed?"#fff":"#000",fontWeight:900,cursor:"pointer"}}>{p.followed?"✓ Following":"＋ Follow"}</button><button onClick={()=>{setCart(c=>c+1); alert("Masuk Cart: "+p.name);}} style={{flex:1,padding:"9px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:900,cursor:"pointer"}}>Beli</button></div>
        </div>
      </div>
    ))}</div>
    <a href="/" style={{display:"block",textAlign:"center",marginTop:20,color:"#fff",fontSize:13}}>← Back Home</a>
  </div>
}
