import React from 'react'
const GARLAND = [
  [160,650],[198,555],[250,463],[320,382],[405,308],[488,244],[566,190],[600,168],
  [634,190],[712,244],[795,308],[880,382],[950,463],[1002,555],[1040,650],
];
export default function ArchSVG() {
 return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }}
    >
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#0A0100"/>
          <stop offset="28%"  stopColor="#3D0A0A"/>
          <stop offset="55%"  stopColor="#7B1818"/>
          <stop offset="78%"  stopColor="#3D0A0A"/>
          <stop offset="100%" stopColor="#0A0100"/>
        </linearGradient>
        <linearGradient id="gv" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#F8EA70"/>
          <stop offset="40%"  stopColor="#C8960C"/>
          <stop offset="100%" stopColor="#8B6914"/>
        </linearGradient>
        <linearGradient id="gh" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#8B6914"/>
          <stop offset="50%"  stopColor="#F8EA70"/>
          <stop offset="100%" stopColor="#8B6914"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
          <feFlood floodColor="#C8960C" floodOpacity=".8" result="c"/>
          <feComposite in="c" in2="b" operator="in" result="g"/>
          <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="flamef">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <pattern id="pp" x="0" y="0" width="40" height="60" patternUnits="userSpaceOnUse">
          <line x1="20" y1="0" x2="20" y2="60" stroke="#C8960C" strokeWidth=".5" opacity=".18"/>
          <line x1="0" y1="30" x2="40" y2="30" stroke="#C8960C" strokeWidth=".5" opacity=".18"/>
          <circle cx="20" cy="30" r="5" fill="none" stroke="#C8960C" strokeWidth=".6" opacity=".2"/>
        </pattern>
      </defs>
 
      {/* ── TOP GOLD BAR ── */}
      <rect x="0" y="0" width="1200" height="24" fill="url(#gh)"/>
      <rect x="0" y="24" width="1200" height="7" fill="#7B1818"/>
      <rect x="0" y="31" width="1200" height="3" fill="#C8960C" opacity=".4"/>
 
      {/* ── LEFT PILLAR ── */}
      <rect x="0" y="0" width="160" height="900" fill="url(#pg)"/>
      <rect x="0" y="0" width="160" height="900" fill="url(#pp)" opacity=".5"/>
      <rect x="154" y="0" width="6" height="900" fill="url(#gv)"/>
      {[105,230,375,520,640,755,860].map((y,i)=>(
        <g key={i}>
          <rect x="0" y={y} width="160" height="14" fill="#C8960C" opacity=".6"/>
          <rect x="6" y={y+2} width="148" height="10" fill="#F8EA70" opacity=".2"/>
          <rect x="0" y={y+6} width="160" height="2"  fill="#F8EA70" opacity=".45"/>
        </g>
      ))}
      {[190,455,695].map((y,i)=>(
        <g key={i} transform={`translate(80,${y})`}>
          {[0,60,120,180,240,300].map((a,j)=>(
            <ellipse key={j} cx="0" cy="-17" rx="5.5" ry="12"
              transform={`rotate(${a})`} fill={j%2===0?"#C8960C":"#E8A020"} opacity=".85"/>
          ))}
          <circle cx="0" cy="0" r="10" fill="#F8EA70" opacity=".9"/>
          <circle cx="0" cy="0" r="5.5" fill="#C8960C"/>
        </g>
      ))}
 
      {/* ── RIGHT PILLAR ── */}
      <rect x="1040" y="0" width="160" height="900" fill="url(#pg)"/>
      <rect x="1040" y="0" width="160" height="900" fill="url(#pp)" opacity=".5"/>
      <rect x="1040" y="0" width="6" height="900" fill="url(#gv)"/>
      {[105,230,375,520,640,755,860].map((y,i)=>(
        <g key={i}>
          <rect x="1040" y={y} width="160" height="14" fill="#C8960C" opacity=".6"/>
          <rect x="1046" y={y+2} width="148" height="10" fill="#F8EA70" opacity=".2"/>
          <rect x="1040" y={y+6} width="160" height="2" fill="#F8EA70" opacity=".45"/>
        </g>
      ))}
      {[190,455,695].map((y,i)=>(
        <g key={i} transform={`translate(1120,${y})`}>
          {[0,60,120,180,240,300].map((a,j)=>(
            <ellipse key={j} cx="0" cy="-17" rx="5.5" ry="12"
              transform={`rotate(${a})`} fill={j%2===0?"#C8960C":"#E8A020"} opacity=".85"/>
          ))}
          <circle cx="0" cy="0" r="10" fill="#F8EA70" opacity=".9"/>
          <circle cx="0" cy="0" r="5.5" fill="#C8960C"/>
        </g>
      ))}
 
      {/* ── ARCH CURVES ── */}
      <path d="M 160 668 Q 160 195 600 72 Q 1040 195 1040 668"
        fill="none" stroke="#C8960C" strokeWidth="44" filter="url(#glow)" opacity=".55"/>
      <path d="M 160 668 Q 160 195 600 72 Q 1040 195 1040 668"
        fill="none" stroke="url(#gv)" strokeWidth="26" strokeLinecap="butt"/>
      <path d="M 176 668 Q 176 210 600 90  Q 1024 210 1024 668"
        fill="none" stroke="#7B1818" strokeWidth="10"/>
      <path d="M 144 668 Q 144 180 600 56  Q 1056 180 1056 668"
        fill="none" stroke="#F8EA70" strokeWidth="4" opacity=".65"/>
      <path d="M 192 668 Q 192 222 600 106 Q 1008 222 1008 668"
        fill="none" stroke="#F8EA70" strokeWidth="2" strokeDasharray="18 9" opacity=".35"/>
 
      {/* ── GARLAND STRING ── */}
      <path d={`M ${GARLAND[0][0]} ${GARLAND[0][1]} ` +
               GARLAND.slice(1).map(([x,y])=>`L ${x} ${y}`).join(" ")}
        fill="none" stroke="#2D5016" strokeWidth="2.5" opacity=".65"/>
 
      {/* ── MARIGOLD FLOWERS ── */}
      {GARLAND.map(([x,y],i)=>(
        <g key={i} transform={`translate(${x},${y})`}
           style={{animation:`glow ${1.4+(i%3)*.4}s ease-in-out infinite`}}>
          {[0,40,80,120,160,200,240,280,320].map((a,j)=>(
            <ellipse key={j} cx="0" cy="-7.5" rx="3.5" ry="6.5"
              transform={`rotate(${a})`}
              fill={j%2===0?"#E8760A":"#F0A500"} opacity=".95"/>
          ))}
          <circle cx="0" cy="0" r="5"   fill="#F8EA70"/>
          <circle cx="0" cy="0" r="2.5" fill="#C8960C"/>
        </g>
      ))}
 
      {/* ── HANGING BELLS ── */}
      {[255,380,505,600,695,820,945].map((x,i)=>{
        const t = (x-160)/880;
        const ay = 668 - 596*Math.sin(t*Math.PI);
        const dl = 46+Math.sin(i*1.15)*9;
        return (
          <g key={i} transform={`translate(${x},${ay})`}
             style={{animation:`swing ${2.1+i*.28}s ease-in-out infinite`, transformOrigin:"0 0"}}>
            <line x1="0" y1="0" x2="0" y2={dl}     stroke="#C8960C" strokeWidth="1.8" opacity=".8"/>
            <ellipse cx="0" cy={dl+10} rx="7.5" ry="10" fill="#C8960C"/>
            <ellipse cx="0" cy={dl+17} rx="5.5" ry="3.5" fill="#8B6914"/>
            <line x1="0" y1={dl+11} x2="0" y2={dl+20} stroke="#3D0A0A" strokeWidth="1.8"/>
          </g>
        );
      })}
 
      {/* ── KALASH (Sacred Pot) AT APEX ── */}
      <g transform="translate(600,72)" filter="url(#glow)">
        <rect x="-26" y="6" width="52" height="9" rx="2.5" fill="url(#gh)"/>
        <ellipse cx="0" cy="-14" rx="26" ry="24" fill="url(#gv)"/>
        <ellipse cx="0" cy="-14" rx="20" ry="17" fill="none" stroke="#F8EA70" strokeWidth="1.5" opacity=".45"/>
        <rect x="-10" y="-42" width="20" height="16" rx="6" fill="#C8960C"/>
        <rect x="-15" y="-44" width="30" height="6"  rx="3" fill="#F8EA70"/>
        <ellipse cx="0" cy="-57" rx="12" ry="14" fill="#6B4C10"/>
        <ellipse cx="0" cy="-52" rx="7.5" ry="8.5" fill="#3A2A05"/>
        {[-26,-13,0,13,26].map((ang,i)=>(
          <ellipse key={i} cx="0" cy="-64" rx="4.5" ry="16"
            transform={`rotate(${ang},0,-52)`} fill="#2D5016" opacity=".95"/>
        ))}
        <circle cx="0" cy="-22" r="34" fill="none" stroke="#F8EA70" strokeWidth="1.2"
          opacity=".28" style={{animation:"glow 2.5s ease-in-out infinite"}}/>
      </g>
 
      {/* ── OM at keystone ── */}
      <g transform="translate(600,168)">
        <circle cx="0" cy="0" r="34" fill="#7B1818" stroke="#C8960C" strokeWidth="2.5"/>
        <circle cx="0" cy="0" r="29" fill="#7B1818" stroke="#F8EA70" strokeWidth=".8" opacity=".45"/>
        <text x="0" y="12" textAnchor="middle" fontSize="36" fill="#F8EA70"
          fontFamily="serif" style={{animation:"glow 3s ease-in-out infinite"}}>ॐ</text>
      </g>
 
      {/* ── DIYA LAMPS on pillars ── */}
      {[380,540,700].map((y,i)=>(
        <g key={i}>
          <g transform={`translate(133,${y})`} style={{animation:"diyas 2.2s ease-in-out infinite"}}>
            <ellipse cx="0" cy="0"  rx="14" ry="6.5" fill="#C8960C"/>
            <ellipse cx="0" cy="-4" rx="5.5" ry="3.5" fill="#8B6914"/>
            <ellipse cx="0" cy="-12" rx="4" ry="10" fill="#FF8C00" opacity=".88" filter="url(#flamef)"
              style={{animation:`flame 1.1s ease-in-out infinite ${i*.35}s`}}/>
            <ellipse cx="0" cy="-17" rx="2.2" ry="6"  fill="#FFF060" opacity=".8"
              style={{animation:`flame 1.1s ease-in-out infinite ${i*.35+.1}s`}}/>
          </g>
          <g transform={`translate(1067,${y})`} style={{animation:"diyas 2.2s ease-in-out infinite"}}>
            <ellipse cx="0" cy="0"  rx="14" ry="6.5" fill="#C8960C"/>
            <ellipse cx="0" cy="-4" rx="5.5" ry="3.5" fill="#8B6914"/>
            <ellipse cx="0" cy="-12" rx="4" ry="10" fill="#FF8C00" opacity=".88" filter="url(#flamef)"
              style={{animation:`flame 1.1s ease-in-out infinite ${i*.35+.2}s`}}/>
            <ellipse cx="0" cy="-17" rx="2.2" ry="6"  fill="#FFF060" opacity=".8"
              style={{animation:`flame 1.1s ease-in-out infinite ${i*.35+.3}s`}}/>
          </g>
        </g>
      ))}
 
      {/* ── CORNER LOTUSES ── */}
      {[[80,62],[1120,62]].map(([cx,cy],i)=>(
        <g key={i} transform={`translate(${cx},${cy})`}>
          {[0,45,90,135,180,225,270,315].map((a,j)=>(
            <ellipse key={j} cx="0" cy="-24" rx="9.5" ry="18"
              transform={`rotate(${a})`} fill={j%2===0?"#C8960C":"#E8A020"} opacity=".72"/>
          ))}
          <circle cx="0" cy="0" r="14" fill="#F8EA70" opacity=".9"/>
          <circle cx="0" cy="0" r="7"  fill="#C8960C"/>
        </g>
      ))}
 
      {/* ── SIDE DECORATION STRIPS ── */}
      {[[-8,450,"left"],[-8,450,"right"]].map((_,i)=>{
        const sx = i===0 ? 155 : 1045;
        const dir = i===0 ? -1 : 1;
        return Array.from({length:6}).map((_,j)=>(
          <ellipse key={`s${i}${j}`}
            cx={sx} cy={220+j*90} rx={dir*8} ry="18"
            fill="#C8960C" opacity=".5"/>
        ));
      })}
    </svg>
  );
}
