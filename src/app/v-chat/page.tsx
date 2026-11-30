"use client";
import { useState, useEffect } from "react";

// V-CHAT - src/app/v-chat/page.tsx - PASTE TOTAL - BUAT FILE BARU, JANGAN TIMPA page.tsx
// FIX 404: folder ini yang belum ada di GitHub, makanya klik V-Chat di Home jadi 404

const FLAGS: any = { id: "🇮🇩", en: "🇺🇸", cn: "🇨🇳", jp: "🇯🇵", kr: "🇰🇷" };
const D: any = {
  id: { t: "V-CHAT", s: "Chat bisnis — Personal, Business, Group", p: "Personal", b: "Business", g: "Group", search: "Cari chat...", type: "Type a message...", send: "Kirim", block: "Block", report: "Report", contact: "Business Contact", online: "Online", offline: "Offline", attach: "Lampirkan file" },
  en: { t: "V-CHAT", s: "Business chat — Personal, Business, Group", p: "Personal", b: "Business", g: "Group", search: "Search chat...", type: "Type a message...", send: "Send", block: "Block", report: "Report", contact: "Business Contact", online: "Online", offline: "Offline", attach: "Attach file" },
  cn: { t: "V-CHAT", s: "Business chat", p: "Personal", b: "Business", g: "Group", search: "Search chat...", type: "Type a message...", send: "Send", block: "Block", report: "Report", contact: "Business Contact", online: "Online", offline: "Offline", attach: "Attach file" },
  jp: { t: "V-CHAT", s: "Business chat", p: "Personal", b: "Business", g: "Group", search: "Search chat...", type: "Type a message...", send: "Send", block: "Block", report: "Report", contact: "Business Contact", online: "Online", offline: "Offline", attach: "Attach file" },
  kr: { t: "V-CHAT", s: "Business chat", p: "Personal", b: "Business", g: "Group", search: "Search chat...", type: "Type a message...", send: "Send", block: "Block", report: "Report", contact: "Business Contact", online: "Online", offline: "Offline", attach: "Attach file" },
};

const ROOMS: any[] = [
  { id: 1, n: "Sarah — Tokyo Coffee", ty: "Business", on: true, msgs: [{ f: "Sarah", t: "Halo, sample kopi sudah sampai?", time: "10:02" }, { f: "Me", t: "Sudah, kualitas bagus! Mau order 100kg.", time: "10:05" }] },
  { id: 2, n: "Budi — Kopi Gayo", ty: "Personal", on: true, msgs: [{ f: "Budi", t: "Panen baru ready minggu depan.", time: "09:10" }] },
  { id: 3, n: "Exporters Community", ty: "Group", on: false, msgs: [{ f: "Maya", t: "Event ekspor minggu depan, siapa ikut?", time: "08:30" }, { f: "Andi", t: "Saya ikut!", time: "08:35" }] },
];

export default function VChat() {
  const [lg, setLg] = useState("id");
  const [tab, setTab] = useState("Business");
  const [sel, setSel] = useState<any>(ROOMS[0]);
  const [q, setQ] = useState("");
  const [txt, setTxt] = useState("");
  const [msgs, setMsgs] = useState<any[]>(ROOMS[0].msgs);
  const [fileName, setFileName] = useState("");

  const T = D[lg] || D.id;

  useEffect(() => {
    try {
      const s = localStorage.getItem("vnect-lang");
      if (s && D[s]) setLg(s);
    } catch (e) {}
  }, []);

  function setL(l: string) {
    setLg(l);
    try { localStorage.setItem("vnect-lang", l); } catch (e) {}
  }

  function pick(r: any) {
    setSel(r);
    setMsgs(r.msgs);
    setFileName("");
  }

  function send() {
    if (!txt.trim() && !fileName) return;
    const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    setMsgs([...msgs, { f: "Me", t: txt || ("File: " + fileName), time: now }]);
    setTxt("");
    setFileName("");
  }

  const fil = ROOMS.filter((r) => (tab === "All" || r.ty === tab) && r.n.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ minHeight: "100vh", background: "#040B1E", color: "#fff", fontFamily: "system-ui", paddingBottom: 84, overflowX: "hidden", boxSizing: "border-box", width: "100%", maxWidth: "100vw" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <a href="/" style={{ color: "#fff", textDecoration: "none", fontWeight: 900, fontSize: 19 }}>🐺 V-NECT</a>
        <div style={{ display: "flex", gap: 4 }}>
          {Object.entries(FLAGS).map(([k, v]: any) => (
            <button key={k} onClick={() => setL(k)} style={{ background: lg === k ? "#1E40FF" : "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 999, width: 32, height: 32, fontSize: 16, cursor: "pointer" }}>{v}</button>
          ))}
        </div>
        <a href="/" style={{ background: "#fff", color: "#111", padding: "8px 14px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: 13 }}>Home</a>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 12px" }}>
        <h1 style={{ margin: "0 0 4px" }}>V-NECT <span style={{ color: "#00CFFF" }}>{T.t}</span></h1>
        <p style={{ opacity: 0.7, fontSize: 13, margin: "0 0 12px" }}>{T.s}</p>

        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 14 }} className="chatgrid">
          <div>
            <div style={{ display: "flex", gap: 6 }}>
              {[T.p, T.b, T.g].map((t) => (
                <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "9px 6px", borderRadius: 999, border: 0, background: tab === t ? "#1E40FF" : "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 12 }}>{t}</button>
              ))}
            </div>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T.search} style={{ width: "100%", padding: 10, borderRadius: 999, background: "#fff", color: "#111", border: 0, outline: "none", boxSizing: "border-box", marginTop: 10 }} />
            {fil.map((r) => (
              <div key={r.id} onClick={() => pick(r)} style={{ background: sel.id === r.id ? "#1E40FF" : "#0A1A33", borderRadius: 12, padding: 12, marginTop: 8, cursor: "pointer", display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ width: 40, height: 40, borderRadius: "50%", background: "#00CFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, flexShrink: 0 }}>{r.n[0]}</span>
                <div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 13 }}>{r.n}</b><div style={{ fontSize: 11, opacity: 0.7 }}>{r.on ? "🟢 " + T.online : "⚫ " + T.offline} • {r.ty}</div></div>
                <span style={{ fontSize: 11 }}>✓✓</span>
              </div>
            ))}
            {fil.length === 0 && <div style={{ background: "#0A1A33", padding: 12, borderRadius: 12, marginTop: 8, fontSize: 13, opacity: 0.8 }}>Belum ada chat di tab ini. Coba tab lain / hapus pencarian.</div>}
          </div>

          <div style={{ background: "#0A1A33", borderRadius: 16, display: "flex", flexDirection: "column", minHeight: 480, overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderBottom: "1px solid rgba(255,255,255,0.1)", gap: 8, flexWrap: "wrap" }}>
              <b>{sel.n} {sel.on ? "🟢" : "⚫"}</b>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button onClick={() => alert(T.contact + ": " + sel.n)} style={{ background: "rgba(255,255,255,0.12)", color: "#fff", border: 0, padding: "6px 10px", borderRadius: 999, cursor: "pointer", fontSize: 11 }}>🏢 {T.contact}</button>
                <button onClick={() => alert(T.block + ": " + sel.n)} style={{ background: "rgba(255,255,255,0.12)", color: "#fff", border: 0, padding: "6px 10px", borderRadius: 999, cursor: "pointer", fontSize: 11 }}>🚫 {T.block}</button>
                <button onClick={() => alert(T.report + ": " + sel.n)} style={{ background: "rgba(255,255,255,0.12)", color: "#fff", border: 0, padding: "6px 10px", borderRadius: 999, cursor: "pointer", fontSize: 11 }}>⚠️ {T.report}</button>
              </div>
            </div>
            <div style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              {msgs.map((m: any, i: number) => (
                <div key={i} style={{ alignSelf: m.f === "Me" ? "flex-end" : "flex-start", background: m.f === "Me" ? "#1E40FF" : "rgba(255,255,255,0.1)", padding: "9px 12px", borderRadius: 14, maxWidth: "85%", fontSize: 13, wordBreak: "break-word" }}>{m.t}<div style={{ fontSize: 10, opacity: 0.6, textAlign: "right" }}>{m.time} {m.f === "Me" ? "✓✓" : ""}</div></div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, padding: 10, borderTop: "1px solid rgba(255,255,255,0.1)", alignItems: "center" }}>
              <label style={{ background: "rgba(255,255,255,0.12)", padding: "9px 10px", borderRadius: 999, cursor: "pointer", fontSize: 13, flexShrink: 0 }}>📎<input type="file" style={{ display: "none" }} onChange={(e) => setFileName(e.target.files?.[0]?.name || "file")} /></label>
              <button onClick={() => { setFileName("Voice 0:12"); alert("Voice direkam (tombol jalan)"); }} style={{ background: "rgba(255,255,255,0.12)", border: 0, color: "#fff", padding: "9px 10px", borderRadius: 999, cursor: "pointer", flexShrink: 0 }}>🎤</button>
              <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }} placeholder={T.type} style={{ flex: 1, minWidth: 0, padding: "11px 14px", borderRadius: 999, background: "#fff", color: "#111", border: 0, outline: "none", fontSize: 14 }} />
              <button onClick={send} style={{ background: "linear-gradient(90deg,#1E40FF,#00CFFF)", color: "#fff", border: 0, padding: "11px 16px", borderRadius: 999, fontWeight: 800, cursor: "pointer", flexShrink: 0 }}>➤</button>
            </div>
            {fileName && <div style={{ padding: "0 12px 10px", fontSize: 12, opacity: 0.8 }}>📎 {fileName} siap dikirim — {T.attach}</div>}
          </div>
        </div>
      </div>

      <style>{`*{box-sizing:border-box!important;} html,body{overflow-x:hidden!important;max-width:100vw!important;} img{max-width:100%!important;} @media(max-width:800px){ .chatgrid{grid-template-columns:1fr!important;} }`}</style>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0A1A33", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-around", padding: "8px 0", zIndex: 100 }}>
        <a href="/" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>🏠<div>Home</div></a>
        <a href="/v-market" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>🛍️<div>Market</div></a>
        <a href="/complete-profile" style={{ background: "#fff", color: "#111", borderRadius: 12, width: 44, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900, textDecoration: "none" }}>+</a>
        <a href="/v-circle" style={{ textAlign: "center", textDecoration: "none", color: "#fff", fontSize: 11 }}>👥<div>Circle</div></a>
        <a href="/v-chat" style={{ textAlign: "center", textDecoration: "none", color: "#00CFFF", fontSize: 11 }}>💬<div>Inbox</div></a>
      </div>
    </div>
  );
}
