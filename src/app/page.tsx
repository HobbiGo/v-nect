"use client";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
function HomeInner(){
  const { lang } = useLang();
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px",position:"sticky",top:0,zIndex:20}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{fontWeight:900,fontSize:24}}>VN<span style={{color:"#FF6A00"}}>ECT</span></div>
          <div style={{display:"flex",gap:10,marginLeft:"auto",alignItems:"center",flexWrap:"wrap"}}>
            <a href="/v-market" style={{background:"#FF6A00",color:"#fff",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>{t(lang,"marketTitle")} →</a>
            <a href="/business-feed" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>{t(lang,"feedTitle")}</a>
            <LangFlags />
          </div>
        </div>
      </div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        <div style={{background:"linear-gradient(135deg,#0A1A33 0%,#1A3A6A 55%,#FF6A00 130%)",borderRadius:28,padding:26,color:"#fff"}}>
          <h1 style={{fontSize:36,lineHeight:1.1,margin:0}}>{t(lang,"heroTitle1")}<br/>{t(lang,"heroTitle2")}</h1>
          <p style={{opacity:0.9,marginTop:12,lineHeight:1.6,maxWidth:640}}>{t(lang,"heroDesc")}</p>
          <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}>
            <a href="/v-market" style={{background:"#FF6A00",color:"#fff",padding:"12px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>{t(lang,"shopNow")}</a>
            <a href="/business-feed" style={{background:"#fff",color:"#0A1A33",padding:"12px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>{t(lang,"watchFeed")}</a>
          </div>
        </div>
        <h2 style={{marginTop:24}}>{t(lang,"featureTitle")}</h2>
        <p style={{color:"#666",fontSize:14}}>{t(lang,"featureDesc")}</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14,marginTop:14}}>
          {[
            {title:t(lang,"chatTitle"), desc:t(lang,"chatDesc"), href:"/chat", icon:"💬"},
            {title:t(lang,"meetTitle"), desc:t(lang,"meetDesc"), href:"/v-meet", icon:"📹"},
            {title:t(lang,"marketTitle"), desc:t(lang,"marketDesc"), href:"/v-market", icon:"🛍️"},
            {title:t(lang,"feedTitle"), desc:t(lang,"feedDesc"), href:"/business-feed", icon:"🎬"},
            {title:t(lang,"circleTitle"), desc:t(lang,"circleDesc"), href:"/circle", icon:"⭕"},
            {title:t(lang,"hubTitle"), desc:t(lang,"hubDesc"), href:"/hub", icon:"🏠"},
          ].map((c)=>(
            <a key={c.title} href={c.href} style={{background:"#fff",borderRadius:20,padding:16,textDecoration:"none",color:"#111",boxShadow:"0 6px 20px rgba(0,0,0,0.07)",display:"block"}}>
              <div style={{fontSize:28}}>{c.icon}</div>
              <div style={{fontWeight:800,marginTop:8}}>{c.title}</div>
              <div style={{fontSize:13,color:"#666",marginTop:6,lineHeight:1.6}}>{c.desc}</div>
              <div style={{marginTop:10,color:"#FF6A00",fontWeight:800,fontSize:13}}>{t(lang,"exploreAll")}</div>
            </a>
          ))}
        </div>
        <div style={{textAlign:"center",color:"#999",fontSize:12,marginTop:24}}>Voinnect • 2 Big Menus • 1 Click Away • 6 Modules Inside • Sign Out di Home / Dashboard</div>
      </div>
    </div>
  );
}
export default function HomePage(){ return (<LangProvider><HomeInner /></LangProvider>); }
