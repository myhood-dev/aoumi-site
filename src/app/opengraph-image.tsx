import { ImageResponse } from "next/og";
export const alt = "Aoumi Inc. — Reinventing Commerce";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:90,backgroundColor:"#0c3845",color:"white"}}>
      <div style={{display:"flex",fontSize:28,letterSpacing:4}}>AOUMI INC. / AI-NATIVE TRADING COMPANY</div>
      <div style={{display:"flex",fontSize:90,fontWeight:700,marginTop:42}}>Reinventing</div>
      <div style={{display:"flex",fontSize:90,fontWeight:700}}>Commerce.</div>
      <div style={{display:"flex",fontSize:30,marginTop:36,color:"#a5f3fc"}}>AI / Demand Creation / Global Commerce</div>
    </div>, size
  );
}
