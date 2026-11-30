import "./globals.css";
export const metadata={title:"V-NECT - Connect Beyond Boundaries",description:"Your all-in-one global B2B hub"};
export default function RootLayout({children}:{children:React.ReactNode}){
return (<html lang="id"><body style={{margin:0,padding:0,overflowX:"hidden",maxWidth:"100vw",boxSizing:"border-box",background:"#040B1E"}}><div style={{width:"100%",maxWidth:"100vw",overflowX:"hidden",boxSizing:"border-box"}}>{children}</div><style>{`*{box-sizing:border-box} img{max-width:100%;height:auto} html,body{overflow-x:hidden;max-width:100vw} @media(max-width:640px){*{max-width:100vw!important} input,select,textarea{font-size:16px!important} }`}</style></body></html>);}
