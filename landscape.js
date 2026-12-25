'use strict';
const art=$('#art'), ctx=art.getContext('2d');

let night=false;
const reader=$('#reader'),isProfile=!reader;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const cursor={x:0,y:0,tx:0,ty:0};
function paintColor(c){return 'rgb('+c.join(',')+')'}
function blend(a,b,k){return a.map((v,j)=>Math.round(mix(v,b[j],sat(k))))}
let colors=[],accent,ink,light,dark;
function palette(){
 const stops=night?[[21,84,65],[37,142,105],[113,212,146],[207,232,154]]:[[3,48,37],[4,98,70],[73,145,93],[190,196,106]];
 colors=Array.from({length:128},(_,i)=>{const z=i*2.999/127,j=floor(z);return paintColor(blend(stops[j],stops[j+1],z-j))});
 accent=night?'#f7d084':'#af8037';ink=night?'#abc7a6':'#245a43';light=night?'#e6ffc8':'#f0f4c4';dark=night?'#031f1a':'#05382a'
}
const green=v=>colors[Math.round(sat(v)*127)];
function dot(c,x,y,r,color,a){if(a<=0||r<=0)return;c.globalAlpha=sat(a);c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function segment(c,x,y,u,v,w,color,a){c.globalAlpha=sat(a);c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function layer(w=760,h=546){const b=document.createElement('canvas');b.width=Math.ceil(w*px);b.height=Math.ceil(h*px);const c=b.getContext('2d');c.scale(px,px);c.lineCap=c.lineJoin='round';return c}
function stamp(c,l){c.globalAlpha=1;c.drawImage(l.canvas,0,0,760,546)}
function frame(c,x,y,rx,ry,rot,angle=.5){
 c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle=ink;c.lineWidth=.65;c.globalAlpha=night?.32:.24;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.stroke();
 for(let i=0;i<96;i++){
  let u=i*TAU/96, h=i%12?i%4?1.9:4:8;
  segment(c,(rx+2)*cos(u),(ry+2)*sin(u),(rx+h+2)*cos(u),(ry+h+2)*sin(u),i%12?.65:1,ink,i%12?.23:.44)
 }
 dot(c,rx*cos(angle),ry*sin(angle),3.1,accent,.94);dot(c,-rx*cos(angle),-ry*sin(angle),1.85,ink,.77);c.restore()
}
function dust(r,n,fn){
 const a=Array.from({length:n},(_,i)=>{let [x,y]=fn(r,i);return [x,y,.3+pow(r(),3)*1.7,r()<.17?accent:green(r()*.82),r()*TAU,.2+r()*.53]});
 return(c,t,p)=>{for(let [x,y,s,col,f,k] of a){let q=t*.53+f;dot(c,x+7*cos(q),y+5*sin(q*1.2),s*(.86+.14*sin(f+t)),col,p*k*(.77+.23*cos(q*1.9)))}}
}

// A small diagram on the first sample's inside page, with recursively divided angles.
function specimen(r){
 const m=layer(),X=370,Y=340;
 function point(u,d){
  const a=(u-.5)*2.63+.14;
  const l=d*(190+8*sin(PI*5*u)+3*cos(53*u)-36*exp(-((u-.49)**2)/.0018));
  return [X+l*sin(a),Y-l*cos(a)]
 }
 function vein(lo,hi,from,depth){
  const u=(lo+hi)*.5,at=point(u,1-.82**(depth+1));
  if(depth===8)at.splice(0,2,...point(u,1));
  segment(m,...from,...at,depth<3?2.5:1.12,green(.14+r()*.48),.87);
  if(depth===8)return;
  const split=mix(lo,hi,.40+r()*.2);
  vein(lo,split,at,depth+1);vein(split,hi,at,depth+1)
 }
 m.strokeStyle=accent;m.lineWidth=2.6;m.beginPath();m.moveTo(299,419);m.quadraticCurveTo(355,400,X,Y);m.stroke();
 for(let i=0;i<8;i++)vein(i/8,(i+1)/8,[X,Y],0);
 return(c,t)=>{c.save();c.translate(X,Y);c.rotate(sin(t*.62)*.021);c.translate(-X,-Y);stamp(c,m);c.restore()}
}
function bridge(r){
 const M=138,N=isProfile?185:265, phase=r()*6.28, paths=[];
 // Discrete Brownian bridges, smoothed with a local kernel for display.
 for(let i=0;i<N;i++){
  const vals=[0];for(let j=1;j<=M;j++)vals.push(vals[j-1]+normal(r)/sqrt(M));
  const b=vals.map((v,j)=>v-j/M*vals[M]);
  const q=b.map((v,j)=>{let m=0,w=0;for(let k=max(j-5,0);k<=min(j+5,M);k++){const d=exp(-((k-j)**2)/12);w+=d;m+=b[k]*d}return j===0||j===M?0:m/w});
  paths.push({b:q,v:i/(N-1),noise:normal(r),p:r()*TAU,m:r(),gold:i%34===0});
 }
 const fitY=y=>y<94?94-75*Math.tanh((94-y)/75):y>442?442+85*Math.tanh((y-442)/85):y;
 const f=layer();
 f.save();f.translate(386,274);f.rotate(-.315);
 f.setLineDash([2,6]);segment(f,-350,0,350,0,.76,ink,.44);
 for(let i=1;i<=9;i++){let x=(i-5)*66;segment(f,x,-142,x,142,.65,ink,.2);dot(f,x,0,1.25,ink,.5)}f.restore();
 const stray=dust(r,110, r=>{let u=r();return [64+647*u,365-201*u+(normal(r)*104-64*sin(u*TAU))*sin(u*PI)]});
 return(c,t)=>{
  const end=ease(t/3.85),tm=t*.32+phase;
  c.save();c.globalAlpha=ease(t/1.1);c.drawImage(f.canvas,0,0,760,546);c.restore();
  const spine=[],scale=[],height=[];
  for(let j=0;j<=M;j++){
   let u=j/M,e=sin(u*PI),v=TAU*u;
   spine.push([59+654*u+34*e*sin(v+tm*.76)+cursor.x*19*e,379-210*u-e*(109*sin(v+.22*sin(tm)+.28)+32*cos(2*v-tm*.7)+cursor.y*64)]);
   scale.push(e*(108+42*sin(v-.61*tm)));
   height.push([cos(v*1.09+tm),sin(v*1.34+tm),sin(v*1.49-.8*tm)])
  }
  for(let i=0;i<N;i++){
   let p=paths[i],s=TAU*p.v,co=cos(s),si=sin(s),hi=sin(2*s+tm*.63);
   let n=floor(M*sat(end*1.27-p.m*.27*(1-end)));
   if(n<1)continue;
   let x,y;c.beginPath();
   for(let j=0;j<=n;j++){
    let h=height[j],a=scale[j],b=spine[j];
    x=b[0]+a*(co*h[0]*.29+si*.17)+p.b[j]*6;
    y=b[1]+a*(co*h[1]+.57*si*h[0]+.45*hi*h[2])+p.b[j]*(22+9*si)+a*p.noise*.025;y=fitY(y);
    if(!j)c.moveTo(x,y);else c.lineTo(x,y);
   }
   c.lineWidth=p.gold?1.07:.57+p.m*.45;c.strokeStyle=p.gold?accent:green(.07+.71*p.v+.07*sin(3*s+tm));
   c.globalAlpha=p.gold?.87:night?.26+p.m*.26:.2+p.m*.3;c.stroke();
   if(end<1||i%3===0){
    let u=(p.m+t*(.046+.03*p.m))%1;
    if(end===1){
     const j=floor(u*M),a=scale[j],b=spine[j],h=height[j];
     x=b[0]+a*(co*h[0]*.29+si*.17)+p.b[j]*6;
     y=b[1]+a*(co*h[1]+.57*si*h[0]+.45*hi*h[2])+p.b[j]*(22+9*si)+a*p.noise*.025;y=fitY(y);
    }
    dot(c,x,y,.9+p.m*1.23,i%7===0?accent:green(.56),.87)
   }
  }
  stray(c,t,end*.85);
  for(let i=0;i<2;i++){
   const [x,y]=spine[i*M];
   c.beginPath();c.arc(x,y,10+1.75*cos(t*1.27),0,TAU);c.lineWidth=.8;c.strokeStyle=ink;c.globalAlpha=.5;c.stroke();
   dot(c,x,y,4.4,ink,1);dot(c,x,y,2,light,.95);
   c.textAlign='center';c.font='italic 16px Georgia';c.fillStyle=ink;c.globalAlpha=.79;c.fillText(i?'B(1)':'B(0)',x,y+35)
  }
 }
}

function lorenz(r){
 const origin=[r()*6+1,3+r(),r()*8+16];
 const F=([x,y,z])=>[10*(y-x),x*(28-z)-y,x*y-8*z/3];
 function step(p){const h=.0065,add=(q,l)=>p.map((x,i)=>x+q[i]*l),a=F(p),b=F(add(a,h/2)),c=F(add(b,h/2)),d=F(add(c,h));return p.map((x,i)=>x+h*(a[i]+2*b[i]+2*c[i]+d[i])/6)}
 const P=[],n=18900;let pt=origin;
 for(let i=0;i<n+1300;i++){pt=step(pt);if(i>=1300)P.push(pt)}
 const sky=dust(r,176,r=>{let p=P[floor(r()*n)];return[381+p[0]*16+23*normal(r),273-(p[2]-25)*10+23*normal(r)]});
 const strokes=P.map((p,i)=>[.36+.38*(.5+.5*sin(i*.004))+.14*sin(i*.0009),r()]);
 const track=layer();frame(track,382,273,326,207,-.18,-1.8);
 return(c,t)=>{
  const angle=.20*sin(.39*t)+.4*cursor.x,ca=cos(angle),sa=sin(angle),e=ease(t/5.6);
  c.save();c.globalAlpha=ease(t/2)*.88;c.drawImage(track.canvas,0,0,760,546);c.restore();
  sky(c,t,e);
  c.save();c.translate(380,267);c.rotate(-.14+sin(t*.28)*.045+cursor.y*.12);
  const count=max(1,floor(e*(n-1))),X=new Float32Array(count+1),Y=new Float32Array(count+1);
  for(let j=0;j<=count;j++){
    let p=P[j];X[j]=(p[0]*ca+(p[1]-p[0])*sa)*16.7;Y[j]=-(p[2]-25.6)*9.53+p[1]*(sin(t*.27)*.53+cursor.y*.99)
  }
  for(let i=0;i<count;i+=20){
   const k=min(i+20,count);c.beginPath();c.moveTo(X[i],Y[i]);
   for(let j=i+1;j<=k;j++)c.lineTo(X[j],Y[j]);
   c.globalAlpha=.26+.12*strokes[i][1]+.23*(1-e);c.strokeStyle=green(.04+.62*strokes[i][0]+.013*P[i][1]);c.lineWidth=.72+.31*strokes[i][1];c.stroke()
  }
  for(let k=0;k<36;k++){
   const z=floor((k*521.31+t*94)%n);
   if(z>=count)continue;
   const color=k%5===0?accent:green(.36+.47*strokes[z][1]);
   c.globalAlpha=.86;c.strokeStyle=color;c.lineWidth=1.05;c.beginPath();c.moveTo(X[z],Y[z]);for(let j=z-1;j>max(0,z-47);j--)c.lineTo(X[j],Y[j]);c.stroke();
   dot(c,X[z],Y[z],k%5?1.8:2.7,color,.88)
  }
  if(e<1)dot(c,X[count],Y[count],3.4,accent,1);
  c.restore()
 }
}
function fractionalPath(H,n,r){
 const cov=new Float64Array(n),phi=new Float64Array(n),old=new Float64Array(n),
       inc=new Float64Array(n),path=new Float64Array(n+1);
 for(let k=0;k<n;k++)cov[k]=.5*((k+1)**(2*H)+abs(k-1)**(2*H)-2*k**(2*H));
 let variance=1;inc[0]=normal(r);
 for(let k=1;k<n;k++){
  let num=cov[k];old.set(phi.subarray(0,k));
  for(let i=1;i<k;i++)num-=old[i]*cov[k-i];
  phi[k]=num/variance;
  for(let i=1;i<k;i++)phi[i]=old[i]-phi[k]*old[k-i];
  variance*=1-phi[k]*phi[k];
  let x=normal(r)*sqrt(max(0,variance));
  for(let i=1;i<=k;i++)x+=phi[i]*inc[k-i];
  inc[k]=x
 }
 const unit=n**(-H);
 for(let i=1;i<=n;i++)path[i]=path[i-1]+unit*inc[i-1];
 return path
}


// Six fractional Brownian ridgelines. Each ridge has its own saddles and outcrops.
function ranges(r){
 const n=512, hs=[.89,.74,.59,.45,.32,.21];
 // (position, height), spaced asymmetrically in the drawing plane.
 const ridges=[
 [[0,0],[.075,70],[.172,169],[.208,147],[.28,204],[.33,195],[.36,205],[.42,177],[.48,200],[.557,265],[.62,352],[.673,278],[.72,300],[.78,245],[.92,140],[1,0]],
 [[0,0],[.11,121],[.22,173],[.275,149],[.36,204],[.395,257],[.42,220],[.447,236],[.489,199],[.549,155],[.63,192],[.716,226],[.77,239],[.84,191],[.91,110],[1,0]],
 [[0,0],[.066,64],[.125,120],[.178,161],[.204,157],[.245,177],[.28,140],[.31,145],[.41,98],[.49,113],[.56,184],[.61,203],[.664,255],[.685,218],[.727,202],[.762,164],[.82,149],[.952,80],[1,0]],
 [[0,0],[.1,60],[.19,90],[.26,131],[.305,122],[.345,146],[.387,121],[.422,113],[.487,71],[.54,87],[.65,104],[.767,171],[.824,172],[.88,124],[.972,56],[1,0]],
 [[0,0],[.09,48],[.19,75],[.227,69],[.26,85],[.32,74],[.39,47],[.485,81],[.527,128],[.559,119],[.588,140],[.632,105],[.69,68],[.76,79],[.835,120],[.93,55],[1,0]],
 [[0,0],[.095,27],[.155,44],[.236,45],[.282,64],[.33,52],[.405,72],[.437,81],[.507,47],[.563,32],[.64,29],[.722,71],[.793,52],[.868,78],[.94,44],[1,0]]
 ];
 const mountains=hs.map((h,i)=>{
  const [a,b]=[0,1].map(()=>{
   let line=fractionalPath(h,n,r),peak=0;
   for(let j=0;j<=n;j++){
    line[j]-=line[n]*j/n;
    peak=max(peak,abs(line[j]))
   }
   return line.map(v=>v/max(.00001,peak))
  });
  let knots=ridges[i],curve=[],k=1;
  for(let j=0;j<=n;j++){
   const u=j/n;while(u>knots[k][0]&&k<knots.length-1)k++;
   const l=knots[k-1],p=knots[k],v=(u-l[0])/(p[0]-l[0]);
   curve.push(mix(l[1],p[1],.69*v+.31*ease(v)))
  }
  return {a,b,curve,phase:r()*TAU}
 });
 const swatch=night?['#4d6c5e','#4a8071','#377d68','#18705d','#0e5647','#074135']:['#adbfab','#7caa95','#53907c','#296f5b','#105743','#073b2f'];
 const grit=layer();
 for(let j=0;j<21700;j++)dot(grit,704*r()+28,128+315*r(),.22+r()*.66,r()>.48?light:ink,.035+r()*.34);
 const foam=dust(r,64,r=>[124+r()*525,125+r()*240]);
 // Paint each ridge on every frame so the saddle and the crest move together.
 const screen=layer(),fade=layer(),base=455;
 const vertical=fade.createLinearGradient(0,base-80,0,base+4);
 vertical.addColorStop(0,'#000');vertical.addColorStop(.51,'rgba(0,0,0,.86)');vertical.addColorStop(1,'transparent');
 fade.fillStyle=vertical;fade.fillRect(0,0,760,546);
 const edge=fade.createLinearGradient(0,0,760,0);
 edge.addColorStop(0,'transparent');edge.addColorStop(.11,'black');edge.addColorStop(.89,'black');edge.addColorStop(1,'transparent');
 fade.globalCompositeOperation='destination-in';fade.fillStyle=edge;fade.fillRect(0,0,760,546);
 for(const m of mountains){
  m.x=new Float32Array(n+1);m.y=new Float32Array(n+1);
  m.crags=m.curve.map((_,k)=>5*sin(61*k/n+m.phase)+2.8*sin(121*k/n-m.phase)+2.1*cos(189*k/n));
 }
 const weight=mountains[0].curve.map((_,k)=>pow(max(0,sin(PI*k/n)),.48));
 return(c,t)=>{
  const gx=cursor.x,gy=cursor.y;
  const sunX=224+gx*3.5,sunY=105+sin(.3*t)*4+gy*3;
  c.save();c.globalAlpha=night?.93:.87;
  const sun=c.createLinearGradient(0,sunY-36,0,sunY+42);
  sun.addColorStop(0,night?'#ffe6a6':'#ba8842');sun.addColorStop(1,night?'#9d854a':'#f5e4be');
  c.fillStyle=sun;c.beginPath();c.arc(sunX,sunY,36,0,TAU);c.fill();
  c.strokeStyle=accent;c.lineWidth=.73;c.globalAlpha=.53;c.beginPath();c.arc(sunX,sunY,42,0,TAU);c.stroke();
  c.setLineDash([1.7,5.3]);segment(c,sunX,38,sunX,218,.87,accent,.40);c.restore();
  foam(c,t,.55);
  const g=screen;g.clearRect(0,0,760,546);
  for(let i=0;i<6;i++){
   const {a,b,x,y,curve,phase,crags}=mountains[i];
   const q=.36+i*.059,f=q*t+phase,alpha=cos(f+.48),beta=sin(f+.48);
   const rise=.67+.33*ease((t-.1*i)/1.8);
   const path=new Path2D();let top=base;
   for(let k=0;k<=n;k++){
    const u=k/n,e=weight[k];
    const drift=16*sin(6.1*u+f)+8*cos(12*u-.82*f)+gx*(i-2)*4.1;
    const uplift=(.76*sin(11*u+f)+.49*cos(17*u-1.29*f)+.23*sin(5.6*u+.86*f))*(27-i*2.55);
    const terrain=curve[k]+e*(crags[k]+(a[k]*alpha+b[k]*beta)*(i<3?36:23)+uplift+(i-2)*gy*3);
    x[k]=19+723*u+e*drift;
    y[k]=base-rise*max(0,terrain);
    if(k)path.lineTo(x[k],y[k]);else path.moveTo(x[k],y[k]);
    top=min(top,y[k])
   }
   const slab=new Path2D(path);slab.lineTo(742,base+8);slab.lineTo(19,base+8);slab.closePath();
   const shade=g.createLinearGradient(0,top,0,base+5);
   shade.addColorStop(0,swatch[i]);shade.addColorStop(.53,swatch[i]);shade.addColorStop(1,night?'#091f1a':'#f6f6e8');
   g.fillStyle=shade;g.globalAlpha=i<2?.82:.968;g.fill(slab);
   g.save();g.clip(slab);
   for(let l=1;l<=9;l++){
    const v=l/10;g.beginPath();
    for(let k=0;k<=n;k+=4){
     const contour=y[k]+v*(base-y[k])+sin(v*PI)*5*cos(k*.042+l*.35+phase);
     if(!k)g.moveTo(x[k],contour);else g.lineTo(x[k],contour)
    }
    g.lineWidth=.64;g.globalAlpha=(1-v)*.16;g.strokeStyle=l%4===0?light:ink;g.stroke()
   }
   g.restore();g.globalAlpha=i===3?.65:.48;g.lineWidth=i===3?1.03:.8;g.strokeStyle=i===3?accent:night?green(.72):green(.18);g.stroke(path);
  }
  g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.52;g.drawImage(grit.canvas,0,0,760,546);
  g.globalCompositeOperation='destination-in';stamp(g,fade);g.restore();
  stamp(c,g)
 }
}

// A river of pinned sample paths. Mix independent bridges smoothly in time;
// both endpoints stay fixed while the interior moves along a curved centre line.
function valleyBridge(r){
 const m=112, count=92;
 function sample(){
  const path=[0];
  for(let k=1;k<=m;k++)path.push(path[k-1]+normal(r)/sqrt(m));
  const b=path.map((v,k)=>v-k*path[m]/m);
  return b.map((v,k)=>{
   if(!k||k===m)return 0;
   let s=0,w=0;
   for(let j=max(0,k-4);j<=min(m,k+4);j++){
    const weight=exp(-((j-k)**2)/6);s+=b[j]*weight;w+=weight
   }
   return s/w
  })
 }
 const paths=Array.from({length:count},(_,i)=>{
  const v=TAU*i/count;
  return {a:sample(),b:sample(),co:cos(v),si:sin(v),p:r(),freq:.29+r()*.21,gold:i%14===0}
 });
 const ribbon=Array.from({length:m+1},(_,k)=>({u:k/m,e:sin(PI*k/m)}));
 return(c,t)=>{
  const center=t*.71,opacity=.35+.65*ease(t/1.5);
  for(const pt of ribbon){
   const {u,e}=pt,theta=TAU*u;
   pt.x=31+698*u+e*(13*sin(theta+center*.61)+11*cursor.x);
   pt.y=436+7*u+e*(15+33*sin(theta*1.19-.47+.59*sin(center*.69))+10*cos(theta*2.1+.68*center)+cursor.y*12);
   pt.h=e*26*sin(theta*1.41+.28*cos(center)+.54*center);
   pt.w=e*21*cos(theta*1.05-.72*center);
   pt.s=e*12*cos(theta*.8+.48*center);
  }
  c.save();
  for(let i=0;i<count;i++){
   const {a,b,co,si,p,freq,gold}=paths[i],phase=freq*t;
   const ca=cos(phase),cb=sin(phase);
   const pinpoint=floor((t*(.045+.02*p)+p)%1*m);
   let sx,sy;c.beginPath();
   for(let k=0;k<=m;k++){
    const pt=ribbon[k],noise=ca*a[k]+cb*b[k];
    const x=pt.x+pt.s*si+noise*3,y=pt.y+co*pt.h+si*pt.w+noise*13;
    if(k===pinpoint){sx=x;sy=y}
    if(!k)c.moveTo(x,y);else c.lineTo(x,y)
   }
   c.strokeStyle=gold?accent:green(.14+.52*i/count);
   c.globalAlpha=opacity*(gold?.83:(night?.37:.26)+.21*p);
   c.lineWidth=gold?1.1:.6+.35*p;c.stroke();
   if(i%4===0)dot(c,sx,sy,1.2+p*.65,gold?accent:green(.56),.91*opacity);
  }
  for(const p of [ribbon[0],ribbon[m]]){
   c.beginPath();c.arc(p.x,p.y,7.6+.95*cos(t*1.26),0,TAU);
   c.globalAlpha=.61*opacity;c.strokeStyle=accent;c.lineWidth=.9;c.stroke();
   dot(c,p.x,p.y,3.1,ink,opacity);dot(c,p.x,p.y,1.35,light,opacity)
  }
  c.restore()
 }
}
// The landscape is always in place. The column determines its own illustration.
let landscape,water,dirty=true,last=0,t=reduced.matches?2.95:0,px=1;
function build(){
 palette();const w=art.getBoundingClientRect().width;
 px=min(2,max(1,Math.round(w*devicePixelRatio/760*4)/4));
 art.width=Math.round(760*px);art.height=Math.round(546*px);
 ctx.setTransform(px,0,0,px,0,0);ctx.lineCap=ctx.lineJoin='round';
 if(isProfile)landscape=bridge(generator(84241));
 else {landscape=ranges(generator(4198));water=valleyBridge(generator(84241))}
 dirty=true
}
function switchNight(){
 root.toggleAttribute('data-night',night);$('#night').innerHTML=icon(night?'sun':'moon');
 $('#night').setAttribute('aria-label',night?'浅色模式':'深色模式');
 build()
}
$('#night').onclick=()=>{night=!night;preference('night',night?'1':'0');switchNight()};
art.onpointermove=e=>{if(e.pointerType==='touch')return;const rect=art.getBoundingClientRect();cursor.tx=(e.clientX-rect.left)/rect.width*2-1;cursor.ty=(e.clientY-rect.top)/rect.height*2-1};
art.onpointerleave=()=>{cursor.tx=cursor.ty=0};
let visible=true;
new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0}).observe(art);
let timeout;
addEventListener('resize',()=>{clearTimeout(timeout);timeout=setTimeout(build,160)});
document.addEventListener('visibilitychange',()=>{last=0;if(reader)plateLast=0});
function render(){
 ctx.save();ctx.clearRect(0,0,760,546);
 if(isProfile)landscape(ctx,t+4.1);else {landscape(ctx,t);water(ctx,t)}ctx.restore();dirty=false
}
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden)return;
 if(reader?.open){
  if(!reduced.matches&&opened>=0&&now-plateLast>46){
   plateTime+=plateLast?min(.09,(now-plateLast)*.001):0;plateLast=now;plateFrame()
  }return
 }
 if(!visible||(!dirty&&(reduced.matches||now-last<32)))return;
 if(!reduced.matches){
   t+=last?min(.25,(now-last)*.001):0;
   cursor.x+=.077*(cursor.tx-cursor.x);cursor.y+=.077*(cursor.ty-cursor.y)
 }
 last=now;render()
}
reduced.addEventListener('change',()=>{
 if(reduced.matches&&t<2.35)t=2.95;
 last=0;dirty=true
});
night=preference('night')==='1';
switchNight();render();requestAnimationFrame(tick);
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return;
 const preferred=preference('night')==='1';
 if(night!==preferred){night=preferred;switchNight()}
});
