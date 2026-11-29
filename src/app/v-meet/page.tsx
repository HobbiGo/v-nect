"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
// V-Meet REAL v7 - 1 LINK LANGSUNG JOIN, tanpa kode panjang, tanpa Jitsi
// File: src/app/v-meet/page.tsx - paste total
// Cara kerja: Host = ID Room. Guest buka link ?room=XXX -> otomatis Call Host. Tidak ada salin kode.

declare global { interface Window { Peer:any; } }

export default function VMeet(){
  const { lang } = useLang();
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream|null>(null);
  const peerRef = useRef<any>(null);
  const callRef = useRef<any>(null);
  const [name,setName]=useState("");
  const [room,setRoom]=useState("");
  const [mode,setMode]=useState<"host"|"guest">("host");
  const [tested,setTested]=useState(false);
  const [camOn,setCamOn]=useState(true);
  const [micOn,setMicOn]=useState(true);
  const [voice,setVoice]=useState(0);
  const [status,setStatus]=useState("");
  const [connected,setConnected]=useState(false);
  const [peerReady,setPeerReady]=useState(false);
  const [autoJoin,setAutoJoin]=useState(false);

  const L = (id:string,en:string,zh:string,ja:string,ko:string)=> lang==="id"?id:lang==="zh"?zh:lang==="ja"?ja:lang==="ko"?ko:en;

  // Baca ?room= dari link share - langsung jadi Guest
  useEffect(()=>{
    try{
      const u = new URL(window.location.href);
      const r = (u.searchParams.get("room")||"").replace(/[^A-Za-z0-9-]/g,"").toUpperCase();
      if(r){ setRoom(r); setMode("guest"); setAutoJoin(true); }
      const n = u.searchParams.get("name"); if(n) setName(n);
    }catch{}
  },[]);

  // Load PeerJS dari CDN (tanpa npm install, jadi Vercel tidak Failed)
  useEffect(()=>{
    if(window.Peer) { setPeerReady(true); return; }
    const s = document.createElement("script");
    s.src = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
    s.onload = ()=> setPeerReady(true);
    s.onerror = ()=> setStatus("❌ Gagal load PeerJS - cek internet, refresh.");
    document.head.appendChild(s);
  },[]);

  // Bar suara
  useEffect(()=>{
    if(!tested || !streamRef.current) return;
    let ctx:any=null; let iv:any=null;
    try{
      ctx = new (window.AudioContext||(window as any).webkitAudioContext)();
      const src = ctx.createMediaStreamSource(streamRef.current);
      const an = ctx.createAnalyser(); an.fftSize=256; src.connect(an);
      const d = new Uint8Array(an.frequencyBinCount);
      iv = setInterval(()=>{ an.getByteFrequencyData(d); let sum=0; d.forEach(v=>sum+=v); setVoice(Math.min(100, Math.round(sum/d.length))); },150);
    }catch{}
    return ()=>{ if(iv) clearInterval(iv); try{ctx?.close();}catch{} };
  },[tested]);

  async function testCamera(){
    try{
      setStatus(L("Meminta izin kamera...","Requesting camera...","正在请求摄像头...","カメラ許可をリクエスト中...","카메라 권한 요청 중..."));
      // Kalau stream lama ada, matikan dulu biar tidak hitam
      try{ streamRef.current?.getTracks().forEach(t=>t.stop()); }catch{}
      const s = await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:true});
      streamRef.current=s;
      setCamOn(true); setMicOn(true);
      s.getVideoTracks().forEach(t=>t.enabled=true);
      s.getAudioTracks().forEach(t=>t.enabled=true);
      if(localRef.current){ localRef.current.srcObject=s; localRef.current.muted=true; await localRef.current.play().catch(()=>{}); }
      setTested(true);
      setStatus(L("✅ Kamera + Mic OK - sekarang Buat Room / Gabung","✅ Camera + Mic OK - now Create Room / Join","✅ 摄像头 + 麦克风 OK - 现在创建 / 加入","✅ カメラ＋マイクOK - 作成 / 参加して","✅ 카메라 + 마이크 OK - 이제 만들기 / 참가"));
      // Kalau dari link share, langsung otomatis join setelah tes
      if(autoJoin && room) setTimeout(()=>joinAsGuestAuto(s), 600);
    }catch{
      setStatus(L("❌ Gagal: klik ikon 🔒 di atas → Allow Kamera + Mic → Refresh → Tes lagi. Harus HTTPS.","❌ Failed: click 🔒 on top → Allow Camera + Mic → Refresh → Test again. Must be HTTPS.","❌ 失败：点击顶部 🔒 → 允许摄像头 + 麦克风 → 刷新 → 再试。必须 HTTPS。","❌ 失敗：上の🔒 → カメラ＋マイクを許可 → 更新 → 再テスト。HTTPS必須。","❌ 실패: 상단 🔒 → 카메라 + 마이크 허용 → 새로고침 → 다시 테스트. HTTPS 필수."));
    }
  }

  function attachCall(call:any){
    callRef.current=call;
    call.on("stream",(rs:MediaStream)=>{
      if(remoteRef.current){ remoteRef.current.srcObject=rs; remoteRef.current.play().catch(()=>{}); }
      setConnected(true);
      setStatus(L("🟢 LIVE - Video teman sudah muncul!","🟢 LIVE - Friend video is showing!","🟢 直播中 - 朋友视频已出现！","🟢 ライブ中 - 友達の映像が出ました！","🟢 라이브 중 - 친구 영상이 나타났어요!"));
    });
    call.on("close",()=>{ setConnected(false); setStatus(L("Teman keluar.","Friend left.","朋友已离开。","友達が退出しました。","친구가 나갔어요.")); });
    call.on("error",()=>{ setStatus("❌ Koneksi putus, coba Gabung lagi."); });
  }

  function ensurePeer(myId:string, onOpen:()=>void){
    if(peerRef.current && peerRef.current.id===myId){ onOpen(); return; }
    try{ peerRef.current?.destroy(); }catch{}
    const p = new window.Peer(myId, {debug:0});
    peerRef.current=p;
    p.on("open",()=>{ setStatus(L("Siap - menunggu teman...","Ready - waiting for friend...","已就绪 - 等待朋友...","準備完了 - 友達を待っています...","준비 완료 - 친구 대기 중...")); onOpen(); });
    p.on("call",(call:any)=>{
      // Host: ada yang nelpon, langsung jawab pakai kamera kita
      if(streamRef.current) { call.answer(streamRef.current); attachCall(call); }
    });
    p.on("error",(e:any)=>{
      if(String(e?.type)==="unavailable-id") setStatus(L("❌ Room sudah dipakai orang lain, ganti kode Room (Acak).","❌ Room taken, change Room code (Random).","❌ 房间已被占用，换个房间代码。","❌ ルーム使用中、コードを変えて。","❌ 방이 사용 중이에요, 방 코드를 바꾸세요."));
      else if(String(e?.type)==="peer-unavailable") setStatus(L("❌ Host belum Buat Room / belum online. Suruh Host klik Buat Room dulu, baru kamu Gabung.","❌ Host has not created Room / not online. Ask Host to click Create Room first.","❌ 主持人还没创建房间 / 不在线。让主持人先点创建房间。","❌ ホストがまだルームを作成していません。先に作成してもらって。","❌ 호스트가 아직 방을 만들지 않았어요. 먼저 만들라고 하세요."));
      else setStatus("❌ "+(e?.message||"Koneksi gagal, coba lagi."));
    });
  }

  async function createRoom(){
    if(!tested){ setStatus(L("Tes Kamera dulu!","Test Camera first!","先测试摄像头！","まずカメラをテスト！","먼저 카메라 테스트!")); return; }
    if(!peerReady || !window.Peer){ setStatus("⏳ Tunggu PeerJS loading, 2 detik lagi..."); return; }
    const code = (room.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"") || ("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase()));
    const peerId = "VNECT-"+code.replace("VNECT-","").replace(/[^A-Z0-9]/g,"");
    setRoom(code);
    ensurePeer(peerId, ()=>{
      setStatus(L("✅ Room AKTIF! Sekarang Share Link ke teman. Teman buka link → Tes Kamera → otomatis nyambung.","✅ Room ACTIVE! Now Share Link to friend. Friend opens link → Test Camera → auto connects.","✅ 房间已激活！现在分享链接给朋友。朋友打开链接 → 测试摄像头 → 自动连接。","✅ ルーム有効！リンクを友達にシェア。友達が開く → カメラをテスト → 自動接続。","✅ 방 활성화! 이제 링크를 친구에게 공유하세요. 친구가 링크 열기 → 카메라 테스트 → 자동 연결."));
    });
  }

  async function joinAsGuestAuto(stream?:MediaStream){
    if(!room) return;
    const peerId = "VNECT-"+room.replace("VNECT-","").replace(/[^A-Z0-9]/g,"").toUpperCase();
    const myId = "VNECT-G-"+Math.random().toString(36).slice(2,7).toUpperCase();
    ensurePeer(myId, ()=>{
      const s = stream || streamRef.current;
      if(!s){ setStatus(L("Tes Kamera dulu!","Test Camera first!","先测试摄像头！","まずカメラをテスト！","먼저 카메라 테스트!")); return; }
      setStatus(L("Menyambung ke Host...","Connecting to Host...","正在连接主持人...","ホストに接続中...","호스트에 연결 중..."));
      const call = peerRef.current.call(peerId, s);
      if(call) attachCall(call);
      else setStatus(L("❌ Host belum online. Suruh Host Buat Room dulu.","❌ Host not online. Ask Host to Create Room first.","❌ 主持人还不在线。让主持人先创建房间。","❌ ホストがオンラインではありません。先に作成してもらって。","❌ 호스트가 온라인이 아니에요. 먼저 방을 만들라고 하세요."));
    });
  }
  function joinAsGuest(){ if(!tested){ setStatus(L("Tes Kamera dulu!","Test Camera first!","先测试摄像头！","まずカメラをテスト！","먼저 카메라 테스트!")); return; } joinAsGuestAuto(); }

  function toggleCam(){ if(!streamRef.current) return; const tr=streamRef.current.getVideoTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setCamOn(tr.enabled); if(localRef.current && !tr.enabled){} } }
  function toggleMic(){ if(!streamRef.current) return; const tr=streamRef.current.getAudioTracks()[0]; if(tr){ tr.enabled=!tr.enabled; setMicOn(tr.enabled);} }

  function shareWA(){
    const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : "";
    const msg = L(`Hai, join V-Meet aku ya! Klik link ini aja, gak perlu kode: ${link} - Buka link, isi nama, Tes Kamera (klik Allow), langsung LIVE. Room: ${room}`,`Hi, join my V-Meet! Just click this link, no code needed: ${link} - Open link, enter name, Test Camera (click Allow), then LIVE. Room: ${room}`,`嗨，加入我的 V-Meet！直接点这个链接，不用代码：${link}`,`はい、私のV-Meetに参加して！このリンクを押すだけ、コード不要：${link}`,`안녕, 내 V-Meet에 참가해! 이 링크만 누르면 돼, 코드 필요 없어: ${link}`);
    window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank");
  }
  function copyLink(){ const link = typeof window!=="undefined" ? window.location.origin+"/v-meet?room="+encodeURIComponent(room||"VNECT") : ""; try{ navigator.clipboard.writeText(link); setStatus(L("✅ Link tersalin! Kirim ke teman.","✅ Link copied! Send to friend.","✅ 链接已复制！发给朋友。","✅ リンクをコピー済み！友達に送って。","✅ 링크 복사됨! 친구에게 보내세요.")); }catch{ setStatus(link); } }
  function leave(){ try{ streamRef.current?.getTracks().forEach(t=>t.stop()); callRef.current?.close(); peerRef.current?.destroy(); }catch{} setConnected(false); setTested(false); setStatus(""); }

  const btn:React.CSSProperties={background:"#FF6A00",color:"#fff",border:"none",borderRadius:12,padding:"12px 14px",fontWeight:800,cursor:"pointer",width:"100%"};
  const btn2:React.CSSProperties={...btn,background:"#0A1A33"};
  const input:React.CSSProperties={width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",fontSize:15,boxSizing:"border-box" as any};

  return <div style={{maxWidth:980,margin:"0 auto",padding:14,background:"#F6F7FB",minHeight:"100vh",fontFamily:"system-ui"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><a href="/" style={{textDecoration:"none",color:"#0A1A33",fontWeight:900}}>← {t(lang,"backHome")}</a><LangFlags/></div>
    <div style={{background:"#0A1A33",color:"#fff",borderRadius:18,padding:18,marginTop:10,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:900}}>VNECT • <span style={{color:"#FF6A00"}}>V-Meet</span></div>
      <div style={{opacity:0.85,fontSize:13,marginTop:4}}>{t(lang,"meetTitle")}</div>
      <div style={{marginTop:8,display:"inline-block",background:connected?"#22C55E":tested?"#FF6A00":"#666",padding:"4px 12px",borderRadius:999,fontSize:12,fontWeight:800}}>{connected?"🟢 LIVE":tested?"🟡 SIAP / READY":"⚪ BELUM TES"}{!peerReady?" • ⏳ Loading...":""}</div>
      {autoJoin && <div style={{marginTop:8,background:"#FF6A00",padding:"8px 12px",borderRadius:10,fontSize:13,fontWeight:700}}>{L("👋 Kamu diundang ke Room: ","👋 You are invited to Room: ","👋 你被邀请到房间：","👋 ルームに招待されました：","👋 방에 초대됐어요: ")}{room} — {L("isi nama, Tes Kamera, otomatis nyambung.","enter name, Test Camera, auto connects.","输入名字，测试摄像头，自动连接。","名前を入力、カメラをテスト、自動接続。","이름 입력, 카메라 테스트, 자동 연결.")}</div>}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
      <div style={{background:"#000",borderRadius:16,overflow:"hidden",position:"relative",minHeight:220}}>
        <video ref={localRef} playsInline muted autoPlay style={{width:"100%",height:220,objectFit:"cover",display:"block",background:"#000"}}/>
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>🧑 {name||"Kamu / You"}{tested?" • ✅":""}</div>
        {!tested && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:13,padding:16,textAlign:"center"}}>{L("Klik Tes Kamera di bawah","Click Test Camera below","点下面测试摄像头","下でカメラをテスト","아래 카메라 테스트 클릭")}</div>}
      </div>
      <div style={{background:"#111",borderRadius:16,overflow:"hidden",position:"relative",minHeight:220}}>
        <video ref={remoteRef} playsInline autoPlay style={{width:"100%",height:220,objectFit:"cover",display:"block",background:"#111"}}/>
        {!connected && <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textAlign:"center",padding:16,fontSize:13}}>{L("Video teman muncul di sini setelah nyambung","Friend video shows here after connect","朋友视频连接后出现在这里","友達の映像は接続後にここに表示","친구 영상은 연결 후 여기에 나타나요")}</div>}
        <div style={{position:"absolute",left:8,bottom:8,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 8px",borderRadius:999,fontSize:12}}>👥 {L("Teman","Friend","朋友","友達","친구")}{connected?" • 🟢 LIVE":""}</div>
      </div>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button onClick={testCamera} style={{...btn,background:"#0A1A33"}}>📷 {t(lang,"testCamera")}</button>
        <button onClick={toggleCam} style={{...btn,background:camOn?"#22C55E":"#999",flex:1}}>{camOn?L("Kamera Nyala","Camera On","摄像头已开启","カメラON","카메라 켜짐"):L("Kamera Mati","Camera Off","摄像头已关闭","カメラOFF","카메라 꺼짐")}</button>
        <button onClick={toggleMic} style={{...btn,background:micOn?"#22C55E":"#999",flex:1}}>{micOn?L("Mic Nyala","Mic On","麦克风已开启","マイクON","마이크 켜짐"):L("Mic Mati","Mic Off","麦克风已关闭","マイクOFF","마이크 꺼짐")}</button>
      </div>
      <div style={{marginTop:10,fontSize:13}}><b>{L("Suara Masuk","Voice Coming In","声音输入","音声入力","음성 입력")}</b> — {tested?`${voice}%`:"0%"} {voice===0 && tested ? L("(kalau 0% terus, Mic belum Allow)","(if always 0%, Mic not Allowed)","(如果一直 0%，麦克风未允许)","(ずっと0%ならマイク未許可)","(계속 0%면 마이크 미허용)") : ""}</div>
      <div style={{height:10,background:"#eee",borderRadius:999,overflow:"hidden"}}><div style={{width:`${voice}%`,height:"100%",background:"#22C55E",transition:"width .2s"}}/></div>
      <div style={{marginTop:8,fontSize:13,background:"#FFF7ED",padding:10,borderRadius:10}}>{status||L("Belum Tes","Not Tested","未测试","未テスト","테스트 안 함")}</div>
      <button onClick={leave} style={{background:"#fff",color:"#0A1A33",border:"2px solid #0A1A33",borderRadius:12,padding:"10px",fontWeight:800,cursor:"pointer",width:"100%",marginTop:8}}>🚪 {t(lang,"leaveRoom")}</button>
    </div>

    <div style={{background:"#fff",borderRadius:16,padding:14,marginTop:12}}>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setMode("host")} style={{...btn,background:mode==="host"?"#FF6A00":"#eee",color:mode==="host"?"#fff":"#333"}}>{t(lang,"hostTab")}</button>
        <button onClick={()=>setMode("guest")} style={{...btn,background:mode==="guest"?"#FF6A00":"#eee",color:mode==="guest"?"#fff":"#333"}}>{t(lang,"guestTab")}</button>
      </div>
      <div style={{marginTop:12,display:"grid",gap:10}}>
        <input style={input} value={name} onChange={e=>setName(e.target.value)} placeholder={t(lang,"yourName")}/>
        <div style={{display:"flex",gap:8}}><input style={input} value={room} onChange={e=>setRoom(e.target.value)} placeholder={t(lang,"roomCode")+" (misal: VNECT-77A4X)"}/><button onClick={()=>setRoom("VNECT-"+Math.random().toString(36).slice(2,7).toUpperCase())} style={{...btn2,width:110}}>🎲 {t(lang,"random")}</button></div>
      </div>
      {mode==="host" ? <>
        <button onClick={createRoom} style={{...btn,marginTop:12}}>🚀 {t(lang,"createRoom")} — {L("Room Jadi Aktif","Activate Room","激活房间","ルームを有効化","방 활성화")}</button>
        <div style={{display:"flex",gap:8,marginTop:10}}><button onClick={copyLink} style={{...btn2,flex:1}}>🔗 {L("Salin Link","Copy Link","复制链接","リンクをコピー","링크 복사")}</button><button onClick={shareWA} style={{...btn,flex:1,background:"#25D366"}}>💬 {t(lang,"sendWA")}</button></div>
        <div style={{fontSize:12,marginTop:8,background:"#F0FDF4",padding:10,borderRadius:10}}>{L("✅ Link yang dikirim sudah berisi Room. Teman cukup klik link, tidak perlu paste kode apa-apa.","✅ Link already contains Room. Friend just clicks link, no code to paste.","✅ 链接已包含房间。朋友只需点链接，不用粘贴任何代码。","✅ リンクにルーム入り。友達はリンクを押すだけ、コード貼り付け不要。","✅ 링크에 방이 포함돼 있어요. 친구는 링크만 누르면 돼요, 코드 붙여넣기 필요 없어요.")}</div>
      </> : <>
        <button onClick={joinAsGuest} style={{...btn,marginTop:12,background:"#22C55E"}}>➡️ {t(lang,"joinMeeting")}</button>
        <div style={{fontSize:12,marginTop:8,background:"#FFF7ED",padding:10,borderRadius:10}}>{L("Kalau kamu buka dari link undangan, tombol Gabung ini otomatis jalan setelah Tes Kamera.","If you opened from invite link, Join runs automatically after Test Camera.","如果你从邀请链接打开，测试摄像头后加入会自动运行。","招待リンクから開いた場合、カメラをテスト後に参加は自動で動きます。","초대 링크로 열었다면 카메라 테스트 후 참가가 자동으로 실행돼요.")}</div>
      </>}
    </div>

    <div style={{background:"#0A1A33",color:"#fff",borderRadius:16,padding:14,marginTop:12,fontSize:13,lineHeight:1.6}}>
      <b style={{color:"#FF6A00"}}>📖 {t(lang,"howToUse")}</b><br/><br/>
      {L("1. HOST: isi nama + kode Room, Tes Kamera (Allow), klik Buat Room, klik Kirim WA ke Teman.","1. HOST: enter name + room code, Test Camera (Allow), click Create Room, click Send WA to Friend.","1. 主持人：输入名字 + 房间代码，测试摄像头（允许），点创建房间，点发 WA 给朋友。","1. ホスト：名前＋ルームコード、カメラをテスト（許可）、ルーム作成、友達にWAで送る。","1. 호스트: 이름 + 방 코드 입력, 카메라 테스트(허용), 방 만들기, 친구에게 WA 보내기.")}<br/><br/>
      {L("2. TEMAN: klik link dari WA, isi nama, Tes Kamera (Allow) — langsung LIVE, tidak perlu paste kode.","2. FRIEND: click link from WA, enter name, Test Camera (Allow) — directly LIVE, no code to paste.","2. 朋友：点 WA 里的链接，输入名字，测试摄像头（允许）— 直接直播，不用粘贴代码。","2. 友達：WAのリンクを押す、名前を入力、カメラをテスト（許可）— 直接ライブ、コード貼り付け不要。","2. 친구: WA 링크 클릭, 이름 입력, 카메라 테스트(허용) — 바로 라이브, 코드 붙여넣기 필요 없어요.")}<br/><br/>
      {L("3. Kalau gagal: Host harus Buat Room DULU baru teman Gabung. Jangan refresh Host pas teman mau masuk.","3. If fails: Host must Create Room FIRST before friend Joins. Don't refresh Host while friend is joining.","3. 如果失败：主持人必须先创建房间，朋友再加入。朋友加入时主持人不要刷新。","3. 失敗したら：ホストが先にルーム作成、友達はその後に参加。友達が入る時にホストは更新しないで。","3. 실패하면: 호스트가 먼저 방을 만들어야 친구가 참가할 수 있어요. 친구가 들어올 때 호스트는 새로고침하지 마세요.")}
    </div>
  </div>
}
