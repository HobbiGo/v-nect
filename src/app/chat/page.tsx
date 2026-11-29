"use client";
import { useState } from "react";
import { useLang, t } from "@/lib/i18n";
export const dynamic = "force-dynamic";
// CHAT - Fix setelah Market: Logo + Nama Person + Nama Company di tiap chat, translate pusat, fungsi tidak dirubah
type C = { id:number; name:string; company:string; logo:string; photo:string; last:string; unread:number; origin:string };
const CONTACTS: C[] = [
  { id:1, name:"Johan Wijay", company:"CV. Nusantara Retail", logo:"NR", photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", last:"Mau sample 2 pcs, tolong kirim foto ya", unread:2, origin:"🇮🇩 Indonesia" },
  { id:2, name:"Linda Chen", company:"Pacific Export Ltd", logo:"PE", photo:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", last:"Sample sudah sampai, kualitas bagus!", unread:0, origin:"🇨🇳 China" },
  { id:3, name:"Dedi H.", company:"Batik Nusantara", logo:"BN", photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", last:"Bisa kirim katalog terbaru?", unread:1, origin:"🇮🇩 Indonesia" },
];
export default function ChatPage(){
  const { lang } = useLang();
  const [sel,setSel] = useState(0);
  const [msg,setMsg] = useState("");
  const [msgs,setMsgs] = useState<{from:string; text:string}[]>([{from:"them",text:"Halo, mau sample 2 pcs untuk presentasi"},{from:"me",text:"Siap, saya kirim foto + video sample-nya ya"}]);
  const c = CONTACTS[sel];
  return (
    <div style={{background:"#f6f7fb",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1120,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{fontWeight:900,fontSize:20}}>VN<span style={{color:"#FF6A00"}}>ECT</span> <span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999}}>CHAT</span></div><a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",fontSize:13}}>{t(lang,"backHome")}</a></div></div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:16,display:"flex",gap:16,flexWrap:"wrap"}}>
        <div style={{width:320,background:"#fff",borderRadius:20,padding:12,height:"fit-content"}}><b>{t(lang,"chatTitle")}</b><div style={{fontSize:12,color:"#888",marginTop:4}}>{t(lang,"chatDesc")}</div>{CONTACTS.map((x,i)=>(<button key={x.id} onClick={()=>setSel(i)} style={{display:"flex",gap:10,alignItems:"center",width:"100%",textAlign:"left",marginTop:10,padding:10,borderRadius:14,border:i===sel?"2px solid #FF6A00":"1px solid #eee",background:i===sel?"#FFF7ED":"#fff",cursor:"pointer"}}><img src={x.photo} style={{width:44,height:44,borderRadius:"50%",objectFit:"cover"}} alt="" /><div style={{flex:1}}><div style={{fontWeight:800,fontSize:13}}>{x.name}</div><div style={{fontSize:12,color:"#666"}}>{x.logo} • {x.company} • {x.origin}</div><div style={{fontSize:12,color:"#888",marginTop:2}}>{x.last}</div></div>{x.unread>0 && <span style={{background:"#FF6A00",color:"#fff",fontSize:11,padding:"2px 7px",borderRadius:999,fontWeight:800}}>{x.unread}</span>}</button>))}</div>
        <div style={{flex:1,minWidth:300,background:"#fff",borderRadius:20,padding:16,height:"fit-content"}}>
          <div style={{display:"flex",gap:12,alignItems:"center",borderBottom:"1px solid #eee",paddingBottom:12}}><img src={c.photo} style={{width:48,height:48,borderRadius:"50%",objectFit:"cover"}} alt="" /><div style={{flex:1}}><div style={{fontWeight:900}}>{c.name} ✓</div><div style={{fontSize:12,color:"#666"}}>{c.logo} • {c.company} • {c.origin} • Online now</div></div><button style={{padding:"8px 12px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer"}}>📞</button><button style={{padding:"8px 12px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer"}}>📹</button></div>
          <div style={{minHeight:200,padding:"14px 0"}}>{msgs.map((m,i)=>(<div key={i} style={{textAlign:m.from==="me"?"right":"left",marginTop:10}}><span style={{display:"inline-block",background:m.from==="me"?"#FF6A00":"#f1f1f1",color:m.from==="me"?"#fff":"#111",padding:"10px 14px",borderRadius:16,fontSize:14,maxWidth:"80%"}}>{m.text}</span></div>))}</div>
          <div style={{display:"flex",gap:8}}><button style={{padding:"10px 12px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer"}}>📷</button><button style={{padding:"10px 12px",borderRadius:999,border:"1px solid #ddd",background:"#fff",cursor:"pointer"}}>🎬</button><input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type a message..." style={{flex:1,padding:"11px 14px",borderRadius:999,border:"1px solid #ddd"}} /><button onClick={()=>{ if(!msg.trim()) return; setMsgs([...msgs,{from:"me",text:msg}]); setMsg(""); }} style={{background:"#FF6A00",color:"#fff",border:"none",padding:"11px 18px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>Send →</button></div>
          <div style={{fontSize:12,color:"#888",marginTop:10}}>Chat nyambung ke Market / Inbox Supplier — dari chat bisa langsung buat Order.</div>
        </div>
      </div>
    </div>
  );
}
