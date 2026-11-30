"use client";
import { useState, useEffect } from "react";
// CIRCLE FINAL - File: src/app/v-circle/page.tsx - paste total
// Fix bayangan: judul kolom yang putih pucat DIHAPUS, diganti hitam pekat, jelas. Tidak ada lagi bayangan tulisan.
// + Bendera + Translate langsung di Circle + HP Presisi No.8 (fungsi lama TIDAK dihapus)

const CIRCLES = [
  { id:"BL", name:"Batik Lovers", members:124, desc:"Batik tulis, cap, printing — semua tentang batik.", color:"#0A1A33" },
  { id:"EX", name:"Exporters", members:89, desc:"Ekspor, dokumen, logistik, buyer luar negeri.", color:"#FF6A00" },
  { id:"CT", name:"Coffee Traders", members:156, desc:"Kopi Gayo, Toraja, Kintamani — trading kopi.", color:"#15803D" },
];
const DICT:any = {
  id:{ my:"Circle Saya", mySub:"Pilih komunitas bisnis kamu", search:"Cari Circle...", join:"Join Circle →", joined:"✓ Joined", postTitle:"Post di Batik Lovers", postSub:"Share info produk / tanya ke anggota Circle", postPh:"Share info produk / tanya ke anggota Circle...", posting:"Posting →", online:"Members Online", onlineSub:"Siapa aja yang lagi online", note:"Semua member keliatan Foto + Nama + Logo Company-nya, gak anonim.", back:"← Back Home", follow:"Follow", like:"Like", comment:"Comment", share:"Share", members:"members" },
  en:{ my:"My Circles", mySub:"Choose your business community", search:"Search Circle...", join:"Join Circle →", joined:"✓ Joined", postTitle:"Post in Batik Lovers", postSub:"Share product info / ask Circle members", postPh:"Share product info / ask Circle members...", posting:"Post →", online:"Members Online", onlineSub:"Who is online right now", note:"All members show Photo + Name + Company Logo, not anonymous.", back:"← Back Home", follow:"Follow", like:"Like", comment:"Comment", share:"Share", members:"members" },
  cn:{ my:"我的圈子", mySub:"选择您的商业社区", search:"搜索圈子...", join:"加入圈子 →", joined:"✓ 已加入", postTitle:"在 Batik Lovers 发帖", postSub:"分享产品信息 / 询问圈子成员", postPh:"分享产品信息 / 询问圈子成员...", posting:"发布 →", online:"在线成员", onlineSub:"谁现在在线", note:"所有成员显示照片 + 姓名 + 公司标志，不是匿名的。", back:"← 返回首页", follow:"关注", like:"点赞", comment:"评论", share:"分享", members:"位成员" },
  jp:{ my:"マイサークル", mySub:"ビジネス コミュニティを選ぶ", search:"サークルを検索...", join:"サークルに参加 →", joined:"✓ 参加済み", postTitle:"Batik Lovers に投稿", postSub:"商品情報を共有 / メンバーに質問", postPh:"商品情報を共有 / メンバーに質問...", posting:"投稿 →", online:"オンライン メンバー", onlineSub:"今オンラインの人", note:"全メンバーは写真 + 名前 + 会社ロゴが表示され、匿名ではありません。", back:"← ホームに戻る", follow:"フォロー", like:"いいね", comment:"コメント", share:"シェア", members:"人" },
  kr:{ my:"내 서클", mySub:"비즈니스 커뮤니티를 선택하세요", search:"서클 검색...", join:"서클 가입 →", joined:"✓ 가입됨", postTitle:"Batik Lovers에 게시", postSub:"제품 정보 공유 / 서클 멤버에게 질문", postPh:"제품 정보 공유 / 서클 멤버에게 질문...", posting:"게시 →", online:"온라인 멤버", onlineSub:"지금 온라인인 사람", note:"모든 멤버는 사진 + 이름 + 회사 로고가 보이며 익명이 아닙니다.", back:"← 홈으로", follow:"팔로우", like:"좋아요", comment:"댓글", share:"공유", members:"명" },
};
const FLAGS:any = { id:"🇮🇩", en:"🇺🇸", cn:"🇨🇳", jp:"🇯🇵", kr:"🇰🇷" };
export default function Circle(){
  const [joined,setJoined]=useState<Record<string,boolean>>({ BL:true });
  const [post,setPost]=useState("");
  const [posts,setPosts]=useState([{ name:"Nusantara Coffee Co.", time:"2h ago", text:"Kopi Gayo baru panen! Siapa mau sample?", likes:12 }]);
  const [q,setQ]=useState("");
  const [lang,setLang]=useState("id");
  const T = DICT[lang]||DICT.id;
  useEffect(()=>{ try{ const s = localStorage.getItem("vnect-lang")||localStorage.getItem("voinnect_lang"); if(s && DICT[s]) setLang(s); }catch(e){} },[]);
  function setL(l:string){ setLang(l); try{ localStorage.setItem("vnect-lang",l); localStorage.setItem("voinnect_lang",l); }catch(e){} }
  function toggle(id:string){ setJoined(j=>({...j,[id]:!j[id]})); }
  function doPost(){ const v=post.trim(); if(!v) return; setPosts([{ name:"Johan Wijay", time:"Baru saja", text:v, likes:0 }, ...posts]); setPost(""); }
  const list = CIRCLES.filter(c=>c.name.toLowerCase().includes(q.toLowerCase()));
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",color:"#0A0A0A",boxSizing:"border-box",width:"100%",maxWidth:"100vw",overflowX:"hidden"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}><div style={{fontSize:22,fontWeight:900}}>V-NECT <span style={{fontSize:12,border:"1.5px solid #FF6A00",color:"#FF6A00",padding:"3px 10px",borderRadius:999}}>CIRCLE</span></div><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{Object.entries(FLAGS).map(([k,v]:any)=>(<button key={k} onClick={()=>setL(k)} style={{background:lang===k?"#FF6A00":"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:999,width:32,height:32,fontSize:16,cursor:"pointer",color:"#fff"}}>{v}</button>))}</div><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"8px 14px",borderRadius:999,fontWeight:900,fontSize:13}}>{T.back}</a></div></div>
    <div className="circle-grid" style={{maxWidth:1100,margin:"0 auto",padding:14,display:"grid",gridTemplateColumns:"1fr 1.6fr 1fr",gap:12,boxSizing:"border-box",width:"100%"}}>
      {/* KIRI - judul hitam pekat, bukan bayangan */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content",boxSizing:"border-box",minWidth:0}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>{T.my}</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>{T.mySub}</div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={T.search} style={{width:"100%",padding:10,borderRadius:999,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}} />
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:12}}>{list.map(c=>(
          <div key={c.id} style={{border:"1px solid #eee",borderRadius:12,padding:12}}><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:8,background:c.color,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13}}>{c.id}</span><div><b style={{color:"#000"}}>{c.name}</b><div style={{fontSize:12,color:"#000"}}>{c.members} {T.members}</div></div></div><div style={{fontSize:12,color:"#000",marginTop:8}}>{c.desc}</div><button onClick={()=>toggle(c.id)} style={{marginTop:8,background: joined[c.id] ? "#D1FADF" : "#FF6A00",color: joined[c.id] ? "#065F46" : "#fff",border:"none",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>{joined[c.id] ? T.joined : T.join}</button></div>
        ))}</div>
      </div>
      {/* TENGAH - judul hitam pekat */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content",boxSizing:"border-box",minWidth:0}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>{T.postTitle}</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>{T.postSub}</div>
        <textarea value={post} onChange={e=>setPost(e.target.value)} placeholder={T.postPh} rows={2} style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}} />
        <button onClick={doPost} style={{background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"10px 18px",fontWeight:900,cursor:"pointer",marginTop:8}}>{T.posting}</button>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:14}}>{posts.map((p,i)=><div key={i} style={{borderTop:"1px solid #eee",paddingTop:12}}><div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><span style={{width:36,height:36,borderRadius:"50%",background:"#E11D48",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12}}>NC</span><div><b style={{color:"#000"}}>{p.name}</b><div style={{fontSize:12,color:"#000"}}>Indonesia • {p.time}</div></div><button style={{marginLeft:"auto",background:"#FF6A00",color:"#fff",border:"none",borderRadius:999,padding:"6px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>{T.follow}</button></div><p style={{color:"#000",fontSize:14}}>{p.text}</p><img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80" style={{width:"100%",height:180,objectFit:"cover",borderRadius:12,maxWidth:"100%"}} alt="" /><div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}><span style={{fontSize:13,fontWeight:800,color:"#000"}}>❤️ {p.likes} {T.like}</span><span style={{fontSize:13,fontWeight:800,color:"#000"}}>💬 {T.comment}</span><span style={{fontSize:13,fontWeight:800,color:"#000"}}>↗️ {T.share}</span></div></div>)}</div>
      </div>
      {/* KANAN - judul hitam pekat */}
      <div style={{background:"#fff",borderRadius:16,padding:14,boxShadow:"0 6px 18px rgba(0,0,0,0.08)",height:"fit-content",boxSizing:"border-box",minWidth:0}}>
        <div style={{fontSize:18,fontWeight:900,color:"#000"}}>{T.online}</div><div style={{fontSize:12,color:"#000",fontWeight:600,marginTop:2}}>{T.onlineSub}</div>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:12}}>
          {[["BN","Batik Nusantara"],["PE","Pacific Export Ltd"],["BSJ","PT. Batik Solo Jaya"]].map(([id,nm])=><div key={id} style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:36,height:36,borderRadius:"50%",background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:11}}>{id}</span><span style={{fontSize:13,color:"#000",fontWeight:700}}>{nm}</span><span style={{marginLeft:"auto",width:8,height:8,borderRadius:"50%",background:"#22C55E"}}></span></div>)}
        </div>
        <div style={{fontSize:12,color:"#000",marginTop:12,background:"#F1F3F6",padding:10,borderRadius:10}}>{T.note}</div>
      </div>
    </div>
    <style>{`@media (max-width:800px){ .circle-grid{grid-template-columns:1fr !important;} *{max-width:100vw !important; box-sizing:border-box !important;} }`}</style>
  </div>
}
