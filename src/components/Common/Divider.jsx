export default function Divider() {
  return (
    <div style={{
      display:"flex",alignItems:"center",justifyContent:"center",
      gap:18,padding:"36px 24px",
    }}>
      <div style={{flex:1,height:1,maxWidth:220,
        background:"linear-gradient(to right,transparent,#C8960C45)"}}/>
      <svg width="52" height="52" viewBox="0 0 52 52">
        {[0,45,90,135,180,225,270,315].map((a,i)=>(
          <ellipse key={i} cx="26" cy="9" rx="4" ry="8.5"
            transform={`rotate(${a},26,26)`}
            fill={i%2===0?"#C8960C":"#E8A020"} opacity=".75"/>
        ))}
        <circle cx="26" cy="26" r="9.5" fill="#F8EA70" opacity=".88"/>
        <text x="26" y="30" textAnchor="middle" fontSize="11"
          fill="#7B1818" fontFamily="serif">ॐ</text>
      </svg>
      <div style={{flex:1,height:1,maxWidth:220,
        background:"linear-gradient(to left,transparent,#C8960C45)"}}/>
    </div>
  );
}