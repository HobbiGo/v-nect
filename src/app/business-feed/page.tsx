"use client";
import { useState } from "react";
import { LangProvider, useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// BUSINESS FEED STEP 4 - Bendera IKUT bahasa awal (tidak ada bendera sendiri per halaman), Like/Comment/Share/Beli SEMUA BISA DI-KLIK
// Beli -> masuk Keranjang (localStorage voinnect_cart) + ke Market pemilik profil itu (?supplier=Company)
type Post = { id:number; name:string; company:string; logo:string; photo:string; time:string; title:string; desc:string; price:number; priceLabel:string; img:string; video?:string; likes:number; comments:{name:string; text:string}[]; origin:string };
const DEMO: Post[] = [
  { id:1, name:"Andi Saputra", company:"PT. Batik Solo Jaya", logo:"BSJ", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", time:"2h ago", title:"Batik Tulis Solo - Koleksi Baru", desc:"Batik tulis tangan, 100% katun, ready 50 pcs, bisa sample dulu.", price:25, priceLabel:"$25 / pcs • MOQ 20 pcs", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80", video:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes:128, comments:[{name:"Linda Chen", text:"Boleh sample 2 pcs?"}], origin:"🇮🇩 Indonesia" },
  { id:2, name:"Linda Chen", company:"Pacific Export Ltd", logo:"PE", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", time:"4h ago", title:"Leather Tote - Premium", desc:"Kulit asli, jahitan tangan, 2 warna hitam + coklat.", price:89, priceLabel:"$89 / pcs • MOQ 10 pcs", img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", likes:96, comments:[], origin:"🇨🇳 China" },
  { id:3, name:"Dedi H.", company:"Batik Nusantara", logo:"BN", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", time:"6h ago", title:"Coffee Gayo - Export Quality", desc:"Kopi Gayo Aceh, grade 1, ekspor ke 5 negara.", price:12, priceLabel:"$12 / kg • MOQ 50 kg", img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", video:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", likes:214, comments:[], origin:"🇮🇩 Indonesia" },
];
function FeedInner(){
  const { lang } = useLang();
  const [posts,setPosts] = useState(DEMO);
  const [liked,setLiked] = useState<number[]>([]);
  const [followed,setFollowed] = useState<number[]>([]);
  const [openComment,setOpenComment] = useState<number|null>(null);
  const [commentText,setCommentText] = useState("");
  const [toast,setToast] = useState("");
  const showToast = (s:string)=>{ setToast(s); setTimeout(()=>setToast(""),2200); };
  const doLike = (id:number)=>{ const has = liked.includes(id); setLiked(has?liked.filter(x=>x!==id):[...liked,id]); setPosts(posts.map(p=>p.id===id?{...p, likes: p.likes + (has?-1:1)}:p)); };
  const doComment = (id:number)=>{ if(!commentText.trim()){ showToast("Isi komentar dulu"); return; } const me = (typeof window!=="undefined" && localStorage.getItem("voinnect_name")) || "Kamu"; setPosts(posts.map(p=>p.id===id?{...p, comments:[...p.comments, {name:me, text:commentText}]}:p)); setCommentText(""); showToast("✅ Komentar terkirim"); };
  const doShare = async (p:Post)=>{ const link = `${window.location.origin}/business-feed?post=${p.id}`; try{ await navigator.clipboard.writeText(link); showToast("✅ Link post tersalin — kirim ke WA / Chat"); }catch{ showToast(link); } };
  const doBuy = (p:Post)=>{ try{ const cur = JSON.parse(localStorage.getItem("voinnect_cart")||"[]"); const next = [...cur, {id:p.id, name:p.title, company:p.company, price:p.price, img:p.img}]; localStorage.setItem("voinnect_cart", JSON.stringify(next)); }catch{} showToast(`✅ ${p.title} masuk Keranjang — Membuka Market ${p.company}...`); setTimeout(()=>{ window.location.href=`/v-market?supplier=${encodeURIComponent(p.company)}`; }, 900); };
  const doChat = (p:Post)=>{ showToast(`Membuka Chat dengan ${p.name} • ${p.company}...`); setTimeout(()=>{ window.location.href="/chat"; }, 700); };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px",position:"sticky",top:0,zIndex:20}}><div style={{maxWidth:720,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontWeight:900,fontSize:20,whiteSpace:"nowrap"}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>BUSINESS FEED</span></div><div style={{fontSize:12,opacity:0.8}}>Bahasa ikut pilihan awal di Home / Auth — tidak perlu pilih bendera lagi di sini. 🌐 {lang.toUpperCase()}</div></div><a href="/" style={{background:"linear-gradient(135deg,#FF7A00,#FF6A00)",color:"#fff",padding:"10px 16px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13,whiteSpace:"nowrap",boxShadow:"0 6px 16px rgba(255,106,0,0.35)"}}>⌂ Back Home</a></div></div>
      {toast && <div style={{position:"fixed",top:70,left:"50%",transform:"translateX(-50%)",background:"#0A1A33",color:"#fff",padding:"10px 18px",borderRadius:999,fontSize:13,fontWeight:700,zIndex:100}}>{toast}</div>}
      <div style={{maxWidth:720,margin:"0 auto",padding:16}}>
        <div style={{fontSize:12,color:"#888",textAlign:"center"}}>⬇️ Scroll ke bawah, video play sendiri • Like / Comment / Share / Beli semua bisa di-klik</div>
        {posts.map(p=>(
          <div key={p.id} style={{background:"#fff",borderRadius:22,overflow:"hidden",marginTop:14,boxShadow:"0 10px 28px rgba(10,26,51,0.10)"}}>
            <div style={{display:"flex",gap:10,alignItems:"center",padding:14}}><img src={p.photo} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" /><div style={{flex:1}}><div style={{fontWeight:800,fontSize:14}}>{p.name} ✓</div><div style={{fontSize:12,color:"#666"}}>{p.logo} • {p.company} • {p.origin} • {p.time}</div></div><button onClick={()=>setFollowed(followed.includes(p.id)?followed.filter(x=>x!==p.id):[...followed,p.id])} style={{padding:"8px 14px",borderRadius:999,border:"none",background:followed.includes(p.id)?"#eee":"#FF6A00",color:followed.includes(p.id)?"#333":"#fff",fontWeight:800,cursor:"pointer",fontSize:12}}>{followed.includes(p.id)?"✓ Following":`+ ${t(lang,"follow")}`}</button></div>
            <div style={{padding:"0 14px 10px"}}><div style={{fontWeight:800}}>{p.title}</div><div style={{fontSize:13,color:"#444",marginTop:4,lineHeight:1.6}}>{p.desc}</div><div style={{fontSize:13,color:"#FF6A00",fontWeight:800,marginTop:6}}>{p.priceLabel}</div></div>
            {p.video ? <video src={p.video} autoPlay muted loop playsInline style={{width:"100%",maxHeight:420,objectFit:"cover",display:"block",background:"#000"}} /> : <img src={p.img} style={{width:"100%",maxHeight:420,objectFit:"cover",display:"block"}} alt="" />}
            <div style={{display:"flex",gap:6,padding:12}}>
              <button onClick={()=>doLike(p.id)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:liked.includes(p.id)?"#FFF1E6":"#f6f7fb",cursor:"pointer",fontWeight:700}}>❤️ {t(lang,"like")} {p.likes}</button>
              <button onClick={()=>setOpenComment(openComment===p.id?null:p.id)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:openComment===p.id?"#FFF1E6":"#f6f7fb",cursor:"pointer",fontWeight:700}}>💬 {t(lang,"comment")} {p.comments.length}</button>
              <button onClick={()=>doShare(p)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#f6f7fb",cursor:"pointer",fontWeight:700}}>↗️ {t(lang,"share")}</button>
            </div>
            <div style={{display:"flex",gap:8,padding:"0 12px 12px"}}><button onClick={()=>doBuy(p)} style={{flex:1,padding:"12px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",cursor:"pointer",fontWeight:800}}>🛒 {t(lang,"buy")} / {t(lang,"addCart")} — {p.company}</button><button onClick={()=>doChat(p)} style={{padding:"12px 16px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",cursor:"pointer",fontWeight:800}}>💬 Chat</button></div>
            {openComment===p.id && (<div style={{padding:"0 12px 12px"}}>{p.comments.map((c,i)=>(<div key={i} style={{fontSize:13,background:"#f6f7fb",padding:"8px 12px",borderRadius:12,marginBottom:6}}><b>{c.name}:</b> {c.text}</div>))}<div style={{display:"flex",gap:8}}><input value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Tulis komentar..." style={{flex:1,padding:"10px 12px",borderRadius:999,border:"1px solid #ddd"}} /><button onClick={()=>doComment(p.id)} style={{padding:"10px 16px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",fontWeight:800,cursor:"pointer"}}>Kirim →</button></div></div>)}
          </div>
        ))}
      </div>
    </div>
  );
}
export default function BusinessFeedPage(){ return (<LangProvider><FeedInner /></LangProvider>); }
