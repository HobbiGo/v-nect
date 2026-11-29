"use client";
// VOINNECT CENTRAL TRANSLATE - 1 FILE PUSAT, dipakai semua halaman
// Cara pakai: import { useLang, t } from "@/lib/i18n"; const { lang } = useLang(); t(lang,"heroTitle1")
// Bendera klik -> setLang -> semua halaman ikut ganti, tanpa reload, tanpa rubah file tiap halaman
import { createContext, useContext, useEffect, useState, ReactNode, createElement } from "react";
export type Lang = "id"|"en"|"zh"|"ja"|"ko";
export const LANGS: {code:Lang; flag:string; label:string}[] = [
  {code:"id", flag:"🇮🇩", label:"Indonesia"},
  {code:"en", flag:"🇺🇸", label:"English"},
  {code:"zh", flag:"🇨🇳", label:"中文"},
  {code:"ja", flag:"🇯🇵", label:"日本語"},
  {code:"ko", flag:"🇰🇷", label:"한국어"},
];
const DICT: Record<Lang, Record<string,string>> = {
  id:{
    heroTitle1:"Connect Beyond", heroTitle2:"Boundaries", heroDesc:"Satu tempat untuk Chat, Meet, Bisnis, dan Market. Kenalan sama supplier, nego, sample, sampai order — semua dalam satu aplikasi, tanpa pindah-pindah.",
    featureTitle:"Semua Fitur Dalam Satu Tempat", featureDesc:"Chat, Meet, Market, Circle, Hub, Business Feed — semua nyambung.",
    exploreAll:"Explore All →", watchFeed:"Watch Feed", backHome:"← Back to Home", backExplore:"← Balik ke Jelajahi",
    chatTitle:"Chat", chatDesc:"Real-time chat dengan partner, supplier, dan buyer. Kirim foto, video, file sample.", meetTitle:"Voice & Video Meetings", meetDesc:"Meeting video dengan supplier / buyer, share kode, add person, tanpa install.",
    hubTitle:"Hub", hubDesc:"Dashboard pusat: Order, Revenue, Messages, Meetings — semua di satu tempat.",
    feedTitle:"Business Feed", feedDesc:"Feed bisnis foto & video yang running scroll ke bawah, auto-play kayak TikTok. Supplier posting produknya.",
    circleTitle:"Circle", circleDesc:"Komunitas bisnis: Batik Lovers, Exporters, Coffee Traders — kenalan, diskusi, kolaborasi.",
    marketTitle:"Market", marketDesc:"Market premium: produk terverifikasi, sample untuk bisnis, bulk untuk order besar. Fee 5%.",
    shop:"Shop", collections:"Collections", deals:"Deals", cart:"Cart", search:"Cari produk, supplier...", featured:"Featured Products", shopNow:"Shop Now →", addCart:"Add to Cart", sample:"Sample", checkout:"Proceed to Checkout →", bulk:"Bulk Order", sampleBiz:"Sample Bisnis", subtotal:"Subtotal", fee:"Platform Fee (5%)", total:"Total", payNow:"Pay Now —",
    forYou:"For You", following:"Following", noPosts:"Belum ada post. Supplier bisa upload Foto / Video di sini.", upload:"Upload Foto / Video", like:"Like", comment:"Comment", share:"Share", follow:"Follow", chat:"Chat", inbox:"Supplier Inbox", profile:"Supplier Profile", settings:"Settings", myCart:"My Cart", myOrders:"My Orders", wishlist:"Wishlist",
    globalCol:"🌍 Global Collections", idCol:"🇮🇩 Made in Indonesia", cnCol:"🇨🇳 Made in China", jpCol:"🇯🇵 Made in Japan", krCol:"🇰🇷 Made in Korea", usCol:"🇺🇸 Made in USA", vnCol:"🇻🇳 Made in Vietnam",
  },
  en:{
    heroTitle1:"Connect Beyond", heroTitle2:"Boundaries", heroDesc:"One place for Chat, Meet, Business, and Market. Meet suppliers, negotiate, sample, and order — all in one app, no switching.",
    featureTitle:"All Features In One Place", featureDesc:"Chat, Meet, Market, Circle, Hub, Business Feed — all connected.",
    exploreAll:"Explore All →", watchFeed:"Watch Feed", backHome:"← Back to Home", backExplore:"← Back to Explore",
    chatTitle:"Chat", chatDesc:"Real-time chat with partners, suppliers, and buyers. Send photos, videos, sample files.", meetTitle:"Voice & Video Meetings", meetDesc:"Video meetings with suppliers / buyers, share code, add person, no install.",
    hubTitle:"Hub", hubDesc:"Central dashboard: Orders, Revenue, Messages, Meetings — all in one place.",
    feedTitle:"Business Feed", feedDesc:"Business feed with photos & videos running scroll down, auto-play like TikTok. Suppliers post their products.",
    circleTitle:"Circle", circleDesc:"Business communities: Batik Lovers, Exporters, Coffee Traders — meet, discuss, collaborate.",
    marketTitle:"Market", marketDesc:"Premium market: verified products, samples for business, bulk for big orders. Fee 5%.",
    shop:"Shop", collections:"Collections", deals:"Deals", cart:"Cart", search:"Search products, suppliers...", featured:"Featured Products", shopNow:"Shop Now →", addCart:"Add to Cart", sample:"Sample", checkout:"Proceed to Checkout →", bulk:"Bulk Order", sampleBiz:"Sample Order", subtotal:"Subtotal", fee:"Platform Fee (5%)", total:"Total", payNow:"Pay Now —",
    forYou:"For You", following:"Following", noPosts:"No posts yet. Suppliers can upload Photos / Videos here.", upload:"Upload Photo / Video", like:"Like", comment:"Comment", share:"Share", follow:"Follow", chat:"Chat", inbox:"Supplier Inbox", profile:"Supplier Profile", settings:"Settings", myCart:"My Cart", myOrders:"My Orders", wishlist:"Wishlist",
    globalCol:"🌍 Global Collections", idCol:"🇮🇩 Made in Indonesia", cnCol:"🇨🇳 Made in China", jpCol:"🇯🇵 Made in Japan", krCol:"🇰🇷 Made in Korea", usCol:"🇺🇸 Made in USA", vnCol:"🇻🇳 Made in Vietnam",
  },
  zh:{
    heroTitle1:"连接超越", heroTitle2:"界限", heroDesc:"聊天、会议、商务和市场尽在一处。结识供应商、谈判、打样、下单 — 全部在一个应用里，无需切换。",
    featureTitle:"所有功能集于一处", featureDesc:"聊天、会议、市场、圈子、中心、商务动态 — 全部互联。",
    exploreAll:"探索全部 →", watchFeed:"观看动态", backHome:"← 返回首页", backExplore:"← 返回探索",
    chatTitle:"聊天", chatDesc:"与合作伙伴、供应商和买家实时聊天。发送照片、视频、样品文件。", meetTitle:"语音和视频会议", meetDesc:"与供应商 / 买家视频会议，分享代码，添加人员，无需安装。",
    hubTitle:"中心", hubDesc:"中央仪表盘：订单、收入、消息、会议 — 全部在一处。",
    feedTitle:"商务动态", feedDesc:"商务动态，照片和视频向下滚动运行，像 TikTok 一样自动播放。供应商发布产品。",
    circleTitle:"圈子", circleDesc:"商务社区：巴迪克爱好者、出口商、咖啡商 — 结识、讨论、合作。",
    marketTitle:"市场", marketDesc:"高级市场：认证产品，商务样品，大批量订单。费用 5%。",
    shop:"商店", collections:"合集", deals:"优惠", cart:"购物车", search:"搜索产品、供应商...", featured:"精选产品", shopNow:"立即购物 →", addCart:"加入购物车", sample:"样品", checkout:"去结算 →", bulk:"批量订单", sampleBiz:"样品订单", subtotal:"小计", fee:"平台费 (5%)", total:"总计", payNow:"立即支付 —",
    forYou:"为你推荐", following:"关注", noPosts:"暂无帖子。供应商可以在这里上传照片 / 视频。", upload:"上传照片 / 视频", like:"点赞", comment:"评论", share:"分享", follow:"关注", chat:"聊天", inbox:"供应商收件箱", profile:"供应商资料", settings:"设置", myCart:"我的购物车", myOrders:"我的订单", wishlist:"收藏",
    globalCol:"🌍 全球合集", idCol:"🇮🇩 印度尼西亚制造", cnCol:"🇨🇳 中国制造", jpCol:"🇯🇵 日本制造", krCol:"🇰🇷 韩国制造", usCol:"🇺🇸 美国制造", vnCol:"🇻🇳 越南制造",
  },
  ja:{
    heroTitle1:"つながる", heroTitle2:"境界を越えて", heroDesc:"チャット、ミート、ビジネス、マーケットが1つに。サプライヤーと出会い、交渉、サンプル、注文 — 全部1つのアプリで。",
    featureTitle:"すべての機能が1つに", featureDesc:"チャット、ミート、マーケット、サークル、ハブ、ビジネスフィード — 全部つながる。",
    exploreAll:"すべて見る →", watchFeed:"フィードを見る", backHome:"← ホームに戻る", backExplore:"← 探索に戻る",
    chatTitle:"チャット", chatDesc:"パートナー、サプライヤー、バイヤーとリアルタイムチャット。写真、動画、サンプルファイルを送信。", meetTitle:"音声・ビデオ会議", meetDesc:"サプライヤー / バイヤーとビデオ会議、コード共有、参加者追加、インストール不要。",
    hubTitle:"ハブ", hubDesc:"中央ダッシュボード：注文、収益、メッセージ、会議 — 全部1つに。",
    feedTitle:"ビジネスフィード", feedDesc:"写真と動画が下へスクロールで流れるビジネスフィード、TikTokのように自動再生。サプライヤーが商品を投稿。",
    circleTitle:"サークル", circleDesc:"ビジネス社区：バティック愛好家、輸出業者、コーヒー商人 — 出会い、議論、コラボ。",
    marketTitle:"マーケット", marketDesc:"プレミアムマーケット：認証商品、ビジネス用サンプル、大口注文。手数料5%。",
    shop:"ショップ", collections:"コレクション", deals:"セール", cart:"カート", search:"商品、サプライヤーを検索...", featured:"注目商品", shopNow:"今すぐ買う →", addCart:"カートに入れる", sample:"サンプル", checkout:"レジへ進む →", bulk:"まとめ買い", sampleBiz:"サンプル注文", subtotal:"小計", fee:"手数料 (5%)", total:"合計", payNow:"今すぐ支払う —",
    forYou:"おすすめ", following:"フォロー中", noPosts:"まだ投稿がありません。サプライヤーはここに写真 / 動画をアップロードできます。", upload:"写真 / 動画をアップロード", like:"いいね", comment:"コメント", share:"シェア", follow:"フォロー", chat:"チャット", inbox:"サプライヤー受信箱", profile:"サプライヤープロフィール", settings:"設定", myCart:"マイカート", myOrders:"注文履歴", wishlist:"お気に入り",
    globalCol:"🌍 グローバルコレクション", idCol:"🇮🇩 インドネシア製", cnCol:"🇨🇳 中国製", jpCol:"🇯🇵 日本製", krCol:"🇰🇷 韓国製", usCol:"🇺🇸 米国製", vnCol:"🇻🇳 ベトナム製",
  },
  ko:{
    heroTitle1:"경계를 넘어", heroTitle2:"연결하다", heroDesc:"채팅, 미팅, 비즈니스, 마켓이 한 곳에. 공급업체 만나기, 협상, 샘플, 주문 — 모두 하나의 앱에서.",
    featureTitle:"모든 기능이 한 곳에", featureDesc:"채팅, 미팅, 마켓, 서클, 허브, 비즈니스 피드 — 모두 연결.",
    exploreAll:"전체 보기 →", watchFeed:"피드 보기", backHome:"← 홈으로 돌아가기", backExplore:"← 탐색으로 돌아가기",
    chatTitle:"채팅", chatDesc:"파트너, 공급업체, 바이어와 실시간 채팅. 사진, 동영상, 샘플 파일 전송.", meetTitle:"음성 및 화상 회의", meetDesc:"공급업체 / 바이어와 화상 회의, 코드 공유, 참가자 추가, 설치 불필요.",
    hubTitle:"허브", hubDesc:"중앙 대시보드: 주문, 수익, 메시지, 회의 — 모두 한 곳에.",
    feedTitle:"비즈니스 피드", feedDesc:"사진과 동영상이 아래로 스크롤되며 흐르는 비즈니스 피드, TikTok처럼 자동 재생. 공급업체가 제품 게시.",
    circleTitle:"서클", circleDesc:"비즈니스 커뮤니티: 바틱 애호가, 수출업자, 커피 상인 — 만나고, 토론하고, 협업.",
    marketTitle:"마켓", marketDesc:"프리미엄 마켓: 인증 제품, 비즈니스용 샘플, 대량 주문. 수수료 5%.",
    shop:"쇼핑", collections:"컬렉션", deals:"딜", cart:"장바구니", search:"제품, 공급업체 검색...", featured:"추천 제품", shopNow:"지금 쇼핑 →", addCart:"장바구니에 담기", sample:"샘플", checkout:"결제하기 →", bulk:"대량 주문", sampleBiz:"샘플 주문", subtotal:"소계", fee:"플랫폼 수수료 (5%)", total:"합계", payNow:"지금 결제 —",
    forYou:"추천", following:"팔로잉", noPosts:"아직 게시물이 없습니다. 공급업체는 여기에 사진 / 동영상을 업로드할 수 있습니다.", upload:"사진 / 동영상 업로드", like:"좋아요", comment:"댓글", share:"공유", follow:"팔로우", chat:"채팅", inbox:"공급업체 받은편지함", profile:"공급업체 프로필", settings:"설정", myCart:"내 장바구니", myOrders:"내 주문", wishlist:"위시리스트",
    globalCol:"🌍 글로벌 컬렉션", idCol:"🇮🇩 인도네시아산", cnCol:"🇨🇳 중국산", jpCol:"🇯🇵 일본산", krCol:"🇰🇷 한국산", usCol:"🇺🇸 미국산", vnCol:"🇻🇳 베트남산",
  },
};

const EXTRA: Record<Lang, Record<string,string>> = {
  id:{ explore:"Jelajahi", feed:"Feed", community:"Komunitas", market:"Market", home:"Beranda", exploreAll:"Explore All →", watchFeed:"Watch Feed" },
  en:{ explore:"Explore", feed:"Feed", community:"Community", market:"Market", home:"Home", exploreAll:"Explore All →", watchFeed:"Watch Feed" },
  zh:{ explore:"探索", feed:"动态", community:"社区", market:"市场", home:"首页", exploreAll:"探索全部 →", watchFeed:"观看动态" },
  ja:{ explore:"探索", feed:"フィード", community:"コミュニティ", market:"マーケット", home:"ホーム", exploreAll:"すべて見る →", watchFeed:"フィードを見る" },
  ko:{ explore:"탐색", feed:"피드", community:"커뮤니티", market:"마켓", home:"홈", exploreAll:"전체 보기 →", watchFeed:"피드 보기" },
};
export function t(a:any, b?:any): string {
  // Support BOTH orders: t(lang,key) AND t(key,lang) - old TopNav uses t("explore", lang)
  let lang: Lang = "id"; let key = "";
  const isLang = (x:any)=> x==="id"||x==="en"||x==="zh"||x==="ja"||x==="ko";
  if (isLang(a) && typeof b==="string"){ lang = a; key = b; }
  else if (typeof a==="string" && isLang(b)){ key = a; lang = b; }
  else if (typeof a==="string" && !b){ key = a; try{ const s = localStorage.getItem("voinnect_lang"); if(isLang(s)) lang = s as Lang; }catch(e){} }
  else { key = String(a||""); }
  return (DICT[lang] && DICT[lang][key]) || (EXTRA[lang] && EXTRA[lang][key]) || DICT["id"][key] || EXTRA["id"][key] || key;
}
const Ctx = createContext<{lang:Lang; setLang:(l:Lang)=>void}>({lang:"id", setLang:()=>{}});
export function LangProvider({children}:{children:ReactNode}){
  const [lang,setLangState] = useState<Lang>(()=>{
    try{ const s = localStorage.getItem("voinnect_lang"); if(s==="id"||s==="en"||s==="zh"||s==="ja"||s==="ko") return s as Lang; }catch(e){}
    return "id";
  });
  const setLang = (l:Lang)=>{ setLangState(l); try{ localStorage.setItem("voinnect_lang",l); }catch(e){} };
  useEffect(()=>{ try{ const s = localStorage.getItem("voinnect_lang"); if(s) setLangState(s as Lang); }catch(e){} },[]);
  return createElement(Ctx.Provider, { value: { lang, setLang } }, children);
}
export function useLang(){ return useContext(Ctx); }
export function LangFlags(){ const {lang,setLang} = useLang(); return createElement("div", { style: { display:"flex", gap:4, background:"rgba(255,255,255,0.15)", padding:"4px", borderRadius:999 } }, LANGS.map(x=>createElement("button", { key: x.code, onClick: ()=>setLang(x.code), title: x.label, style: { border: lang===x.code?"2px solid #FF6A00":"none", background: lang===x.code?"#fff":"transparent", cursor:"pointer", fontSize:16, padding:"2px 4px", borderRadius:999 } }, x.flag))); }

// ---- Backward compat for old files (Footer, TopNav, etc) ----
// Old files import { getLang } - keep them working, no need to edit Footer
export function getLang(): Lang {
  try { const s = localStorage.getItem("voinnect_lang"); if (s==="id"||s==="en"||s==="zh"||s==="ja"||s==="ko") return s as Lang; } catch(e) {}
  return "id";
}
export function setLangGlobal(l: Lang){ try{ localStorage.setItem("voinnect_lang", l); }catch(e){} try{ window.dispatchEvent(new CustomEvent("voinnect_lang_change", { detail: l })); }catch(e){} }
export function getLangLabel(l: Lang){ const f = LANGS.find(x=>x.code===l); return f ? f.flag + " " + f.label : l; }
// Aliases some old files use
export const useLanguage = useLang;
export const getLanguage = getLang;
export const setLanguage = setLangGlobal;

// ---- V3: Super compat - export SEMUA nama yang mungkin dipakai file lama ----
// Biar tidak error lagi "has no exported member 'xxx'" - semua alias ada di sini
export function translate(a:any, b?:any){ return (t as any)(a,b); }
export function useTranslation(){ const { lang, setLang } = useLang(); return { lang, setLang, t: (k:string)=>t(lang,k), translate: (k:string)=>t(lang,k) }; }
export const LanguageProvider = LangProvider;
export const LangContext = Ctx;
export const LanguageFlags = LangFlags;
export const LanguageSwitcher = LangFlags;
export const setLang = setLangGlobal;
export const getCurrentLang = getLang;
export const currentLang = getLang;
export const changeLang = setLangGlobal;
export const changeLanguage = setLangGlobal;
export const LANG_OPTIONS = LANGS;
export const LANGUAGES = LANGS;
export const SUPPORTED_LANGS = LANGS;
export const DEFAULT_LANG: Lang = "id";
export default { t, translate, getLang, setLang: setLangGlobal, useLang, LangProvider, LANGS };
