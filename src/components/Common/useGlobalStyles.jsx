
import { useState, useEffect, useRef } from "react";
export default function useGlobalStyles() {
useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap";
    document.head.appendChild(link);
 
    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
      html { scroll-behavior:smooth; }
      body { background:#0A0200; color:#FFF8EE; overflow-x:hidden; }
      ::-webkit-scrollbar { width:4px; }
      ::-webkit-scrollbar-thumb { background:linear-gradient(#C8960C,#7B1818); border-radius:2px; }
 
      @keyframes float       { 0%,100%{transform:translateY(0)}    50%{transform:translateY(-14px)} }
      @keyframes glow        { 0%,100%{opacity:.75}                 50%{opacity:1} }
      @keyframes textGlow    { 0%,100%{text-shadow:0 0 20px #C8960C60,0 4px 20px #00000080}
                               50%{text-shadow:0 0 50px #C8960C,0 0 100px #C8960C50,0 4px 20px #00000080} }
      @keyframes swing       { 0%,100%{transform:rotate(-6deg)}    50%{transform:rotate(6deg)} }
      @keyframes flame       { 0%,100%{transform:scaleY(1) scaleX(1)} 50%{transform:scaleY(1.18) scaleX(.86)} }
      @keyframes mappin      { 0%,100%{transform:translateY(0)}    45%{transform:translateY(-14px)} 70%{transform:translateY(-7px)} }
      @keyframes ripple      { from{transform:scale(.4);opacity:.8} to{transform:scale(3.2);opacity:0} }
      @keyframes drawPath    { from{stroke-dashoffset:800}          to{stroke-dashoffset:0} }
      @keyframes fadeSlideUp { from{opacity:0;transform:translateY(55px)} to{opacity:1;transform:translateY(0)} }
      @keyframes fadeSlideL  { from{opacity:0;transform:translateX(-55px)} to{opacity:1;transform:translateX(0)} }
      @keyframes fadeSlideR  { from{opacity:0;transform:translateX(55px)}  to{opacity:1;transform:translateX(0)} }
      @keyframes diyas       { 0%,100%{filter:drop-shadow(0 0 6px #FF8C00) drop-shadow(0 0 14px #FFD700)}
                               50%{filter:drop-shadow(0 0 14px #FF4500) drop-shadow(0 0 30px #FF8C00)} }
      @keyframes petalFall   { 0%{transform:translateY(-5vh) rotate(0deg) scale(1);opacity:.9}
                               100%{transform:translateY(105vh) rotate(720deg) scale(.4);opacity:0} }
      @keyframes starTwinkle { 0%,100%{opacity:.2;r:1} 50%{opacity:1;r:1.8} }
      @keyframes scrollArrow { 0%,100%{opacity:.5;transform:translateY(0)} 50%{opacity:1;transform:translateY(8px)} }
 
      .story-card  { opacity:0; transform:translateY(60px); transition:opacity .9s ease,transform .9s ease; }
      .story-card.in{ opacity:1; transform:translateY(0); }
      .venue-l     { opacity:0; transform:translateX(-60px); transition:opacity .8s ease,transform .8s ease; }
      .venue-l.in  { opacity:1; transform:translateX(0); }
      .venue-r     { opacity:0; transform:translateX(60px);  transition:opacity .8s ease,transform .8s ease; }
      .venue-r.in  { opacity:1; transform:translateX(0); }
 
      @media (max-width:768px) {
        .story-row   { flex-direction:column !important; }
        .story-spacer{ display:none !important; }
        .venue-grid  { grid-template-columns:1fr !important; }
        .timeline-line{ left:16px !important; }
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(link); document.head.removeChild(style); };
  }, []);
}