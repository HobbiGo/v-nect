import "./globals.css";
export const metadata={title:"V-NECT - Connect Beyond Boundaries",description:"Your all-in-one global B2B hub"};
export default function RootLayout({children}:{children:React.ReactNode}){
return (<html lang="id"><body style={{margin:0,padding:0,overflowX:"hidden",maxWidth:"100vw",boxSizing:"border-box",background:"#040B1E"}}><div style={{width:"100%",maxWidth:"100vw",overflowX:"hidden",boxSizing:"border-box"}}>{children}</div></body></html>);}
