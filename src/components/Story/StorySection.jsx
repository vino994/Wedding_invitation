const CHAPTERS = [
  {
    num: "01",
    date: "A Promise Before Time",
    title: "A Bond Written in Destiny",
    icon: "🌺",
    side: "left",
    body:
      "Long before their story began, a promise was made. On the day he was born, his mother turned to a close friend — a bond deeper than words — and said, “One day, your daughter will become my daughter-in-law.” It was a moment carried by faith, not knowing that destiny had already begun its quiet work.",
  },
  {
    num: "02",
    date: "Years Later",
    title: "When Eyes First Met",
    icon: "✨",
    side: "right",
    body:
      "Twenty years passed, and life unfolded in its own rhythm. Then one day, through a simple request, her photograph found its way to him — just another image, or so it seemed. But the moment he saw her, something changed. It wasn’t just admiration; it was a quiet certainty. Without meeting her, without speaking to her, his heart had already chosen.",
  },
  {
    num: "03",
    date: "The Journey",
    title: "Distance, Delays & Determination",
    icon: "🕊️",
    side: "left",
    body:
      "From Aranthangi to Madurai, two lives moved closer despite the miles between them. Families spoke, time tested them, and there were delays and struggles that could have changed everything. But love has its own patience. With every challenge, their bond only grew stronger, as if the promise made years ago refused to fade.",
  },
  {
    num: "04",
    date: "Before the Wedding",
    title: "Love Found Its Voice",
    icon: "💛",
    side: "right",
    body:
      "In the moments they met, something beautiful unfolded — conversations that felt endless, laughter that came effortlessly, and a comfort that felt like home. What began as a promise slowly transformed into love. Not sudden, not rushed — but steady, real, and deeply felt.",
  },
  {
    num: "05",
    date: "June 2022",
    title: "Two Souls, One Journey",
    icon: "🏡",
    side: "left",
    body:
      "With the blessings of their families, what was once a promise became reality. In June 2022, they were united in marriage — not just as husband and wife, but as two souls whose story had begun long before they even knew each other. A journey written by destiny, completed by love, and carried forward forever.",
  },
];
import { useEffect, useRef } from "react";
export default function StorySection() {
const ref = useRef(null);
  useEffect(()=>{
    const cards = ref.current?.querySelectorAll(".story-card");
    if(!cards) return;
    const obs = new IntersectionObserver(
      es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("in"); }),
      {threshold:.18}
    );
    cards.forEach(c=>obs.observe(c));
    return ()=>obs.disconnect();
  });
 
  return (
    <section ref={ref} style={{
      background:"linear-gradient(180deg,#0A0200 0%,#160800 45%,#0A0200 100%)",
      padding:"80px 24px 60px",
    }}>
      {/* Header */}
      <div style={{textAlign:"center",marginBottom:64}}>
        <p style={{fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:6,
          color:"#C8960C",textTransform:"uppercase",marginBottom:16}}>Our Journey</p>
        <h2 style={{fontFamily:"'Cinzel Decorative',serif",
          fontSize:"clamp(26px,5vw,52px)",color:"#F8EA70",
          textShadow:"0 0 30px #C8960C45"}}>A Love Story</h2>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",
          gap:14,marginTop:18}}>
          <div style={{width:65,height:1,background:"#C8960C50"}}/>
          <div style={{width:8,height:8,background:"#C8960C",borderRadius:"50%",
            transform:"rotate(45deg)"}}/>
          <div style={{width:65,height:1,background:"#C8960C50"}}/>
        </div>
      </div>
 
      {/* Timeline */}
      <div style={{maxWidth:920,margin:"0 auto",position:"relative"}}>
        {/* Vertical line */}
        <div className="timeline-line" style={{
          position:"absolute",left:"50%",top:0,bottom:0,
          width:2,
          background:"linear-gradient(to bottom,transparent,#C8960C45 8%,#C8960C45 92%,transparent)",
          transform:"translateX(-50%)",
        }}/>
 
        {CHAPTERS.map((ch,i)=>(
          <div key={i} className="story-card"
            style={{
              transitionDelay:`${i*.18}s`,
              display:"flex",
              flexDirection:ch.side==="left"?"row":"row-reverse",
              gap:36, marginBottom:68, alignItems:"flex-start",
            }}>
 
            {/* Card */}
            <div style={{flex:1}}>
              <div style={{
                background:"linear-gradient(135deg,#150500 0%,#220A0A 100%)",
                border:"1px solid #C8960C28",
                padding:"30px 34px",
                position:"relative",overflow:"hidden",
              }}>
                {/* Corner marks */}
                <div style={{position:"absolute",top:0,left:0,width:36,height:36,
                  borderTop:"2px solid #C8960C",borderLeft:"2px solid #C8960C"}}/>
                <div style={{position:"absolute",bottom:0,right:0,width:36,height:36,
                  borderBottom:"2px solid #C8960C",borderRight:"2px solid #C8960C"}}/>
                {/* Subtle inner glow */}
                <div style={{position:"absolute",inset:0,
                  background:"radial-gradient(ellipse at 50% 0%,#C8960C08 0%,transparent 70%)"}}/>
 
                <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
                  <span style={{fontSize:30}}>{ch.icon}</span>
                  <div>
                    <p style={{fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:3,
                      color:"#E8760A",textTransform:"uppercase"}}>{ch.num} · {ch.date}</p>
                    <h3 style={{fontFamily:"'Cinzel Decorative',serif",fontSize:17,
                      color:"#F8EA70",fontWeight:700,marginTop:2}}>{ch.title}</h3>
                  </div>
                </div>
                <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17.5,
                  lineHeight:1.85,color:"#FFF8EE",opacity:.84,fontStyle:"italic"}}>
                  {ch.body}
                </p>
              </div>
            </div>
 
            {/* Center dot */}
            <div className="story-spacer" style={{
              width:48,flexShrink:0,display:"flex",
              flexDirection:"column",alignItems:"center",paddingTop:22,
            }}>
              <div style={{
                width:20,height:20,borderRadius:"50%",
                background:"linear-gradient(135deg,#F8EA70,#C8960C)",
                border:"3px solid #0A0200",
                boxShadow:"0 0 18px #C8960C90",zIndex:1,
              }}/>
            </div>
 
            {/* Spacer for other side */}
            <div className="story-spacer" style={{flex:1}}/>
          </div>
        ))}
      </div>
    </section>
  );
}