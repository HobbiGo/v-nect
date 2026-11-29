"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
// HOME FINAL + LOGO + BENDERA FIX - File: src/app/page.tsx - paste total - jam diganti logo, bendera fix
// Header 2 keadaan: Login = Nama + Sign Out aja. Logout = Sign In + Create Free Account aja.
// Hero: Connect Beyond Boundaries - persis visual OK. Bar dobel Account Insights DIHAPUS.
// Business Feed: REAL LIVE + SCROLL ke bawah, Like/Comment/Share/Beli hidup.

const FEED = [
  { id:1, name:"Andi Saputra", role:"Supplier • Batik", time:"2 jam lalu", text:"Batik Tulis Solo — Ready Stock! Bulk order welcome. Sample bisa dikirim hari ini.", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", product:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", price:"Rp 185.000", likes:128, comments:12 },
  { id:2, name:"Metta", role:"Owner • Bekasi", time:"3 jam lalu", text:"Kopi Robusta Temanggung — baru panen! Cocok untuk cafe & reseller.", img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80", product:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80", price:"Rp 95.000", likes:89, comments:8 },
  { id:3, name:"Yuki Tanaka", role:"Buyer • Tokyo", time:"5 jam lalu", text:"Looking for verified rattan furniture supplier. MOQ 100 pcs. Please DM!", img:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80", product:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80", price:"Hubungi", likes:210, comments:24 },
  { id:4, name:"Chen Wei", role:"Buyer • Guangzhou", time:"7 jam lalu", text:"Need batik fabric 500m for export. Real-time translation helps a lot!", img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80", product:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", price:"Hubungi", likes:156, comments:18 },
  { id:5, name:"Johan Wijay", role:"Owner • PT. Batik Solo Jaya", time:"1 hari lalu", text:"Open for global partnership. Samples ready, let's meet on V-Meet!", img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", product:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", price:"Rp 250.000", likes:342, comments:31 },
];
export default function Home(){
  const { lang, setLang } = useLang();
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState("Johan Wijay");
  const [posts, setPosts] = useState(FEED);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [commentText, setCommentText] = useState<Record<number, string>>({});
  const [comments, setComments] = useState<Record<number, string[]>>({});
  const [cart, setCart] = useState(0);
  const [showComments, setShowComments] = useState<Record<number, boolean>>({});
  const [soundOn, setSoundOn] = useState(false); // TikTok: sekali tap, semua video bersuara

  useEffect(()=>{ try{
    const n = localStorage.getItem("voinnect_name") || localStorage.getItem("voinnect_user_name") || "";
    const logged = localStorage.getItem("voinnect_login") || localStorage.getItem("voinnect_logged_in") || localStorage.getItem("vnect_login");
    // Kalau ada session Supabase, anggap sudah login juga
    const hasSupabase = Object.keys(localStorage).some(k=>k.startsWith("sb-") && localStorage.getItem(k)?.includes("access_token"));
    const urlLogin = new URLSearchParams(window.location.search).get("login");
    if(logged==="1" || hasSupabase || urlLogin==="1"){ setIsLogin(true); if(n) setUserName(n); try{ localStorage.setItem("voinnect_login","1"); localStorage.setItem("voinnect_logged_in","1"); if(n) localStorage.setItem("voinnect_name", n); }catch{} }
  }catch{} },[]);
  function doLogin(){ setIsLogin(true); try{ localStorage.setItem("voinnect_login","1"); localStorage.setItem("voinnect_logged_in","1"); localStorage.setItem("voinnect_name", userName); }catch{} }
  function doLogout(){ setIsLogin(false); try{ localStorage.removeItem("voinnect_login"); localStorage.removeItem("voinnect_logged_in"); localStorage.removeItem("vnect_login"); }catch{} }
  function toggleLike(id:number){ setLiked(p=>({...p,[id]:!p[id]})); setPosts(ps=>ps.map(x=>x.id===id?{...x, likes: x.likes + (liked[id]?-1:1)}:x)); }
  function addComment(id:number){ const txt=(commentText[id]||"").trim(); if(!txt){ if(!isLogin){ alert("Sign In dulu untuk Comment!"); } return; } setComments(p=>({...p,[id]:[...(p[id]||[]), txt]})); setCommentText(p=>({...p,[id]:""})); setPosts(ps=>ps.map(x=>x.id===id?{...x, comments: x.comments+1}:x)); }
  function doBuy(p:any){ if(!isLogin){ alert("Sign In dulu untuk Beli!"); return; } setCart(c=>c+1); alert(`Ditambah ke Keranjang: ${p.text.slice(0,30)}... — ${p.price}`); }
  function doShare(p:any){ const link = location.origin + "/#post-" + p.id; try{ navigator.clipboard.writeText(link); alert("Link Post tersalin!"); }catch{ alert(link); } setPosts(ps=>ps.map(x=>x.id===p.id?{...x, likes: x.likes}:x)); }

  const flag = (code:any, emoji:string) => <button key={code} onClick={()=>{ setLang(code); try{ localStorage.setItem("voinnect_lang", code); document.documentElement.lang = code; }catch{} }} style={{background: lang===code ? "#FF6A00" : "transparent", border:"none", borderRadius:999, padding:4, fontSize:18, cursor:"pointer", lineHeight:1}}>{emoji}</button>;
  const T = (id:string, en:string, zh:string, ja:string, ko:string) => lang==="id"?id:lang==="en"?en:lang==="zh"?zh:lang==="ja"?ja:ko;

  return <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui",color:"#0A1A33"}}>
    <style>{`
      .hero-presisi{ padding:16px !important; gap:12px !important; align-items:center !important; }
      .hero-logo{ max-width:280px !important; width:100% !important; }
      @media (max-width:640px){
        .hero-presisi{ grid-template-columns:1fr !important; padding:14px !important; gap:8px !important; text-align:left !important; }
        .hero-presisi h1{ font-size:26px !important; line-height:1.15 !important; margin:8px 0 8px !important; }
        .hero-logo{ max-width:220px !important; margin:0 auto !important; display:block !important; }
        .hero-sub{ font-size:13px !important; line-height:1.5 !important; }
      }
    `}</style>
    {/* HEADER - 2 keadaan, tidak dicampur */}
    <div style={{background:"#0A1A33",color:"#fff",position:"sticky",top:0,zIndex:50}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"12px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
        <a href="/" style={{textDecoration:"none",color:"#fff",fontSize:22,fontWeight:900,letterSpacing:0.5}}>VN<span style={{color:"#FF6A00"}}>NECT</span></a>
        <div style={{display:"flex",gap:14,fontSize:13,fontWeight:700,flexWrap:"wrap"}}><a href="#feed" style={{color:"#fff",textDecoration:"none"}}>{T("Business Feed","Business Feed","商业动态","ビジネスフィード","비즈니스 피드")}</a><a href="/v-market" style={{color:"#fff",textDecoration:"none"}}>{T("Market","Market","市场","マーケット","마켓")}</a><a href="/v-meet" style={{color:"#fff",textDecoration:"none"}}>{T("Voice & Video Meetings","Voice & Video Meetings","语音视频会议","音声・ビデオ会議","음성 및 영상 회의")}</a><a href="/v-hub" style={{color:"#fff",textDecoration:"none"}}>Hub</a><a href="/v-circle" style={{color:"#fff",textDecoration:"none"}}>Circle</a></div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{display:"flex",gap:2}}>{flag("id","🇮🇩")}{flag("en","🇺🇸")}{flag("zh","🇨🇳")}{flag("ja","🇯🇵")}{flag("ko","🇰🇷")}</span>
          {isLogin ? <>
            <a href="/complete-profile" style={{display:"flex",alignItems:"center",gap:8,color:"#fff",textDecoration:"none",fontSize:13,fontWeight:800}}><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" style={{width:32,height:32,borderRadius:"50%",objectFit:"cover"}} alt="" />{userName}</a>
            <button onClick={doLogout} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:900,cursor:"pointer",fontSize:13}}>Sign Out</button>
          </> : <>
            <a href="/auth" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>Sign In</a>
            <a href="/auth" style={{background:"#FF6A00",color:"#fff",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>Create Free Account</a>
          </>}
        </div>
      </div>
    </div>

    {/* HERO - Connect Beyond Boundaries - bersih, tanpa bar dobel */}
    <div style={{maxWidth:1080,margin:"0 auto",padding:14}}>
      <div className="hero-presisi" style={{background:"linear-gradient(135deg,#0A1A33 0%,#1E3A8A 100%)",borderRadius:18,padding:16,display:"grid",gridTemplateColumns:"1.15fr 1fr",gap:12,alignItems:"center",color:"#fff",overflow:"hidden"}}>
        <div>
          <div style={{fontSize:11,letterSpacing:2,fontWeight:800,color:"#FFB37A"}}>VNECT • GLOBAL B2B MARKETPLACE</div>
          <h1 style={{fontSize:32,lineHeight:1.15,margin:"12px 0 10px",fontWeight:900}}>{T("Connect Beyond Boundaries","Connect Beyond Boundaries","超越边界","境界を超えてつながる","경계를 넘어 연결")}</h1>
          <p className="hero-sub" style={{fontSize:14,lineHeight:1.6,opacity:0.9,margin:0}}>{T("Your all-in-one global B2B hub to chat, meet, and trade. Find verified suppliers, negotiate with real-time translation, request samples, and close deals — all without switching apps.","Your all-in-one global B2B hub to chat, meet, and trade. Find verified suppliers, negotiate with real-time translation, request samples, and close deals — all without switching apps.","您的一站式全球B2B中心，可聊天、会面和交易。寻找经过验证的供应商，通过实时翻译进行谈判，索取样品并达成交易 — 无需切换应用。","チャット、ミーティング、取引ができるオールインワンのグローバルB2Bハブ。認証済みサプライヤーを見つけ、リアルタイム翻訳で交渉し、サンプルを依頼し、取引を成立 — アプリを切り替える必要はありません。","채팅, 미팅, 거래를 위한 올인원 글로벌 B2B 허브. 검증된 공급업체를 찾고, 실시간 번역으로 협상하고, 샘플을 요청하고, 거래를 성사하세요 — 앱을 전환할 필요 없이.")}</p>
          <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}>
            {!isLogin && <a href="/auth" style={{background:"#FF6A00",color:"#fff",textDecoration:"none",padding:"12px 18px",borderRadius:999,fontWeight:900,fontSize:14}}>Create Free Account →</a>}
            <a href="#feed" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"12px 18px",borderRadius:999,fontWeight:900,fontSize:14}}>Explore Business Feed ↓</a>
          </div>
          {isLogin && <div style={{marginTop:12,fontSize:13}}>🛒 {T("Keranjang","Cart","购物车","カート","장바구니")}: {cart} • {T("Selamat datang kembali","Welcome back","欢迎回来","おかえりなさい","다시 오신 것을 환영합니다")}, {userName}</div>}
        </div>
        {/* HERO KANAN - GLOBE PERSIS FOTO, bukan logo */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",alignSelf:"center"}}>
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" style={{width:"100%",maxWidth:360,height:"auto",objectFit:"contain",filter:"drop-shadow(0 12px 24px rgba(0,0,0,0.4))",borderRadius:16}} alt="Global Network Globe" />
          <div style={{color:"#fff",fontWeight:800,marginTop:8,fontSize:13,textAlign:"center"}}>VNECT • Global B2B Hub</div>
          <div style={{color:"rgba(255,255,255,0.75)",fontSize:11,marginTop:2,textAlign:"center"}}>Chat • Meet • Trade — All in One</div>
        </div>
        </div>
      </div>

      {/* BUSINESS FEED - REAL LIVE + SCROLL KE BAWAH */}
      <div id="feed" style={{marginTop:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}><h2 style={{margin:0,fontSize:20}}>{T("Business Feed","Business Feed","商业动态","ビジネスフィード","비즈니스 피드")} • <span style={{fontSize:13,color:"#22C55E"}}>● LIVE — scroll ke bawah</span></h2><span style={{fontSize:13}}>🛒 {cart} • {isLogin ? userName : T("Belum login — Sign In untuk Like/Beli","Not logged in — Sign In to Like/Buy","未登录 — 登录后可点赞/购买","未ログイン — いいね/購入にはログイン","로그인 안됨 — 좋아요/구매는 로그인 필요")}</span></div>
        {!isLogin && <div style={{background:"#FFF7ED",border:"1px solid #FDBA74",padding:12,borderRadius:12,marginTop:10,fontSize:13}}>👀 Kamu bisa liat Feed & scroll. Untuk Like / Comment / Beli, klik <a href="/auth" style={{color:"#FF6A00",fontWeight:800}}>Sign In</a> dulu.</div>}
        {/* BUAT POST - cuma kalau login */}
        {isLogin && <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12,boxShadow:"0 4px 16px rgba(0,0,0,0.06)",display:"flex",gap:10}}><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" style={{width:40,height:40,borderRadius:"50%",objectFit:"cover"}} alt="" /><input placeholder="Apa yang mau kamu post, Johan? Produk / Kegiatan / Lowongan..." style={{flex:1,padding:12,borderRadius:999,border:"1px solid #ddd"}} onKeyDown={(e)=>{ if(e.key==="Enter"){ const v=(e.target as any).value.trim(); if(v){ setPosts([{id:Date.now(), name:userName, role:"Owner", time:"Baru saja", text:v, img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", product:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", price:"Hubungi", likes:0, comments:0} as any, ...posts]); (e.target as any).value=""; } } }} /><button style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"10px 16px",fontWeight:900,cursor:"pointer"}}>Post</button></div>}

        <div style={{marginTop:12,display:"flex",flexDirection:"column",gap:14}}>
          {posts.map(p=>(
            <div key={p.id} id={"post-"+p.id} style={{background:"#fff",borderRadius:16,padding:16,boxShadow:"0 4px 16px rgba(0,0,0,0.06)"}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}><img src={p.img} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" /><div><div style={{fontWeight:800}}>{p.name} </div><div style={{fontSize:12,color:"#666"}}>{p.role} • {p.time}</div></div><span style={{marginLeft:"auto",fontSize:12,background:"#EAF7EE",padding:"4px 8px",borderRadius:999}}>● LIVE</span></div>
              <p style={{margin:"12px 0",fontSize:14,lineHeight:1.6}}>{p.text}</p>
              {p.id===1 ? <div style={{position:"relative",borderRadius:12,overflow:"hidden",background:"#000"}} onClick={()=>setSoundOn(s=>!s)}>
                <video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" autoPlay muted={!soundOn} loop playsInline preload="auto" style={{width:"100%",height:280,objectFit:"cover",display:"block"}} />
                <div style={{position:"absolute",top:8,left:8,background:soundOn?"#22C55E":"#FF6A00",color:"#fff",fontSize:11,fontWeight:900,padding:"5px 10px",borderRadius:999}}>{soundOn ? "🔊 SUARA ON • Kayak TikTok" : "🔇 Tap Video Untuk Suara • Kayak TikTok"}</div>
                <div style={{position:"absolute",bottom:8,right:8,background:"rgba(0,0,0,0.65)",color:"#fff",fontSize:12,fontWeight:900,padding:"6px 10px",borderRadius:999}}>{soundOn ? "🔊" : "🔇"}</div>
                {!soundOn && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{width:64,height:64,borderRadius:"50%",background:"rgba(255,255,255,0.9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>▶️</span></div>}
              </div> : <img src={p.product} style={{width:"100%",height:220,objectFit:"cover",borderRadius:12}} alt="" />}
              <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
                <button onClick={()=>{ if(!isLogin){ alert("Sign In dulu untuk Like!"); return; } toggleLike(p.id); }} style={{background: liked[p.id] ? "#FFE4E6" : "#f6f7fb",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer"}}>{liked[p.id]?"❤️":"🤍"} {p.likes} Like</button>
                <button onClick={()=>setShowComments(s=>({...s,[p.id]:!s[p.id]}))} style={{background:"#f6f7fb",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer"}}>💬 {p.comments} Comment</button>
                <button onClick={()=>doShare(p)} style={{background:"#f6f7fb",border:"none",borderRadius:999,padding:"8px 14px",fontWeight:800,cursor:"pointer"}}>↗️ Share</button>
                <button onClick={()=>doBuy(p)} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"8px 16px",fontWeight:900,cursor:"pointer",marginLeft:"auto"}}>Beli — {p.price}</button>
              </div>
              {showComments[p.id] && <div style={{marginTop:12,background:"#f6f7fb",padding:12,borderRadius:12}}>
                {(comments[p.id]||[]).map((c,i)=><div key={i} style={{fontSize:13,padding:"6px 0",borderBottom:"1px solid #eee"}}><b>{userName}:</b> {c}</div>)}
                <div style={{display:"flex",gap:8,marginTop:8}}><input value={commentText[p.id]||""} onChange={e=>setCommentText(s=>({...s,[p.id]:e.target.value}))} placeholder="Tulis comment..." style={{flex:1,padding:10,borderRadius:999,border:"1px solid #ddd"}} /><button onClick={()=>addComment(p.id)} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:999,padding:"10px 14px",fontWeight:800,cursor:"pointer"}}>Kirim</button></div>
              </div>}
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",padding:20,fontSize:13,color:"#888"}}>↓ Scroll terus — Feed masih ada di bawah ↓ • Udah mentok? Tarik ke bawah untuk refresh</div>
      </div>
    </div>
}
