"use client";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// HOME - Website Awal + Menu REGISTER AKUN di atas, klik langsung ke /auth (buat akun baru orang lain bisa test)
function HomeInner(){
  const { lang } = useLang();
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"12px 16px",position:"sticky",top:0,zIndex:30}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{fontWeight:900,fontSize:24}}>VN<span style={{color:"#FF6A00"}}>ECT</span></div>
          <a href="/v-market" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>{t(lang,"marketTitle")}</a>
          <a href="/business-feed" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>{t(lang,"feedTitle")}</a>
          <a href="/v-meet" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>{t(lang,"meetTitle")}</a>
          <a href="/v-hub" style={{color:"#fff",textDecoration:"none",fontWeight:700,fontSize:13}}>Hub</a>
          <div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            <LangFlags />
            <a href="/auth" style={{background:"#fff",color:"#0A1A33",padding:"9px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>Login</a>
            <a href="/auth" style={{background:"#FF6A00",color:"#fff",padding:"9px 16px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13,boxShadow:"0 4px 14px rgba(255,106,0,0.4)"}}>✨ Register Akun →</a>
          </div>
        </div>
      </div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        <div style={{background:"linear-gradient(135deg,#0A1A33,#1A3A6A 55%,#FF6A00 130%)",borderRadius:28,padding:28,color:"#fff",display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:280}}><div style={{fontSize:12,letterSpacing:2,color:"#FFB27A",fontWeight:800}}>VOINNECT • GLOBAL B2B MARKETPLACE</div><h1 style={{fontSize:36,lineHeight:1.1,margin:"12px 0"}}>{t(lang,"heroTitle1")}<br/>{t(lang,"heroTitle2")}</h1><p style={{opacity:0.85,fontSize:14,lineHeight:1.6}}>{t(lang,"heroDesc")}</p><div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:16}}><a href="/auth" style={{background:"#FF6A00",color:"#fff",padding:"13px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>✨ Register Akun Gratis →</a><a href="/v-market" style={{background:"#fff",color:"#0A1A33",padding:"13px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>{t(lang,"shopNow")}</a></div><div style={{fontSize:12,opacity:0.8,marginTop:12}}>Sudah punya akun? <a href="/auth" style={{color:"#FFB27A",fontWeight:800}}>Login di sini →</a> • Daftar 1 menit, langsung bisa jual / beli</div></div>
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" style={{width:280,height:320,objectFit:"cover",borderRadius:20}} alt="" />
        </div>
        <h3 style={{marginTop:22}}>{t(lang,"featureTitle")}</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14,marginTop:12}}>
          {[{t:t(lang,"marketTitle"),d:"Beli / Jual produk global",h:"/v-market",i:"🛍️"},{t:t(lang,"feedTitle"),d:"Post Foto / Video produk",h:"/business-feed",i:"🎬"},{t:t(lang,"meetTitle"),d:"Buat / Join Meet",h:"/v-meet",i:"📹"},{t:t(lang,"chatTitle"),d:"Chat supplier / buyer",h:"/chat",i:"💬"}].map(x=>(<a key={x.t} href={x.h} style={{background:"#fff",borderRadius:20,padding:16,textDecoration:"none",color:"#111",boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}><div style={{fontSize:26}}>{x.i}</div><div style={{fontWeight:800,marginTop:8}}>{x.t}</div><div style={{fontSize:13,color:"#666",marginTop:4}}>{x.d}</div><div style={{marginTop:10,color:"#FF6A00",fontWeight:800,fontSize:13}}>{t(lang,"exploreAll")}</div></a>))}
        </div>
        <div style={{background:"#0A1A33",color:"#fff",borderRadius:22,padding:20,marginTop:16,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}><div><b style={{fontSize:18}}>Belum punya akun Voinnect?</b><div style={{fontSize:13,opacity:0.8,marginTop:4}}>Daftar gratis, isi profil, langsung bisa jual / beli / chat supplier.</div></div><a href="/auth" style={{background:"#FF6A00",color:"#fff",padding:"12px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Register Akun →</a></div>
      </div>
    </div>
  );
}
export default function HomePage(){ return (<LangProvider><HomeInner /></LangProvider>); }
