"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet REAL v6 - WebRTC asli, tanpa Jitsi, tanpa login, tanpa watermark, tanpa install
// File: src/app/v-meet/page.tsx - paste total, ganti file lama

export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const pcRef = useRef<RTCPeerConnection|null>(null);
  const [name,setName]=useState("");
  const [room,setRoom]=useState("");
  const [mode,setMode]=useState<"host"|"guest">("host");
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [hostCode,setHostCode]=useState("");
  const [guestCode,setGuestCode]=useState("");
  const [answerCode,setAnswerCode]=useState("");
  const [connected,setConnected]=useState(false);

  // Auto isi room dari link ?room=XXX atau ?code=XXX
  useEffect(()=>{
    try{
      const u = new URL(window.location.href);
      const r = u.searchParams.get("room") || u.searchParams.get("code") || "";
      if(r){ setRoom(r); setMode("guest"); if(r.length>100) setHostCode(r); }
      const n = u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);

  // Bar suara
  useEffect(()=>{
    if(!streamRef.current) return;
    try{
      const ctx = new (window.AudioContext||(window as any).webkitAudioContext)();
      const src = ctx.createMediaStreamSource(streamRef.current);
      const an = ctx.createAnalyser(); an.fftSize=256; src.connect(an);
      const d = new Uint8Array(an.frequencyBinCount);
      const iv = setInterval(()=>{ an.getByteFrequencyData(d); let s=0; d.forEach(v=>s+=v); setVoice(Math.min(100, Math.round(s/d.length))); },120);
      return ()=>{ clearInterval(iv); try{ctx.close();}catch{} };
    }catch{}
  },[tested]);

  async function testCamera(){
    try{
      setStatus(lang==="id"?"Meminta izin kamera...":lang==="zh"?"正在请求摄像头...":lang==="ja"?"カメラ許可をリクエスト中...":lang==="ko"?"카메라 권한 요청 중...":"Requesting camera...");
      const s = await navigator.mediaDevices.getUserMedia({video:true,audio:true});
      streamRef.current=s;
      if(localRef.current){ localRef.current.srcObject=s; try{await localRef.current.play();}catch{} }
      setTested(true); setStatus(lang==="id"?"✅ Kamera + Mic OK - sudah bisa Buat Room / Gabung":lang==="zh"?"✅ 摄像头 + 麦克风 OK - 可以创建 / 加入":lang==="ja"?"✅ カメラ＋マイクOK - 作成 / 参加できます":lang==="ko"?"✅ 카메라 + 마이크 OK - 만들기 / 참가 가능":"✅ Camera + Mic OK - ready to Create / Join");
    }catch(e:any){
      setStatus(lang==="id"?"❌ Gagal: klik Allow / Izinkan di atas, lalu Tes lagi. Pastikan pakai HTTPS / Vercel, bukan file lokal.":lang==="zh"?"❌ 失败：点击顶部允许，然后再试。必须用 HTTPS。":lang==="ja"?"❌ 失敗：上で許可を押して、もう一度テスト。HTTPS必須。":lang==="ko"?"❌ 실패: 상단에서 허용을 누르고 다시 테스트하세요. HTTPS 필수.":"❌ Failed: click Allow at top, then Test again. Must use HTTPS.");
    }
  }
  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled);} }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }
  function newPC(){
    const pc = new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]});
    if(streamRef.current) streamRef.current.getTracks().forEach(tr=>pc.addTrack(tr, streamRef.current!));
    pc.ontrack=(e)=>{ if(remoteRef.current){ remoteRef.current.srcObject=e.streams[0]; remoteRef.current.play().catch(()=>{}); } setConnected(true); setStatus(lang==="id"?"🟢 LIVE - Video teman sudah muncul!":lang==="zh"?"🟢 直播中 - 朋友视频已出现！":lang==="ja"?"🟢 ライブ中 - 友達の映像が出ました！":lang==="ko"?"🟢 라이브 중 - 친구 영상이 나타났어요!":"🟢 LIVE - Friend video is showing!"); };
    pc.onconnectionstatechange=()=>{ if(pc.connectionState==="connected") setConnected(true); };
    pcRef.current=pc; return pc;
  }
  async function createRoom(){
    if(!tested){ setStatus(lang==="id"?"Tes Kamera dulu!":lang==="zh"?"先测试摄像头！":lang==="ja"?"まずカメラをテスト！":lang==="ko"?"먼저 카메라 테스트!":"Test Camera first!"); return; }
    const code = room.trim() || ("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase());
    setRoom(code);
    const pc = newPC();
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    await new Promise(r=>setTimeout(r,800)); // tunggu ICE
    const full = btoa(JSON.stringify(pc.localDescription));
    setHostCode(full);
    setStatus(lang==="id"?"Room dibuat! Salin Kode Host → kirim ke teman.":lang==="zh"?"房间已创建！复制主持人代码 → 发给朋友。":lang==="ja"?"ルーム作成！ホストコードをコピー → 友達に送る。":lang==="ko"?"방 생성됨! 호스트 코드를 복사 → 친구에게 보내세요.":"Room created! Copy Host Code → send to friend.");
  }
  async function joinAsGuest(){
    if(!tested){ setStatus(lang==="id"?"Tes Kamera dulu!":lang==="zh"?"先测试摄像头！":lang==="ja"?"まずカメラをテスト！":lang==="ko"?"먼저 카메라 테스트!":"Test Camera first!"); return; }
    if(!hostCode.trim()){ setStatus(lang==="id"?"Paste Kode Host dari teman dulu!":lang==="zh"?"先粘贴朋友的主持人代码！":lang==="ja"?"まず友達のホストコードを貼り付けて！":lang==="ko"?"먼저 친구의 호스트 코드를 붙여넣으세요!":"Paste Host Code from friend first!"); return; }
    try{
      const pc = newPC();
      const desc = JSON.parse(atob(hostCode.trim()));
      await pc.setRemoteDescription(desc);
      const ans = await pc.createAnswer(); await pc.setLocalDescription(ans);
      await new Promise(r=>setTimeout(r,800));
      setGuestCode(btoa(JSON.stringify(pc.localDescription)));
      setStatus(lang==="id"?"Jawaban dibuat! Salin Kode Jawaban → kirim balik ke Host.":lang==="zh"?"已生成答复！复制答复代码 → 发回给主持人。":lang==="ja"?"回答を作成！回答コードをコピー → ホストに送り返す。":lang==="ko"?"답변 생성됨! 답변 코드를 복사 → 호스트에게 보내세요.":"Answer created! Copy Answer Code → send back to Host.");
    }catch{ setStatus(lang==="id"?"❌ Kode Host salah / rusak. Minta Host Salin ulang.":lang==="zh"?"❌ 主持人代码错误。请让主持人重新复制。":lang==="ja"?"❌ ホストコードが間違っています。再コピーしてもらって。":lang==="ko"?"❌ 호스트 코드가 잘못됐어요. 다시 복사해달라고 하세요.":"❌ Host Code invalid. Ask Host to Copy again."); }
  }
  async function connectAnswer(){
    if(!answerCode.trim()){ setStatus(lang==="id"?"Paste Kode Jawaban dari Guest dulu!":lang==="zh"?"先粘贴访客的答复代码！":lang==="ja"?"まずゲストの回答コードを貼り付けて！":lang==="ko"?"먼저 게스트의 답변 코드를 붙여넣으세요!":"Paste Answer Code from Guest first!"); return; }
    try{ const desc = JSON.parse(atob(answerCode.trim())); await pcRef.current?.setRemoteDescription(desc); setStatus(lang==="id"?"Menyambungkan... tunggu video teman muncul (2-5 detik)":lang==="zh"?"正在连接...等朋友视频出现 (2-5秒)":lang==="ja"?"接続中...友達の映像が出るまで待って (2-5秒)":lang==="ko"?"연결 중... 친구 영상이 나타날 때까지 기다리세요 (2-5초)":"Connecting... wait for friend video (2-5 sec)"); }catch{ setStatus("❌ Kode Jawaban salah."); }
  }
  function shareWA(){
    const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : "";
    const msg = lang==="id"?`Hai, join V-Meet aku ya! Room: ${room||"VNECT"} Link: ${link} - Buka link, Tes Kamera, jadi Guest, Gabung. Gak perlu login.` : lang==="zh"?`嗨，加入我的 V-Meet！房间：${room} 链接：${link}` : lang==="ja"?`はい、私のV-Meetに参加して！ルーム：${room} リンク：${link}` : lang==="ko"?`안녕, 내 V-Meet에 참가해! 방: ${room} 링크: ${link}` : `Hi, join my V-Meet! Room: ${room} Link: ${link}`;
    window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank");
  }
  function copyText(txt:string){ try{ navigator.clipboard.writeText(txt); setStatus(lang==="id"?"✅ Tersalin! Kirim ke teman.":lang==="zh"?"✅ 已复制！发给朋友。":lang==="ja"?"✅ コピー済み！友達に送って。":lang==="ko"?"✅ 복사됨! 친구에게 보내세요.":"✅ Copied! Send to friend."); }catch{ setStatus(txt); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); pcRef.current?.close(); }catch{} setConnected(false); setTested(false); setHostCode(""); setGuestCode(""); setAnswerCode(""); setStatus(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"12px 14px",fontWeight:800,cursor:"pointer",width:"100%"};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33"};
  const btn3:React.CSSProperties={...btn,background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33"};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};
  const area:React.CSSProperties={...input,minHeight:70,wordBreak:"break-all" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span></div>
      <div style={{opacity:0.85,fontSize:13,marginTop:4}}>{t(lang,"meetTitle")}</div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":"#FF6A00",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?"🟢 LIVE":tested?"🟡 SIAP / READY":"⚪ BELUM TES"}</div>
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}>
        <video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu / You"}{tested?" • ✅":""}</div>
      </div>
      <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:200}}>
        <video ref={remoteRef} playsInline autoPlay style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        {!connected && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}>{lang==="id"?"Video teman muncul di sini setelah Sambungkan":lang==="zh"?"朋友视频连接后出现在这里":lang==="ja"?"友達の映像は接続後にここに表示":lang==="ko"?"친구 영상은 연결 후 여기에 나타나요":"Friend video shows here after Connect"}</div>}
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 {lang==="id"?"Teman":"Friend"}{connected?" • 🟢 LIVE":""}</div>
      </div>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button onClick={testCamera} style={{...btn,background:"#0A1A33"}}>📷 {t(lang,"testCamera")}</button>
        <button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1}}>{camOn?t(lang,"cameraOn"):t(lang,"cameraOff")}</button>
        <button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1}}>{micOn?t(lang,"micOn"):t(lang,"micOff")}</button>
      </div>
      <div style={{marginTop:10,fontSize:13}}><b>{t(lang,"voiceBar")}</b> — {tested?`${voice}%`:"0%"}</div>
      <div style={{height:10,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E",transition:"width .2s"}}/></div>
      <div style={{marginTop:8,fontSize:13,background:"#FFF7ED",padding:10,borderRadius:10}}>{status||t(lang,"notTested")}</div>
      <button onClick={leave} style={{...btn3,marginTop:8}}>🚪 {t(lang,"leaveRoom")}</button>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setMode("host")} style={{...btn,background:mode==="host"?"#FF6A00":"#eee",color:mode==="host"?"#fff":"#333"}}>{t(lang,"hostTab")}</button>
        <button onClick={()=>setMode("guest")} style={{...btn,background:mode==="guest"?"#FF6A00":"#eee",color:mode==="guest"?"#fff":"#333"}}>{t(lang,"guestTab")}</button>
      </div>
      <div style={{marginTop:12,display:"grid",gap:10}}>
        <input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder={t(lang,"yourName")}/>
        <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder={t(lang,"roomCode")+" (misal: VNECT-ABC)"}/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 {t(lang,"random")}</button></div>
      </div>
      {mode==="host" ? <>
        <button onClick={createRoom} style={{...btn,marginTop:12}}>🚀 {t(lang,"createRoom")}</button>
        <div style={{fontSize:12,marginTop:10,fontWeight:700}}>1️⃣ Kode Host — Salin & kirim ke teman:</div>
        <textarea style={area} value={hostCode} onChange={e=>setHostCode(e.target.value)} placeholder="Klik Buat Room dulu, kode muncul di sini"/>
        <div style={{display:"flex",gap:8,marginTop:8}}><button onClick={()=>copyText(hostCode)} style={{...btn2,flex:1}}>📋 {t(lang,"copyLink")}</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 {t(lang,"sendWA")}</button></div>
        <div style={{fontSize:12,marginTop:12,fontWeight:700}}>2️⃣ Paste Kode Jawaban dari Guest, lalu Sambungkan:</div>
        <textarea style={area} value={answerCode} onChange={e=>setAnswerCode(e.target.value)} placeholder="Paste Kode Jawaban dari teman di sini"/>
        <button onClick={connectAnswer} style={{...btn,marginTop:8,background:"#22C55E"}}>🔗 Sambungkan / Connect</button>
      </> : <>
        <div style={{fontSize:12,marginTop:12,fontWeight:700}}>1️⃣ Paste Kode Host dari teman:</div>
        <textarea style={area} value={hostCode} onChange={e=>setHostCode(e.target.value)} placeholder="Paste Kode Host di sini"/>
        <button onClick={joinAsGuest} style={{...btn,marginTop:8}}>➡️ {t(lang,"joinMeeting")}</button>
        <div style={{fontSize:12,marginTop:12,fontWeight:700}}>2️⃣ Salin Kode Jawaban ini, kirim balik ke Host:</div>
        <textarea style={area} value={guestCode} onChange={e=>setGuestCode(e.target.value)} placeholder="Klik Gabung dulu, kode jawaban muncul di sini"/>
        <button onClick={()=>copyText(guestCode)} style={{...btn2,marginTop:8}}>📋 {t(lang,"copyLink")}</button>
      </>}
    </div>

    <div style={{background:"#0A1A33",color:"#fff",borderRadius:16,padding:14,marginTop:12,fontSize:13,lineHeight:1.6}}>
      <b style={{color:"#FF6A00"}}>📖 {t(lang,"howToUse")}</b><br/><br/>
      {t(lang,"step1")}<br/><br/>{t(lang,"step2")}<br/><br/>{t(lang,"step3")}<br/><br/>
      <span style={{opacity:0.8}}>⚠️ {lang==="id"?"Kalau kamera gak muncul: 1) Pakai Chrome, 2) Klik ikon 🔒 di atas → Allow Kamera + Mic, 3) Refresh, 4) Tes lagi.":lang==="zh"?"如果摄像头不出现：用 Chrome，点击顶部 🔒 → 允许摄像头 + 麦克风，刷新，再试。":lang==="ja"?"カメラが出ない場合：Chromeを使い、上の🔒→カメラ＋マイクを許可、更新、再テスト。":lang==="ko"?"카메라가 안 보이면: Chrome 사용, 상단 🔒 → 카메라 + 마이크 허용, 새로고침, 다시 테스트.":"If camera doesn't show: Use Chrome, click 🔒 on top → Allow Camera + Mic, Refresh, Test again."}</span>
    </div>
  </div>
}
