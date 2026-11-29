"use client";
import { useState } from "react";
// CIRCLE FINAL - File: src/app/v-circle/page.tsx - paste total
// Fix bayangan: judul kolom yang putih pucat DIHAPUS, diganti hitam pekat, jelas. Tidak ada lagi bayangan tulisan.

const CIRCLES = [
  { id:"BL", name:"Batik Lovers", members:124, desc:"Batik tulis, cap, printing — semua tentang batik.", color:"#0A1A33" },
  { id:"EX", name:"Exporters", members:89, desc:"Ekspor, dokumen, logistik, buyer luar negeri.", color:"#FF6A00" },
  { id:"CT", name:"Coffee Traders", members:156, desc:"Kopi Gayo, Toraja, Kintamani — trading kopi.", color:"#15803D" },
];
export default function Circle(){
  const [joined,setJoined]=useState<Record<string,boolean>>({ BL:true });
  const [post,setPost]=useState("");
  const [posts,setPosts]=useState([{ name:"Nusantara Coffee Co.", time:"2h ago", text:"Kopi Gayo baru panen! Siapa mau sample?", likes:12 }]);
  const [q,setQ]=useState("");
  function toggle(id:string){ setJoined(j=>({...j,[id]:!j[id]})); }
  function doPost(){ const v=post.trim(); if(!v) return; setPosts([{ name:"Johan Wijay", time:"Baru saja", text:v, likes:0 }, ...posts]); setPost(""); }
  const list = CIRCLES.filter(c=>c.name.toLowerCase().includes(q.toLowerCase()));
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",color:"#0A0A0A"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontSize:22,fontWeight:900}}>VNect <span style={{fontSize:12,border:"1.5px solid #FF6A00",color:"#FF6A00",padding:"3px 10px",borderRadius:999}}>CIRCLE</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>← Back Home</a></div></div>
    <div style={{maxWidth:1100,margin:"0 auto",padding:14,display:"grid",gridTemplateColumns:"1fr 1.6fr 1fr",gap:12}}>
      {/* KIRI - judul hitam pekat, bukan bayangan */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content"}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>Circle Saya</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>Pilih komunitas bisnis kamu</div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari Circle..." style={{width:"100%",padding:10,borderRadius:999,border:"1px solid #ddd",marginTop:10}} />
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:12}}>{list.map(c=>(
          <div key={c.id} style={{border:"1px solid #eee",borderRadius:12,padding:12}}><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:8,background:c.color,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13}}>{c.id}</span><div><b style={{color:"#000"}}>{c.name}</b><div style={{fontSize:12,color:"#000"}}>{c.members} members</div></div></div><div style={{fontSize:12,color:"#000",marginTop:8}}>{c.desc}</div><button onClick={()=>toggle(c.id)} style={{marginTop:8,background: joined[c.id] ? "#D1FADF" : "#FF6A00",color: joined[c.id] ? "#065F46" : "#fff",border:"none",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>{joined[c.id] ? "✓ Joined" : "Join Circle →"}</button></div>
        ))}</div>
      </div>
      {/* TENGAH - judul hitam pekat */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content"}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>Post di Batik Lovers</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>Share info produk / tanya ke anggota Circle</div>
        <textarea value={post} onChange={e=>setPost(e.target.value)} placeholder="Share info produk / tanya ke anggota Circle..." rows={2} style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10}} />
        <button onClick={doPost} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"10px 18px",fontWeight:900,cursor:"pointer",marginTop:8}}>Posting →</button>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:14}}>{posts.map((p,i)=><div key={i} style={{borderTop:"1px solid #eee",paddingTop:12}}><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:"50%",background:"#E11D48",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12}}>NC</span><div><b style={{color:"#000"}}>{p.name}</b><div style={{fontSize:12,color:"#000"}}>Indonesia • {p.time}</div></div><button style={{marginLeft:"auto",background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"6px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>Follow</button></div><p style={{color:"#000",fontSize:14}}>{p.text}</p><img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80" style={{width:"100%",height:180,objectFit:"cover",borderRadius:12}} alt="" /><div style={{display:"flex",gap:8,marginTop:8}}><span style={{fontSize:13,fontWeight:800,color:"#000"}}>❤️ {p.likes} Like</span><span style={{fontSize:13,fontWeight:800,color:"#000"}}>💬 Comment</span><span style={{fontSize:13,fontWeight:800,color:"#000"}}>↗️ Share</span></div></div>)}</div>
      </div>
      {/* KANAN - judul hitam pekat */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content"}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>Members Online</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>Siapa aja yang lagi online</div>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:12}}>
          {[["BN","Batik Nusantara"],["PE","Pacific Export Ltd"],["BSJ","PT. Batik Solo Jaya"]].map(([id,nm])=><div key={id} style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:"50%",background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:11}}>{id}</span><span style={{fontSize:13,color:"#000",fontWeight:700}}>{nm}</span><span style={{marginLeft:"auto",width:8,height:8,borderRadius:"50%",background:"#22C55E"}}></span></div>)}
        </div>
        <div style={{fontSize:12,color:"#000",marginTop:12,background:"#F1F3F6",padding:10,borderRadius:10}}>Semua member keliatan Foto + Nama + Logo Company-nya, gak anonim.</div>
      </div>
    </div>
    <style>{`@media (max-width:800px){ div[style*="grid-template-columns: 1fr 1.6fr 1fr"]{ grid-template-columns:1fr !important; } }`}</style>
  </div>
}
