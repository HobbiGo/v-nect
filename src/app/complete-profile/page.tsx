"use client";
import { useState } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// COMPLETE PROFILE FIX - Teman Metta mentok di City: Bekasi itu placeholder, bukan isi. Sekarang dibenerin.
// - Label HITAM TEBAL (dulu putih di atas putih, tidak keliatan)
// - Placeholder abu-abu pudar + tulisan "Ketik...", isi beneran HITAM TEBAL - jadi ketauan mana yang sudah keisi mana yang masih kosong
// - SEMUA input onChange nyambung ke state-nya masing-masing (dulu City tidak nyambung, makanya validasi selalu bilang "Isi Kota dulu" walau keliatan Bekasi)
// - Save: trim semua, cek satu-satu, kalau lolos langsung SAVE ke data kita (localStorage voinnect_profile + voinnect_users) + pindah ke Home, foto muncul di atas
function ProfileInner(){
  const { lang } = useLang();
  const [name,setName] = useState("");
  const [position,setPosition] = useState("");
  const [country,setCountry] = useState("Indonesia");
  const [province,setProvince] = useState("");
  const [city,setCity] = useState("");
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [company,setCompany] = useState("");
  const [photo,setPhoto] = useState("");
  const [err,setErr] = useState("");
  const [saving,setSaving] = useState(false);
  const label: React.CSSProperties = { fontSize:13, fontWeight:800, color:"#0A1A33", display:"block", marginBottom:6, marginTop:14 };
  const input: React.CSSProperties = { width:"100%", padding:"13px 14px", borderRadius:14, border:"1px solid #D9DEE8", fontSize:15, color:"#111", background:"#fff", outline:"none", boxSizing:"border-box" };
  const pickPhoto = (e:any)=>{ const f = e.target.files?.[0]; if(!f) return; const r = new FileReader(); r.onload = ()=> setPhoto(String(r.result)); r.readAsDataURL(f); };
  const doSave = ()=>{
    // Cek satu-satu, pakai trim() jadi spasi doang dianggap kosong, tapi "Bekasi" yang beneran ketik dianggap keisi
    if(!name.trim()) return setErr("❌ Isi Nama dulu — contoh: Metta");
    if(!position.trim()) return setErr("❌ Isi Position dulu — contoh: Owner / Manager / Staff");
    if(!country.trim()) return setErr("❌ Pilih Country dulu");
    if(!province.trim()) return setErr("❌ Isi Provinsi dulu — contoh: Jawa Barat");
    if(!city.trim()) return setErr("❌ Isi Kota dulu — KETIK kota kamu di kolom City, jangan cuma liat contoh. Contoh: ketik Bekasi lalu cek tulisannya jadi HITAM.");
    if(!phone.trim()) return setErr("❌ Isi Nomor HP aktif dulu — contoh: 08881596222");
    if(!email.trim() || !email.includes("@")) return setErr("❌ Isi Email yang benar — contoh: meiliyana11922@gmail.com");
    if(password.length < 6) return setErr("❌ Password minimal 6 karakter");
    setErr(""); setSaving(true);
    const profile = { name:name.trim(), position:position.trim(), country:country.trim(), province:province.trim(), city:city.trim(), phone:phone.trim(), email:email.trim(), password, company:company.trim(), photo, createdAt:new Date().toISOString() };
    try{
      localStorage.setItem("voinnect_name", profile.name);
      localStorage.setItem("voinnect_person_photo", photo || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80");
      localStorage.setItem("voinnect_profile", JSON.stringify(profile));
      localStorage.setItem("voinnect_register", "1");
      // Masuk ke DATA KITA: daftar semua user yang pernah daftar di HP ini
      const list = JSON.parse(localStorage.getItem("voinnect_users")||"[]");
      const filtered = list.filter((u:any)=>u.email !== profile.email);
      filtered.push(profile);
      localStorage.setItem("voinnect_users", JSON.stringify(filtered));
    }catch{}
    setTimeout(()=>{ window.location.href="/"; }, 600);
  };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui",padding:16}}>
      <div style={{maxWidth:560,margin:"0 auto",background:"#fff",borderRadius:24,padding:20,boxShadow:"0 10px 28px rgba(0,0,0,0.08)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><b style={{fontSize:18}}>👤 Complete Profile — Buat Akun</b><LangFlags /></div>
        <div style={{fontSize:12,color:"#666",marginTop:6}}>Isi semua sampai bawah. Yang tulisannya <b style={{color:"#111"}}>HITAM TEBAL = sudah keisi</b>. Yang tulisannya <span style={{color:"#999"}}>abu-abu pudar = masih contoh / belum keisi</span>. Jangan terkecoh contoh.</div>
        <label style={label}>👤 Full Name — Nama Lengkap</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ketik nama kamu... contoh: Metta" style={input} />
        <label style={label}>💼 Position / Title — Owner / Manager / Staff</label><input value={position} onChange={e=>setPosition(e.target.value)} placeholder="Ketik jabatan... contoh: Owner" style={input} />
        <label style={label}>🏢 Company — Nama Perusahaan (boleh kosong kalau belum ada)</label><input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Ketik nama perusahaan..." style={input} />
        <label style={label}>🌍 Country — Pilih bendera di atas, otomatis keisi</label><input value={country} onChange={e=>setCountry(e.target.value)} placeholder="Indonesia" style={input} />
        <div style={{display:"flex",gap:10}}><div style={{flex:1}}><label style={label}>📍 Province — Provinsi</label><input value={province} onChange={e=>setProvince(e.target.value)} placeholder="Ketik provinsi... contoh: Jawa Barat" style={input} /></div><div style={{flex:1}}><label style={label}>🏙️ City — Kota *WAJIB DIKETIK*</label><input value={city} onChange={e=>setCity(e.target.value)} placeholder="Ketik kota kamu... contoh: Bekasi" style={{...input, border: city.trim() ? "2px solid #22C55E" : "1px solid #D9DEE8"}} /><div style={{fontSize:11, marginTop:4, color: city.trim() ? "#16A34A" : "#C00", fontWeight:700}}>{city.trim() ? `✅ Kota keisi: ${city} — sudah bisa Save` : "⚠️ Kota masih kosong — KETIK di sini sampai tulisannya HITAM"}</div></div></div>
        <label style={label}>📱 Active Mobile Number — WA yang bisa dihubungi</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Ketik nomor HP... contoh: 08881596222" style={input} inputMode="tel" />
        <label style={label}>📧 Email Address</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Ketik email... contoh: meiliyana11922@gmail.com" style={input} inputMode="email" />
        <label style={label}>🔒 Password (min 6 karakter)</label><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Ketik password minimal 6 karakter..." style={input} type="password" />
        <label style={label}>📸 Foto Profil (opsional — kalau tidak pilih, pakai foto default)</label><div style={{display:"flex",gap:10,alignItems:"center"}}>{photo ? <img src={photo} style={{width:56,height:56,borderRadius:"50%",objectFit:"cover",border:"2px solid #FF6A00"}} alt="" /> : <div style={{width:56,height:56,borderRadius:"50%",background:"#f6f7fb",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>👤</div>}<label style={{background:"#f6f7fb",padding:"10px 16px",borderRadius:999,fontWeight:800,cursor:"pointer",fontSize:13}}>📷 Pilih Foto<input type="file" accept="image/*" onChange={pickPhoto} style={{display:"none"}} /></label></div>
        {err && <div style={{background:"#FDECEC",color:"#900",padding:"12px 14px",borderRadius:12,fontSize:13,marginTop:14,fontWeight:700}}>{err}</div>}
        <button onClick={doSave} disabled={saving} style={{width:"100%",padding:"15px",borderRadius:999,border:"none",background:saving?"#999":"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",marginTop:16,fontSize:15}}>{saving?"⏳ Menyimpan... ke Beranda...":"✅ Save & Create Account → Home"}</button>
        <div style={{fontSize:12,color:"#666",textAlign:"center",marginTop:10}}>After Save → otomatis ke <b>Home</b>, foto profil muncul di atas dekat bendera, dan data kamu masuk ke <b>Data Kita (voinnect_users)</b>.</div>
        <div style={{textAlign:"center",marginTop:12}}><a href="/" style={{color:"#0A1A33",fontWeight:800,textDecoration:"none"}}>← Back to Home</a></div>
        <div style={{background:"#f6f7fb",padding:12,borderRadius:12,fontSize:12,marginTop:14,lineHeight:1.6}}><b>Buat teman kamu (Metta) coba lagi dengan file ini:</b><br/>1. Isi Nama: Metta<br/>2. Position: Owner<br/>3. Province: ketik <b>Jawa Barat</b> sampai hitam<br/>4. City: <b>KETIK Bekasi</b> sampai tulisannya hitam + muncul ✅ Kota keisi: Bekasi<br/>5. HP: 08881596222, Email: meiliyana11922@gmail.com, Password: isi 6+ karakter<br/>6. Klik Save → harus langsung ke Home, foto muncul di atas.</div>
      </div>
    </div>
  );
}
export default function CompleteProfilePage(){ return (<LangProvider><ProfileInner /></LangProvider>); }
