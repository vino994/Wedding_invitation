import Countdown from "react-countdown";
import { motion } from "framer-motion";

import TempleBackground from "./TempleBackground";
import ArchSVG from "./ArchSVG";
export default function HeroSection({ scrollY }) {
 const vh = typeof window!=="undefined" ? window.innerHeight : 800;
  const heroH = vh * 2.6;
  const progress = Math.min(Math.max(scrollY / (heroH - vh), 0), 1);
  const titleOp = progress < .38 ? 1 : Math.max(0, 1-(progress-.38)/.32);
  const titleY  = progress * 70;
 
  return (
    <section style={{ height:"260vh", position:"relative" }}>
      <div style={{ position:"sticky", top:0, height:"100vh", overflow:"hidden" }}>
 
        <TempleBackground progress={progress}/>
 
        {/* Center Content */}
        <div style={{
          position:"absolute", inset:0,
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          zIndex:2, textAlign:"center", pointerEvents:"none",
          opacity:titleOp, transform:`translateY(${titleY}px)`,
        }}>
          {/* Divine tagline */}
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
            <div style={{width:56,height:1,background:"linear-gradient(to right,transparent,#C8960C)"}}/>
            <span style={{color:"#C8960C",fontSize:22,fontFamily:"serif"}}>ॐ</span>
            <div style={{width:56,height:1,background:"linear-gradient(to left,transparent,#C8960C)"}}/>
          </div>
 
          <p style={{
            fontFamily:"'Cinzel',serif", fontSize:"clamp(10px,1.3vw,14px)",
            letterSpacing:6, color:"#E8A020", textTransform:"uppercase", marginBottom:10,
          }}>With the blessings of the divine</p>
 
          <h1 style={{
            fontFamily:"'Cinzel Decorative',serif",
            fontSize:"clamp(34px,6.5vw,88px)", fontWeight:700,
            color:"#F8EA70",
            lineHeight:1.08, marginBottom:6,
            animation:"textGlow 3s ease-in-out infinite",
          }}>Vinoth sanjeevi</h1>
 
          <div style={{display:"flex",alignItems:"center",gap:22,margin:"10px 0"}}>
            <div style={{width:90,height:1.5,background:"linear-gradient(to right,transparent,#C8960C)"}}/>
            <span style={{
              fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",
              fontSize:"clamp(20px,3.2vw,38px)",color:"#E8A020"
            }}>&amp;</span>
            <div style={{width:90,height:1.5,background:"linear-gradient(to left,transparent,#C8960C)"}}/>
          </div>
 
          <h1 style={{
            fontFamily:"'Cinzel Decorative',serif",
            fontSize:"clamp(34px,6.5vw,88px)", fontWeight:700,
            color:"#F8EA70",
            lineHeight:1.08, marginBottom:22,
            animation:"textGlow 3s ease-in-out infinite 1.2s",
          }}>SIndhuja</h1>
 
          <p style={{
            fontFamily:"'Cinzel',serif",
            fontSize:"clamp(11px,1.6vw,17px)",
            letterSpacing:4, color:"#FFF8EE",
            textTransform:"uppercase",
            background:"rgba(0,0,0,.35)",
            padding:"10px 28px",
            borderTop:"1px solid #C8960C50", borderBottom:"1px solid #C8960C50",
          }}>Thursday · 09 June 2022 · Aranthangi</p>
 
          {/* Scroll hint */}
          <div style={{
            marginTop:44, display:"flex", flexDirection:"column",
            alignItems:"center", gap:10,
            opacity:Math.max(0,1-progress*6),
          }}>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",
              fontSize:13,color:"#C8960C90",letterSpacing:2}}>scroll to enter</p>
            <div style={{
              width:1,height:44,
              background:"linear-gradient(#C8960C,transparent)",
              animation:"scrollArrow 1.8s ease-in-out infinite",
            }}/>
          </div>
        </div>
 
        {/* Arch — always on top */}
        <div style={{position:"absolute",inset:0,zIndex:3,pointerEvents:"none"}}>
          <ArchSVG />
        </div>
      </div>
    </section>
  );
}