import {ImageResponse} from "next/og";
export const alt="Aoumi Inc. — Reinventing Commerce";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:90,background:"linear-gradient(135deg,#082c39,#0e7490,#75d8cc)",color:"white"}}><div style={{fontSize:28,letterSpacing:5}}>AOUMI INC. / AI-NATIVE TRADING COMPANY</div><div style={{fontSize:90,fontWeight:700,marginTop:50,lineHeight:1.1}}>Reinventing<br/>Commerce.</div><div style={{fontSize:30,marginTop:36}}>AI × Demand Creation × Global Commerce</div></div>,size);}
