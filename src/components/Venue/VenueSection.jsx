import { useEffect, useRef, useState } from "react";
export default function VenueSection() {
 const [ready, setReady] = useState(false);
  const ref = useRef(null);
 
  useEffect(()=>{
    const obs = new IntersectionObserver(
      ([e])=>{ if(e.isIntersecting) setReady(true); },
      {threshold:.28}
    );
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);
 
  const EVENTS = [
    {label:"Wedding Ceremony",icon:"🕯️",
      lines:["Vasandham kalyana mahal","Karaikudi Road, Aranthangi – 614616"]},
    {label:"Auspicious Muhurtham",icon:"📅",
      lines:["Thursday, 09 June 2022","09:30 AM – 11:00 AM"]},
    {label:"Grand Reception",icon:"🌹",
      lines:["7:00 PM onwards","Celebrate with the newlyweds!"]},
  ];
 
  return (
    <section ref={ref} style={{
      background:"linear-gradient(180deg,#0A0200 0%,#070100 100%)",
      padding:"80px 24px 60px",
    }}>
      {/* Header */}
      <div style={{textAlign:"center",marginBottom:60}}>
        <p style={{fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:6,
          color:"#C8960C",textTransform:"uppercase",marginBottom:16}}>You are invited</p>
        <h2 style={{fontFamily:"'Cinzel Decorative',serif",
          fontSize:"clamp(26px,5vw,52px)",color:"#F8EA70"}}>The Celebration</h2>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",
          gap:14,marginTop:18}}>
          <div style={{width:65,height:1,background:"#C8960C50"}}/>
          <div style={{width:8,height:8,background:"#C8960C",borderRadius:"50%",
            transform:"rotate(45deg)"}}/>
          <div style={{width:65,height:1,background:"#C8960C50"}}/>
        </div>
      </div>
 
      <div className="venue-grid" style={{
        maxWidth:1120,margin:"0 auto",
        display:"grid",gridTemplateColumns:"1fr 1fr",gap:52,alignItems:"center",
      }}>
 
        {/* Details */}
        <div className="venue-l" style={{
          animation:ready?"fadeSlideL .8s ease both":"none"
        }}>
          {EVENTS.map((ev,i)=>(
            <div key={i} style={{
              marginBottom:24,padding:"22px 28px",
              background:"linear-gradient(135deg,#150500,#200A0A)",
              border:"1px solid #C8960C28",
              borderLeft:"3px solid #C8960C",
              animation:ready?`fadeSlideL .7s ease ${i*.18+.1}s both`:"none",
            }}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:9}}>
                <span style={{fontSize:22}}>{ev.icon}</span>
                <p style={{fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:3,
                  color:"#C8960C",textTransform:"uppercase"}}>{ev.label}</p>
              </div>
              {ev.lines.map((l,j)=>(
                <p key={j} style={{fontFamily:"'Cormorant Garamond',serif",
                  fontSize:18.5,color:"#FFF8EE",lineHeight:1.65,
                  fontStyle:j===1?"italic":"normal"}}>{l}</p>
              ))}
            </div>
          ))}
 
          <button
            onClick={()=>window.open("https://www.google.com/maps/place/Vasantham+Thirumana+Mahal/@10.1706806,78.9816027,17z/data=!3m1!4b1!4m6!3m5!1s0x3b006c84dcd484b5:0x40de13255aefe83b!8m2!3d10.1706753!4d78.9841776!16s%2Fg%2F12616nyt1?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D","_blank")}
            style={{
              display:"block",width:"100%",marginTop:8,
              fontFamily:"'Cinzel',serif",fontSize:12,letterSpacing:4,
              textTransform:"uppercase",color:"#0A0200",
              background:"linear-gradient(135deg,#F8EA70,#C8960C)",
              border:"none",padding:"15px 36px",cursor:"pointer",
              transition:"transform .25s ease, box-shadow .25s ease",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.transform="scale(1.04)";
              e.currentTarget.style.boxShadow="0 0 30px #C8960C60";
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.transform="scale(1)";
              e.currentTarget.style.boxShadow="none";
            }}
          >Get Directions →</button>
        </div>
 
        {/* Animated Map SVG */}
        <div className="venue-r" style={{
          border:"1px solid #C8960C28",
          background:"#070100",
          boxShadow:"0 0 50px #C8960C18",
          overflow:"hidden",
          animation:ready?"fadeSlideR .85s ease .25s both":"none",
        }}>
          <svg viewBox="0 0 420 330" xmlns="http://www.w3.org/2000/svg"
            style={{width:"100%",display:"block"}}>
            <defs>
              <filter id="pinglow">
                <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/>
                <feFlood floodColor="#C8960C" floodOpacity=".85" result="c"/>
                <feComposite in="c" in2="b" operator="in" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
 
            {/* Map bg */}
            <rect width="420" height="330" fill="#070100"/>
 
            {/* Grid */}
            {[0,60,120,180,240,300,360,420].map(x=>(
              <line key={x} x1={x} y1="0" x2={x} y2="330"
                stroke="#C8960C" strokeWidth="1" opacity=".09"/>
            ))}
            {[0,55,110,165,220,275,330].map(y=>(
              <line key={y} x1="0" y1={y} x2="420" y2={y}
                stroke="#C8960C" strokeWidth="1" opacity=".09"/>
            ))}
 
            {/* Main roads */}
            <rect x="0"   y="142" width="420" height="16" fill="#C8960C" opacity=".13" rx="1"/>
            <rect x="0"   y="205" width="420" height="10" fill="#C8960C" opacity=".09" rx="1"/>
            <rect x="0"   y="82"  width="420" height="8"  fill="#C8960C" opacity=".07" rx="1"/>
            <rect x="185" y="0"   width="16"  height="330" fill="#C8960C" opacity=".13" rx="1"/>
            <rect x="100" y="0"   width="9"   height="330" fill="#C8960C" opacity=".07" rx="1"/>
            <rect x="295" y="0"   width="9"   height="330" fill="#C8960C" opacity=".07" rx="1"/>
 
            {/* Road label */}
            <text x="210" y="137" fontSize="8" fill="#C8960C" opacity=".55"
              fontFamily="monospace" letterSpacing="1">RACE COURSE ROAD</text>
 
            {/* Route path */}
            <path d="M 55 290 L 55 150 L 193 150"
              fill="none" stroke="#E8760A" strokeWidth="3.5"
              strokeDasharray="800" strokeLinecap="round"
              style={ready ? {
                strokeDashoffset:0,
                animation:"drawPath 2.2s ease .6s both"
              } : {strokeDashoffset:800}}/>
            {ready && <>
              <circle cx="55" cy="290" r="6" fill="#E8760A" opacity=".75"/>
              <text x="65" y="295" fontSize="7.5" fill="#E8760A" opacity=".75"
                fontFamily="monospace">Start</text>
            </>}
 
            {/* Landmark blocks */}
            {[
              [228,158,65,44],[126,92,58,38],[300,210,72,48],[42,92,58,42]
            ].map(([x,y,w,h],i)=>(
              <rect key={i} x={x} y={y} width={w} height={h}
                fill="#120400" stroke="#C8960C18" strokeWidth="1" rx="1"/>
            ))}
 
            {/* Venue pin */}
            <g transform="translate(193,148)"
              style={{animation:ready?"mappin 2s ease-in-out infinite":""}}
              filter="url(#pinglow)">
              <path d="M 0 -36 C -16 -36 -16 -14 0 -14 C 16 -14 16 -36 0 -36 Z"
                fill="#C8960C"/>
              <line x1="0" y1="-14" x2="0" y2="2" stroke="#C8960C" strokeWidth="3.5"/>
              <circle cx="0" cy="-26" r="8" fill="#F8EA70"/>
              <text x="0" y="-22" textAnchor="middle" fontSize="9"
                fill="#7B1818" fontFamily="serif">ॐ</text>
              {[0,1].map(j=>(
                <circle key={j} cx="0" cy="2" r="9" fill="none"
                  stroke="#C8960C" strokeWidth="2" opacity=".7"
                  style={{
                    animation:`ripple 2.2s ease-out ${j*1.1}s infinite`,
                    transformOrigin:"0 2px"
                  }}/>
              ))}
            </g>
 
            {/* Venue label */}
            <rect x="133" y="155" width="140" height="30" rx="2"
              fill="#0D0300" stroke="#C8960C" strokeWidth="1.2"/>
            <text x="203" y="167" textAnchor="middle" fontSize="7.5"
              fill="#F8EA70" fontFamily="monospace" letterSpacing=".5">Vasandham Mahal</text>
            <text x="203" y="178" textAnchor="middle" fontSize="7.5"
              fill="#C8960C" fontFamily="monospace" letterSpacing=".5">Kalyana Mandapam</text>
 
            {/* Compass */}
            <g transform="translate(392,30)">
              <circle cx="0" cy="0" r="18" fill="#0A0200" stroke="#C8960C45" strokeWidth="1.2"/>
              <path d="M 0 -13 L 4.5 4.5 L 0 1 L -4.5 4.5 Z" fill="#C8960C"/>
              <path d="M 0  13 L 4.5 -4.5 L 0 -1 L -4.5 -4.5 Z" fill="#C8960C" opacity=".28"/>
              <text x="0" y="-16" textAnchor="middle" fontSize="7"
                fill="#C8960C" fontFamily="monospace">N</text>
            </g>
 
            {/* Scale */}
            <g transform="translate(22,316)">
              <line x1="0" y1="0" x2="44" y2="0" stroke="#C8960C55" strokeWidth="1.2"/>
              <line x1="0" y1="-4" x2="0"  y2="4" stroke="#C8960C55" strokeWidth="1.2"/>
              <line x1="44" y1="-4" x2="44" y2="4" stroke="#C8960C55" strokeWidth="1.2"/>
              <text x="22" y="-6" textAnchor="middle" fontSize="6.5"
                fill="#C8960C55" fontFamily="monospace">500 m</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}