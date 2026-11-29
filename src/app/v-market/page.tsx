"use client";
import { useState } from "react";
import { useLang, t, LangFlags } from "@/lib/i18n";
export const dynamic = "force-dynamic";
type P = { id:number; name:string; price:number; old?:number; rating:string; reviews:number; img:string; supplier:string; cat:string; badge?:string; views:string; picks:number; origin:string };
const PRODUCTS: P[] = [
  { id:1, name:"VNECT AirPods Pro+", price:189, old:249, rating:"4.8", reviews:128, img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80", supplier:"Batik Solo • Verified", cat:"Earbuds", badge:"15% OFF", views:"12.4k", picks:342, origin:"🇮🇩 Indonesia" },
  { id:2, name:"VNECT Chrono Classic", price:429, old:520, rating:"4.9", reviews:98, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", supplier:"Jepara Wood • Verified", cat:"Watches", badge:"Premium", views:"8.9k", picks:218, origin:"🇮🇩 Indonesia" },
  { id:3, name:"VNECT Leather Tote", price:189, rating:"4.7", reviews:76, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", supplier:"Solo Leather • Verified", cat:"Bags", badge:"Best Seller", views:"15.2k", picks:512, origin:"🇮🇩 Indonesia" },
  { id:4, name:"ProPods X1", price:199, rating:"4.8", reviews:214, img:"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&q=80", supplier:"EV Indo • Verified", cat:"Earbuds", views:"9.7k", picks:198, origin:"🇨🇳 China" },
  { id:5, name:"Ceramic Coffee Mug", price:18, rating:"4.6", reviews:64, img:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80", supplier:"Gayo Coffee", cat:"Home", views:"4.3k", picks:87, origin:"🇮🇩 Indonesia" },
  { id:6, name:"Modern Desk Lamp", price:64, rating:"4.7", reviews:92, img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80", supplier:"Solar Nusantara", cat:"Home", views:"6.1k", picks:134, origin:"🇻🇳 Vietnam" },
];
const CATS = ["All","Earbuds","Watches","Bags","Home","Accessories","New Arrivals","Sale"];
export default function MarketPage(){
  const { lang } = useLang();
  const [q,setQ] = useState("");
  const [cat,setCat] = useState("All");
  const [cart,setCart] = useState<number[]>([]);
  const [showCart,setShowCart] = useState(false);
  const [orderType,setOrderType] = useState<"Bulk"|"Sample">("Bulk");
  const [showCheckout,setShowCheckout] = useState(false);
  const [open,setOpen] = useState("");
  const filtered = PRODUCTS.filter(p=>(cat==="All"||p.cat===cat||cat==="New Arrivals"||cat==="Sale") && p.name.toLowerCase().includes(q.toLowerCase()));
  const cartItems = PRODUCTS.filter(p=>cart.includes(p.id));
  const subtotal = cartItems.reduce((s,p)=>s+p.price,0);
  const fee = Math.round(subtotal*0.05*100)/100;
  const total = Math.round((subtotal+fee)*100)/100;
  const add = (id:number)=>{ if(!cart.includes(id)) setCart([...cart,id]); setShowCart(true); };
  return (
    <div style={{background:"linear-gradient(180deg,#F7F8FC 0%,#EEF1F7 100%)",minHeight:"100vh",fontFamily:"system-ui"}}>
      <div style={{background:"linear-gradient(135deg,#071226 0%,#0A1A33 55%,#132A52 100%)",color:"#fff",padding:"14px 16px",position:"sticky",top:0,zIndex:20,boxShadow:"0 10px 30px rgba(7,18,38,0.25)",borderBottom:"1px solid rgba(255,106,0,0.25)"}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{fontWeight:900,fontSize:24}}>VN<span style={{color:"#FF6A00"}}>ECT</span><span style={{fontSize:12,background:"#FF6A00",padding:"2px 7px",borderRadius:999,marginLeft:8}}>MARKET</span></div>
          <div style={{flex:1,minWidth:220,display:"flex",background:"#fff",borderRadius:999,overflow:"hidden"}}>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder={t(lang,"search")} style={{flex:1,padding:"11px 16px",border:"none",outline:"none",fontSize:14}} />
            <button style={{background:"#FF6A00",color:"#fff",border:"none",padding:"0 22px",fontWeight:800,cursor:"pointer"}}>🔍</button>
          </div>
          <div style={{display:"flex",gap:8,fontSize:14,alignItems:"center"}}>
            <a href="/" style={{background:"#fff",color:"#0A1A33",padding:"8px 14px",borderRadius:999,fontWeight:800,textDecoration:"none",whiteSpace:"nowrap"}}>{t(lang,"backHome")}</a>
            <button onClick={()=>setOpen(open==="shop"?"":"shop")} style={{background:open==="shop"?"#FF6A00":"transparent",color:"#fff",border:"none",padding:"8px 12px",borderRadius:999,fontWeight:700,cursor:"pointer"}}>{t(lang,"shop")} ▾</button>
            <button onClick={()=>setOpen(open==="col"?"":"col")} style={{background:open==="col"?"#FF6A00":"transparent",color:"#fff",border:"none",padding:"8px 12px",borderRadius:999,fontWeight:700,cursor:"pointer"}}>{t(lang,"collections")} ▾</button>
            <button onClick={()=>setOpen(open==="deal"?"":"deal")} style={{background:open==="deal"?"#FF6A00":"transparent",color:"#fff",border:"none",padding:"8px 12px",borderRadius:999,fontWeight:700,cursor:"pointer"}}>{t(lang,"deals")} ▾</button>
            <button onClick={()=>setOpen(open==="acc"?"":"acc")} style={{background:open==="acc"?"#FF6A00":"#fff",color:open==="acc"?"#fff":"#0A1A33",border:"none",width:34,height:34,borderRadius:"50%",fontWeight:800,cursor:"pointer"}}>👤</button>
            <LangFlags />
            <button onClick={()=>setShowCart(!showCart)} style={{background:"#FF6A00",color:"#fff",border:"none",padding:"8px 14px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>🛒 {t(lang,"cart")} ({cart.length})</button>
          </div>
        </div>
        {open==="shop" && <div style={{maxWidth:1120,margin:"10px auto 0",background:"#fff",color:"#111",borderRadius:16,padding:12}}><b>{t(lang,"shop")} — All Products</b><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>{CATS.map(c=>(<button key={c} onClick={()=>{setCat(c); setOpen("");}} style={{padding:"8px 14px",borderRadius:999,border:"1px solid #eee",background:"#f6f7fb",cursor:"pointer"}}>{c}</button>))}</div></div>}
        {open==="col" && <div style={{maxWidth:1120,margin:"10px auto 0",background:"#fff",color:"#111",borderRadius:16,padding:12}}><b>{t(lang,"collections")}</b><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>{[t(lang,"globalCol"),t(lang,"idCol"),t(lang,"cnCol"),t(lang,"jpCol"),t(lang,"krCol"),t(lang,"usCol"),t(lang,"vnCol")].map(c=>(<button key={c} onClick={()=>setOpen("")} style={{padding:"8px 14px",borderRadius:999,border:"1px solid #eee",background:"#f6f7fb",cursor:"pointer"}}>{c}</button>))}</div></div>}
        {open==="deal" && <div style={{maxWidth:1120,margin:"10px auto 0",background:"#fff",color:"#111",borderRadius:16,padding:12}}><b>{t(lang,"deals")}</b><div style={{fontSize:13,marginTop:6}}>Today 15% OFF • Free Shipping $100+ • Sample Gratis • Bulk Discount 10%</div></div>}
        {open==="acc" && <div style={{maxWidth:1120,margin:"10px auto 0",background:"#fff",color:"#111",borderRadius:16,padding:12}}><b>Johan Wijay • {t(lang,"profile")}</b><div style={{fontSize:13,marginTop:6}}>{t(lang,"myCart")} • {t(lang,"myOrders")} • {t(lang,"wishlist")} • {t(lang,"inbox")} • {t(lang,"settings")}</div><div style={{fontSize:11,color:"#999",marginTop:6}}>Sign Out di Home / Dashboard saja</div></div>}
      </div>
      <div style={{maxWidth:1120,margin:"0 auto",padding:"16px"}}>
        <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:6}}>{CATS.map(c=>(<button key={c} onClick={()=>setCat(c)} style={{whiteSpace:"nowrap",border:"none",padding:"9px 16px",borderRadius:999,cursor:"pointer",background:cat===c?"#0A1A33":"#fff",color:cat===c?"#fff":"#333",fontWeight:700,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>{c}</button>))}</div>
        <div style={{background:"linear-gradient(135deg,#0A1A33 0%,#1A3A6A 55%,#FF6A00 130%)",borderRadius:28,padding:26,boxShadow:"0 20px 50px rgba(10,26,51,0.28)",border:"1px solid rgba(255,255,255,0.18)",display:"flex",gap:18,alignItems:"center",flexWrap:"wrap",color:"#fff",marginTop:12}}>
          <div style={{flex:1,minWidth:260}}><div style={{fontSize:12,letterSpacing:2,color:"#FFB27A",fontWeight:800}}>VOINNECT MARKET • PREMIUM</div><h1 style={{fontSize:34,lineHeight:1.1,margin:"10px 0"}}>{t(lang,"heroTitle1")}<br/>{t(lang,"heroTitle2")}</h1><p style={{opacity:0.85,fontSize:14}}>{t(lang,"marketDesc")}</p><div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}><button onClick={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})} style={{background:"#FF6A00",color:"#fff",border:"none",padding:"12px 20px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>{t(lang,"shopNow")}</button></div></div>
          <div style={{display:"flex",gap:10}}><img src={PRODUCTS[0].img} style={{width:140,height:170,objectFit:"cover",borderRadius:18}} alt="" /><img src={PRODUCTS[1].img} style={{width:140,height:170,objectFit:"cover",borderRadius:18}} alt="" /><img src={PRODUCTS[2].img} style={{width:140,height:170,objectFit:"cover",borderRadius:18}} alt="" /></div>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:22}}><h2 id="products" style={{margin:0}}>{t(lang,"featured")}</h2><span style={{fontSize:13,color:"#666"}}>{filtered.length} products</span></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:16,marginTop:14}}>
          {filtered.map(p=>(
            <div key={p.id} style={{background:"#fff",borderRadius:24,overflow:"hidden",boxShadow:"0 10px 28px rgba(10,26,51,0.10)",border:"1px solid #EDEFF4"}}>
              <div style={{position:"relative"}}><img src={p.img} style={{width:"100%",height:190,objectFit:"cover",display:"block"}} alt={p.name} />{p.badge && <span style={{position:"absolute",top:10,left:10,background:"#FF6A00",color:"#fff",fontSize:11,padding:"4px 8px",borderRadius:999,fontWeight:800}}>{p.badge}</span>}</div>
              <div style={{padding:14}}><div style={{fontSize:12,color:"#888"}}>{p.cat} • {p.supplier}</div><div style={{fontWeight:800,fontSize:16,marginTop:4}}>{p.name}</div><div style={{fontSize:13,marginTop:4}}>⭐ {p.rating} <span style={{color:"#888"}}>({p.reviews})</span></div><div style={{fontSize:12,color:"#666",marginTop:4}}>{p.origin} • 👁️ {p.views} views • ❤️ {p.picks} picks</div><div style={{display:"flex",gap:8,alignItems:"baseline",marginTop:8}}><span style={{fontWeight:900,fontSize:20,color:"#FF6A00"}}>${p.price}.00</span>{p.old && <span style={{textDecoration:"line-through",color:"#999",fontSize:13}}>${p.old}</span>}</div><div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>add(p.id)} style={{flex:1,background:"linear-gradient(135deg,#0A1A33,#1A3A6A)",color:"#fff",border:"none",padding:"11px",borderRadius:999,boxShadow:"0 6px 16px rgba(10,26,51,0.22)",fontWeight:800,cursor:"pointer"}}>{t(lang,"addCart")}</button><button onClick={()=>{setOrderType("Sample"); add(p.id); setShowCheckout(true);}} style={{background:"#fff",border:"1px solid #0A1A33",padding:"10px 12px",borderRadius:999,fontWeight:700,cursor:"pointer"}}>{t(lang,"sample")}</button></div></div>
            </div>
          ))}
        </div>
        {showCart && (
          <div style={{position:"fixed",right:16,top:70,width:340,maxWidth:"calc(100vw - 32px)",background:"#fff",borderRadius:20,boxShadow:"0 20px 50px rgba(0,0,0,0.2)",padding:16,zIndex:50}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><b>{t(lang,"cart")} • {cartItems.length}</b><button onClick={()=>setShowCart(false)} style={{border:"none",background:"transparent",cursor:"pointer",fontSize:18}}>×</button></div>
            {cartItems.length===0 ? <div style={{padding:20,textAlign:"center",color:"#888"}}>Cart empty</div> : cartItems.map(p=>(<div key={p.id} style={{display:"flex",gap:10,alignItems:"center",marginTop:12}}><img src={p.img} style={{width:54,height:54,objectFit:"cover",borderRadius:12}} alt="" /><div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{p.name}</div><div style={{color:"#FF6A00",fontWeight:800}}>${p.price}</div></div><button onClick={()=>setCart(cart.filter(id=>id!==p.id))} style={{border:"none",background:"#f1f1f1",borderRadius:999,padding:"4px 8px",cursor:"pointer"}}>🗑️</button></div>))}
            {cartItems.length>0 && (<><div style={{display:"flex",gap:8,marginTop:14}}><button onClick={()=>setOrderType("Bulk")} style={{flex:1,padding:"9px",borderRadius:999,border:"none",background:orderType==="Bulk"?"#FF6A00":"#eee",color:orderType==="Bulk"?"#fff":"#333",fontWeight:800}}>{t(lang,"bulk")}</button><button onClick={()=>setOrderType("Sample")} style={{flex:1,padding:"9px",borderRadius:999,border:"none",background:orderType==="Sample"?"#0A1A33":"#eee",color:orderType==="Sample"?"#fff":"#333",fontWeight:800}}>{t(lang,"sampleBiz")}</button></div><div style={{fontSize:13,marginTop:12,lineHeight:1.8}}><div style={{display:"flex",justifyContent:"space-between"}}><span>{t(lang,"subtotal")}</span><b>${subtotal}.00</b></div><div style={{display:"flex",justifyContent:"space-between"}}><span>{t(lang,"fee")}</span><b>${fee}</b></div><div style={{display:"flex",justifyContent:"space-between",fontSize:15}}><span>{t(lang,"total")}</span><b>${total}</b></div></div><button onClick={()=>setShowCheckout(true)} style={{width:"100%",marginTop:10,background:"#FF6A00",color:"#fff",border:"none",padding:"12px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>{t(lang,"checkout")}</button></>)}
          </div>
        )}
        {showCheckout && (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:60,padding:12}}>
            <div style={{background:"#fff",borderRadius:22,maxWidth:520,width:"100%",padding:20,maxHeight:"90vh",overflow:"auto"}}>
              <div style={{display:"flex",justifyContent:"space-between"}}><h3 style={{margin:0}}>{t(lang,"checkout")}</h3><button onClick={()=>setShowCheckout(false)} style={{border:"none",background:"transparent",fontSize:20,cursor:"pointer"}}>×</button></div>
              <input placeholder="Name / Company" style={{width:"100%",padding:11,borderRadius:12,border:"1px solid #ddd",marginTop:8}} />
              <input placeholder="Address" style={{width:"100%",padding:11,borderRadius:12,border:"1px solid #ddd",marginTop:8}} />
              <div style={{background:"#f6f7fb",borderRadius:14,padding:14,marginTop:12,fontSize:13,lineHeight:1.8}}><div style={{display:"flex",justifyContent:"space-between"}}><span>{t(lang,"subtotal")}</span><b>${subtotal}.00</b></div><div style={{display:"flex",justifyContent:"space-between"}}><span>{t(lang,"fee")}</span><b>${fee}</b></div><div style={{display:"flex",justifyContent:"space-between",fontSize:16}}><span>{t(lang,"total")}</span><b>${total}</b></div></div>
              <button onClick={()=>{alert("Virtual Checkout - VM-88492"); setShowCheckout(false); setShowCart(false);}} style={{width:"100%",marginTop:12,background:"linear-gradient(135deg,#FF6A00,#FF8A2A)",color:"#fff",border:"none",padding:"14px",borderRadius:999,boxShadow:"0 10px 22px rgba(255,106,0,0.35)",fontWeight:800,cursor:"pointer"}}>{t(lang,"payNow")} ${total}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
