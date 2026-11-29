"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
// HOME VISUAL KEREN - File: src/app/page.tsx - paste total - persis gambar keren (sidebar + serigala + globe)
// Tampilan baru, fungsi lama tetap: Header 2 keadaan, Feed Live Scroll, Like/Comment/Share/Beli, Bendera jalan.

const FEED0 = [
  { id:1, name:"Johan Wijay", role:"Owner • Baru saja", text:"hello join ya 🚀", img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", product:"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&q=80", price:"Hubungi", likes:0, comments:0 },
  { id:2, name:"Andi Saputra", role:"Supplier • Batik", text:"Batik Tulis Solo — Ready Stock! Bulk order welcome.", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", product:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", price:"Rp 185.000", likes:128, comments:12 },
];
export default function HomeKeren(){
  const { lang, setLang } = useLang();
  const [isLogin,setIsLogin]=useState(true);
  const [userName,setUserName]=useState("Johan Wijay");
  const [posts,setPosts]=useState(FEED0);
  const [liked,setLiked]=useState<Record<number,boolean>>({});
  const [cart,setCart]=useState(0);
  const [q,setQ]=useState("");
  const [postText,setPostText]=useState("");
  const [showComments,setShowComments]=useState<Record<number,boolean>>({});
  const [commentText,setCommentText]=useState<Record<number,string>>({});
  const [comments,setComments]=useState<Record<number,string[]>>({});
  useEffect(()=>{ try{ document.title="V-NECT — Global B2B Marketplace"; }catch{} try{ const logged=localStorage.getItem("voinnect_login"); const n=localStorage.getItem("voinnect_name"); if(n) setUserName(n); if(logged!=="1" && !localStorage.getItem("voinnect_logged_in")){ /* demo: tetap tampil login biar sesuai gambar */ } }catch{} },[]);
  function doLogout(){ setIsLogin(false); try{ localStorage.removeItem("voinnect_login"); localStorage.removeItem("voinnect_logged_in"); }catch{} }
  function toggleLike(id:number){ setLiked(p=>({...p,[id]:!p[id]})); setPosts(ps=>ps.map(x=>x.id===id?{...x, likes: x.likes + (liked[id]?-1:1)}:x)); }
  function doBuy(p:any){ setCart(c=>c+1); alert("Masuk Keranjang: "+p.name+" — "+p.price); }
  function addComment(id:number){ const txt=(commentText[id]||"").trim(); if(!txt) return; setComments(p=>({...p,[id]:[...(p[id]||[]), txt]})); setCommentText(p=>({...p,[id]:""})); setPosts(ps=>ps.map(x=>x.id===id?{...x, comments: x.comments+1}:x)); }
  function doPost(){ const v=postText.trim(); if(!v) return; setPosts([{id:Date.now(), name:userName, role:"Owner • Baru saja", text:v, img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", product:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", price:"Hubungi", likes:0, comments:0} as any, ...posts]); setPostText(""); }
  const flag=(code:any,emoji:string)=><button key={code} onClick={()=>{ setLang(code); try{ localStorage.setItem("voinnect_lang",code);}catch{} }} style={{background:lang===code?"#FF6A00":"transparent",border:"none",borderRadius:999,padding:4,fontSize:16,cursor:"pointer"}}>{emoji}</button>;
  const filtered = posts.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()) || p.text.toLowerCase().includes(q.toLowerCase()));
  return <div style={{background:"#040B1E",minHeight:"100vh",fontFamily:"system-ui",color:"#fff",display:"flex"}}>
    <style>{`
      .sidebar{ width:220px; min-height:100vh; position:sticky; top:0; padding:16px 12px; border-right:1px solid rgba(255,255,255,0.08); display:flex; flex-direction:column; gap:6px; }
      .hero-keren{ border-radius:20px; overflow:hidden; position:relative; }
      @media (max-width:800px){ .sidebar{ display:none; } .top-pills{ display:none !important; } .hero-grid{ grid-template-columns:1fr !important; } }
    `}</style>
    {/* SIDEBAR KIRI - persis gambar */}
    <div className="sidebar">
      <div style={{textAlign:"center",padding:"8px 0 16px"}}><img src="/images/V-NECT-logo.png" onError={(e:any)=>{e.currentTarget.style.display="none";}} style={{width:110,height:"auto",objectFit:"contain"}} alt="v-nect" /><div style={{fontSize:22,fontWeight:900,marginTop:2}}>v-nect</div><div style={{fontSize:9,letterSpacing:2,opacity:0.7}}>GLOBAL BUSINESS ECOSYSTEM</div></div>
      <a href="/" style={{background:"#1E3A8A",color:"#fff",textDecoration:"none",padding:"10px 12px",borderRadius:12,fontWeight:800,fontSize:14}}>🏠 Home</a>
      <a href="#feed" style={{color:"#fff",textDecoration:"none",padding:"10px 12px",borderRadius:12,fontSize:14}}>🧭 Explore</a>
      <a href="/v-circle" style={{color:"#fff",textDecoration:"none",padding:"10px 12px",borderRadius:12,fontSize:14}}>👥 Community</a>
      <a href="/v-market" style={{color:"#fff",textDecoration:"none",padding:"10px 12px",borderRadius:12,fontSize:14}}>💼 Business</a>
      <a href="/v-hub" style={{color:"#fff",textDecoration:"none",padding:"10px 12px",borderRadius:12,fontSize:14}}>⋮⋮ More ›</a>
      <div style={{marginTop:16,background:"linear-gradient(135deg,#0A1A33,#1E3A8A)",borderRadius:14,padding:12}}><div style={{fontSize:12,fontWeight:800}}>Connect Beyond Boundaries.</div></div>
    </div>
    {/* KANAN - top + hero + feed */}
    <div style={{flex:1,minWidth:0,padding:12}}>
      {/* TOP BAR - pill menu + search + akun */}
      <div style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:999,padding:"8px 10px",flexWrap:"wrap"}}>
        <div className="top-pills" style={{display:"flex",gap:6,flexWrap:"wrap"}}><a href="#feed" style={{background:"#1E3A8A",color:"#fff",textDecoration:"none",padding:"7px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>▦ Business Feed</a><a href="/v-market" style={{color:"#fff",textDecoration:"none",padding:"7px 12px",fontSize:12}}>📈 Market</a><a href="/v-meet" style={{color:"#fff",textDecoration:"none",padding:"7px 12px",fontSize:12}}>🎬 Voice & Video Meetings</a><a href="/v-hub" style={{color:"#fff",textDecoration:"none",padding:"7px 12px",fontSize:12}}>⚡ Hub</a><a href="/v-circle" style={{color:"#fff",textDecoration:"none",padding:"7px 12px",fontSize:12}}>⭕ Circle</a></div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8}}><span style={{display:"flex",gap:2}}>{flag("id","🇮🇩")}{flag("en","🇺🇸")}{flag("zh","🇨🇳")}{flag("ja","🇯🇵")}{flag("ko","🇰🇷")}</span><span style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>🔍</span><span>🔔</span>
          {isLogin ? <><a href="/complete-profile" style={{display:"flex",alignItems:"center",gap:6,color:"#fff",textDecoration:"none",fontSize:13,fontWeight:800}}><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" style={{width:28,height:28,borderRadius:"50%",objectFit:"cover"}} alt="" />{userName} ▾</a><button onClick={doLogout} style={{background:"#2563EB",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:900,cursor:"pointer",fontSize:12}}>↪ Sign Out</button></>
          : <><a href="/auth" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:12}}>Sign In</a><a href="/auth" style={{background:"#FF6A00",color:"#fff",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:12}}>Create Free Account</a></>}
        </div>
      </div>
      {/* HERO - serigala + globe persis gambar */}
      <div className="hero-keren" style={{marginTop:12,background:"linear-gradient(135deg,#040B1E 0%,#0A1A33 55%,#0B2A6B 100%)",border:"1px solid rgba(255,255,255,0.12)",padding:22,display:"grid",gridTemplateColumns:"1.1fr 1fr",gap:16,alignItems:"center"}}>
        <div><div style={{fontSize:11,letterSpacing:2,opacity:0.8}}>V-NECT • GLOBAL B2B MARKETPLACE</div><h1 style={{fontSize:36,lineHeight:1.05,margin:"12px 0",fontWeight:900}}>Connect Beyond<br/><span style={{color:"#38BDF8"}}>Boundaries.</span></h1><p style={{fontSize:13,lineHeight:1.6,opacity:0.85,margin:0}}>Your all-in-one global B2B hub to chat, meet, and trade. Find verified suppliers, negotiate with real-time translation, request samples, and close deals — all without switching apps.</p><div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}><a href="#feed" style={{background:"#2563EB",color:"#fff",textDecoration:"none",padding:"11px 18px",borderRadius:999,fontWeight:900,fontSize:13}}>Explore Business Feed →</a><a href="/v-meet" style={{background:"rgba(255,255,255,0.12)",color:"#fff",textDecoration:"none",padding:"11px 18px",borderRadius:999,fontWeight:800,fontSize:13}}>▶ Watch Demo</a></div><div style={{display:"flex",gap:14,marginTop:14,fontSize:12,opacity:0.85,flexWrap:"wrap"}}><span>🌐 Global Network</span><span>🛡 Trusted & Secure</span><span>⚡ Real-Time Connect</span></div></div>
        <div style={{position:"relative",textAlign:"center"}}><img src="/images/globe-network-transparent.png" style={{width:"100%",borderRadius:16,opacity:0.9}} alt="" /><img src="/images/V-NECT-logo.png" style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"62%",filter:"drop-shadow(0 16px 32px rgba(0,0,0,0.6))",background:"transparent"}} onError={(e:any)=>{e.currentTarget.style.display="none";}} alt="v-nect wolf" /></div>
      </div>
      {/* FEED */}
      <div id="feed" style={{marginTop:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2 style={{margin:0,fontSize:18}}>▎ Business Feed <span style={{fontSize:11,color:"#22C55E"}}>• LIVE — scroll for updates</span></h2><div style={{display:"flex",gap:8,alignItems:"center"}}><span>🔍</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari produk / company..." style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",color:"#fff",padding:"8px 12px",borderRadius:999,fontSize:12,width:160}} /><span style={{fontSize:12}}>👤 {userName} ▾</span></div></div>
        <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:999,padding:8,marginTop:12,display:"flex",gap:10,alignItems:"center"}}><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" style={{width:36,height:36,borderRadius:"50%",objectFit:"cover"}} alt="" /><input value={postText} onChange={e=>setPostText(e.target.value)} placeholder="Share a post, what's new about your business? Product, Activity, or Announcement..." style={{flex:1,background:"transparent",border:"none",color:"#fff",outline:"none",fontSize:13}} /><button onClick={doPost} style={{background:"#2563EB",color:"#fff",border:"none",borderRadius:999,padding:"9px 16px",fontWeight:900,cursor:"pointer",fontSize:12}}>✈ Post</button></div>
        <div style={{display:"flex",flexDirection:"column",gap:14,marginTop:14}}>{filtered.map(p=>(
          <div key={p.id} style={{background:"linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))",border:"1px solid rgba(255,255,255,0.1)",borderRadius:16,padding:14}}>
            <div style={{display:"flex",gap:10,alignItems:"center"}}><img src={p.img} style={{width:40,height:40,borderRadius:"50%",objectFit:"cover"}} alt="" /><div><div style={{fontWeight:900,fontSize:14}}>{p.name} ✓</div><div style={{fontSize:11,opacity:0.7}}>{p.role}</div></div><span style={{marginLeft:"auto",background:"#14532D",padding:"4px 10px",borderRadius:999,fontSize:11,fontWeight:900}}>LIVE</span><span>⋯</span></div>
            <p style={{fontSize:14,margin:"12px 0"}}>{p.text}</p>
            <img src={p.product} style={{width:"100%",height:240,objectFit:"cover",borderRadius:12}} alt="" />
            <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}><button onClick={()=>toggleLike(p.id)} style={{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",borderRadius:999,padding:"8px 14px",cursor:"pointer",fontWeight:800}}>{liked[p.id]?"❤️":"🤍"} {p.likes} Like</button><button onClick={()=>setShowComments(s=>({...s,[p.id]:!s[p.id]}))} style={{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",borderRadius:999,padding:"8px 14px",cursor:"pointer",fontWeight:800}}>💬 {p.comments} Comment</button><button onClick={()=>{ try{ navigator.clipboard.writeText(location.origin+"/#post-"+p.id); alert("Link tersalin!"); }catch{} }} style={{background:"transparent",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",borderRadius:999,padding:"8px 14px",cursor:"pointer",fontWeight:800}}>↗️ Share</button><button onClick={()=>doBuy(p)} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer",marginLeft:"auto"}}>Beli — {p.price} • 🛒 {cart}</button></div>
            {showComments[p.id] && <div style={{marginTop:12,background:"rgba(0,0,0,0.3)",padding:12,borderRadius:12}}>{(comments[p.id]||[]).map((c,i)=><div key={i} style={{fontSize:13,padding:"4px 0"}}><b>{userName}:</b> {c}</div>)}<div style={{display:"flex",gap:8,marginTop:8}}><input value={commentText[p.id]||""} onChange={e=>setCommentText(s=>({...s,[p.id]:e.target.value}))} placeholder="Tulis comment..." style={{flex:1,padding:10,borderRadius:999,border:"1px solid rgba(255,255,255,0.2)",background:"transparent",color:"#fff"}} /><button onClick={()=>addComment(p.id)} style={{background:"#fff",color:"#000",border:"none",borderRadius:999,padding:"10px 14px",fontWeight:900,cursor:"pointer"}}>Kirim</button></div></div>}
          </div>
        ))}</div>
        <div style={{textAlign:"center",padding:18,fontSize:12,opacity:0.6}}>↓ Scroll terus — Feed masih ada di bawah ↓</div>
      </div>
    </div>
  </div>
}
