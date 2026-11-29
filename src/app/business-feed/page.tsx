"use client";
import { useState, useRef } from "react";
import { useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// BUSINESS FEED - TikTok style: running scroll down, video auto-play, supplier input
// TIDAK merubah fungsi lain. Desain Navy+Orange premium. Translate ikut bendera pusat.
type Post = { id:number; name:string; company:string; logo:string; photo:string; verified:boolean; time:string; title:string; desc:string; price:string; img:string; video?:string; likes:number; comments:number; origin:string };
const DEMO: Post[] = [
  { id:1, name:"Andi Saputra", company:"PT. Batik Solo Jaya", logo:"BSJ", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", verified:true, time:"2h ago", title:"Batik Tulis Solo - Koleksi Baru", desc:"Batik tulis tangan, 100% katun, ready 50 pcs, bisa sample dulu. Klik Chat untuk nego.", price:"$25 / pcs • MOQ 20 pcs", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80", video:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes:128, comments:24, origin:"🇮🇩 Indonesia" },
  { id:2, name:"Linda Chen", company:"Pacific Export Ltd", logo:"PE", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", verified:true, time:"4h ago", title:"Leather Tote - Premium", desc:"Kulit asli, jahitan tangan, 2 warna hitam + coklat. Sample gratis untuk bisnis.", price:"$89 / pcs • MOQ 10 pcs", img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", likes:96, comments:18, origin:"🇨🇳 China" },
  { id:3, name:"Dedi H.", company:"Batik Nusantara", logo:"BN", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", verified:true, time:"6h ago", title:"Coffee Gayo - Export Quality", desc:"Kopi Gayo Aceh, grade 1, ekspor ke 5 negara. Video proses roasting.", price:"$12 / kg • MOQ 50 kg", img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", video:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes:214, comments:42, origin:"🇮🇩 Indonesia" },
];
export default function BusinessFeed(){
  const { lang } = useLang();
  const [posts,setPosts] = useState(DEMO);
  const [tab,setTab] = useState<"ForYou"|"Following">("ForYou");
  const [showForm,setShowForm] = useState(false);
  const [f,setF] = useState({title:"",desc:"",price:"",media:""});
  const [liked,setLiked] = useState<number[]>([]);
  const [followed,setFollowed] = useState<number[]>([]);
  const addPost = ()=>{
    if(!f.title.trim()){ alert("Isi Judul dulu"); return; }
    const p: Post = { id: Date.now(), name:"Johan Wijay", company:"PT. Batik Solo Jaya", logo:"BSJ", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", verified:true, time:"Just now", title:f.title, desc:f.desc||"Keterangan dari supplier", price:f.price||"$0 • Hubungi supplier", img:f.media||"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", likes:0, comments:0, origin:"🇮🇩 Indonesia" };
    setPosts([p,...posts]); setShowForm(false); setF({title:"",desc:"",price:"",media:""});
  };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px",position:"sticky",top:0,zIndex:20}}>
        <div style={{maxWidth:720,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>BUSINESS FEED</span></div><div style={{fontSize:12,opacity:0.8}}>{t(lang,"feedDesc")}</div></div>
          <a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a>
        </div>
      </div>
      <div style={{maxWidth:720,margin:"0 auto",padding:16}}>
        <div style={{display:"flex",gap:8}}><button onClick={()=>setTab("ForYou")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:tab==="ForYou"?"#0A1A33":"#fff",color:tab==="ForYou"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>{t(lang,"forYou")}</button><button onClick={()=>setTab("Following")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:tab==="Following"?"#0A1A33":"#fff",color:tab==="Following"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>{t(lang,"following")}</button></div>
        <div style={{background:"#fff",borderRadius:20,padding:16,marginTop:14,boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><div style={{width:44,height:44,borderRadius:"50%",background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>J</div><button onClick={()=>setShowForm(!showForm)} style={{flex:1,textAlign:"left",padding:"12px 16px",borderRadius:999,border:"1px solid #eee",background:"#f6f7fb",cursor:"pointer",color:"#666"}}>Posting produk kamu? Upload Foto / Video + Keterangan...</button></div>
          {showForm && (<div style={{marginTop:12,background:"#FFF7ED",padding:14,borderRadius:14}}>
            <div style={{fontWeight:800,fontSize:14}}>📝 Input Supplier — Foto / Video + Keterangan (tampil di depan, running scroll)</div>
            <input value={f.title} onChange={e=>setF({...f,title:e.target.value})} placeholder="Judul: Batik Tulis Solo - Koleksi Baru" style={{width:"100%",padding:"11px",borderRadius:12,border:"1px solid #ddd",marginTop:10}} />
            <textarea value={f.desc} onChange={e=>setF({...f,desc:e.target.value})} placeholder="Keterangan: Batik tulis tangan, 100% katun, ready 50 pcs, bisa sample..." rows={2} style={{width:"100%",padding:"11px",borderRadius:12,border:"1px solid #ddd",marginTop:8}} />
            <input value={f.price} onChange={e=>setF({...f,price:e.target.value})} placeholder="Harga / MOQ: $25 / pcs • MOQ 20 pcs" style={{width:"100%",padding:"11px",borderRadius:12,border:"1px solid #ddd",marginTop:8}} />
            <input value={f.media} onChange={e=>setF({...f,media:e.target.value})} placeholder="Link Foto / Video (atau Upload nanti di Supabase)" style={{width:"100%",padding:"11px",borderRadius:12,border:"1px solid #ddd",marginTop:8}} />
            <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={addPost} style={{flex:1,background:"#FF6A00",color:"#fff",border:"none",padding:"12px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>✅ Posting ke Feed</button><button onClick={()=>setShowForm(false)} style={{padding:"12px 16px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer"}}>Batal</button></div>
            <div style={{fontSize:12,color:"#888",marginTop:8}}>Post ini akan muncul paling atas, running scroll ke bawah, video auto-play kayak TikTok.</div>
          </div>)}
        </div>
        <div style={{fontSize:12,color:"#888",marginTop:12,textAlign:"center"}}>⬇️ Scroll ke bawah, video play sendiri kayak TikTok • Klik post → Market / Chat Supplier</div>
        {posts.map(p=>(
          <div key={p.id} style={{background:"#fff",borderRadius:22,overflow:"hidden",marginTop:14,boxShadow:"0 10px 28px rgba(10,26,51,0.10)"}}>
            <div style={{display:"flex",gap:10,alignItems:"center",padding:14}}>
              <img src={p.photo} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" />
              <div style={{flex:1}}><div style={{fontWeight:800,fontSize:14}}>{p.name} <span style={{color:"#FF6A00"}}>✓</span></div><div style={{fontSize:12,color:"#666"}}>{p.logo} • {p.company} • {p.origin} • {p.time}</div></div>
              <button onClick={()=>setFollowed(followed.includes(p.id)?followed.filter(x=>x!==p.id):[...followed,p.id])} style={{padding:"8px 14px",borderRadius:999,border:"none",background:followed.includes(p.id)?"#eee":"#FF6A00",color:followed.includes(p.id)?"#333":"#fff",fontWeight:800,cursor:"pointer",fontSize:12}}>{followed.includes(p.id)?"✓ Following":`+ ${t(lang,"follow")}`}</button>
            </div>
            <div style={{padding:"0 14px 10px"}}><div style={{fontWeight:800}}>{p.title}</div><div style={{fontSize:13,color:"#444",marginTop:4,lineHeight:1.6}}>{p.desc}</div><div style={{fontSize:13,color:"#FF6A00",fontWeight:800,marginTop:6}}>{p.price}</div></div>
            {p.video ? <video src={p.video} autoPlay muted loop playsInline style={{width:"100%",maxHeight:420,objectFit:"cover",display:"block",background:"#000"}} /> : <img src={p.img} style={{width:"100%",maxHeight:420,objectFit:"cover",display:"block"}} alt="" />}
            <div style={{display:"flex",gap:6,padding:12}}>
              <button onClick={()=>setLiked(liked.includes(p.id)?liked.filter(x=>x!==p.id):[...liked,p.id])} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:liked.includes(p.id)?"#FFF1E6":"#f6f7fb",cursor:"pointer",fontWeight:700}}>❤️ {t(lang,"like")} {p.likes + (liked.includes(p.id)?1:0)}</button>
              <button style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#f6f7fb",cursor:"pointer",fontWeight:700}}>💬 {t(lang,"comment")} {p.comments}</button>
              <button style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#f6f7fb",cursor:"pointer",fontWeight:700}}>↗️ {t(lang,"share")}</button>
              <button onClick={()=>window.location.href="/v-market"} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",cursor:"pointer",fontWeight:800}}>🛒 Beli / Chat</button>
            </div>
          </div>
        ))}
        {posts.length===0 && <div style={{textAlign:"center",padding:30,background:"#fff",borderRadius:20,marginTop:14,color:"#888"}}>{t(lang,"noPosts")}</div>}
      </div>
    </div>
  );
}
