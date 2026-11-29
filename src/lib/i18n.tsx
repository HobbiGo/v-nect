"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
// TRANSLATE GLOBAL v3 LENGKAP - File: src/lib/i18n.tsx - paste total, timpa v2
// Fix: heroTitle1, feedTitle, marketTitle, meetTitle dll sekarang ada isinya, jadi tidak muncul kode lagi.
// Kalau ada kata yang belum ada di kamus, fallback tampilkan Bahasa Indonesia yang rapi (bukan kodenya).

export type Lang = "id" | "en" | "zh" | "ja" | "ko";
const KEY = "voinnect_lang";
const FLAGS: Record<Lang,string> = { id:"🇮🇩", en:"🇺🇸", zh:"🇨🇳", ja:"🇯🇵", ko:"🇰🇷" };
const NAMES: Record<Lang,string> = { id:"Indonesia", en:"English", zh:"中文", ja:"日本語", ko:"한국어" };

const D: Record<string, Record<Lang,string>> = {
  backHome: { id:"← Back Home", en:"← Back Home", zh:"← 返回首页", ja:"← ホームに戻る", ko:"← 홈으로" },
  home: { id:"Home", en:"Home", zh:"首页", ja:"ホーム", ko:"홈" },
  // HEADER - ini yang muncul di foto kamu
  feedTitle: { id:"Business Feed", en:"Business Feed", zh:"商业动态", ja:"ビジネスフィード", ko:"비즈니스 피드" },
  marketTitle: { id:"Market", en:"Market", zh:"市场", ja:"マーケット", ko:"마켓" },
  meetTitle: { id:"V-Meet", en:"V-Meet", zh:"V-Meet", ja:"V-Meet", ko:"V-Meet" },
  hub: { id:"Hub", en:"Hub", zh:"中心", ja:"ハブ", ko:"허브" },
  circle: { id:"Circle", en:"Circle", zh:"圈子", ja:"サークル", ko:"서클" },
  chat: { id:"Chat", en:"Chat", zh:"聊天", ja:"チャット", ko:"채팅" },
  businessFeed: { id:"Business Feed", en:"Business Feed", zh:"商业动态", ja:"ビジネスフィード", ko:"비즈니스 피드" },
  market: { id:"Market", en:"Market", zh:"市场", ja:"マーケット", ko:"마켓" },
  vMeet: { id:"V-Meet", en:"V-Meet", zh:"V-Meet", ja:"V-Meet", ko:"V-Meet" },
  // HERO - ini yang jadi heroTitle1 / heroTitle2 di foto kamu
  heroTitle1: { id:"Temukan Supplier & Buyer", en:"Find Suppliers & Buyers", zh:"寻找供应商和买家", ja:"サプライヤーとバイヤーを見つける", ko:"공급업체와 구매자 찾기" },
  heroTitle2: { id:"Global, Tanpa Ribet", en:"Global, Without Hassle", zh:"全球，无忧", ja:"グローバル、面倒なし", ko:"글로벌, 번거로움 없이" },
  heroDesc: { id:"Voinnect menghubungkan supplier Indonesia dengan buyer dari China, Jepang, Korea, dan seluruh dunia. Chat, videocall, translate otomatis, dan transaksi aman dalam 1 tempat.", en:"Voinnect connects Indonesian suppliers with buyers from China, Japan, Korea, and worldwide. Chat, videocall, auto translate, and safe transactions in one place.", zh:"Voinnect 将印尼供应商与来自中国、日本、韩国及全球的买家连接起来。聊天、视频通话、自动翻译、安全交易，一站完成。", ja:"Voinnectはインドネシアのサプライヤーと中国、日本、韓国、そして世界中のバイヤーをつなぎます。チャット、ビデオ通話、自動翻訳、安全な取引が1か所で。", ko:"Voinnect는 인도네시아 공급업체와 중국, 일본, 한국 및 전 세계 바이어를 연결합니다. 채팅, 영상통화, 자동 번역, 안전한 거래를 한 곳에서." },
  heroBadge: { id:"VOINNECT • GLOBAL B2B MARKETPLACE", en:"VOINNECT • GLOBAL B2B MARKETPLACE", zh:"VOINNECT • 全球B2B市场", ja:"VOINNECT • グローバルB2Bマーケットプレイス", ko:"VOINNECT • 글로벌 B2B 마켓플레이스" },
  registerFree: { id:"Register Akun Gratis →", en:"Register Free Account →", zh:"免费注册账号 →", ja:"無料でアカウント登録 →", ko:"무료 계정 등록 →" },
  scrollFeed: { id:"Scroll ke Business Feed", en:"Scroll to Business Feed", zh:"滚动到商业动态", ja:"ビジネスフィードへスクロール", ko:"비즈니스 피드로 스크롤" },
  register: { id:"Register Akun", en:"Register Account", zh:"注册账号", ja:"アカウント登録", ko:"계정 등록" },
  signOut: { id:"Keluar", en:"Sign Out", zh:"退出", ja:"ログアウト", ko:"로그아웃" },
  search: { id:"Cari...", en:"Search...", zh:"搜索...", ja:"検索...", ko:"검색..." },
  buy: { id:"Beli", en:"Buy", zh:"购买", ja:"購入", ko:"구매" },
  addToCart: { id:"Tambah Keranjang", en:"Add to Cart", zh:"加入购物车", ja:"カートに追加", ko:"장바구니에 추가" },
  cart: { id:"Keranjang", en:"Cart", zh:"购物车", ja:"カート", ko:"장바구니" },
  checkout: { id:"Checkout", en:"Checkout", zh:"结算", ja:"チェックアウト", ko:"결제" },
  collections: { id:"Koleksi", en:"Collections", zh:"收藏", ja:"コレクション", ko:"컬렉션" },
  deals: { id:"Penawaran", en:"Deals", zh:"优惠", ja:"お得情報", ko:"특가" },
  postNew: { id:"BUAT POST BARU", en:"CREATE NEW POST", zh:"发布新动态", ja:"新規投稿", ko:"새 게시물 만들기" },
  postMine: { id:"Post Saya", en:"My Posts", zh:"我的动态", ja:"我的投稿", ko:"내 게시물" },
  allPosts: { id:"Semua Post", en:"All Posts", zh:"全部动态", ja:"すべての投稿", ko:"모든 게시물" },
  viewActivity: { id:"Lihat Aktivitas", en:"View Activity", zh:"查看活动", ja:"アクティビティを見る", ko:"활동 보기" },
  createRoom: { id:"Buat Room", en:"Create Room", zh:"创建房间", ja:"ルームを作成", ko:"방 만들기" },
  joinRequest: { id:"Minta Join", en:"Request to Join", zh:"请求加入", ja:"参加リクエスト", ko:"참가 요청" },
  accept: { id:"Terima", en:"Accept", zh:"接受", ja:"承認", ko:"수락" },
  reject: { id:"Tolak", en:"Reject", zh:"拒绝", ja:"拒否", ko:"거절" },
  cameraOn: { id:"Kamera Nyala", en:"Camera On", zh:"摄像头开", ja:"カメラON", ko:"카메라 켜짐" },
  micOn: { id:"Mic Nyala", en:"Mic On", zh:"麦克风开", ja:"マイクON", ko:"마이크 켜짐" },
  liveTranslate: { id:"Live Translate", en:"Live Translate", zh:"实时翻译", ja:"ライブ翻訳", ko:"실시간 번역" },
  shareWA: { id:"Kirim WA", en:"Send WA", zh:"发送WA", ja:"WAで送る", ko:"WA 보내기" },
  copyLink: { id:"Salin Link", en:"Copy Link", zh:"复制链接", ja:"リンクをコピー", ko:"링크 복사" },
  jobVacancy: { id:"Lowongan Kerja", en:"Job Vacancy", zh:"招聘", ja:"求人", ko:"채용" },
  applyJob: { id:"Lamaran Kerja", en:"Job Application", zh:"求职申请", ja:"応募", ko:"지원" },
  price: { id:"Harga", en:"Price", zh:"价格", ja:"価格", ko:"가격" },
  moq: { id:"MOQ", en:"MOQ", zh:"起订量", ja:"最小注文数", ko:"최소 주문량" },
  profile: { id:"Profil", en:"Profile", zh:"个人资料", ja:"プロフィール", ko:"프로필" },
  like: { id:"Like", en:"Like", zh:"点赞", ja:"いいね", ko:"좋아요" },
  comment: { id:"Comment", en:"Comment", zh:"评论", ja:"コメント", ko:"댓글" },
  share: { id:"Share", en:"Share", zh:"分享", ja:"シェア", ko:"공유" },
  follow: { id:"Follow", en:"Follow", zh:"关注", ja:"フォロー", ko:"팔로우" },
  viewProfile: { id:"Lihat Profil", en:"View Profile", zh:"查看资料", ja:"プロフィールを見る", ko:"프로필 보기" },
};

function prettyKey(key:string){
  // Fallback: heroTitle1 -> Hero Title 1, feedTitle -> Feed Title (jadi tidak muncul kode mentah)
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (c)=>c.toUpperCase()).trim();
}
function getInitial(): Lang {
  if (typeof window === "undefined") return "id";
  try {
    const saved = localStorage.getItem(KEY) as Lang | null;
    if (saved && ["id","en","zh","ja","ko"].includes(saved)) return saved;
    const nav = (navigator.language || "id").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("en")) return "en";
  } catch {}
  return "id";
}
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string }>({ lang: "id", setLang: () => {}, t: (k) => k });
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  useEffect(() => { setLangState(getInitial()); }, []);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem(KEY, l); document.documentElement.lang = l; } catch {} };
  const t = (key: string) => {
    const row = (D as any)[key];
    if (row) return row[lang] || row["id"] || prettyKey(key);
    return prettyKey(key);
  };
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const LangProvider = LanguageProvider;
export const I18nProvider = LanguageProvider;
export const TranslationProvider = LanguageProvider;
export const LangContext = Ctx;
export const LanguageContext = Ctx;
export function useLang() { return useContext(Ctx); }
export function useLanguage() { return useContext(Ctx); }
export function t(a: any, b?: any): string {
  if (typeof b === "string") {
    const row = (D as any)[b];
    if (row) return row[a as Lang] || row["id"] || prettyKey(b);
    return prettyKey(b);
  }
  if (typeof a === "string") {
    const row = (D as any)[a];
    if (row) return row["id"] || prettyKey(a);
    return prettyKey(a);
  }
  return String(a || "");
}
export const translate = t;
export function getLang(): Lang { if (typeof window === "undefined") return "id"; try { return (localStorage.getItem(KEY) as Lang) || "id"; } catch { return "id"; } }
export function getLanguage(): Lang { return getLang(); }
export function setLangGlobal(l: Lang) { try { localStorage.setItem(KEY, l); } catch {} }
export const LANGS = ["id","en","zh","ja","ko"] as const;
export const LANGUAGES = LANGS;
export function LangFlags() {
  const { lang, setLang } = useLang();
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center", background: "rgba(255,255,255,0.12)", padding: 4, borderRadius: 999 }}>
      {(Object.keys(FLAGS) as Lang[]).map((code) => (
        <button key={code} onClick={() => setLang(code)} title={NAMES[code]}
          style={{ background: lang === code ? "#FF6A00" : "transparent", border: lang === code ? "2px solid #fff" : "none", borderRadius: 999, padding: 4, fontSize: 16, cursor: "pointer", lineHeight: 1 }}>{FLAGS[code]}</button>
      ))}
    </div>
  );
}
export const LanguageFlags = LangFlags;
export const Flags = LangFlags;
export default LanguageProvider;
