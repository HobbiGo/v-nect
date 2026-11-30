"use client";
import { useState, useEffect } from "react";
// HOME RAPI - Mobile-first, enak dilihat & digunakan - File: src/app/page.tsx - paste total
// HOME RAPI
const DICT:any = {
  id:{ hero1:"Connect Beyond", hero2:"Boundaries.", sub:"Pusat B2B global all-in-one untuk chat, meet, dan dagang. Cari supplier terverifikasi, negosiasi dengan terjemahan real-time, minta sampel, dan tutup deal — tanpa pindah aplikasi.", explore:"Jelajahi Marketplace", demo:"V-Meet", feed:"Business Feed", search:"Cari produk / perusahaan...", postPh:"Bagikan post, produk, atau update...", post:"Post", signIn:"Sign In", signOut:"Sign Out", home:"Home", market:"Market", hub:"Hub", circle:"Circle", meet:"V-Meet", inbox:"Inbox", chat:"Chat" },
  en:{ hero1:"Connect Beyond", hero2:"Boundaries.", sub:"Your all-in-one global B2B hub to chat, meet, and trade. Find verified suppliers, negotiate with real-time translation, request samples, and close deals — all without switching apps.", explore:"Explore Marketplace", demo:"V-Meet", feed:"Business Feed", search:"Search products / companies...", postPh:"Share a post, product, or update...", post:"Post", signIn:"Sign In", signOut:"Sign Out", home:"Home", market:"Market", hub:"Hub", circle:"Circle", meet:"V-Meet", inbox:"Inbox", chat:"Chat" },
  cn:{ hero1:"Connect Beyond", hero2:"Boundaries.", sub:"您的一站式全球 B2B 中心，可聊天、开会和交易。寻找经过验证的供应商，用实时翻译进行谈判，索取样品并达成交易 — 无需切换应用。", explore:"探索市场", demo:"Meet 演示", feed:"商业动态", search:"搜索产品 / 公司...", postPh:"分享帖子、产品或动态...", post:"发布", signIn:"登录", signOut:"退出", home:"首页", market:"市场", hub:"中心", circle:"圈子", meet:"V-Meet", inbox:"收件箱", chat:"聊天" },
  jp:{ hero1:"Connect Beyond", hero2:"Boundaries.", sub:"チャット、会議、取引ができるオールインワンのグローバル B2B ハブ。認証済みサプライヤーを見つけ、リアルタイム翻訳で交渉し、サンプルを依頼して成約 — アプリを切り替えずに。", explore:"マーケットを見る", demo:"Meet デモ", feed:"ビジネス フィード", search:"製品 / 会社を検索...", postPh:"投稿、製品、更新を共有...", post:"投稿", signIn:"ログイン", signOut:"ログアウト", home:"ホーム", market:"マーケット", hub:"ハブ", circle:"サークル", meet:"V-Meet", inbox:"受信箱", chat:"チャット" },
  kr:{ hero1:"Connect Beyond", hero2:"Boundaries.", sub:"채팅, 회의, 거래를 위한 올인원 글로벌 B2B 허브. 검증된 공급업체를 찾고 실시간 번역으로 협상하고 샘플을 요청하고 거래를 성사하세요 — 앱을 전환하지 않고.", explore:"마켓 둘러보기", demo:"Meet 데모", feed:"비즈니스 피드", search:"제품 / 회사 검색...", postPh:"게시물, 제품 또는 업데이트 공유...", post:"게시", signIn:"로그인", signOut:"로그아웃", home:"홈", market:"마켓", hub:"허브", circle:"서클", meet:"V-Meet", inbox:"받은편지함", chat:"채팅" },
};
const FLAGS:any = { id:"🇮🇩", en:"🇺🇸", cn:"🇨🇳", jp:"🇯🇵", kr:"🇰🇷" };
export default function Home(){
  const [lang,setLang]=useState("id");
  const [q,setQ]=useState(""); const [postText,setPostText]=useState("");
  const [posts,setPosts]=useState([{name:"Johan Wijay", time:"Baru saja", text:"Kopi Gayo baru panen! Siapa mau sample?", likes:12, img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", video:""}]);
  const [postImg,setPostImg]=useState(""); const [postVideo,setPostVideo]=useState("");
  const T = DICT[lang]||DICT.id;
  useEffect(()=>{ try{ const s = localStorage.getItem("vnect-lang")||localStorage.getItem("voinnect_lang"); if(s && DICT[s]) setLang(s); }catch(e){} },[]);
  function setL(l:string){ setLang(l); try{ localStorage.setItem("vnect-lang",l); localStorage.setItem("voinnect_lang",l); }catch(e){} }
  function doPost(){ const v=postText.trim(); if(!v && !postImg && !postVideo) return; setPosts([{name:"Johan Wijay", time:"Baru saja", text:v||"Produk baru!", likes:0, img:postImg, video:postVideo}, ...posts]); setPostText(""); setPostImg(""); setPostVideo(""); }
  function onPickFile(e:any){ const f=e.target.files?.[0]; if(!f) return; const url=URL.createObjectURL(f); if(f.type.startsWith("video")) setPostVideo(url); else setPostImg(url); }
  return <div style={{background:"#040B1E",minHeight:"100vh",color:"#fff",fontFamily:"system-ui",boxSizing:"border-box",width:"100%",maxWidth:"100vw",overflowX:"hidden"}}>
    {/* TOP BAR RAPI - 1 baris, wrap kalau sempit */}
    <div style={{maxWidth:1100,margin:"0 auto",padding:"12px 16px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",boxSizing:"border-box",width:"100%"}}>
      <img src="/images/V-NECT-logo.png" style={{width:44,height:44,objectFit:"contain"}} alt="V-NECT" />
      <div style={{lineHeight:1}}><b style={{fontSize:20,letterSpacing:0.5}}>V-NECT</b><div style={{fontSize:10,opacity:0.6,letterSpacing:2}}>GLOBAL BUSINESS ECOSYSTEM</div></div>
      <div style={{display:"flex",gap:4,marginLeft:"auto",flexWrap:"wrap"}}>{Object.entries(FLAGS).map(([k,v]:any)=>(<button key={k} onClick={()=>setL(k)} style={{background:lang===k?"#1E40FF":"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:999,width:32,height:32,fontSize:16,cursor:"pointer"}}>{v}</button>))}</div>
      <a href="/v-hub" style={{background:"#fff",color:"#111",padding:"8px 14px",borderRadius:999,fontWeight:800,fontSize:13,textDecoration:"none",whiteSpace:"nowrap"}}>Johan Wijay • {T.signOut}</a>
    </div>
    {/* MENU RAPI - pill kecil, wrap ke bawah, bukan oval gede */}
    <div style={{maxWidth:1100,margin:"0 auto",padding:"0 16px",display:"flex",gap:8,flexWrap:"wrap",boxSizing:"border-box",width:"100%"}}>
      {[[T.home,"/"],[T.market,"/v-market"],[T.hub,"/v-hub"],[T.circle,"/v-circle"],[T.meet,"/v-meet"],[T.inbox,"/chat"]].map(([label,href]:any)=>(<a key={label} href={href} style={{background:label===T.home?"#1E40FF":"rgba(255,255,255,0.10)",color:"#fff",padding:"8px 14px",borderRadius:999,fontSize:13,fontWeight:700,textDecoration:"none"}}>{label}</a>))}
    </div>
    <div style={{maxWidth:1100,margin:"0 auto",padding:16,boxSizing:"border-box",width:"100%"}}>
      {/* HERO - 1 kolom numpuk, teks + tombol + globe ke bawah, TIDAK jejer */}
      <div style={{background:"linear-gradient(135deg,#040B1E 0%,#0A1A33 55%,#0B2A6B 100%)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:20,padding:22,boxSizing:"border-box",width:"100%"}}>
        <div style={{fontSize:11,letterSpacing:3,opacity:0.7}}>V-NECT • GLOBAL B2B MARKETPLACE</div>
        <h1 style={{fontSize:32,lineHeight:1.15,margin:"12px 0 8px"}}>{T.hero1} <span style={{color:"#00CFFF"}}>{T.hero2}</span></h1>
        <p style={{fontSize:14,lineHeight:1.6,opacity:0.85,margin:0,maxWidth:600}}>{T.sub}</p>
        <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}><a href="/v-market" style={{background:"#1E40FF",color:"#fff",padding:"11px 18px",borderRadius:999,fontWeight:800,fontSize:14,textDecoration:"none"}}>{T.explore}</a><a href="/v-meet" style={{background:"rgba(255,255,255,0.15)",color:"#fff",padding:"11px 18px",borderRadius:999,fontWeight:800,fontSize:14,textDecoration:"none"}}>{T.demo}</a></div>
        <div style={{display:"flex",gap:14,marginTop:14,flexWrap:"wrap",fontSize:12,opacity:0.8}}><span>🌐 Global Network</span><span>🛡️ Trusted & Secure</span><span>⚡ Real-Time Connect</span></div>
        <img src="/images/globe-network-transparent.png" style={{width:"100%",maxWidth:560,borderRadius:12,marginTop:16,display:"block"}} alt="Globe" />
      </div>
      {/* FEED - 1 kolom, search + post + post list numpuk */}
      <div style={{marginTop:20}}>
        <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><h2 style={{margin:0,fontSize:20}}>▎ {T.feed} <span style={{fontSize:11,color:"#22C55E"}}>• LIVE</span></h2><input value={q} onChange={e=>setQ(e.target.value)} placeholder={T.search} style={{flex:1,minWidth:180,padding:11,borderRadius:999,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)",color:"#fff",boxSizing:"border-box"}} /></div>
        <div style={{background:"rgba(255,255,255,0.06)",borderRadius:16,padding:12,marginTop:12}}>
          <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><input value={postText} onChange={e=>setPostText(e.target.value)} placeholder={T.postPh} style={{flex:1,minWidth:180,background:"transparent",border:"none",color:"#fff",fontSize:14,outline:"none"}} /><label style={{background:"rgba(255,255,255,0.15)",color:"#fff",padding:"10px 14px",borderRadius:999,fontWeight:800,fontSize:13,cursor:"pointer",whiteSpace:"nowrap"}}>🖼️ Gambar / 🎬 Video<input type="file" accept="image/*,video/*" onChange={onPickFile} style={{display:"none"}} /></label><button onClick={doPost} style={{background:"#1E40FF",color:"#fff",border:"none",borderRadius:999,padding:"10px 18px",fontWeight:800,cursor:"pointer"}}>✈️ {T.post}</button></div>
          {(postImg||postVideo) && <div style={{marginTop:12}}>{postImg && <img src={postImg} style={{width:"100%",maxHeight:260,objectFit:"cover",borderRadius:12}} alt="Preview" />}{postVideo && <video src={postVideo} controls style={{width:"100%",maxHeight:260,borderRadius:12}} /> }<div style={{fontSize:12,opacity:0.7,marginTop:6}}>Preview — klik Post untuk tampil di Business Feed kayak TikTok di bawah.</div></div>}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:14}}>{posts.map((p,i)=><div key={i} style={{background:"rgba(255,255,255,0.06)",borderRadius:16,padding:14}}><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:"50%",background:"#E11D48",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>JW</span><div><b>{p.name} ✓</b><div style={{fontSize:12,opacity:0.6}}>Owner • {p.time}</div></div><span style={{marginLeft:"auto",background:"#14532D",padding:"4px 10px",borderRadius:999,fontSize:11}}>LIVE</span></div><p style={{fontSize:14,lineHeight:1.5}}>{p.text}</p>{(p as any).video ? <video src={(p as any).video} controls playsInline style={{width:"100%",maxHeight:420,objectFit:"cover",borderRadius:12,marginTop:8,background:"#000"}} /> : (p as any).img ? <img src={(p as any).img} style={{width:"100%",maxHeight:420,objectFit:"cover",borderRadius:12,marginTop:8}} alt="Post" /> : null}<div style={{display:"flex",gap:16,fontSize:13,opacity:0.9,flexWrap:"wrap"}}><span>❤️ {p.likes} Like</span><span>💬 Comment</span><span>↗️ Share</span></div></div>)}</div>
      </div>
    </div>
  </div>
}
