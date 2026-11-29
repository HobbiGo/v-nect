"use client";
import { useState, useEffect } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// HOME - STEP 2 FIX: Top Menu dibalik: Business Feed DULU, baru Market. Sebelumnya Market dulu, Business Feed kedua - tertukar.
// Urutan sekarang: Business Feed • Market • Voice & Video Meetings • Hub • Circle
function HomeInner(){
  const { lang } = useLang();
  const [profile,setProfile] = useState<{name:string; photo:string}|null>(null);
  const [showMenu,setShowMenu] = useState(false);
  useEffect(()=>{ try{ const n = localStorage.getItem("voinnect_name"); const p = localStorage.getItem("voinnect_person_photo"); if(n){ setProfile({ name:n, photo: p || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" }); } }catch{} },[]);
  const signOut = ()=>{ try{ localStorage.removeItem("voinnect_name"); localStorage.removeItem("voinnect_person_photo"); localStorage.removeItem("voinnect_register"); }catch{} setProfile(null); setShowMenu(false); window.location.href="/"; };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"12px 16px",position:"sticky",top:0,zIndex:30}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{fontWeight:900,fontSize:24,whiteSpace:"nowrap"}}>VN<span style={{color:"#FF6A00"}}>ECT</span></div>
          <a href="/business-feed" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>🎬 {t(lang,"feedTitle")}</a>
          <a href="/v-market" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>🛍️ {t(lang,"marketTitle")}</a>
          <a href="/v-meet" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>📹 {t(lang,"meetTitle")}</a>
          <a href="/v-hub" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>Hub</a>
          <a href="/v-circle" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>Circle</a>
          <div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",position:"relative"}}>
            <LangFlags />
            {profile ? (
              <div style={{position:"relative"}}><button onClick={()=>setShowMenu(!showMenu)} style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.12)",padding:"4px 10px 4px 4px",borderRadius:999,color:"#fff",border:"1px solid rgba(255,255,255,0.25)",cursor:"pointer"}}><img src={profile.photo} style={{width:32,height:32,borderRadius:"50%",objectFit:"cover",border:"2px solid #FF6A00"}} alt="" /><span style={{fontSize:12,fontWeight:800,maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>Hi, {profile.name.split(" ")[0]} ✓ ▾</span></button>{showMenu && (<div style={{position:"absolute",right:0,top:44,background:"#fff",color:"#111",borderRadius:14,boxShadow:"0 16px 40px rgba(0,0,0,0.2)",padding:8,minWidth:180,zIndex:50}}><a href="/complete-profile" style={{display:"block",padding:"10px 12px",borderRadius:10,textDecoration:"none",color:"#111",fontWeight:700,fontSize:13}}>👤 Lihat Profil</a><a href="/complete-profile" style={{display:"block",padding:"10px 12px",borderRadius:10,textDecoration:"none",color:"#111",fontWeight:700,fontSize:13}}>🔄 Ganti Akun</a><button onClick={signOut} style={{display:"block",width:"100%",textAlign:"left",padding:"10px 12px",borderRadius:10,border:"none",background:"#FDECEC",color:"#C00",fontWeight:800,cursor:"pointer",fontSize:13}}>🚪 Sign Out</button></div>)}</div>
            ) : (
              <><a href="/auth" style={{background:"#fff",color:"#0A1A33",padding:"9px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>Login</a><a href="/auth" style={{background:"linear-gradient(135deg,#FF7A00,#FF6A00)",color:"#fff",padding:"9px 16px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13,boxShadow:"0 4px 14px rgba(255,106,0,0.4)"}}>✨ Register Akun →</a></>
            )}
          </div>
        </div>
      </div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        <div style={{background:"linear-gradient(135deg,#0A1A33,#1A3A6A 55%,#FF6A00 130%)",borderRadius:28,padding:28,color:"#fff",display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}><div style={{flex:1,minWidth:280}}><div style={{fontSize:12,letterSpacing:2,color:"#FFB27A",fontWeight:800}}>VOINNECT • GLOBAL B2B MARKETPLACE</div><h1 style={{fontSize:36,lineHeight:1.1,margin:"12px 0"}}>{t(lang,"heroTitle1")}<br/>{t(lang,"heroTitle2")}</h1><p style={{opacity:0.85,fontSize:14,lineHeight:1.6}}>{t(lang,"heroDesc")}</p><div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:16}}><a href="/auth" style={{background:"#FF6A00",color:"#fff",padding:"13px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>✨ Register Akun Gratis →</a><a href="/business-feed" style={{background:"#fff",color:"#0A1A33",padding:"13px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>🎬 Lihat Business Feed →</a></div></div><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" style={{width:280,height:320,objectFit:"cover",borderRadius:20}} alt="" /></div>
        <h3 style={{marginTop:22}}>{t(lang,"featureTitle")}</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14,marginTop:12}}>{[{t:t(lang,"feedTitle"),d:"Post Foto / Video produk - scroll ke bawah",h:"/business-feed",i:"🎬"},{t:t(lang,"marketTitle"),d:"Beli / Jual produk global",h:"/v-market",i:"🛍️"},{t:t(lang,"meetTitle"),d:"Buat / Join Meet",h:"/v-meet",i:"📹"},{t:t(lang,"chatTitle"),d:"Chat supplier / buyer",h:"/chat",i:"💬"}].map(x=>(<a key={x.t} href={x.h} style={{background:"#fff",borderRadius:20,padding:16,textDecoration:"none",color:"#111",boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}><div style={{fontSize:26}}>{x.i}</div><div style={{fontWeight:800,marginTop:8}}>{x.t}</div><div style={{fontSize:13,color:"#666",marginTop:4}}>{x.d}</div><div style={{marginTop:10,color:"#FF6A00",fontWeight:800,fontSize:13}}>{t(lang,"exploreAll")}</div></a>))}</div>
      </div>
    </div>
  );
}
export default function HomePage(){ return (<LangProvider><HomeInner /></LangProvider>); }
