"use client";
import { useState, useEffect } from "react";
// HUB FINAL - V-NECT HUB - PREMIUM V2 (yang dipilih, tanpa Revenue) - File: src/app/v-hub/page.tsx - paste total - TANPA REVENUE
// Fix dari foto hasil deploy: tulisan hitam pekat, ikon berwarna di lingkaran, 3 kartu sejajar, jarak rapat, bayangan tebal.
// + Bendera + Translate langsung di Hub + HP Presisi No.8 (fungsi lama TIDAK dihapus)

const DICT:any = {
  id:{ back:"← Back Home", role:"Operations Manager", verified:"✓ Indonesia Verified", premium:"★ Premium Supplier", rating:"⭐ 4.9 Gold Rating", orders:"Total Orders", clickOrder:"Klik untuk +1 →", orderNotif:"Order baru masuk! Total jadi ", chat:"Chat", unread:"2 unread", openChat:"Buka Chat →", chatNotif:"Chat dibuka!", meetToday:"V-Meet Hari Ini", meetSub:"Jadwal video meeting hari ini — klik untuk tambah jadwal", addMeet:"+ Jadwal V-Meet", meetNotif:"V-Meet baru dijadwalkan! Total: ", explore:"Explore All →",
    cards:[
      { title:"Market", desc:"Discover suppliers, products & market insights" },
      { title:"V-Meet", desc:"Schedule and join video meetings with partners" },
      { title:"Chat", desc:"Message suppliers and manage conversations" },
      { title:"Business Feed", desc:"Latest updates, news and industry activities" },
      { title:"Circle", desc:"Join business communities and networking circles" },
      { title:"Inbox", desc:"View notifications, requests and alerts" },
    ] },
  en:{ back:"← Back Home", role:"Operations Manager", verified:"✓ Indonesia Verified", premium:"★ Premium Supplier", rating:"⭐ 4.9 Gold Rating", orders:"Total Orders", clickOrder:"Click for +1 →", orderNotif:"New order received! Total now ", chat:"Chat", unread:"2 unread", openChat:"Open Chat →", chatNotif:"Chat opened!", meetToday:"V-Meet Today", meetSub:"Today\u0027s video meeting schedule — click to add schedule", addMeet:"+ Schedule V-Meet", meetNotif:"New V-Meet scheduled! Total: ", explore:"Explore All →",
    cards:[
      { title:"Market", desc:"Discover suppliers, products & market insights" },
      { title:"V-Meet", desc:"Schedule and join video meetings with partners" },
      { title:"Chat", desc:"Message suppliers and manage conversations" },
      { title:"Business Feed", desc:"Latest updates, news and industry activities" },
      { title:"Circle", desc:"Join business communities and networking circles" },
      { title:"Inbox", desc:"View notifications, requests and alerts" },
    ] },
  cn:{ back:"← 返回首页", role:"运营经理", verified:"✓ 印度尼西亚已验证", premium:"★ 高级供应商", rating:"⭐ 4.9 金牌评级", orders:"总订单", clickOrder:"点击 +1 →", orderNotif:"新订单来了！总数变为 ", chat:"聊天", unread:"2 条未读", openChat:"打开聊天 →", chatNotif:"聊天已打开！", meetToday:"今日 V-Meet", meetSub:"今天的视频会议日程 — 点击添加日程", addMeet:"+ 安排 V-Meet", meetNotif:"新的 V-Meet 已安排！总数：", explore:"查看全部 →",
    cards:[
      { title:"市场", desc:"发现供应商、产品和市场洞察" },
      { title:"V-Meet", desc:"与合作伙伴安排并加入视频会议" },
      { title:"聊天", desc:"给供应商发消息并管理对话" },
      { title:"商业动态", desc:"最新更新、新闻和行业活动" },
      { title:"圈子", desc:"加入商业社区和交流圈子" },
      { title:"收件箱", desc:"查看通知、请求和提醒" },
    ] },
  jp:{ back:"← ホームに戻る", role:"オペレーション マネージャー", verified:"✓ インドネシア認証済み", premium:"★ プレミアム サプライヤー", rating:"⭐ 4.9 ゴールド評価", orders:"総注文数", clickOrder:"クリックで +1 →", orderNotif:"新しい注文が入りました！合計 ", chat:"チャット", unread:"2 件未読", openChat:"チャットを開く →", chatNotif:"チャットを開きました！", meetToday:"今日の V-Meet", meetSub:"今日のビデオ会議スケジュール — クリックで追加", addMeet:"+ V-Meet を予約", meetNotif:"新しい V-Meet を予約しました！合計：", explore:"すべて見る →",
    cards:[
      { title:"マーケット", desc:"サプライヤー、製品、市場インサイトを発見" },
      { title:"V-Meet", desc:"パートナーとビデオ会議を予約・参加" },
      { title:"チャット", desc:"サプライヤーにメッセージを送り会話を管理" },
      { title:"ビジネス フィード", desc:"最新の更新、ニュース、業界の動き" },
      { title:"サークル", desc:"ビジネス コミュニティと交流サークルに参加" },
      { title:"受信箱", desc:"通知、リクエスト、アラートを表示" },
    ] },
  kr:{ back:"← 홈으로", role:"운영 관리자", verified:"✓ 인도네시아 인증됨", premium:"★ 프리미엄 공급업체", rating:"⭐ 4.9 골드 평점", orders:"총 주문", clickOrder:"클릭하면 +1 →", orderNotif:"새 주문이 들어왔습니다! 총 ", chat:"채팅", unread:"2개 읽지 않음", openChat:"채팅 열기 →", chatNotif:"채팅을 열었습니다!", meetToday:"오늘의 V-Meet", meetSub:"오늘의 화상 회의 일정 — 클릭하여 일정 추가", addMeet:"+ V-Meet 예약", meetNotif:"새 V-Meet이 예약되었습니다! 총:", explore:"모두 보기 →",
    cards:[
      { title:"마켓", desc:"공급업체, 제품 및 시장 인사이트 발견" },
      { title:"V-Meet", desc:"파트너와 화상 회의 예약 및 참여" },
      { title:"채팅", desc:"공급업체에 메시지 보내기 및 대화 관리" },
      { title:"비즈니스 피드", desc:"최신 업데이트, 뉴스 및 업계 활동" },
      { title:"서클", desc:"비즈니스 커뮤니티 및 네트워킹 서클 가입" },
      { title:"받은편지함", desc:"알림, 요청 및 경고 보기" },
    ] },
};
const FLAGS:any = { id:"🇮🇩", en:"🇺🇸", cn:"🇨🇳", jp:"🇯🇵", kr:"🇰🇷" };
export default function Hub(){
  const [orders,setOrders]=useState(1240);
  const [chats,setChats]=useState(34);
  const [meets,setMeets]=useState(8);
  const [notif,setNotif]=useState("");
  const [lang,setLang]=useState("id");
  const T = DICT[lang]||DICT.id;
  useEffect(()=>{ try{ const s = localStorage.getItem("vnect-lang")||localStorage.getItem("voinnect_lang"); if(s && DICT[s]) setLang(s); }catch(e){} },[]);
  function setL(l:string){ setLang(l); try{ localStorage.setItem("vnect-lang",l); localStorage.setItem("voinnect_lang",l); }catch(e){} }
  const cards = [
    { icon:"📈", title:T.cards[0].title, desc:T.cards[0].desc, href:"/v-market", bg:"#FFE8D6", ic:"#FF6A00" },
    { icon:"📹", title:T.cards[1].title, desc:T.cards[1].desc, href:"/v-meet", bg:"#DCE8FF", ic:"#1E40AF" },
    { icon:"💬", title:T.cards[2].title, desc:T.cards[2].desc, href:"/chat", bg:"#D1F4D9", ic:"#15803D" },
    { icon:"🏠", title:T.cards[3].title, desc:T.cards[3].desc, href:"/#feed", bg:"#E9D5FF", ic:"#7C3AED" },
    { icon:"👥", title:T.cards[4].title, desc:T.cards[4].desc, href:"/v-circle", bg:"#FBCFE8", ic:"#BE185D" },
    { icon:"✉️", title:T.cards[5].title, desc:T.cards[5].desc, href:"/chat", bg:"#CCFBF1", ic:"#0F766E" },
  ];
  return <div style={{background:"#F1F3F6",minHeight:"100vh",fontFamily:"system-ui",color:"#0A0A0A",boxSizing:"border-box",width:"100%",maxWidth:"100vw",overflowX:"hidden"}}>
    <div style={{background:"#0A1A33",color:"#fff",padding:"14px 16px"}}><div style={{maxWidth:1080,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}><div style={{fontSize:24,fontWeight:900,letterSpacing:0.5}}>V-NECT <span style={{fontSize:12,border:"1.5px solid #FF6A00",color:"#FF6A00",padding:"3px 10px",borderRadius:999,marginLeft:6}}>HUB</span></div><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{Object.entries(FLAGS).map(([k,v]:any)=>(<button key={k} onClick={()=>setL(k)} style={{background:lang===k?"#FF6A00":"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:999,width:32,height:32,fontSize:16,cursor:"pointer",color:"#fff"}}>{v}</button>))}</div><a href="/" style={{background:"#fff",color:"#0A1A33",textDecoration:"none",padding:"9px 16px",borderRadius:999,fontWeight:900,fontSize:14}}>{T.back}</a></div></div>
    <div style={{maxWidth:1080,margin:"0 auto",padding:16,boxSizing:"border-box",width:"100%"}}>
      <div className="hub-grid-3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {/* PROFIL - kiri */}
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",boxSizing:"border-box",minWidth:0}}>
          <div style={{display:"flex",gap:12,alignItems:"center"}}><div style={{width:64,height:64,borderRadius:16,background:"#0A1A33",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:24}}>BSJ</div><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" style={{width:64,height:64,borderRadius:"50%",objectFit:"cover"}} alt="" /></div>
          <div style={{fontWeight:900,fontSize:24,marginTop:12,color:"#000"}}>Johan Wijay</div><div style={{fontSize:15,color:"#111",fontWeight:600}}>{T.role}</div>
          <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}><span style={{background:"#D1FADF",color:"#065F46",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>{T.verified}</span><span style={{background:"#0A1A33",color:"#fff",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>{T.premium}</span><span style={{background:"#FEF3C7",color:"#92400E",fontSize:12,fontWeight:800,padding:"5px 9px",borderRadius:999}}>{T.rating}</span></div>
        </div>
        {/* 3 KARTU SEJAJAR - TANPA REVENUE */}
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #FF6A00",boxSizing:"border-box",minWidth:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#FFE8D6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>📦</span><span style={{background:"#16A34A",color:"#fff",fontSize:12,fontWeight:900,padding:"5px 10px",borderRadius:999}}>+12% ↗</span></div>
          <div style={{fontSize:40,fontWeight:900,color:"#000",marginTop:10,lineHeight:1}}>{orders.toLocaleString("id-ID")}</div><div style={{fontSize:16,fontWeight:800,color:"#000",marginTop:6}}>{T.orders}</div>
          <button onClick={()=>{ setOrders(o=>o+1); setNotif(T.orderNotif+(orders+1)); }} style={{marginTop:10,background:"#FFF7ED",border:"1px solid #FF6A00",color:"#FF6A00",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>{T.clickOrder}</button>
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:18,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #16A34A",boxSizing:"border-box",minWidth:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{width:44,height:44,borderRadius:"50%",background:"#D1F4D9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>💬</span><span style={{background:"#EF4444",color:"#fff",fontSize:12,fontWeight:900,padding:"5px 10px",borderRadius:999}}>{T.unread}</span></div>
          <div style={{fontSize:40,fontWeight:900,color:"#000",marginTop:10,lineHeight:1}}>{chats}</div><div style={{fontSize:16,fontWeight:800,color:"#000",marginTop:6}}>{T.chat}</div>
          <button onClick={()=>{ setChats(c=>Math.max(0,c-1)); setNotif(T.chatNotif); }} style={{marginTop:10,background:"#F0FDF4",border:"1px solid #16A34A",color:"#16A34A",borderRadius:999,padding:"7px 12px",fontWeight:900,cursor:"pointer",fontSize:12}}>{T.openChat}</button>
        </div>
      </div>
      {/* V-MEET - baris kedua, lebar penuh tapi rapat, bukan melar kosong */}
      <div style={{background:"#fff",borderRadius:20,padding:16,boxShadow:"0 8px 24px rgba(0,0,0,0.10)",borderTop:"8px solid #2563EB",marginTop:14,display:"flex",alignItems:"center",gap:14,flexWrap:"wrap",boxSizing:"border-box"}}>
        <span style={{width:52,height:52,borderRadius:"50%",background:"#DCE8FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>🎥</span>
        <div style={{flex:1,minWidth:180}}><div style={{fontSize:28,fontWeight:900,color:"#000",lineHeight:1}}>{meets} <span style={{fontSize:16}}>{T.meetToday}</span></div><div style={{fontSize:13,color:"#111",fontWeight:600}}>{T.meetSub}</div></div>
        <button onClick={()=>{ setMeets(m=>m+1); setNotif(T.meetNotif+(meets+1)); }} style={{background:"#0A1A33",color:"#fff",border:"none",borderRadius:999,padding:"11px 18px",fontWeight:900,cursor:"pointer"}}>{T.addMeet}</button>
      </div>
      {notif && <div style={{background:"#FFF7ED",border:"1px solid #FF6A00",padding:12,borderRadius:12,marginTop:12,fontSize:14,color:"#000",fontWeight:800}}>{notif}</div>}
      <div className="hub-grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:14}}>
        {cards.map(c=><a key={c.title} href={c.href} style={{background:"#fff",borderRadius:18,padding:18,textDecoration:"none",boxShadow:"0 8px 24px rgba(0,0,0,0.10)",display:"flex",gap:14,alignItems:"center",boxSizing:"border-box",minWidth:0}}><span style={{width:58,height:58,borderRadius:"50%",background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{c.icon}</span><span><span style={{display:"block",fontSize:19,fontWeight:900,color:"#000"}}>{c.title}</span><span style={{display:"block",fontSize:13,color:"#111",fontWeight:500,marginTop:4,lineHeight:1.4}}>{c.desc}</span><span style={{display:"block",fontSize:14,color:"#FF6A00",fontWeight:900,marginTop:8}}>{T.explore}</span></span></a>)}
      </div>
    </div>
    <style>{`@media (max-width:800px){ .hub-grid-3{grid-template-columns:1fr !important;} .hub-grid-2{grid-template-columns:1fr !important;} *{max-width:100vw !important; box-sizing:border-box !important;} }`}</style>
  </div>
}
