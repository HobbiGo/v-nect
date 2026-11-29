"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
// i18n PUSAT v5.1 FIX BUILD - Tambah getLang biar Footer.tsx tidak Failed lagi. SAMA kayak v5, + getLang + setLangGlobal
export type Lang = "id"|"en"|"zh"|"ja"|"ko";
export const LANGS: Lang[] = ["id","en","zh","ja","ko"];
const DICT: Record<string, Record<Lang,string>> = {
  feedTitle:{id:"Business Feed",en:"Business Feed",zh:"商业动态",ja:"ビジネスフィード",ko:"비즈니스 피드"},
  marketTitle:{id:"Market",en:"Market",zh:"市场",ja:"マーケット",ko:"마켓"},
  meetTitle:{id:"V-Meet • Video & Suara",en:"V-Meet • Video & Voice",zh:"V-Meet • 视频与语音",ja:"V-Meet • ビデオと音声",ko:"V-Meet • 영상 및 음성"},
  chatTitle:{id:"Chat",en:"Chat",zh:"聊天",ja:"チャット",ko:"채팅"},
  heroTitle1:{id:"Satu Platform.",en:"One Platform.",zh:"一个平台。",ja:"一つのプラットフォーム。",ko:"하나의 플랫폼."},
  heroTitle2:{id:"Semua Koneksi Bisnis.",en:"Every Business Connection.",zh:"所有商业连接。",ja:"すべてのビジネス接続。",ko:"모든 비즈니스 연결."},
  heroDesc:{id:"Cari supplier, jual produk, meeting video, dan chat — semua dalam satu tempat.",en:"Find suppliers, sell products, video meeting, and chat — all in one place.",zh:"找供应商、卖产品、视频会议和聊天——都在一个地方。",ja:"サプライヤーを探し、商品を売り、ビデオ会議とチャット——すべて一か所で。",ko:"공급업체 찾기, 제품 판매, 영상 회의 및 채팅 — 모두 한 곳에서."},
  featureTitle:{id:"Fitur Voinnect",en:"Voinnect Features",zh:"Voinnect 功能",ja:"Voinnect 機能",ko:"Voinnect 기능"},
  exploreAll:{id:"Jelajahi Semua →",en:"Explore All →",zh:"全部探索 →",ja:"すべて見る →",ko:"모두 탐색 →"},
  backHome:{id:"Back to Home",en:"Back to Home",zh:"返回首页",ja:"ホームに戻る",ko:"홈으로 돌아가기"},
  like:{id:"Like",en:"Like",zh:"点赞",ja:"いいね",ko:"좋아요"},
  comment:{id:"Comment",en:"Comment",zh:"评论",ja:"コメント",ko:"댓글"},
  share:{id:"Share",en:"Share",zh:"分享",ja:"シェア",ko:"공유"},
  buy:{id:"Beli",en:"Buy",zh:"购买",ja:"買う",ko:"구매"},
  addCart:{id:"Add to Cart",en:"Add to Cart",zh:"加入购物车",ja:"カートに追加",ko:"장바구니에 추가"},
  follow:{id:"Follow",en:"Follow",zh:"关注",ja:"フォロー",ko:"팔로우"},
  createRoom:{id:"Buat Room",en:"Create Room",zh:"创建房间",ja:"ルームを作成",ko:"방 만들기"},
  joinMeeting:{id:"Gabung Pertemuan",en:"Join Meeting",zh:"加入会议",ja:"会議に参加",ko:"회의 참가"},
  testCamera:{id:"Tes Kamera",en:"Test Camera",zh:"测试摄像头",ja:"カメラをテスト",ko:"카메라 테스트"},
  cameraOff:{id:"Kamera Mati",en:"Camera Off",zh:"摄像头已关闭",ja:"カメラOFF",ko:"카메라 꺼짐"},
  cameraOn:{id:"Kamera Nyala",en:"Camera On",zh:"摄像头已开启",ja:"カメラON",ko:"카메라 켜짐"},
  micOn:{id:"Mic Nyala",en:"Mic On",zh:"麦克风已开启",ja:"マイクON",ko:"마이크 켜짐"},
  micOff:{id:"Mic Mati",en:"Mic Off",zh:"麦克风已关闭",ja:"マイクOFF",ko:"마이크 꺼짐"},
  yourName:{id:"Nama Kamu",en:"Your Name",zh:"你的名字",ja:"あなたの名前",ko:"당신의 이름"},
  roomCode:{id:"Kode Room",en:"Room Code",zh:"房间代码",ja:"ルームコード",ko:"방 코드"},
  random:{id:"Acak",en:"Random",zh:"随机",ja:"ランダム",ko:"무작위"},
  startVideo:{id:"Mulai Video",en:"Start Video",zh:"开始视频",ja:"ビデオ開始",ko:"영상 시작"},
  hostTab:{id:"Host — Buat Room",en:"Host — Create Room",zh:"主持人 — 创建房间",ja:"ホスト — ルーム作成",ko:"호스트 — 방 만들기"},
  guestTab:{id:"Guest — Gabung",en:"Guest — Join",zh:"访客 — 加入",ja:"ゲスト — 参加",ko:"게스트 — 참가"},
  shareCode:{id:"Share Kode",en:"Share Code",zh:"分享代码",ja:"コードをシェア",ko:"코드 공유"},
  shareLink:{id:"Share Link Voinnect",en:"Share Voinnect Link",zh:"分享 Voinnect 链接",ja:"Voinnectリンクをシェア",ko:"Voinnect 링크 공유"},
  copyLink:{id:"Salin Link",en:"Copy Link",zh:"复制链接",ja:"リンクをコピー",ko:"링크 복사"},
  sendWA:{id:"Kirim WA ke Teman",en:"Send WA to Friend",zh:"通过 WA 发给朋友",ja:"友達にWAで送る",ko:"친구에게 WA 보내기"},
  leaveRoom:{id:"Keluar",en:"Leave",zh:"离开",ja:"退出",ko:"나가기"},
  howToUse:{id:"Cara Pakai Video — 3 Langkah",en:"How to Use Video — 3 Steps",zh:"视频使用方法 — 3 步",ja:"ビデオの使い方 — 3ステップ",ko:"영상 사용법 — 3단계"},
  step1:{id:"1. Isi nama + kode Room, klik Tes Kamera, klik Allow / Izinkan di atas.",en:"1. Enter name + room code, click Test Camera, click Allow at the top.",zh:"1. 输入名字 + 房间代码，点击测试摄像头，点击顶部允许。",ja:"1. 名前＋ルームコードを入力し、カメラをテストを押し、上で許可を押す。",ko:"1. 이름 + 방 코드를 입력하고 카메라 테스트를 누르고 상단에서 허용을 누르세요."},
  step2:{id:"2. Kalau video kamu sudah muncul + bar suara hijau naik saat bicara, klik Buat Room / Gabung.",en:"2. If your video shows + green voice bar rises when you speak, click Create Room / Join.",zh:"2. 如果你的视频出现 + 说话时绿色语音条上升，点击创建房间 / 加入。",ja:"2. 自分の映像が出て、話すと緑の音声バーが上がれば、ルーム作成 / 参加を押す。",ko:"2. 내 영상이 보이고 말할 때 녹색 음성 막대가 올라가면 방 만들기 / 참가를 누르세요."},
  step3:{id:"3. Share Kode / Link ke teman. Teman buka link → langsung jadi Guest → Tes Kamera → Gabung. Tidak perlu login Google.",en:"3. Share Code / Link to friend. Friend opens link → becomes Guest → Test Camera → Join. No Google login needed.",zh:"3. 把代码 / 链接分享给朋友。朋友打开链接 → 直接成为访客 → 测试摄像头 → 加入。不需要 Google 登录。",ja:"3. コード / リンクを友達にシェア。友達がリンクを開く → ゲストになる → カメラをテスト → 参加。Googleログイン不要。",ko:"3. 코드 / 링크를 친구에게 공유하세요. 친구가 링크를 열면 → 게스트가 됨 → 카메라 테스트 → 참가. Google 로그인 불필요."},
  cameraStatus:{id:"Status Kamera",en:"Camera Status",zh:"摄像头状态",ja:"カメラ状態",ko:"카메라 상태"},
  voiceBar:{id:"Suara Masuk",en:"Voice Coming In",zh:"声音输入",ja:"音声入力",ko:"음성 입력"},
  notTested:{id:"Belum Tes",en:"Not Tested",zh:"未测试",ja:"未テスト",ko:"테스트 안 함"},
  tested:{id:"Sudah Tes",en:"Tested",zh:"已测试",ja:"テスト済み",ko:"테스트 완료"},
};
// --- getLang / setLangGlobal: dibaca Footer.tsx lama, harus ada biar build tidak Failed ---
export function getLang(): Lang { try{ const s = localStorage.getItem("voinnect_lang") as Lang; if(s && ["id","en","zh","ja","ko"].includes(s)) return s; }catch{} return "id"; }
export function setLangGlobal(l:Lang){ try{ localStorage.setItem("voinnect_lang", l); }catch{} }
export function getLangLabel(l:Lang){ return l==="id"?"Indonesia":l==="en"?"English":l==="zh"?"Chinese":l==="ja"?"Japanese":"Korean"; }
const Ctx = createContext<{lang:Lang; setLang:(l:Lang)=>void}>({lang:"id", setLang:()=>{}});
export function LangProvider({children}:{children:React.ReactNode}){
  const [lang,setLang] = useState<Lang>("id");
  useEffect(()=>{ setLang(getLang()); },[]);
  const set = (l:Lang)=>{ setLang(l); setLangGlobal(l); };
  return React.createElement(Ctx.Provider, {value:{lang, setLang:set}}, children);
}
export function useLang(){ return useContext(Ctx); }
export function t(lang:Lang, key:string): string { const d = (DICT as any)[key]; if(!d) return key; return d[lang] || d["id"] || key; }
// Alias biar file lama yang manggil nama lain tetap jalan
export const translate = t;
export const useTranslation = useLang;
export function LangFlags(){
  const { lang, setLang } = useLang();
  const flags: {l:Lang; f:string; label:string}[] = [{l:"id",f:"🇮🇩",label:"Indonesia"},{l:"en",f:"🇺🇸",label:"English"},{l:"zh",f:"🇨🇳",label:"Chinese"},{l:"ja",f:"🇯🇵",label:"Japanese"},{l:"ko",f:"🇰🇷",label:"Korean"}];
  return React.createElement("div", {style:{display:"flex",gap:4}},
    flags.map(x=> React.createElement("button", {key:x.l, title:x.label, onClick:()=>setLang(x.l), style:{border: lang===x.l ? "2px solid #FF6A00" : "1px solid rgba(255,255,255,0.4)", background: lang===x.l ? "#fff" : "rgba(255,255,255,0.15)", borderRadius:999, cursor:"pointer", fontSize:16, padding:"4px 6px", lineHeight:1}}, x.f))
  );
}
export default LangProvider;
