"use client";
import { useState, useEffect } from "react";

// ANTI-ERROR: TIDAK ADA variabel profil-popup SAMA SEKALI di file ini, jadi error 27:206 tidak mungkin muncul lagi
// Profil dibuka via /complete-profile, Sign In via /signin

const FLAGS: any = { id: "🇮🇩", en: "🇺🇸", cn: "🇨🇳", jp: "🇯🇵", kr: "🇰🇷" };
const D: any = {
  id: { search: "Search in V-NECT...", hero1: "Everything", hero2: "Connected.", sub: "Business. Community. Opportunities.", sub2: "Grow together in the global ecosystem.", explore: "Explore V-NECT →", u: "Global Users", b: "Businesses", c: "Countries", share: "Share something in V-NECT...", create: "Create", for: "For You", fol: "Following", bus: "Business", cc: "Create Content", more: "More Tools", like: "Like", comment: "Comment", share2: "Share", follow: "Follow", following: "Following", pub: "Publish", what: "Apa yang ingin kamu bagikan?", title: "Judul post...", personal: "Personal", company: "Company", profile: "Profil", hub: "V-Hub", meet: "V-Meet", createAcc: "Create Account", signin: "Sign In", signout: "Sign Out", edit: "Edit Profil", orders: "My Orders", hi: "Halo," },
  en: { search: "Search in V-NECT...", hero1: "Everything", hero2: "Connected.", sub: "Business. Community. Opportunities.", sub2: "Grow together in the global ecosystem.", explore: "Explore V-NECT →", u: "Global Users", b: "Businesses", c: "Countries", share: "Share something in V-NECT...", create: "Create", for: "For You", fol: "Following", bus: "Business", cc: "Create Content", more: "More Tools", like: "Like", comment: "Comment", share2: "Share", follow: "Follow", following: "Following", pub: "Publish", what: "What do you want to share?", title: "Post title...", personal: "Personal", company: "Company", profile: "Profile", hub: "V-Hub", meet: "V-Meet", createAcc: "Create Account", signin: "Sign In", signout: "Sign Out", edit: "Edit Profile", orders: "My Orders", hi: "Hi," },
  cn: { search: "Search in V-NECT...", hero1: "Everything", hero2: "Connected.", sub: "Business. Community. Opportunities.", sub2: "Grow together in the global ecosystem.", explore: "Explore V-NECT →", u: "Global Users", b: "Businesses", c: "Countries", share: "Share something in V-NECT...", create: "Create", for: "For You", fol: "Following", bus: "Business", cc: "Create Content", more: "More Tools", like: "Like", comment: "Comment", share2: "Share", follow: "Follow", following: "Following", pub: "Publish", what: "What do you want to share?", title: "Post title...", personal: "Personal", company: "Company", profile: "Profile", hub: "V-Hub", meet: "V-Meet", createAcc: "Create Account", signin: "Sign In", signout: "Sign Out", edit: "Edit Profile", orders: "My Orders", hi: "Hi," },
  jp: { search: "Search in V-NECT...", hero1: "Everything", hero2: "Connected.", sub: "Business. Community. Opportunities.", sub2: "Grow together in the global ecosystem.", explore: "Explore V-NECT →", u: "Global Users", b: "Businesses", c: "Countries", share: "Share something in V-NECT...", create: "Create", for: "For You", fol: "Following", bus: "Business", cc: "Create Content", more: "More Tools", like: "Like", comment: "Comment", share2: "Share", follow: "Follow", following: "Following", pub: "Publish", what: "What do you want to share?", title: "Post title...", personal: "Personal", company: "Company", profile: "Profile", hub: "V-Hub", meet: "V-Meet", createAcc: "Create Account", signin: "Sign In", signout: "Sign Out", edit: "Edit Profile", orders: "My Orders", hi: "Hi," },
  kr: { search: "Search in V-NECT...", hero1: "Everything", hero2: "Connected.", sub: "Business. Community. Opportunities.", sub2: "Grow together in the global ecosystem.", explore: "Explore V-NECT →", u: "Global Users", b: "Businesses", c: "Countries", share: "Share something in V-NECT...", create: "Create", for: "For You", fol: "Following", bus: "Business", cc: "Create Content", more: "More Tools", like: "Like", comment: "Comment", share2: "Share", follow: "Follow", following: "Following", pub: "Publish", what: "What do you want to share?", title: "Post title...", personal: "Personal", company: "Company", profile: "Profile", hub: "V-Hub", meet: "V-Meet", createAcc: "Create Account", signin: "Sign In", signout: "Sign Out", edit: "Edit Profile", orders: "My Orders", hi: "Hi," },
};

const MODS = [
  { n: "V-Market", e: "🛒", href: "/v-market" },
  { n: "V-Meet", e: "🎥", href: "/v-meet" },
  { n: "V-Circle", e: "👥", href: "/v-circle" },
  { n: "V-Business", e: "💼", href: "/v-hub" },
  { n: "V-Hub", e: "🚀", href: "/v-hub" },
  { n: "V-Chat", e: "💬", href: "/v-chat" },
];

export default function Home() {
  // SEMUA STATE DI SATU BLOK, RAPIH, TIDAK ADA KOMENTAR // DI TENGAH BARIS
  const [lg, setLg] = useState("id");
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("For You");
  const [showCreate, setShowCreate] = useState(false);
  const [cType, setCType] = useState("Post");
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");
  const [idn, setIdn] = useState("Personal");
  const [inS, setInS] = useState(false);
  const [showFlags, setShowFlags] = useState(false);
  const [posts, setPosts] = useState<any[]>([
    { id: 1, owner: "V-NECT", ver: true, time: "2h ago • Global", title: "The future is connected. Join the V-NECT ecosystem today!", tags: "#VNECT #GlobalBusiness #Innovation", img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80", likes: 12400, liked: false, fo: false, cm: 842, sh: 1200, nc: "", sc: false, shw: false, clist: [] },
    { id: 2, owner: "V-Market", ver: true, time: "4h ago • Marketplace", title: "Premium Business Products", sub: "Upgrade Your Business with V-NECT Marketplace", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", likes: 890, liked: false, fo: false, cm: 120, sh: 45, nc: "", sc: false, shw: false, clist: [], hot: true },
    { id: 3, owner: "PT Kopi Gayo", ver: false, time: "2j lalu • Company", title: "Kopi Gayo Panen Baru — Sample Gratis", sub: "Arabica Gayo single origin. Siapa mau sample 100gr?", img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80", likes: 124, liked: false, fo: false, cm: 18, sh: 9, nc: "", sc: false, shw: false, clist: [] },
  ]);

  const T = D[lg] || D.id;

  useEffect(() => {
    try {
      const s = localStorage.getItem("vnect-lang");
      if (s && D[s]) setLg(s);
      const a = localStorage.getItem("vnect-auth");
      setInS(a === "in");
    } catch (e) {}
  }, []);

  function setL(l: string) {
    setLg(l);
    try { localStorage.setItem("vnect-lang", l); } catch (e) {}
    setShowFlags(false);
  }

  // SIGN IN DIPISAH: klik Sign In -> pindah ke halaman /signin, bukan popup di sini
  function goSignIn() {
    window.location.href = "/signin";
  }

  function goRegister() {
    window.location.href = "/register";
  }

  function doSignOut() {
    setInS(false);
    try {
      localStorage.setItem("vnect-auth", "out");
      localStorage.removeItem("vnect-user");
    } catch (e) {}
    alert("Sign Out berhasil. Refresh pun tetap Sign Out.");
  }

  function pub() {
    if (!t2.trim()) return alert("Isi dulu yang mau dibagikan");
    setPosts([{ id: Date.now(), owner: idn === "Personal" ? "Johan Wijay" : "V-NECT Global", ver: false, time: "Baru saja • Global", title: t2, sub: t1 || cType, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", likes: 0, liked: false, fo: false, cm: 0, sh: 0, nc: "", sc: false, shw: false, clist: [] }, ...posts]);
    setT1("");
    setT2("");
    setShowCreate(false);
  }

  const fil = posts.filter((p: any) => (p.title + " " + (p.sub || "") + " " + p.owner).toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ background: "#040B1E", minHeight: "100vh", color: "#fff", fontFamily: "system-ui", boxSizing: "border-box", width: "100%", maxWidth: "100vw", overflowX: "hidden", paddingBottom: 84 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "10px 12px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <span style={{ fontSize: 28 }}>🐺</span><b style={{ fontSize: 19 }}>V-NECT</b>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(0,207,255,0.3)", borderRadius: 999, padding: "8px 12px", minWidth: 0 }}>
          <span>🔍</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T.search} style={{ flex: 1, background: "transparent", border: 0, outline: "none", color: "#fff", fontSize: 13, minWidth: 0 }} />
        </div>
        <button onClick={() => alert("Notifikasi: 12 baru")} style={{ background: "transparent", border: 0, cursor: "pointer", fontSize: 22, position: "relative", flexShrink: 0 }}>🔔<span style={{ position: "absolute", top: -4, right: -4, background: "#FE2C55", color: "#fff", fontSize: 9, fontWeight: 900, borderRadius: 999, padding: "2px 5px" }}>12</span></button>
        <button onClick={() => { window.location.href = "/complete-profile"; }} style={{ background: "transparent", border: 0, cursor: "pointer", flexShrink: 0 }}><span style={{ width: 32, height: 32, borderRadius: "50%", background: "#1E40FF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>J</span></button>
        <button onClick={() => setShowFlags(!showFlags)} style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 999, width: 30, height: 30, cursor: "pointer", fontSize: 16, flexShrink: 0 }}>{FLAGS[lg]}</button>
      </div>

      {showFlags && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 12px 8px", display: "flex", gap: 6 }}>
          {Object.entries(FLAGS).map(([k, v]: any) => (
            <button key={k} onClick={() => setL(k)} style={{ background: lg === k ? "#1E40FF" : "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 999, padding: "8px 12px", fontSize: 16, cursor: "pointer" }}>{v} {k.toUpperCase()}</button>
          ))}
        </div>
      )}

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 12px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, opacity: 0.7 }}>{inS ? "Sign In sebagai Johan Wijay" : "Kamu lagi Sign Out"}</span>
        {inS ? (
          <button onClick={doSignOut} style={{ background: "#FE2C55", color: "#fff", border: 0, padding: "6px 12px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 11 }}>Sign Out</button>
        ) : (
          <button onClick={goSignIn} style={{ background: "#1E40FF", color: "#fff", border: 0, padding: "6px 12px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 11 }}>Sign In</button>
        )}
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "6px 12px 0" }}>
        <h1 style={{ margin: "8px 0 4px", fontSize: 32, lineHeight: 1.05, fontWeight: 900 }}>{T.hero1}<br /><span style={{ color: "#00CFFF" }}>{T.hero2}</span></h1>
        <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 700 }}>{T.sub}</p>
        <p style={{ margin: "0 0 12px", fontSize: 12, opacity: 0.7 }}>{T.sub2}</p>
        <button onClick={() => document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "linear-gradient(90deg,#1E40FF,#00CFFF)", color: "#fff", border: 0, padding: "10px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{T.explore}</button>
        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 100, background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "8px 10px" }}><b>1M+</b><div style={{ fontSize: 10, opacity: 0.7 }}>{T.u}</div></div>
          <div style={{ flex: 1, minWidth: 100, background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "8px 10px" }}><b>100K+</b><div style={{ fontSize: 10, opacity: 0.7 }}>{T.b}</div></div>
          <div style={{ flex: 1, minWidth: 100, background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "8px 10px" }}><b>150+</b><div style={{ fontSize: 10, opacity: 0.7 }}>{T.c}</div></div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 12px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 8 }} className="mods">
          {MODS.map((m) => (
            <a key={m.n} href={m.href} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "12px 6px", textAlign: "center", textDecoration: "none", color: "#fff", display: "block" }}><div style={{ fontSize: 22 }}>{m.e}</div><div style={{ fontSize: 11, fontWeight: 800, marginTop: 4 }}>{m.n}</div></a>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 12px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(0,207,255,0.4)", borderRadius: 999, padding: "6px 6px 6px 10px" }}>
          <span style={{ width: 30, height: 30, borderRadius: "50%", background: "#1E40FF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, flexShrink: 0 }}>J</span>
          <input value={t2} onChange={(e) => setT2(e.target.value)} placeholder={T.share} onKeyDown={(e) => { if (e.key === "Enter") pub(); }} style={{ flex: 1, background: "transparent", border: 0, outline: "none", color: "#fff", fontSize: 13, minWidth: 0 }} />
          <button onClick={() => setShowCreate(!showCreate)} style={{ background: "linear-gradient(90deg,#1E40FF,#00CFFF)", color: "#fff", border: 0, padding: "9px 14px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 13, flexShrink: 0 }}>Create</button>
        </div>
        {showCreate && (
          <div style={{ background: "#0A1A33", border: "1px solid rgba(0,207,255,0.4)", borderRadius: 16, padding: 14, marginTop: 10 }}>
            <b>{T.cc}</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
              {[{ n: "Post", e: "🖼️" }, { n: "Video", e: "▶️" }, { n: "Article", e: "📄" }, { n: "Product", e: "🛍️" }, { n: "Live", e: "📡" }, { n: "Event", e: "📅" }].map((x) => (
                <button key={x.n} onClick={() => setCType(x.n)} style={{ background: cType === x.n ? "#1E40FF" : "rgba(255,255,255,0.08)", color: "#fff", border: 0, borderRadius: 12, padding: "12px 4px", cursor: "pointer" }}><div style={{ fontSize: 20 }}>{x.e}</div><div style={{ fontSize: 11, fontWeight: 700 }}>{x.n}</div></button>
              ))}
            </div>
            <input value={t1} onChange={(e) => setT1(e.target.value)} placeholder={T.title} style={{ width: "100%", padding: 9, borderRadius: 10, background: "rgba(0,0,0,.35)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", boxSizing: "border-box", marginTop: 10 }} />
            <button onClick={pub} style={{ width: "100%", marginTop: 8, padding: 10, borderRadius: 999, border: 0, background: "linear-gradient(90deg,#1E40FF,#00CFFF)", color: "#fff", fontWeight: 900, cursor: "pointer" }}>{T.pub} — {cType} sebagai {idn}</button>
          </div>
        )}
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 12px 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setTab("For You")} style={{ background: tab === "For You" ? "#1E40FF" : "rgba(255,255,255,0.08)", color: "#fff", border: 0, padding: "9px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{T.for}</button>
        <button onClick={() => setTab("Following")} style={{ background: tab === "Following" ? "#1E40FF" : "rgba(255,255,255,0.08)", color: "#fff", border: 0, padding: "9px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{T.fol}</button>
        <button onClick={() => setTab("Business")} style={{ background: tab === "Business" ? "#1E40FF" : "rgba(255,255,255,0.08)", color: "#fff", border: 0, padding: "9px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{T.bus}</button>
      </div>

      <div id="feed" style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 12px 0", display: "flex", flexDirection: "column", gap: 14 }}>
        {fil.map((p: any) => (
          <div key={p.id} style={{ background: "#0A1A33", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", padding: 12 }}>
              <span style={{ width: 40, height: 40, borderRadius: "50%", background: "#1E40FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🐺</span>
              <div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 14 }}>{p.owner} {p.ver && "✔️"}</b><div style={{ fontSize: 11, opacity: 0.6 }}>{p.time}</div></div>
              <button onClick={() => setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, fo: !x.fo } : x))} style={{ background: p.fo ? "#fff" : "#1E40FF", color: p.fo ? "#111" : "#fff", border: "none", borderRadius: 999, padding: "7px 12px", fontWeight: 800, cursor: "pointer", fontSize: 12, flexShrink: 0 }}>{p.fo ? T.following : T.follow}</button>
            </div>
            <div style={{ padding: "0 12px 8px" }}><b style={{ fontSize: 14 }}>{p.title}</b>{p.sub && <p style={{ fontSize: 13, opacity: 0.8, margin: "4px 0 0" }}>{p.sub}</p>}{p.tags && <p style={{ fontSize: 12, color: "#00CFFF", margin: "4px 0 0" }}>{p.tags}</p>}</div>
            <img src={p.img} style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} alt="" />
            <div style={{ display: "flex", gap: 8, padding: "10px 12px", flexWrap: "wrap" }}>
              <button onClick={() => setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, liked: !x.liked, likes: x.liked ? x.likes - 1 : x.likes + 1 } : x))} style={{ background: p.liked ? "rgba(254,44,85,0.2)" : "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>{p.liked ? "❤️" : "🤍"} {p.likes} {T.like}</button>
              <button onClick={() => setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, sc: !x.sc, shw: false } : x))} style={{ background: p.sc ? "#1E40FF" : "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>💬 {p.cm + (p.clist ? p.clist.length : 0)} {T.comment}</button>
              <button onClick={() => setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, shw: !x.shw, sc: false } : x))} style={{ background: p.shw ? "#00CFFF" : "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: p.shw ? "#111" : "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>↗️ {T.share2} {p.sh}</button>
              <button onClick={() => { window.location.href = "/v-chat"; }} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>💬 Chat</button>
              <button onClick={() => { window.location.href = "/v-market"; }} style={{ background: "#D4AF37", border: 0, color: "#111", cursor: "pointer", fontWeight: 900, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>🛒 Buy</button>
            </div>
            {p.sc && (
              <div style={{ padding: "0 12px 12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <input value={p.nc || ""} onChange={(e) => setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, nc: e.target.value } : x))} onKeyDown={(e) => { if (e.key === "Enter") { if (!p.nc?.trim()) return; setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, clist: [...(x.clist || []), "Johan: " + x.nc], nc: "", cm: x.cm + 1 } : x)); } }} placeholder="Tulis komentar..." style={{ flex: 1, minWidth: 0, padding: "10px 14px", borderRadius: 999, background: "#fff", color: "#111", border: 0, outline: "none", fontSize: 13 }} />
                  <button onClick={() => { if (!p.nc?.trim()) return alert("Isi komentar dulu"); setPosts((prev) => prev.map((x) => x.id === p.id ? { ...x, clist: [...(x.clist || []), "Johan: " + x.nc], nc: "", cm: x.cm + 1 } : x)); }} style={{ background: "linear-gradient(90deg,#1E40FF,#00CFFF)", color: "#fff", border: 0, padding: "10px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", flexShrink: 0 }}>Kirim</button>
                </div>
                {(p.clist || []).map((c: string, i: number) => (<div key={i} style={{ background: "rgba(255,255,255,0.08)", padding: "8px 12px", borderRadius: 12, marginTop: 8, fontSize: 13 }}>{c}</div>))}
                {(!p.clist || p.clist.length === 0) && <div style={{ fontSize: 12, opacity: 0.6, marginTop: 8 }}>Belum ada komentar baru — jadi yang pertama komen!</div>}
              </div>
            )}
            {p.shw && (
              <div style={{ padding: "0 12px 12px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", gap: 8, flexWrap: "wrap", marginTop: 0, paddingTop: 10 }}>
                <button onClick={() => { navigator.clipboard?.writeText(window.location.origin + "/?post=" + p.id + " " + p.title); alert("Link dicopy! Tinggal paste ke WA / IG / TikTok"); }} style={{ flex: 1, background: "#fff", color: "#111", border: 0, padding: "10px", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>🔗 Copy Link</button>
                <button onClick={() => { window.location.href = "/v-chat"; }} style={{ flex: 1, background: "#1E40FF", color: "#fff", border: 0, padding: "10px", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>💬 Share ke Chat</button>
                <button onClick={() => { window.location.href = "/v-circle"; }} style={{ flex: 1, background: "rgba(255,255,255,0.12)", color: "#fff", border: 0, padding: "10px", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>👥 Share ke Circle</button>
              </div>
            )}
          </div>
        ))}
      </div>

            <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0A1A33", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-around", padding: "8px 0", zIndex: 100 }}>
        <a href="/" style={{ textAlign: "center", textDecoration: "none", color: "#00CFFF", fontSize: 11 }}>🏠<div>Home</div></a>
        <a href="/v-market" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>🛍️<div>Market</div></a>
        <button onClick={() => setShowCreate(true)} style={{ background: "#fff", color: "#111", border: 0, borderRadius: 999, width: 44, height: 44, fontSize: 24, fontWeight: 900, cursor: "pointer", marginTop: -18 }}>+</button>
        <a href="/v-circle" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>👥<div>Circle</div></a>
        <a href="/v-chat" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>💬<div>Inbox</div></a>
      </div>
      <style>{`*{box-sizing:border-box!important;} html,body{overflow-x:hidden!important;max-width:100vw!important;} img{max-width:100%!important;} @media(max-width:800px){ .mods{grid-template-columns:repeat(3,1fr)!important;} }`}</style>
    </div>
  );
}
