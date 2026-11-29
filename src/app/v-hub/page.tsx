"use client";
import { useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// HUB - Fix setelah V-Meet: pusat semua, stats + quick actions 1 klik, Logo+Foto+Company, translate pusat
export default function Hub(){
  const { lang } = useLang();
  const stats = [
    { label:"Orders", value:"1,248", sub:"+12% minggu ini", icon:"📦" },
    { label:"Revenue", value:"Rp 124.8M", sub:"Bulan ini", icon:"💰" },
    { label:"Messages", value:"34", sub:"2 belum dibaca", icon:"💬" },
    { label:"Meetings", value:"6", sub:"Hari ini 2", icon:"📹" },
  ];
  const actions = [
    { title:t(lang,"marketTitle"), desc:"Beli / Jual produk", href:"/v-market", icon:"🛍️" },
    { title:t(lang,"meetTitle"), desc:"Buat / Join Meet", href:"/v-meet", icon:"📹" },
    { title:t(lang,"chatTitle"), desc:"Chat supplier / buyer", href:"/chat", icon:"💬" },
    { title:t(lang,"feedTitle"), desc:"Post Foto / Video produk", href:"/business-feed", icon:"🎬" },
    { title:t(lang,"circleTitle"), desc:"Komunitas bisnis", href:"/v-circle", icon:"⭕" },
    { title:t(lang,"inbox"), desc:"Order masuk dari buyer", href:"/supplier-inbox", icon:"✉️" },
  ];
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1120,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>HUB</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a></div></div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16}}>
        <div style={{background:"#fff",borderRadius:22,padding:16,display:"flex",gap:14,alignItems:"center",flexWrap:"wrap",boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}>
          <div style={{width:56,height:56,borderRadius:14,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>BSJ</div>
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" style={{width:56,height:56,borderRadius:"50%",objectFit:"cover"}} alt="" />
          <div style={{flex:1,minWidth:220}}><div style={{fontWeight:900,fontSize:18}}>Johan Wijay • PT. Batik Solo Jaya</div><div style={{fontSize:13,color:"#666"}}>Operations Manager • 🇮🇩 Indonesia • ✓ Verified Business • Premium Supplier</div><div style={{fontSize:12,color:"#888",marginTop:2}}>Spesialis Batik Tulis Solo, sejak 2015 — Logo + Foto + Keterangan lengkap</div></div>
          <span style={{background:"#FFF1E6",padding:"8px 12px",borderRadius:999,fontSize:12,fontWeight:800,color:"#FF6A00"}}>⭐ 4.9 (128)</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14,marginTop:14}}>
          {stats.map(s=>(<div key={s.label} style={{background:"#fff",borderRadius:20,padding:16,boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}><div style={{fontSize:24}}>{s.icon}</div><div style={{fontWeight:900,fontSize:22,marginTop:8}}>{s.value}</div><div style={{fontWeight:700}}>{s.label}</div><div style={{fontSize:12,color:"#888"}}>{s.sub}</div></div>))}
        </div>
        <h3 style={{marginTop:20}}>{t(lang,"featureTitle")}</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14,marginTop:10}}>
          {actions.map(a=>(<a key={a.title} href={a.href} style={{background:"#fff",borderRadius:20,padding:16,textDecoration:"none",color:"#111",boxShadow:"0 6px 20px rgba(0,0,0,0.07)",display:"block"}}><div style={{fontSize:26}}>{a.icon}</div><div style={{fontWeight:800,marginTop:8}}>{a.title}</div><div style={{fontSize:13,color:"#666",marginTop:4}}>{a.desc}</div><div style={{marginTop:10,color:"#FF6A00",fontWeight:800,fontSize:13}}>{t(lang,"exploreAll")}</div></a>))}
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:16,marginTop:14}}><b>Recent Activity</b><div style={{fontSize:13,lineHeight:1.8,marginTop:8,color:"#444"}}>• New Order VM-10294 — 50 pcs T-Shirt — dari CV. Nusantara Retail<br/>• Sample Request VM-10295 — 2 pcs Leather Tote — dari Studio Kala<br/>• Meet hari ini 14:00 — Team Standup dengan NovaLabs<br/>• Chat baru dari Linda Chen — Pacific Export Ltd</div></div>
      </div>
    </div>
  );
}
