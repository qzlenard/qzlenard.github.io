// Omega = R with the standard logistic law. U = F(omega) is uniform on (0,1).
// At time t, X_n(t) is the conditional mean of X(t) given floor(2^n U).
// Only n advances. The omega window, time mesh and camera are shared by all frames.
function martingaleModel(){
 const {PI,sin,cos,min,max,exp,log,floor}=Math;
 const cdf=w=>1/(1+exp(-w)),quantile=u=>log(u/(1-u));
 const modes=[[1.10,2,1],[.68,1,3],[-.40,3,2]];
 const field=(w,t)=>modes.reduce((s,[a,k,l])=>s+a*sin(k*PI*cdf(w))*sin(l*PI*t),0);
 const means=(n,j)=>{
  const N=2**n;
  return modes.map(([a,k])=>a*N*(cos(k*PI*j/N)-cos(k*PI*(j+1)/N))/(k*PI))
 };
 const evaluate=(h,t)=>h[0]*sin(PI*t)+h[1]*sin(3*PI*t)+h[2]*sin(2*PI*t);
 const value=(n,w,t)=>{
  if(n===Infinity)return field(w,t);
  const j=min(2**n-1,floor(cdf(w)*2**n));
  return evaluate(means(n,j),t)
 };
 function bands(n){
  const cells=[],N=2**n;
  for(let j=0;j<N;j++){
   // Full conditional mean even for the two clipped, unbounded tail cells.
   const a=max(-3,quantile(j/N)),b=min(3,quantile((j+1)/N));
   if(a<b)cells.push({a,b,h:means(n,j)})
  }
  return cells
 }
 return {cdf,field,means,evaluate,value,bands}
}
function martingalePlate(){
 const {sin,cos,min,max,floor}=Math,TAU=2*Math.PI;
 const model=martingaleModel(),{value}=model;
 const mesh=48;
 // Orthographic projection. The drawn window [-3,3] is not the support of P.
 const A=438,B=190,C=119,D=203,Z=107,x0=65,y0=375,base=560;
 const px=(w,t)=>x0+(w+3)*A/6+B*t;
 const py=(w,t,z=0)=>y0+(w+3)*C/6-D*t-Z*z;
 const plane=(w,t)=>base+(w+3)*C/6-D*t;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 // Only the camera projection is inverted here. Time t is not an animation clock.
 function sample(canvas){
  const p=martingalePlate.pointers.get(canvas);
  if(!p)return -.84;
  const x=p.x-x0,y=p.y-base,den=A*D+B*C;
  return max(-3,min(3,6*(D*x+B*y)/den-3))
 }
 const buffer=document.createElement('canvas');buffer.width=buffer.height=760;
 const ctx=buffer.getContext('2d');
 const first=document.createElement('canvas');first.width=first.height=760;
 let cached=null,replayKey=null;
 const scheme=dark=>{
  const ink=dark?'#d1d4df':'#343946',gold=dark?'#ffd582':'#b5741e';
  const pale=dark?[103,108,123]:[248,248,247],deep=dark?[35,38,49]:[55,60,73];
  const colors=Array.from({length:161},(_,i)=>'rgb('+pale.map((v,j)=>Math.round(v+(deep[j]-v)*i/160)).join(',')+')');
  return {ink,gold,colors,edge:dark?'#c6cad7':'#434958',paper:dark?'#23252c':'#f5f5f4'}
 };
 const palettes=[scheme(false),scheme(true)];
 const surface=document.createElement('canvas');surface.width=surface.height=760;
 const surfaceCtx=surface.getContext('2d');
 let meshKey=null;
 // Reuse one set of omega strips for every level. All dyadic boundaries of
 // levels 1..7 are present, so a refinement moves vertices without a grid jump.
 const mix=(a,b,s)=>a+s*(b-a);
 const cells=model.bands(7);
 const profile=(n,w)=>Float64Array.from({length:mesh+1},(_,j)=>value(n,w,j/mesh));
 const rows=cells.map(({a,b})=>{
  const mid=(a+b)*.5;
  const steps=Array.from({length:7},(_,i)=>profile(i+1,mid));
  return {x:px(a,0),y:py(a,0),dx:A*(b-a)/6,dy:C*(b-a)/6,
   steps,left:profile(Infinity,a),right:profile(Infinity,b)}
 });
 // Fractional progress is graphical interpolation. At every integer we
 // recover the exact conditional mean for every strip, including both tails.
 function paintSurface(g,n,s,dark,small){
  const {colors,edge}=palettes[+dark];
  const m=mesh,ex=B/m,ey=-D/m;
  const l=new Float64Array(m+1),r=new Float64Array(m+1),back=new Float64Array(m+1);
  const stroke=(w,a)=>{g.lineWidth=w;g.globalAlpha=a;g.stroke()};
  g.lineCap=g.lineJoin='round';g.strokeStyle=edge;
  for(let i=rows.length-1;i>=0;i--){
   const {x,y,dx,dy,steps,left,right}=rows[i];
   const h=steps[n-1],targetL=steps[n]||left,targetR=steps[n]||right;
   for(let j=0;j<=m;j++){
    l[j]=y+ey*j-Z*mix(h[j],targetL[j],s);
    r[j]=y+ey*j+dy-Z*mix(h[j],targetR[j],s)
   }
   // Paint from the back edge towards the viewer. Subdivide in t to
   // preserve occlusion on curved strips. All time samples stay fixed.
   for(let end=m;end>0;end-=8){
    const start=end-8;
    if(i<rows.length-1&&Math.abs(r[end-4]-back[end-4])>.001){
     g.beginPath();
     for(let j=end;j>=start;j--)g.lineTo(x+dx+j*ex,r[j]);
     for(let j=start;j<=end;j++)g.lineTo(x+dx+j*ex,back[j]);
     g.closePath();g.globalAlpha=1;g.fillStyle=colors[94];g.fill();
     g.beginPath();
     for(let j=start;j<end;j+=2){g.moveTo(x+dx+j*ex,r[j]);g.lineTo(x+dx+j*ex,back[j])}
     stroke(.95,.55)
    }
    const j0=end-4,tone=42-(y+ey*j0-l[j0])*.17-26*Math.tanh((l[end]-l[start])*.013);
    g.beginPath();
    for(let j=end;j>=start;j--)g.lineTo(x+dx+j*ex,r[j]);
    for(let j=start;j<=end;j++)g.lineTo(x+j*ex,l[j]);
    g.closePath();g.globalAlpha=1;g.fillStyle=colors[max(0,min(160,Math.round(tone)))];g.fill();
    g.beginPath();
    for(let j=start;j<=end;j++)g.lineTo(x+j*ex,l[j]);
    stroke(dx<3.7?.98:1.38,dx<3.7?.68:.85);
    g.beginPath();
    for(let j=start;j<end;j+=small?2:1){
     g.moveTo(x+j*ex,l[j]);g.lineTo(x+dx+j*ex,r[j])
    }
    stroke(1.25,.68)
   }
   back.set(l)
  }
 }
 function draw(g,n,s,w,dark,small){
  const next=n<7?n+1:Infinity;
  const path=t=>mix(value(n,w,t),value(next,w,t),s);
  const shown=n;
  const {ink,gold,paper}=palettes[+dark];
  const stroke=(color,width,alpha=1)=>{g.strokeStyle=color;g.globalAlpha=alpha;g.lineWidth=width;g.stroke()};
  const dot=(x,y,r,col,op=1)=>{g.globalAlpha=op;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
  const line=(x,y,u,v)=>{g.moveTo(x,y);g.lineTo(u,v)};
  const label=(s,x,y,size,italic=true,align='center',col=ink,opacity=1)=>{
   g.font=(italic?'italic ':'')+size+'px Georgia, "Times New Roman", serif';
   g.textAlign=align;g.textBaseline='middle';g.globalAlpha=opacity;g.fillStyle=col;g.fillText(s,x,y)
  };
  const arrow=(x,y,u,v)=>{
   const a=Math.atan2(v-y,u-x);g.beginPath();line(x,y,u,v);
   for(const s of [-1,1])line(u,v,u-12*cos(a+s*.36),v-12*sin(a+s*.36));
   stroke(ink,2.05,.86)
  };
  g.save();g.lineCap=g.lineJoin='round';
  // The domain grid remains fixed while the information gets finer.
  for(let i=0;i<=24;i++){
   const a=i/24,u=6*a-3;
   g.beginPath();
   line(px(u,0),plane(u,0),px(u,1),plane(u,1));
   line(px(-3,a),plane(-3,a),px(3,a),plane(3,a));
   stroke(ink,i%4===0?1.4:.8,i%4===0?.36:.13)
  }
  for(const u of [-3,3])for(const t of [0,1]){
   g.beginPath();line(px(u,t),py(u,t),px(u,t),plane(u,t));
   g.setLineDash([2,6]);stroke(ink,1.4,.59);g.setLineDash([])
  }
  g.beginPath();line(px(3,1),plane(3,1),px(-3,1),plane(-3,1));
  line(px(3,1),plane(3,1),px(3,0),plane(3,0));stroke(ink,1.6,.6);
  g.beginPath();line(px(w,0),plane(w,0),px(w,1),plane(w,1));stroke(gold,2.65,.9);
  for(const v of [0,1])dot(px(w,v),plane(w,v),4.2,gold);
  const surfaceKey=[n,s,dark,small].join('/');
  if(surfaceKey!==meshKey){
   surfaceCtx.clearRect(0,0,760,760);
   paintSurface(surfaceCtx,n,s,dark,small);
   meshKey=surfaceKey
  }
  g.globalAlpha=1;g.drawImage(surface,0,0);
  // The gold line follows the *same* sample point from t=0 to 1.
  g.beginPath();
  for(let i=0;i<=128;i++){
   const t=i/128,x=px(w,t),y=py(w,t,path(t));
   if(i===0)g.moveTo(x,y);else g.lineTo(x,y)
  }
  stroke(paper,6.8,.9);stroke(gold,3.7,1);
  for(const t of [0,.25,.5,.75,1]){
   const x=px(w,t),y=py(w,t,path(t));
   dot(x,y,4.8,gold);dot(x,y,2.1,paper)
  }
  g.beginPath();line(px(w,0),py(w,0),px(w,0),plane(w,0));g.setLineDash([4,6]);stroke(gold,1.8,.95);g.setLineDash([]);
  arrow(x0,base,px(3,0)+39,plane(3,0)+39*C/A);
  arrow(px(3,0),plane(3,0),px(3,1)+20,plane(3,1)-20*D/B);
  arrow(x0,base,x0,107);
  label('ω',px(3,0)+62,plane(3,0)+19,small?46:36);
  label('t',px(3,1)+43,plane(3,1)-25,small?46:36);
  label('X',x0-10,76,small?48:39);
  const q=min(1,max(0,(s-.35)/.30));
  if(q<1)label(String(shown),x0+15,85-6*q,small?34:26,false,'center',gold,1-q);
  if(q>0)label(next===Infinity?'∞':String(next),x0+15,85+6*(1-q),small?34:26,false,'center',gold,q);
  label('(t, ω)',x0+32,76,small?40:31,true,'left');
  for(let q=-3;q<=3;q++){
   const x=px(q,0),y=plane(q,0);
   g.beginPath();line(x,y,x-6,y+7);stroke(ink,1.75);
   if(!small&&(q%3===0))label(String(q).replace('-','−'),x-10,y+25,22,false)
  }
  for(let i=1;i<=4;i++){
   const x=px(3,i/4),y=plane(3,i/4);
   g.beginPath();line(x,y,x+6,y+5);stroke(ink,1.75);
   if(i===4&&!small)label('1',x+18,y+10,22,false)
  }
  g.restore()
 }
 // Local progress never advances the process-time coordinate t.
 return function(g,seconds){
  const phase=motion.matches?10:seconds%11.8;
  const u=min(7,phase/1.35);
  const n=min(7,1+floor(u)),frac=u-(n-1);
  const s=frac*frac*(3-2*frac);
  const small=(g.canvas.clientWidth||(matchMedia('(max-width:860px)').matches?190:420))<240,dark=document.documentElement.hasAttribute('data-night');
  const w=sample(g.canvas);
  const key=[n,s,w,dark,small].join('/');
  if(key!==cached){
   ctx.clearRect(0,0,760,760);
   draw(ctx,n,s,w,dark,small);cached=key
  }
  // Dissolve the last plate into a fresh run without running n backwards.
  if(phase<=11){g.drawImage(buffer,0,0,760,760);return}
  const firstKey=[w,dark,small].join("/");
  if(replayKey!==firstKey){
   const start=first.getContext("2d");start.clearRect(0,0,760,760);
   draw(start,1,0,w,dark,small);replayKey=firstKey
  }
  const r=(phase-11)/.8,alpha=r*r*(3-2*r);
  g.save();g.globalAlpha=1-alpha;g.drawImage(buffer,0,0,760,760);
  g.globalCompositeOperation="lighter";g.globalAlpha=alpha;g.drawImage(first,0,0,760,760);g.restore()
 }
}
// Pick an omega on the domain plane without moving the camera or changing t.
martingalePlate.pointers=new WeakMap();
for(const canvas of document.querySelectorAll('#plate, #plot')){
 const refresh=()=>{
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(canvas.id==='plate'&&canvas.dataset.illustration==='martingale')plateFrame();
  if(canvas.id==='plot')canvas.dispatchEvent(new Event('samplechange'))
 };
 canvas.addEventListener('pointermove',e=>{
  if(canvas.id==='plate'&&canvas.dataset.illustration!=='martingale')return;
  if(e.pointerType==='touch')return;
  const r=canvas.getBoundingClientRect(),side=Math.min(r.width,r.height);
  if(!side)return;
  const x=380+760*(e.clientX-r.left-r.width/2)/side;
  const y=380+760*(e.clientY-r.top-r.height/2)/side;
  if(y<340||y>712)return;
  martingalePlate.pointers.set(canvas,{x,y});refresh()
 });
 const leave=()=>{if(martingalePlate.pointers.delete(canvas))refresh()};
 canvas.addEventListener('pointerleave',leave);
 canvas.addEventListener('pointercancel',leave)
}
