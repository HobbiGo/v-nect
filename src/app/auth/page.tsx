"use client";
import { useState } from "react";
import { LangProvider, useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// AUTH BARU - Buat Akun Baru untuk Orang Lain bisa TEST MASUK. Pakai Supabase Auth. Login/Register lama JANGAN dipakai lagi.
// PENTING di Vercel: Settings > Environment Variables harus ada NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY, lalu Redeploy. Kalau belum ada, halaman ini akan kasih tau errornya, bukan diam.
function AuthInner(){
  const { lang } = useLang();
  const [mode,setMode] = useState<"register"|"login">("register");
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [pass,setPass] = useState("");
  const [msg,setMsg] = useState("");
  const [loading,setLoading] = useState(false);
  const doAuth = async ()=>{
    setMsg("");
    if(!email.includes("@")){ setMsg("❌ Email belum benar — contoh: nama@gmail.com"); return; }
    if(pass.length<6){ setMsg("❌ Password minimal 6 karakter"); return; }
    if(mode==="register" && !name.trim()){ setMsg("❌ Isi Nama dulu"); return; }
    setLoading(true);
    try{
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if(!url || !key){ setMsg("❌ Supabase belum tersambung di Vercel. Cek NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY di Vercel > Settings > Environment Variables, lalu Redeploy. Akun belum bisa dibuat sampai itu ada."); setLoading(false); return; }
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(url, key);
      if(mode==="register"){
        const { error } = await supabase.auth.signUp({ email: email.trim(), password: pass, options:{ data:{ full_name: name.trim() } } });
        if(error) throw error;
        setMsg("✅ Akun berhasil dibuat! Cek email untuk verifikasi (kalau Supabase minta verifikasi), lalu Login. Setelah login, kamu diarahkan ke Complete Profile.");
        setTimeout(()=>{ window.location.href="/complete-profile"; }, 1500);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pass });
        if(error) throw error;
        setMsg("✅ Login berhasil! Mengalihkan ke Complete Profile...");
        setTimeout(()=>{ window.location.href="/complete-profile"; }, 800);
      }
    }catch(e:any){ setMsg("❌ "+(e?.message || "Gagal. Coba lagi / cek Supabase di Vercel.")); }
    setLoading(false);
  };
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#fff",borderRadius:26,maxWidth:440,width:"100%",padding:24,boxShadow:"0 16px 40px rgba(0,0,0,0.10)"}}>
        <div style={{textAlign:"center"}}><div style={{fontWeight:900,fontSize:28}}>VN<span style={{color:"#FF6A00"}}>ECT</span></div><div style={{fontSize:12,color:"#888",marginTop:4}}>Voinnect — Buat Akun Baru / Masuk</div><div style={{marginTop:10}}><LangFlags /></div></div>
        <div style={{display:"flex",background:"#f6f7fb",borderRadius:999,padding:4,marginTop:18}}><button onClick={()=>setMode("register")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="register"?"#0A1A33":"transparent",color:mode==="register"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>Daftar Baru</button><button onClick={()=>setMode("login")} style={{flex:1,padding:"11px",borderRadius:999,border:"none",background:mode==="login"?"#0A1A33":"transparent",color:mode==="login"?"#fff":"#333",fontWeight:800,cursor:"pointer"}}>Login</button></div>
        {mode==="register" && (<><label style={{display:"block",marginTop:16,fontWeight:700,fontSize:13}}>Nama Lengkap</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Contoh: Budi Santoso" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} /></>)}
        <label style={{display:"block",marginTop:12,fontWeight:700,fontSize:13}}>Email</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@gmail.com" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
        <label style={{display:"block",marginTop:12,fontWeight:700,fontSize:13}}>Password (min 6 karakter)</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••" style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",marginTop:6}} />
        {msg && <div style={{marginTop:14,padding:"12px",borderRadius:12,background:msg.startsWith("✅")?"#EAF7EE":"#FDECEC",fontSize:13,lineHeight:1.5}}>{msg}</div>}
        <button onClick={doAuth} disabled={loading} style={{width:"100%",marginTop:16,padding:"13px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",opacity:loading?0.6:1}}>{loading?"Memproses...":mode==="register"?"Buat Akun →":"Masuk →"}</button>
        <div style={{fontSize:12,color:"#888",textAlign:"center",marginTop:14,lineHeight:1.6}}>Setelah daftar / login → langsung ke <b>Complete Profile</b> (isi Foto + Logo + Company).<br/>Akun ini bisa dipakai untuk test Market / Chat / Hub / Circle / Business Feed.</div>
        <div style={{textAlign:"center",marginTop:12}}><a href="/" style={{fontSize:13,color:"#0A1A33",fontWeight:700}}>{t(lang,"backHome")}</a></div>
      </div>
    </div>
  );
}
export default function AuthPage(){ return (<LangProvider><AuthInner /></LangProvider>); }
