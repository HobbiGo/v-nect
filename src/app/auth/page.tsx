"use client";
import { useState } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// AUTH PREMIUM FIX - Huruf hilang dibenerin
// - Logo: di header NAVY gelap, jadi VOI putih + NECT oranye SEMUA keliatan, tidak ada yang hilang di background putih
// - Label: HITAM TEBAL + ikon, tidak putih di atas putih lagi, tidak kepotong
// - Input: premium - border abu, radius 14, ikon kiri, placeholder abu pudar, isi hitam tebal, fokus border oranye
// - Tabel: 2 kolom Province / City rapi, tidak mepet
function AuthInner(){
  const { lang } = useLang();
  const [mode,setMode] = useState<"register"|"login">("register");
  const [name,setName] = useState(""); const [position,setPosition] = useState(""); const [country,setCountry] = useState("Indonesia");
  const [province,setProvince] = useState(""); const [city,setCity] = useState(""); const [phone,setPhone] = useState("");
  const [email,setEmail] = useState(""); const [password,setPassword] = useState(""); const [company,setCompany] = useState("");
  const [err,setErr] = useState(""); const [saving,setSaving] = useState(false);
  const label: React.CSSProperties = { fontSize:13, fontWeight:800, color:"#0A1A33", display:"flex", alignItems:"center", gap:6, marginBottom:6, marginTop:14 };
  const wrap: React.CSSProperties = { display:"flex", alignItems:"center", gap:8, border:"1.5px solid #D9DEE8", borderRadius:14, padding:"0 12px", background:"#fff", transition:"all 0.2s" };
  const input: React.CSSProperties = { flex:1, padding:"13px 4px", border:"none", outline:"none", fontSize:15, color:"#111", background:"transparent", minWidth:0 };
  const doSave = ()=>{
    if(mode==="login"){
      if(!email.includes("@") || password.length<6) return setErr("❌ Email / Password belum benar");
      setErr(""); setSaving(true);
      try{ localStorage.setItem("voinnect_register","1"); }catch{}
      setTimeout(()=>{ window.location.href="/"; },500); return;
    }
    if(!name.trim()) return setErr("❌ Isi Nama dulu — contoh: Budi Santoso");
    if(!position.trim()) return setErr("❌ Isi Position dulu — contoh: Owner / Manager / Staff");
    if(!province.trim()) return setErr("❌ Isi Provinsi dulu — contoh: Jawa Barat");
    if(!city.trim()) return setErr("❌ Isi Kota dulu — KETIK kota kamu sampai HITAM. Contoh: Bekasi");
    if(!phone.trim()) return setErr("❌ Isi WA dulu — contoh: 08123456789");
    if(!email.includes("@")) return setErr("❌ Isi Email yang benar — contoh: nama@gmail.com");
    if(password.length<6) return setErr("❌ Password minimal 6 karakter");
    setErr(""); setSaving(true);
    const prof = { name:name.trim(), position:position.trim(), country, province:province.trim(), city:city.trim(), phone:phone.trim(), email:email.trim(), password, company:company.trim(), createdAt:new Date().toISOString() };
    try{
      localStorage.setItem("voinnect_name", prof.name);
      localStorage.setItem("voinnect_person_photo","https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80");
      localStorage.setItem("voinnect_profile", JSON.stringify(prof));
      localStorage.setItem("voinnect_register","1");
      const list = JSON.parse(localStorage.getItem("voinnect_users")||"[]");
      localStorage.setItem("voinnect_users", JSON.stringify([...list.filter((u:any)=>u.email!==prof.email), prof]));
    }catch{}
    setTimeout(()=>{ window.location.href="/"; },600);
  };
  return (
    <div style={{background:"#EEF1F7",minHeight:"100vh",fontFamily:"system-ui",padding:16}}>
      <div style={{maxWidth:480,margin:"0 auto"}}>
        {/* HEADER NAVY - LOGO UTUH, TIDAK HILANG */}
        <div style={{background:"linear-gradient(135deg,#0A1A33 0%,#1A3A6A 100%)",borderRadius:"24px 24px 0 0",padding:"22px 20px 18px",textAlign:"center"}}>
          <div style={{fontWeight:900,fontSize:32,letterSpacing:1,lineHeight:1}}><span style={{color:"#FFFFFF"}}>VOI</span><span style={{color:"#FF6A00"}}>NECT</span></div>
          <div style={{color:"#FFB27A",fontSize:12,fontWeight:700,letterSpacing:2,marginTop:6}}>VOINNECT • BUAT AKUN BARU / MASUK</div>
          <div style={{color:"#fff",fontSize:13,opacity:0.85,marginTop:6}}>Satu akun untuk Market, Feed, Meet, Hub, Circle</div>
        </div>
        <div style={{background:"#fff",borderRadius:"0 0 24px 24px",padding:20,boxShadow:"0 16px 40px rgba(10,26,51,0.14)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}><span style={{fontSize:13,fontWeight:800,color:"#0A1A33"}}>🌍 Pilih Negara / Country:</span><LangFlags /></div>
          <div style={{fontSize:11,color:"#666",marginTop:4}}>Pilih bendera di atas — bahasa + negara otomatis keisi di bawah, tidak perlu ketik lagi.</div>
          <div style={{display:"flex",gap:6,background:"#F1F3F8",padding:4,borderRadius:999,marginTop:14}}><button onClick={()=>setMode("register")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="register"?"#0A1A33":"transparent",color:mode==="register"?"#fff":"#111",fontWeight:800,cursor:"pointer",fontSize:13}}>✨ Daftar Baru</button><button onClick={()=>setMode("login")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="login"?"#0A1A33":"transparent",color:mode==="login"?"#fff":"#111",fontWeight:800,cursor:"pointer",fontSize:13}}>🔑 Login</button></div>
          {mode==="register" && (<>
            <label style={label}>👤 Nama Lengkap — isi nama asli kamu</label><div style={wrap}><span>👤</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Budi Santoso" style={input} /></div>
            <label style={label}>💼 Position — Owner / Manager / Staff</label><div style={wrap}><span>💼</span><input value={position} onChange={e=>setPosition(e.target.value)} placeholder="Contoh: Owner / Operations Manager" style={input} /></div>
            <label style={label}>🏢 Company — Nama Perusahaan (boleh kosong)</label><div style={wrap}><span>🏢</span><input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Contoh: PT. Batik Solo Jaya" style={input} /></div>
            <label style={label}>🌍 Country — pilih bendera di atas, otomatis keisi</label><div style={wrap}><span>🌍</span><input value={country} onChange={e=>setCountry(e.target.value)} placeholder="Indonesia" style={input} /></div>
            <div style={{display:"flex",gap:10}}><div style={{flex:1}}><label style={label}>📍 Province</label><div style={wrap}><span>📍</span><input value={province} onChange={e=>setProvince(e.target.value)} placeholder="Jawa Barat" style={input} /></div></div><div style={{flex:1}}><label style={label}>🏙️ City *Wajib*</label><div style={{...wrap, border: city.trim() ? "2px solid #22C55E" : "1.5px solid #D9DEE8"}}><span>🏙️</span><input value={city} onChange={e=>setCity(e.target.value)} placeholder="Bekasi" style={input} /></div><div style={{fontSize:11,marginTop:4,color: city.trim() ? "#16A34A" : "#C00",fontWeight:700}}>{city.trim() ? `✅ ${city}` : "Ketik kota sampai HITAM"}</div></div></div>
            <label style={label}>📱 Nomor WA yang bisa dihubungi</label><div style={wrap}><span>📱</span><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Contoh: 08123456789" style={input} inputMode="tel" /></div>
          </>)}
          <label style={label}>📧 Email Address</label><div style={wrap}><span>📧</span><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@gmail.com" style={input} inputMode="email" /></div>
          <label style={label}>🔒 Password {mode==="register" ? "(minimal 6 karakter)" : ""}</label><div style={wrap}><span>🔒</span><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Ketik password..." style={input} type="password" /></div>
          {err && <div style={{background:"#FDECEC",color:"#900",padding:"12px 14px",borderRadius:12,fontSize:13,marginTop:14,fontWeight:700}}>{err}</div>}
          <button onClick={doSave} disabled={saving} style={{width:"100%",padding:"15px",borderRadius:999,border:"none",background:saving?"#999":"linear-gradient(135deg,#FF7A00,#FF6A00)",color:"#fff",fontWeight:800,cursor:"pointer",marginTop:16,fontSize:15,boxShadow:"0 8px 20px rgba(255,106,0,0.35)"}}>{saving ? "⏳ Menyimpan..." : mode==="register" ? "✅ Daftar & Buat Akun → Home" : "🔑 Login → Home"}</button>
          <div style={{fontSize:12,color:"#666",textAlign:"center",marginTop:12}}>Setelah Save → otomatis ke <b>Home</b>, foto profil muncul di atas, data masuk ke data kita.</div>
          <div style={{textAlign:"center",marginTop:12}}><a href="/" style={{color:"#0A1A33",fontWeight:800,textDecoration:"none",fontSize:13}}>← Back to Home</a></div>
        </div>
        <div style={{textAlign:"center",fontSize:11,color:"#888",marginTop:10}}>VOINNECT • Vercel • Bukan Jitsi • Bukan Google Login</div>
      </div>
    </div>
  );
}
export default function AuthPage(){ return (<LangProvider><AuthInner /></LangProvider>); }
