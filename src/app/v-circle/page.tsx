"use client";
import { useState } from "react";
import { useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// CIRCLE - Fix terakhir dari 5: List Circle + Post + Members, semua ada Foto+Nama+Logo+Company, translate pusat
const CIRCLES = [
  { id:1, name:"Batik Lovers", logo:"BL", members:124, desc:"Batik tulis, cap, printing - semua tentang batik" },
  { id:2, name:"Exporters", logo:"EX", members:89, desc:"Ekspor, dokumen, logistik, buyer luar negeri" },
  { id:3, name:"Coffee Traders", logo:"CT", members:156, desc:"Kopi Gayo, Toraja, Kintamani - trading kopi" },
];
const POSTS = [
  { name:"Aisha Wijaya", company:"Nusantara Coffee Co.", logo:"NC", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", time:"2h ago", text:"Baru sampai Rotterdam! Kopi Gayo grade 1, siapa mau sample? Kirim DM aja.", likes:128, comments:24, img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", origin:"🇮🇩 Indonesia" },
  { name:"Dedi H.", company:"Batik Nusantara", logo:"BN", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", time:"4h ago", text:"Motif baru Parang Rusak, ready 100 pcs. Bisa bulk + sample. Chat saya ya.", likes:96, comments:18, img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80", origin:"🇮🇩 Indonesia" },
];
const MEMBERS = [
  { name:"Dedi H.", company:"Batik Nusantara", logo:"BN", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
  { name:"Linda Chen", company:"Pacific Export Ltd", logo:"PE", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name:"Andi Saputra", company:"PT. Batik Solo Jaya", logo:"BSJ", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
];
export default function Circle(){
  const { lang } = useLang();
  const [sel,setSel] = useState(0);
  const [joined,setJoined] = useState<number[]>([0]);
  const [postText,setPostText] = useState("");
  const [posts,setPosts] = useState(POSTS);
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1120,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>CIRCLE</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a></div></div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16,display:"flex",gap:16,flexWrap:"wrap"}}>
        <div style={{width:280,background:"#fff",borderRadius:20,padding:14,height:"fit-content"}}><b>{t(lang,"circleTitle")}</b><div style={{fontSize:12,color:"#888",marginTop:4}}>{t(lang,"circleDesc")}</div>{CIRCLES.map((c,i)=>(<button key={c.id} onClick={()=>setSel(i)} style={{display:"block",width:"100%",textAlign:"left",marginTop:10,padding:12,borderRadius:14,border:i===sel?"2px solid #FF6A00":"1px solid #eee",background:i===sel?"#FFF7ED":"#fff",cursor:"pointer"}}><div style={{display:"flex",gap:10,alignItems:"center"}}><div style={{width:40,height:40,borderRadius:12,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>{c.logo}</div><div><div style={{fontWeight:800,fontSize:13}}>{c.name}</div><div style={{fontSize:12,color:"#666"}}>{c.members} members</div></div></div><div style={{fontSize:12,color:"#888",marginTop:6}}>{c.desc}</div><div style={{fontSize:12,fontWeight:800,marginTop:6,color:joined.includes(i)?"#0a0":"#FF6A00"}}>{joined.includes(i)?"✓ Joined":"Join Circle →"}</div></button>))}</div>
        <div style={{flex:1,minWidth:300}}>
          <div style={{background:"#fff",borderRadius:20,padding:14}}><b>Post di {CIRCLES[sel].name}</b><textarea value={postText} onChange={e=>setPostText(e.target.value)} placeholder="Share info produk / tanya ke anggota Circle..." rows={2} style={{width:"100%",padding:"11px",borderRadius:12,border:"1px solid #ddd",marginTop:10}} /><button onClick={()=>{ if(!postText.trim()) return; setPosts([{name:"Johan Wijay",company:"PT. Batik Solo Jaya",logo:"BSJ",photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",time:"Just now",text:postText,likes:0,comments:0,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",origin:"🇮🇩 Indonesia"},...posts]); setPostText(""); }} style={{marginTop:10,background:"#FF6A00",color:"#fff",border:"none",padding:"11px 18px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>Posting →</button></div>
          {posts.map((p,i)=>(
            <div key={i} style={{background:"#fff",borderRadius:20,overflow:"hidden",marginTop:14,boxShadow:"0 6px 20px rgba(0,0,0,0.07)"}}>
              <div style={{display:"flex",gap:10,alignItems:"center",padding:14}}><img src={p.photo} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" /><div style={{flex:1}}><div style={{fontWeight:800,fontSize:14}}>{p.name} ✓</div><div style={{fontSize:12,color:"#666"}}>{p.logo} • {p.company} • {p.origin} • {p.time}</div></div><button onClick={()=>{ const j = joined.includes(sel)?joined: [...joined, sel]; setJoined(j); }} style={{padding:"8px 12px",borderRadius:999,border:"none",background:"#FF6A00",color:"#fff",fontWeight:800,cursor:"pointer",fontSize:12}}>{t(lang,"follow")}</button></div>
              <div style={{padding:"0 14px 10px",fontSize:14,lineHeight:1.6}}>{p.text}</div>
              <img src={p.img} style={{width:"100%",maxHeight:340,objectFit:"cover",display:"block"}} alt="" />
              <div style={{display:"flex",gap:8,padding:12}}><button style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#f6f7fb",cursor:"pointer",fontWeight:700}}>❤️ {t(lang,"like")} {p.likes}</button><button style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#f6f7fb",cursor:"pointer",fontWeight:700}}>💬 {t(lang,"comment")} {p.comments}</button><button style={{flex:1,padding:"10px",borderRadius:999,border:"none",background:"#0A1A33",color:"#fff",cursor:"pointer",fontWeight:800}}>💬 Chat</button></div>
            </div>
          ))}
        </div>
        <div style={{width:260,background:"#fff",borderRadius:20,padding:14,height:"fit-content"}}><b>Members Online • 32</b>{MEMBERS.map(m=>(<div key={m.name} style={{display:"flex",gap:10,alignItems:"center",marginTop:12}}><img src={m.photo} style={{width:40,height:40,borderRadius:"50%",objectFit:"cover"}} alt="" /><div><div style={{fontWeight:700,fontSize:13}}>{m.name}</div><div style={{fontSize:12,color:"#666"}}>{m.logo} • {m.company}</div></div><span style={{marginLeft:"auto",width:8,height:8,borderRadius:"50%",background:"#0c0"}}></span></div>))}<div style={{fontSize:12,color:"#888",marginTop:12}}>Semua member keliatan Foto + Nama + Logo Company-nya, gak anonim.</div></div>
      </div>
    </div>
  );
}
