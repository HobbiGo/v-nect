"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
// VOINNECT TRANSLATE GLOBAL v2 FIX BUILD - File: src/lib/i18n.tsx - paste total, timpa file tadi
// Tambah alias LangProvider + semua nama lama biar file lama (auth dll) tidak error. Isi kamus sama, rangka sama.

export type Lang = "id" | "en" | "zh" | "ja" | "ko";
const KEY = "voinnect_lang";
const FLAGS: Record<Lang,string> = { id:"🇮🇩", en:"🇺🇸", zh:"🇨🇳", ja:"🇯🇵", ko:"🇰🇷" };
const NAMES: Record<Lang,string> = { id:"Indonesia", en:"English", zh:"中文", ja:"日本語", ko:"한국어" };

const D: Record<string, Record<Lang,string>> = {
  backHome: { id:"← Back Home", en:"← Back Home", zh:"← 返回首页", ja:"← ホームに戻る", ko:"← 홈으로" },
  home: { id:"Home", en:"Home", zh:"首页", ja:"ホーム", ko:"홈" },
  businessFeed: { id:"Business Feed", en:"Business Feed", zh:"商业动态", ja:"ビジネスフィード", ko:"비즈니스 피드" },
  market: { id:"Market", en:"Market", zh:"市场", ja:"マーケット", ko:"마켓" },
  vMeet: { id:"Voice & Video Meetings", en:"Voice & Video Meetings", zh:"语音视频会议", ja:"音声・ビデオ会議", ko:"음성 및 영상 회의" },
  hub: { id:"Hub", en:"Hub", zh:"中心", ja:"ハブ", ko:"허브" },
  circle: { id:"Circle", en:"Circle", zh:"圈子", ja:"サークル", ko:"서클" },
  chat: { id:"Chat", en:"Chat", zh:"聊天", ja:"チャット", ko:"채팅" },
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
  register: { id:"Register Akun", en:"Register Account", zh:"注册账号", ja:"アカウント登録", ko:"계정 등록" },
  signOut: { id:"Keluar", en:"Sign Out", zh:"退出", ja:"ログアウト", ko:"로그아웃" },
  jobVacancy: { id:"Lowongan Kerja", en:"Job Vacancy", zh:"招聘", ja:"求人", ko:"채용" },
  applyJob: { id:"Lamaran Kerja", en:"Job Application", zh:"求职申请", ja:"応募", ko:"지원" },
  price: { id:"Harga", en:"Price", zh:"价格", ja:"価格", ko:"가격" },
  moq: { id:"MOQ", en:"MOQ", zh:"起订量", ja:"最小注文数", ko:"최소 주문량" },
};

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
    if (row) return row[lang] || row["id"] || key;
    return key;
  };
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
// ALIAS - ini yang bikin build gagal tadi. File lama pakai nama-nama ini, jadi harus ada semua:
export const LangProvider = LanguageProvider;
export const I18nProvider = LanguageProvider;
export const TranslationProvider = LanguageProvider;
export const LangContext = Ctx;
export const LanguageContext = Ctx;

export function useLang() { return useContext(Ctx); }
export function useLanguage() { return useContext(Ctx); }
// t bisa 2 cara: t("buy") dan t(lang, "buy") - dua-duanya jalan
export function t(a: any, b?: any): string {
  if (typeof b === "string") {
    const row = (D as any)[b];
    if (row) return row[a as Lang] || row["id"] || b;
    return b;
  }
  if (typeof a === "string") {
    const row = (D as any)[a];
    if (row) return row["id"] || a;
    return a;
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
