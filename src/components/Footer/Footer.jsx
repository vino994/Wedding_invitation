
export default function Footer() {
   return (
    <footer style={{
      background:"linear-gradient(180deg,#070100 0%,#030000 100%)",
      borderTop:"1px solid #C8960C28",
      padding:"70px 24px 44px",
      textAlign:"center",
    }}>
      {/* Decorative top */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",
        gap:18,marginBottom:44}}>
        <div style={{flex:1,height:1,maxWidth:180,
          background:"linear-gradient(to right,transparent,#C8960C55)"}}/>
        <svg width="54" height="54" viewBox="0 0 54 54">
          {[0,45,90,135,180,225,270,315].map((a,i)=>(
            <ellipse key={i} cx="27" cy="9.5" rx="4.5" ry="9"
              transform={`rotate(${a},27,27)`}
              fill={i%2===0?"#C8960C":"#E8A020"} opacity=".78"/>
          ))}
          <circle cx="27" cy="27" r="10.5" fill="#F8EA70" opacity=".88"/>
          <text x="27" y="31" textAnchor="middle" fontSize="12"
            fill="#7B1818" fontFamily="serif">ॐ</text>
        </svg>
        <div style={{flex:1,height:1,maxWidth:180,
          background:"linear-gradient(to left,transparent,#C8960C55)"}}/>
      </div>
 
      {/* Saptapadi verse */}
      <div style={{maxWidth:620,margin:"0 auto 44px"}}>
        <p style={{
          fontFamily:"'Cormorant Garamond',serif",
          fontSize:"clamp(17px,2.8vw,24px)",
          fontStyle:"italic",color:"#FFF8EE",lineHeight:2.1,opacity:.84,marginBottom:14,
        }}>
          "Welcome" — With every step, we walk together.<br/>
          With every breath, we grow together.<br/>
          With every heartbeat, we belong to each other.
        </p>
        <p style={{fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:4,
          color:"#C8960C",textTransform:"uppercase"}}>
          The Seven Sacred Vows
        </p>
      </div>
 
      {/* Names */}
      <div style={{marginBottom:36}}>
        <p style={{
          fontFamily:"'Cinzel Decorative',serif",
          fontSize:"clamp(22px,4.5vw,42px)",
          color:"#F8EA70",
          textShadow:"0 0 25px #C8960C50",
          animation:"textGlow 4s ease-in-out infinite",
        }}>Vinoth Sanjeevi ♥ Sindhuja</p>
        <p style={{fontFamily:"'Cinzel',serif",fontSize:12,
          letterSpacing:5,color:"#C8960C80",
          textTransform:"uppercase",marginTop:10}}>
          09 · 06 · 2022
        </p>
      </div>
 
      {/* RSVP block */}
      <div style={{
        display:"inline-block",
        border:"1px solid #C8960C38",
        padding:"22px 44px",marginBottom:44,
      }}>
        <p style={{fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:4,
          color:"#C8960C",textTransform:"uppercase",marginBottom:10}}>
          RSVP &amp; Enquiries
        </p>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:19,color:"#FFF8EE"}}>
          +91 9380334317
        </p>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,
          color:"#E8A020",fontStyle:"italic",marginTop:4}}>
          Jstudio Wedding 
        </p>
      </div>
 
      {/* Bottom credit */}
      <div style={{borderTop:"1px solid #C8960C18",paddingTop:26}}>
        <p style={{fontFamily:"'Cormorant Garamond',serif",
          fontSize:14,color:"#C8960C45",letterSpacing:1}}>
          With gratitude & love · Families of VinothSanjeevi &amp; Sindhuja · Aranthangi 2022
        </p>
        {/* Decorative line of dots */}
        <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:16}}>
          {Array.from({length:7}).map((_,i)=>(
            <div key={i} style={{
              width:4,height:4,borderRadius:"50%",background:"#C8960C",
              opacity:.15+(i%4)*.15,
              transform:i===3?"scale(1.6)":"scale(1)",
            }}/>
          ))}
        </div>
      </div>
    </footer>
  );
}