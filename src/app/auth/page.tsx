"use client";
import { useState, useEffect } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// AUTH LENGKAP - Fix semua: Logo VNECT tidak terpotong, Bendera bisa pilih negara, Form lengkap, Simpan -> Beranda
const COUNTRIES = [
  { flag:"🇮🇩", name:"Indonesia", lang:"id", code:"+62" },
  { flag:"🇺🇸", name:"United States", lang:"en", code:"+1" },
  { flag:"🇨🇳", name:"China", lang:"zh", code:"+86" },
  { flag:"🇯🇵", name:"Japan", lang:"ja", code:"+81" },
  { flag:"🇰🇷", name:"South Korea", lang:"ko", code:"+82" },
];
function AuthInner(){
  const { lang, setLang } = useLang();
  const [mode,setMode] = useState<"register"|"login">("register");
  const [name,setName] = useState("");
  const [position,setPosition] = useState("");
  const [country,setCountry] = useState("Indonesia");
  const [province,setProvince] = useState("");
  const [city,setCity] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [pass,setPass] = useState("");
  const [msg,setMsg] = useState("");
  const [loading,setLoading] = useState(false);
  const [showCountry,setShowCountry] = useState(false);
  const selCountry = COUNTRIES.find(c=>c.name===country) || COUNTRIES[0];
  const pickCountry = (c:any)=>{ setCountry(c.name); setLang(c.lang as any); setShowCountry(false); setMsg(`✅ Negara: ${c.flag} ${c.name} — Bahasa ikut ganti ke ${c.name}`); };
  const doAuth = async ()=>{
    setMsg("");
    if(mode==="register"){
      if(!name.trim()) return setMsg("❌ Isi Nama Lengkap dulu — contoh: Budi Santoso");
      if(!position.trim()) return setMsg("❌ Isi Posisi / Jabatan dulu — contoh: Owner / Operations Manager");
      if(!province.trim()) return setMsg("❌ Isi Provinsi dulu — contoh: Jawa Barat");
      if(!city.trim()) return setMsg("❌ Isi Kota dulu — contoh: Bekasi");
      if(!email.includes("@")) return setMsg("❌ Email belum benar — contoh: nama@gmail.com");
      if(phone.trim().length<9) return setMsg("❌ No HP Aktif belum benar — contoh: 0812xxxx, minimal 9 angka");
      if(pass.length<6) return setMsg("❌ Password minimal 6 karakter");
    } else {
      if(!email.includes("@")) return setMsg("❌ Email belum benar");
      if(pass.length<6) return setMsg("❌ Password minimal 6 karakter");
    }
    setLoading(true);
    try{
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      // Simpan dulu ke HP/Laptop biar data tidak hilang walau Supabase minta verifikasi email
      const data = { name, position, country, province, city, email, phone };
      try{ localStorage.setItem("voinnect_register", JSON.stringify(data)); localStorage.setItem("voinnect_name", name); localStorage.setItem("voinnect_country", country); }catch{}
      if(!url || !key){ setMsg("✅ Data tersimpan di HP ini! Tapi Supabase belum tersambung di Vercel, jadi akun belum dibuat di server. Cek Env di Vercel, lalu daftar lagi."); setLoading(false); return; }
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(url, key);
      if(mode==="register"){
        const { error } = await supabase.auth.signUp({ email: email.trim(), password: pass, options:{ data:{ full_name: name, position, country, province, city, phone } } });
        if(error) throw error;
        setMsg("✅ Akun berhasil dibuat + Data tersimpan! Mengalihkan ke Beranda (Home)...");
        setTimeout(()=>{ window.location.href="/"; }, 1200);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pass });
        if(error) throw error;
        setMsg("✅ Login berhasil! Mengalihkan ke Beranda (Home)...");
        setTimeout(()=>{ window.location.href="/"; }, 800);
      }
    }catch(e:any){ setMsg("❌ "+(e?.message || "Gagal. Coba lagi.")); }
    setLoading(false);
  };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#fff",borderRadius:26,maxWidth:480,width:"100%",padding:22,boxShadow:"0 16px 40px rgba(0,0,0,0.10)"}}>
        <div style={{textAlign:"center",overflow:"hidden"}}><div style={{fontWeight:900,fontSize:32,whiteSpace:"nowrap",lineHeight:1,letterSpacing:"-0.5px"}}>VN<span style={{color:"#FF6A00"}}>ECT</span></div><div style={{fontSize:12,color:"#888",marginTop:6}}>Voinnect — Buat Akun Baru / Masuk</div></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:12,flexWrap:"wrap"}}>
          <span style={{fontSize:12,fontWeight:700,color:"#666"}}>Pilih Negara / Country:</span>
          <button onClick={()=>setShowCountry(!showCountry)} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 12px",borderRadius:999,border:"2px solid #FF6A00",background:"#FFF7ED",cursor:"pointer",fontWeight:800}}>{selCountry.flag} {selCountry.name} ▾</button>
          <LangFlags />
        </div>
        {showCountry && <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center",marginTop:10}}>{COUNTRIES.map(c=>(<button key={c.name} onClick={()=>pickCountry(c)} style={{padding:"9px 12px",borderRadius:999,border:country===c.name?"2px solid #FF6A00":"1px solid #ddd",background:country===c.name?"#FFF7ED":"#fff",cursor:"pointer",fontWeight:700}}>{c.flag} {c.name}</button>))}</div>}
        <div style={{display:"flex",background:"#f6f7fb",borderRadius:999,padding:4,marginTop:14}}><button onClick={()=>setMode("register")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="register"?"#0A1A33":"transparent",color:mode==="register"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>Daftar Baru</button><button onClick={()=>setMode("login")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="login"?"#0A1A33":"transparent",color:mode==="login"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>Login</button></div>
        {mode==="register" && (<>
          <label style={{display:"block",marginTop:14,fontWeight:700,fontSize:13}}>👤 Nama Lengkap <span style={{fontWeight:400,color:"#888"}}>— isi nama asli kamu</span></label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Budi Santoso" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
          <label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>💼 Posisi / Jabatan <span style={{fontWeight:400,color:"#888"}}>— Owner / Manager / Staff</span></label><input value={position} onChange={e=>setPosition(e.target.value)} placeholder="Contoh: Owner / Operations Manager" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
          <label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>🌍 Negara <span style={{fontWeight:400,color:"#888"}}>— pilih bendera di atas, otomatis ke-isi</span></label><input value={country} onChange={e=>setCountry(e.target.value)} placeholder="Indonesia" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
          <div style={{display:"flex",gap:8}}><div style={{flex:1}}><label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>📍 Provinsi</label><input value={province} onChange={e=>setProvince(e.target.value)} placeholder="Jawa Barat" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} /></div><div style={{flex:1}}><label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>🏙️ Kota</label><input value={city} onChange={e=>setCity(e.target.value)} placeholder="Bekasi" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} /></div></div>
          <label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>📱 No HP Aktif <span style={{fontWeight:400,color:"#888"}}>— WA yang bisa dihubungi</span></label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Contoh: 08123456789" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
        </>)}
        <label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>📧 Alamat Email</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@gmail.com" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
        <label style={{display:"block",marginTop:10,fontWeight:700,fontSize:13}}>🔒 Password (min 6 karakter)</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
        {msg && <div style={{marginTop:12,padding:"12px",borderRadius:12,background:msg.startsWith("✅")?"#EAF7EE":"#FDECEC",fontSize:13,lineHeight:1.5}}>{msg}</div>}
        <button onClick={doAuth} disabled={loading} style={{width:"100%",marginTop:14,padding:"14px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",opacity:loading?0.6:1}}>{loading?"Menyimpan...":mode==="register"?"✅ Simpan & Buat Akun → Beranda":"Masuk → Beranda"}</button>
        <div style={{fontSize:12,color:"#888",textAlign:"center",marginTop:10,lineHeight:1.6}}>Setelah Simpan → otomatis masuk ke <b>Beranda (Home)</b>, foto profil kamu muncul di atas sebelah bendera.</div>
        <div style={{textAlign:"center",marginTop:10}}><a href="/" style={{fontSize:13,color:"#0A1A33",fontWeight:700}}>← Back to Home</a></div>
      </div>
    </div>
  );
}
export default function AuthPage(){ return (<LangProvider><AuthInner /></LangProvider>); }
