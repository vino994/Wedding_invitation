import React from 'react'
import { motion } from "framer-motion";

export default function TempleBackground({progress}) {
const t  = Math.min(Math.max(progress, 0), 1);
  const lerp = (a,b,v)=>Math.round(a+(b-a)*v);
 
  const sr = lerp(10,  175, t), sg = lerp(3,  55, t), sb = lerp(0, 18, t);
  const er = lerp(28,  230, t), eg = lerp(8, 110, t), eb = lerp(3, 28, t);
 
  const templeOp  = Math.max(0, (t-.12)/.88);
  const starOp    = Math.max(0, 1-t*3.5);
  const glowOp    = Math.max(0, (t-.3)/.7);
 
  return (
    <div style={{
      position:"absolute", inset:0,
      background:`linear-gradient(180deg, rgb(${sr},${sg},${sb}) 0%, rgb(${er},${eg},${eb}) 100%)`,
    }}>
      {/* Stars */}
      <svg width="100%" height="100%"
        style={{position:"absolute",inset:0,opacity:starOp,pointerEvents:"none"}}>
        {Array.from({length:70}).map((_,i)=>(
          <circle key={i}
            cx={`${(i*1619+200)%100}%`}
            cy={`${(i*983)%65}%`}
            r={.5+(i%4)*.45}
            fill="#FFF8EE"
            style={{animation:`starTwinkle ${1+(i%5)*.6}s ease-in-out infinite ${(i%4)*.5}s`}}/>
        ))}
      </svg>
 
      {/* Temple Scene */}
      <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice"
        style={{
          position:"absolute",inset:0,width:"100%",height:"100%",
          opacity:templeOp,
          transform:`scale(${1+(1-t)*.06})`,
          transition:"none",
        }}>
        {/* Sunset horizon glow */}
        <ellipse cx="600" cy="710" rx="520" ry="130" fill="#E8760A" opacity={glowOp*.55}/>
        <ellipse cx="600" cy="730" rx="360" ry="85"  fill="#FFD060" opacity={glowOp*.32}/>
        <ellipse cx="600" cy="760" rx="220" ry="60"  fill="#FFF8A0" opacity={glowOp*.18}/>
 
        {/* Ground */}
        <rect x="0" y="758" width="1200" height="142" fill="#120500" opacity=".92"/>
        <rect x="0" y="753" width="1200" height="8"   fill="#C8960C" opacity=".38"/>
 
        {/* ── LEFT GOPURAM ── */}
        <g>
          <rect x="40" y="220" width="175" height="540" fill="#2D0A02" opacity=".97"/>
          {[0,1,2,3,4,5,6,7,8].map(lv=>{
            const w=175-lv*14, h=42, y=220-lv*h, x=40+lv*7;
            return (
              <g key={lv}>
                <rect x={x} y={y} width={w} height={h} fill={lv%2===0?"#3D0A0A":"#2D0A02"} opacity=".97"/>
                <rect x={x} y={y} width={w} height="5" fill="#C8960C" opacity=".55"/>
                {lv>2 && [x+w*.26,x+w*.74].map((kx,ki)=>(
                  <g key={ki}>
                    <rect x={kx-8} y={y-12} width="16" height="15" fill="#6B1010" opacity=".8"/>
                    <path d={`M ${kx-11} ${y-12} L ${kx} ${y-24} L ${kx+11} ${y-12}`}
                      fill="#C8960C" opacity=".65"/>
                  </g>
                ))}
              </g>
            );
          })}
          <ellipse cx="127" cy="162" rx="15" ry="18" fill="#C8960C"/>
          <ellipse cx="127" cy="143" rx="9"  ry="7"  fill="#C8960C"/>
          <circle  cx="127" cy="136" r="7"            fill="#F8EA70"/>
          {[-18,0,18].map((dx,i)=>(
            <line key={i} x1={127+dx} y1="148" x2={127+dx} y2="220"
              stroke="#C8960C" strokeWidth="1.5" opacity=".3"/>
          ))}
        </g>
 
        {/* ── RIGHT GOPURAM ── */}
        <g>
          <rect x="985" y="220" width="175" height="540" fill="#2D0A02" opacity=".97"/>
          {[0,1,2,3,4,5,6,7,8].map(lv=>{
            const w=175-lv*14, h=42, y=220-lv*h, x=985+lv*7;
            return (
              <g key={lv}>
                <rect x={x} y={y} width={w} height={h} fill={lv%2===0?"#3D0A0A":"#2D0A02"} opacity=".97"/>
                <rect x={x} y={y} width={w} height="5" fill="#C8960C" opacity=".55"/>
                {lv>2 && [x+w*.26,x+w*.74].map((kx,ki)=>(
                  <g key={ki}>
                    <rect x={kx-8} y={y-12} width="16" height="15" fill="#6B1010" opacity=".8"/>
                    <path d={`M ${kx-11} ${y-12} L ${kx} ${y-24} L ${kx+11} ${y-12}`}
                      fill="#C8960C" opacity=".65"/>
                  </g>
                ))}
              </g>
            );
          })}
          <ellipse cx="1073" cy="162" rx="15" ry="18" fill="#C8960C"/>
          <ellipse cx="1073" cy="143" rx="9"  ry="7"  fill="#C8960C"/>
          <circle  cx="1073" cy="136" r="7"            fill="#F8EA70"/>
        </g>
 
        {/* ── MANDAP (Wedding Pavilion) ── */}
        {[330,408,490,710,792,870].map((x,i)=>(
          <rect key={i} x={x-9} y="452" width="18" height="310" fill="#5A0F0F" opacity=".95"/>
        ))}
        <rect x="318" y="440" width="564" height="22" fill="#C8960C" opacity=".88"/>
        <path d="M 318 440 Q 450 528 600 486 Q 750 444 882 440"
          fill="none" stroke="#7B1818" strokeWidth="38" opacity=".72"/>
        <path d="M 318 440 Q 450 514 600 472 Q 750 430 882 440"
          fill="none" stroke="#C8960C" strokeWidth="7" opacity=".55"/>
        <path d="M 330 440 Q 445 500 600 462 Q 755 424 870 440"
          fill="none" stroke="#F8EA70" strokeWidth="2" strokeDasharray="12 6" opacity=".4"/>
 
        {/* Mandap hanging flower strings */}
        {[380,440,500,600,700,760,820].map((x,i)=>(
          <g key={i}>
            <line x1={x} y1="440" x2={x-5} y2="510" stroke="#2D5016" strokeWidth="1.5" opacity=".6"/>
            {[460,480,500].map((fy,j)=>(
              <ellipse key={j} cx={x-5+(j*2)} cy={fy} rx="4" ry="3"
                fill={["#E8760A","#F0A500","#FFD060"][j]} opacity=".8"/>
            ))}
          </g>
        ))}
 
        {/* Sacred fire Agni */}
        <ellipse cx="600" cy="710" rx="32" ry="11" fill="#FF8C00" opacity=".82"/>
        <ellipse cx="600" cy="700" rx="22" ry="17" fill="#FF4500" opacity=".88"
          style={{animation:"flame 1s ease-in-out infinite"}}/>
        <ellipse cx="600" cy="688" rx="14" ry="22" fill="#FFD060" opacity=".8"
          style={{animation:"flame 1s ease-in-out infinite .1s"}}/>
        <ellipse cx="600" cy="678" rx="8"  ry="15" fill="#FFF" opacity=".7"
          style={{animation:"flame .8s ease-in-out infinite .2s"}}/>
 
        {/* Flower petals on ground */}
        {[350,390,430,470,510,690,730,770,810,850].map((x,i)=>(
          <ellipse key={i} cx={x} cy={726+(i%3)*7} rx="9" ry="4.5"
            fill={i%2===0?"#E8760A":"#FFB040"} opacity=".58"
            transform={`rotate(${i*25},${x},730)`}/>
        ))}
 
        {/* Rangoli */}
        <g transform="translate(600,766)">
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>(
            <g key={i} transform={`rotate(${a})`}>
              <ellipse cx="0" cy="-52" rx="8.5" ry="22"
                fill={["#E8760A","#C8960C","#7B1818","#F8EA70"][i%4]} opacity=".68"/>
              <circle  cx="0" cy="-72" r="5.5"
                fill={["#F8EA70","#E8760A","#C8960C","#7B1818"][i%4]} opacity=".78"/>
            </g>
          ))}
          <circle cx="0" cy="0" r="26" fill="#C8960C" opacity=".58"/>
          <circle cx="0" cy="0" r="16" fill="#F8EA70" opacity=".68"/>
          <circle cx="0" cy="0" r="7"  fill="#E8760A" opacity=".88"/>
        </g>
 
        {/* Floating diyas */}
        {[175,255,335,865,945,1025].map((x,i)=>(
          <g key={i} transform={`translate(${x},766)`}>
            <ellipse cx="0" cy="0" rx="15" ry="5.5" fill="#C8960C" opacity=".7"/>
            <ellipse cx="0" cy="-6" rx="4.5" ry="11" fill="#FF8C00" opacity=".82"
              style={{animation:`flame 1.5s ease-in-out infinite ${i*.3}s`}}/>
          </g>
        ))}
      </svg>
    </div>
  );
}
