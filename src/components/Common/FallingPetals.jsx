export default function FallingPetals() {
 

  const petals = Array.from({length:18}).map((_,i)=>({
    id:i,
    left:`${(i*1619+80)%100}%`,
    delay:`${(i*.65)%9}s`,
    dur:`${6+(i%5)*.8}s`,
    size:7+(i%4)*4,
    color:["#E8760A","#FFB040","#C8960C","#E83060","#FF7090","#F8EA70"][i%6],
    rot:i*41,
  }));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:1,overflow:"hidden"}}>
      {petals.map(p=>(
        <div key={p.id} style={{
          position:"absolute", left:p.left, top:"-20px",
          width:p.size, height:p.size,
          borderRadius:"50% 0 50% 50%",
          background:p.color, opacity:.72,
          transform:`rotate(${p.rot}deg)`,
          animation:`petalFall ${p.dur} linear ${p.delay} infinite`,
        }}/>
      ))}
    </div>
  );
}