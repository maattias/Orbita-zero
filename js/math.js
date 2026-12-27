window.OrbitMath = (() => {
  const {weapons}=window.OrbitConfig;
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const sinePath=(enemy,x)=>enemy.A*Math.sin(enemy.B*x+enemy.C)+enemy.D;
  function projectilePosition(p,t){
    if(p.type==='basic')return [p.x0,p.y0-900*t];
    if(p.type==='parabolic'){
      const distance=260,height=360,pval=distance*distance/(4*height),vx=420,orient=p.face,h=p.x0+orient*distance,k=p.y0-height,x=p.x0+orient*vx*t;
      return [x,k+(x-h)**2/(4*pval)];
    }
    const a=120,b=220,omega=3.4,orient=p.face,h=p.x0,k=p.y0-b,angle=Math.PI/2-orient*omega*t;
    return [h+a*Math.cos(angle),k+b*Math.sin(angle)];
  }
  const intersects=(a,b,r1,r2)=>Math.hypot(a.x-b.x,a.y-b.y)<=r1+r2;
  const damageFor=(type)=>weapons[type].damage;
  return {clamp,sinePath,projectilePosition,intersects,damageFor};
})();
