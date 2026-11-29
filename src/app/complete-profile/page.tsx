"use client";
import { useState, useRef, useEffect } from "react";
import { LangProvider, useLang, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
const L: any = {
  id: { step1:"1. Foto Person", step2:"2. Logo Company", step3:"3. Tipe Akun + Preview", name:"👤 Nama Lengkap", pos:"💼 Jabatan / Posisi", country:"🌍 Negara", prov:"📍 Provinsi", city:"🏙️ Kota", email:"📧 Alamat Email", phone:"📱 No HP Aktif", company:"🏢 Nama Company", desc:"📝 Deskripsi Company", uploadPhoto:"📷 Upload / Ambil Foto →", uploadLogo:"🏢 Upload / Ambil Logo →", save:"✅ SIMPAN PROFIL → OTOMATIS KE BERANDA", next:"Lanjut →", back:"← Kembali", saved:"✅ Profil tersimpan! Mengalihkan ke Beranda...", hintPhoto:"HP: Galeri / Kamera • Laptop: File", hintCountry:"Klik bendera di atas untuk ganti Negara + Bahasa", acct:"Tipe Akun", preview:"Preview — yang dilihat orang lain:" },
  en: { step1:"1. Personal Photo", step2:"2. Company Logo", step3:"3. Account Type + Preview", name:"👤 Full Name", pos:"💼 Position", country:"🌍 Country", prov:"📍 Province", city:"🏙️ City", email:"📧 Email", phone:"📱 Active Phone", company:"🏢 Company Name", desc:"📝 Company Description", uploadPhoto:"📷 Upload / Take Photo →", uploadLogo:"🏢 Upload / Take Logo →", save:"✅ SAVE PROFILE → AUTO TO HOME", next:"Next →", back:"← Back", saved:"✅ Profile saved! Redirecting to Home...", hintPhoto:"Phone: Gallery / Camera • Laptop: File", hintCountry:"Click flag above to change Country + Language", acct:"Account Type", preview:"Preview — what others see:" },
  zh: { step1:"1. 个人照片", step2:"2. 公司标志", step3:"3. 账户类型 + 预览", name:"👤 全名", pos:"💼 职位", country:"🌍 国家", prov:"📍 省份", city:"🏙️ 城市", email:"📧 电子邮件", phone:"📱 手机号", company:"🏢 公司名称", desc:"📝 公司简介", uploadPhoto:"📷 上传 / 拍照 →", uploadLogo:"🏢 上传标志 →", save:"✅ 保存 → 自动回首页", next:"下一步 →", back:"← 返回", saved:"✅ 已保存！正在回首页...", hintPhoto:"手机: 相册 / 相机 • 电脑: 文件", hintCountry:"点击上方旗帜切换国家 + 语言", acct:"账户类型", preview:"预览:" },
  ja: { step1:"1. 個人写真", step2:"2. 会社ロゴ", step3:"3. アカウント種類 + プレビュー", name:"👤 氏名", pos:"💼 役職", country:"🌍 国", prov:"📍 都道府県", city:"🏙️ 市", email:"📧 メール", phone:"📱 電話番号", company:"🏢 会社名", desc:"📝 会社紹介", uploadPhoto:"📷 写真をアップロード →", uploadLogo:"🏢 ロゴをアップロード →", save:"✅ 保存 → ホームへ自動", next:"次へ →", back:"← 戻る", saved:"✅ 保存しました！ホームへ...", hintPhoto:"スマホ: ギャラリー / カメラ • PC: ファイル", hintCountry:"上の旗をクリックして国 + 言語を変更", acct:"アカウント種類", preview:"プレビュー:" },
  ko: { step1:"1. 개인 사진", step2:"2. 회사 로고", step3:"3. 계정 유형 + 미리보기", name:"👤 성명", pos:"💼 직책", country:"🌍 국가", prov:"📍 도 / 주", city:"🏙️ 도시", email:"📧 이메일", phone:"📱 휴대폰", company:"🏢 회사명", desc:"📝 회사 소개", uploadPhoto:"📷 사진 업로드 →", uploadLogo:"🏢 로고 업로드 →", save:"✅ 저장 → 홈으로 자동", next:"다음 →", back:"← 뒤로", saved:"✅ 저장됨! 홈으로 이동...", hintPhoto:"폰: 갤러리 / 카메라 • 노트북: 파일", hintCountry:"위 국기를 클릭해 국가 + 언어 변경", acct:"계정 유형", preview:"미리보기:" },
};
function ProfileInner(){
  const { lang } = useLang();
  const T = L[lang] || L.id;
  const [step,setStep] = useState(1);
  const [name,setName] = useState("John Terminator");
  const [position,setPosition] = useState("Operations Manager");
  const [country,setCountry] = useState("Indonesia");
  const [province,setProvince] = useState("");
  const [city,setCity] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [company,setCompany] = useState("PT. Batik Solo Jaya");
  const [desc,setDesc] = useState("Spesialis Batik Tulis Solo, sejak 2015.");
  const [acct,setAcct] = useState("Supplier");
  const [personPhoto,setPersonPhoto] = useState("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80");
  const [logoPhoto,setLogoPhoto] = useState("");
  const [done,setDone] = useState(false);
  const [saving,setSaving] = useState(false);
  const personRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  useEffect(()=>{ try{ const s = JSON.parse(localStorage.getItem("voinnect_register")||"{}"); if(s.name) setName(s.name); if(s.position) setPosition(s.position); if(s.country) setCountry(s.country); if(s.province) setProvince(s.province); if(s.city) setCity(s.city); if(s.email) setEmail(s.email); if(s.phone) setPhone(s.phone); const p = localStorage.getItem("voinnect_person_photo"); const l = localStorage.getItem("voinnect_logo_photo"); if(p) setPersonPhoto(p); if(l) setLogoPhoto(l); }catch{} },[]);
  const onFile = (e:any, set:(v:string)=>void, key:string)=>{ const f = e.target.files?.[0]; if(!f) return; const r = new FileReader(); r.onload = ()=>{ const v = String(r.result); set(v); try{ localStorage.setItem(key, v); }catch{} }; r.readAsDataURL(f); };
  const saveAll = ()=>{
    if(saving) return; setSaving(true);
    try{
      localStorage.setItem("voinnect_name", name); localStorage.setItem("voinnect_company", company);
      localStorage.setItem("voinnect_register", JSON.stringify({name, position, country, province, city, email, phone}));
      if(personPhoto) localStorage.setItem("voinnect_person_photo", personPhoto);
      if(logoPhoto) localStorage.setItem("voinnect_logo_photo", logoPhoto);
      setDone(true);
      // AUTO SLIDE KE BERANDA - 1.2 detik setelah Simpan, langsung pindah ke Home, tidak stuck di Profile
      setTimeout(()=>{ window.location.href="/"; }, 1200);
    }catch{ alert("Simpan gagal, coba lagi"); setSaving(false); }
  };
  const bar = step===1?33:step===2?66:100;
  const field = (label:string, value:string, set:(v:string)=>void, ph:string)=>(<div style={{marginTop:12}}><label style={{display:"block",fontWeight:800,fontSize:13,marginBottom:6}}>{label}</label><input value={value} onChange={e=>set(e.target.value)} placeholder={ph} style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",boxSizing:"border-box"}} /></div>);
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:720,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}><div style={{fontWeight:900,fontSize:20,whiteSpace:"nowrap"}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>PROFILE</span></div><div style={{display:"flex",gap:8,alignItems:"center"}}><LangFlags /><a href="/" style={{background:"linear-gradient(135deg,#FF7A00,#FF6A00)",color:"#fff",padding:"10px 16px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13,whiteSpace:"nowrap",boxShadow:"0 6px 16px rgba(255,106,0,0.35)"}}>⌂ Back Home</a></div></div></div>
      <div style={{maxWidth:720,margin:"0 auto",padding:16}}>
        <div style={{background:"#fff",borderRadius:22,padding:20}}>
          <div style={{fontSize:12,color:"#888",marginBottom:6}}>🌐 {T.hintCountry}</div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,fontWeight:800,color:"#888"}}><span>STEP {step} / 3</span><span>{bar}%</span></div><div style={{height:8,background:"#eee",borderRadius:999,marginTop:8,overflow:"hidden"}}><div style={{width:bar+"%",height:"100%",background:"#FF6A00"}} /></div>
          <div style={{display:"flex",gap:6,marginTop:12}}>{[1,2,3].map(s=>(<button key={s} onClick={()=>setStep(s)} style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:step===s?"#0A1A33":"#eee",color:step===s?"#fff":"#333",fontWeight:800,cursor:"pointer",fontSize:12}}>{s===1?T.step1:s===2?T.step2:T.step3}</button>))}</div>
          {step===1 && (<div style={{marginTop:16}}><h2 style={{margin:0}}>{T.step1}</h2><div style={{display:"flex",gap:14,alignItems:"center",marginTop:14,flexWrap:"wrap"}}><img src={personPhoto} style={{width:84,height:84,borderRadius:"50%",objectFit:"cover",border:"2px solid #FF6A00"}} alt="" /><div><input ref={personRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>onFile(e,setPersonPhoto,"voinnect_person_photo")} /><button type="button" onClick={()=>personRef.current?.click()} style={{padding:"11px 16px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",cursor:"pointer",fontWeight:800}}>{T.uploadPhoto}</button><div style={{fontSize:12,color:"#888",marginTop:6}}>{T.hintPhoto}</div></div></div>{field(T.name, name, setName, "John Terminator")}{field(T.pos, position, setPosition, "Operations Manager")}{field(T.country, country, setCountry, "Indonesia")}{field(T.prov, province, setProvince, "Jawa Barat")}{field(T.city, city, setCity, "Bekasi")}{field(T.email, email, setEmail, "nama@gmail.com")}{field(T.phone, phone, setPhone, "08123456789")}</div>)}
          {step===2 && (<div style={{marginTop:16}}><h2 style={{margin:0}}>{T.step2}</h2><div style={{display:"flex",gap:14,alignItems:"center",marginTop:14,flexWrap:"wrap"}}>{logoPhoto ? <img src={logoPhoto} style={{width:84,height:84,borderRadius:16,objectFit:"cover"}} alt="" /> : <div style={{width:84,height:84,borderRadius:16,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:22}}>BSJ</div>}<div><input ref={logoRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>onFile(e,setLogoPhoto,"voinnect_logo_photo")} /><button type="button" onClick={()=>logoRef.current?.click()} style={{padding:"11px 16px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",cursor:"pointer",fontWeight:800}}>{T.uploadLogo}</button></div></div>{field(T.company, company, setCompany, "PT. Batik Solo Jaya")}<div style={{marginTop:12}}><label style={{display:"block",fontWeight:800,fontSize:13,marginBottom:6}}>{T.desc}</label><textarea value={desc} onChange={e=>setDesc(e.target.value)} rows={3} style={{width:"100%",padding:"12px",borderRadius:12,border:"1px solid #ddd",boxSizing:"border-box"}} /></div></div>)}
          {step===3 && (<div style={{marginTop:16}}><h2 style={{margin:0}}>{T.step3}</h2><div style={{display:"flex",gap:10,marginTop:12,flexWrap:"wrap"}}>{["Supplier","Buyer","Keduanya"].map(x=>(<button key={x} type="button" onClick={()=>setAcct(x)} style={{padding:"12px 18px",borderRadius:999,border:acct===x?"2px solid #FF6A00":"1px solid #ddd",background:acct===x?"#FFF7ED":"#fff",cursor:"pointer",fontWeight:800}}>{x}{acct===x?" ✓":""}</button>))}</div><div style={{background:"#f6f7fb",borderRadius:16,padding:14,marginTop:16}}><b>{T.preview}</b><div style={{display:"flex",gap:10,alignItems:"center",marginTop:10}}>{logoPhoto ? <img src={logoPhoto} style={{width:44,height:44,borderRadius:12,objectFit:"cover"}} alt="" /> : <div style={{width:44,height:44,borderRadius:12,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>BSJ</div>}<img src={personPhoto} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" /><div><div style={{fontWeight:800}}>{name} ✓</div><div style={{fontSize:12,color:"#666"}}>{company} • {position} • {country} • {city} • {email} • {acct}</div></div></div></div></div>)}
          {done && <div style={{marginTop:14,background:"#EAF7EE",padding:"16px",borderRadius:14,fontWeight:800,textAlign:"center",fontSize:15}}>✅ {T.saved}<div style={{fontSize:12,fontWeight:400,marginTop:4}}>Tunggu sebentar, lagi pindah ke Beranda...</div></div>}
          <div style={{display:"flex",gap:10,marginTop:18}}>{step>1 && <button type="button" onClick={()=>setStep(step-1)} style={{padding:"14px 18px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer",fontWeight:800}}>{T.back}</button>}{step<3 && <button type="button" onClick={()=>setStep(step+1)} style={{flex:1,padding:"14px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",cursor:"pointer",fontWeight:800}}>{T.next}</button>}</div>
          <button type="button" onClick={saveAll} disabled={saving} style={{width:"100%",marginTop:12,padding:"16px",borderRadius:999,border:"none",background:saving?"#999":"#FF6A00",color:"#fff",cursor:"pointer",fontWeight:900,fontSize:16,boxShadow:"0 6px 18px rgba(255,106,0,0.35)"}}>{saving?"Menyimpan...":T.save}</button>
          <div style={{fontSize:12,color:"#888",textAlign:"center",marginTop:8}}>Habis klik Simpan → muncul hijau → otomatis slide ke Beranda (Home) dalam 1 detik. Foto Profil kamu langsung muncul di atas Beranda, di sebelah bendera.</div>
        </div>
      </div>
    </div>
  );
}
export default function CompleteProfilePage(){ return (<LangProvider><ProfileInner /></LangProvider>); }
