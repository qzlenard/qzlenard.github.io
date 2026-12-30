'use strict';
const notes=$('#entries');
$('#close').innerHTML=icon('close');
document.title='Notes on Randomness — '+(author.name||author.alias);
const data=columnShelves.flatMap(c=>c.books);
const bookNumber=i=>columnCodes.get(data[i].slug);
const compactPlate=matchMedia('(max-width:860px)');
compactPlate.addEventListener('change',()=>{if(reduced.matches)plateFrame()});
// Calendar illustration only. Each index stays on the same spoke all year.
// The twelve sets illustrate persistence and replacement, not historical positions.
function sectorCalendar(random){
 const months=[
  [1,6,13,18,25], [1,8,13,21,25], [4,8,16,21,28],
  [4,11,16,23,28], [0,11,16,23], [0,7,12,19,23],
  [3,7,12,19,27], [3,9,15,22,27], [5,9,15,22],
  [5,10,17,22,29], [2,10,17,24,29], [2,6,13,18,24]
 ];
 const period=3.8, count=30, leaves=[],center=380;
 const gold=night?'#f7ce76':'#ad762e',jade=night?'#a5ddbb':'#0e5844';
 const paper=night?'#102c25':'#fffdf6';
 const ring=(g,r,color,w,a=1)=>{
  g.globalAlpha=a;g.strokeStyle=color;g.lineWidth=w;
  g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()
 };
 const polar=(radius,angle)=>[radius*cos(angle),radius*sin(angle)];
 // Each blade is a bent strip in polar coordinates. Both pigments use the same veins.
 function blade(length,twist,width,shade){
  const steps=68,bend=random()*.035-.017;
  const path=new Path2D(),ribs=new Path2D(),axis=new Path2D(),fold=new Path2D();
  function point(u,side=0){
   const r=26+u*(length-26);
   const half=width*pow(max(0,sin(PI*u)),.78)*(.94+.06*sin(13*u));
   const a=-twist*pow(1-u,1.46)+side*half+bend*sin(TAU*u);
   return polar(r,a)
  }
  path.moveTo(...point(0));axis.moveTo(...point(0));fold.moveTo(...point(0));
  for(let k=1;k<=steps;k++){
   const u=k/steps;
   path.lineTo(...point(u,1));axis.lineTo(...point(u));fold.lineTo(...point(u))
  }
  for(let k=steps-1;k>=0;k--){
   const u=k/steps;
   path.lineTo(...point(u,-1));fold.lineTo(...point(u,-1))
  }
  path.closePath();fold.closePath();
  for(const side of [-1,1]){
   for(let k=1;k<=32;k++){
    const v=.16+.828*(k+.29*random())/33;
    const u=v-(.042+.105*sin(v*PI))*(.81+.28*random());
    ribs.moveTo(...point(u));
    ribs.quadraticCurveTo(...point(mix(u,v,.62),side*.14),...point(v,side*.97))
   }
  }
  function pigment(warm){
   const canvas=document.createElement('canvas');
   canvas.width=620;canvas.height=310;
   const g=canvas.getContext('2d');g.setTransform(2,0,0,2,0,232);
   const gradient=g.createLinearGradient(26,0,length,0);
   const palette=warm?(night?['#805624','#dc943a','#ffdc81','#fff0b1']:['#775526','#b37a2d','#daa449','#eac878']):
    (night?['#0d594c',green(.37+shade*.30),green(.56+shade*.33),'#ace1a8']:
     ['#062f29',green(.026+shade*.30),green(.31+shade*.30),green(.65+shade*.29)]);
   [0,.36,.8,1].forEach((a,i)=>gradient.addColorStop(a,palette[i]));
   g.fillStyle=gradient;g.fill(path);
   g.lineWidth=1.05;g.strokeStyle=warm?gold:jade;g.globalAlpha=.85;g.stroke(path);
   g.fillStyle=warm?'#873c0a':'#03271d';g.globalAlpha=.21;g.fill(fold);
   g.strokeStyle=warm?'#ffefb1':'#ebf2bf';g.globalAlpha=.68;g.lineWidth=.86;g.stroke(ribs);
   g.globalAlpha=.82;g.lineWidth=1.2;g.stroke(axis);
   return canvas
  }
  return {normal:pigment(false),highlight:pigment(true)}
 }
 for(let i=0;i<count;i++){
  const a=i*TAU/count-PI/2;
  const L=235+16*sin(4*a+.37)+15*cos(7*a)+random()*27;
  const surfaces=blade(L,1.02+random()*.085,.087+.021*random(),random());
  leaves.push({a,L,...surfaces})
 }
 // Fine graduations, month labels and an engraved centre.
 const dial=document.createElement('canvas');dial.width=dial.height=1080;
 const d=dial.getContext('2d'),scale=dial.width/760;
 d.setTransform(scale,0,0,scale,540,540);
 ring(d,299,gold,1,.56);ring(d,318,jade,.8,.38);
 d.setLineDash([1.4,6]);ring(d,211,jade,1,.34);d.setLineDash([]);
 for(let n=0;n<120;n++){
  const a=TAU*n/120-PI/2,major=n%10===0;
  segment(d,...polar(major?298:n%5===0?305:310,a),...polar(317,a),major?1.7:1,major?gold:jade,major?.9:.45);
  if(major)dot(d,...polar(298,a),2.6,gold,.9)
 }
 for(let i=0;i<count;i++){
  const a=i*TAU/count-PI/2;
  segment(d,...polar(197,a),...polar(287,a),.85,jade,.23);
  dot(d,...polar(289,a),1.9,jade,.5)
 }
 function seed(c,t){
  c.save();c.rotate(t*.042);
  c.globalAlpha=1;c.fillStyle=paper;c.beginPath();c.arc(0,0,46,0,TAU);c.fill();
  ring(c,45,jade,1.25,.92);ring(c,41,gold,1,.89);
  for(let k=0;k<15;k++){
   c.rotate(TAU/15);c.beginPath();c.ellipse(0,-17,7.6,19,0,0,TAU);
   c.lineWidth=1.12;c.strokeStyle=jade;c.globalAlpha=.84;c.stroke()
  }
  dot(c,0,0,10,paper,1);ring(c,10,gold,1.5);dot(c,0,0,5.4,gold,1);c.restore()
 }
 return (c,t)=>{
  const elapsed=t/period,month=floor(elapsed)%12,part=elapsed%1;
  const next=(month+1)%12,turn=ease((part-.65)/.35);
  const active=turn<.5?month:next,compact=compactPlate.matches;
  c.save();c.translate(center,center);
  c.drawImage(dial,-center,-center,760,760);
  c.font=compact?'bold 40px "Times New Roman", serif':'italic 26px "Times New Roman", serif';
  c.textAlign='center';c.textBaseline='middle';
  for(let i=0;i<12;i++){
   const a=i*TAU/12-PI/2,[x,y]=polar(compact?349:346,a);
   if(i===active)dot(c,x,y,compact?29:22,gold,1);
   c.fillStyle=i===active?paper:jade;c.globalAlpha=i===active?1:.86;
   c.fillText(num(i),x,y+1)
  }
  const marker=(month+turn)*TAU/12-PI/2;
  c.beginPath();c.arc(0,0,306,marker-.167,marker+.167);
  c.strokeStyle=gold;c.lineWidth=4;c.globalAlpha=.92;c.stroke();
  for(let i=0;i<count;i++){
   const {a,L,normal,highlight}=leaves[i];
   const was=months[month].includes(i),will=months[next].includes(i);
   const strength=was&&will?1:was?1-ease(2*turn):will?ease(2*turn-1):0;
   const wave=sin(3*a-t*1.24)*.028+cos(7*a+t*.78)*.016;
   const length=1+wave+.037*strength;
   const theta=a+.008*sin(t*.86+3*a)+.018*sin(t*.68);
   c.save();c.rotate(theta);c.scale(length,length);
   c.globalAlpha=1;c.drawImage(normal,0,-116,310,155);
   if(strength>0){
    c.globalAlpha=strength;c.drawImage(highlight,0,-116,310,155);
    const x=L+8;
    dot(c,x,0,4.3,gold,strength);
    dot(c,x,0,1.6,paper,strength)
   }
   c.restore()
  }
  seed(c,t);c.restore()
 }
}

function setColumnTitle(node,column){
 const {title,wrapAt}=column;
 if(!wrapAt){node.textContent=title;return}
 node.replaceChildren(...[title.slice(0,wrapAt),title.slice(wrapAt)].map(text=>{
  const phrase=document.createElement('span');
  phrase.style.display='inline-block';
  phrase.textContent=text;
  return phrase
 }))
}
// A pair of deviations from a common benchmark, drawn as engraved ribbons.
// The cover uses the same geometry as the animated plate at a smaller scale.
function deviation(u,v,t){
 const arc=sin(PI*u),phase=TAU*u;
 return arc*(.74*sin(phase+.32+.15*sin(t*.49))+.19*sin(2*phase-.54+.2*cos(.63*t))
  +.09*sin(3*phase+.55+.22*sin(.4*t))+v*(.36+.16*cos(phase-.8+t*.3))
  +.18*sin(phase+v*2.5+.7*cos(.52*t)))
}
function deviationPlate(){
 const dark=root.hasAttribute('data-night');
 const green=dark?'#98dbb1':'#095a42',gold=dark?'#f0c678':'#ae742b';
 const paper=dark?'#102c25':'#fffdf6';
 const shades=dark?['#82d6ad','#4fa989','#b5e4bd']:['#005236','#288068','#0b473b'];
 const brass=dark?['#f2be63','#e7cb8c','#f7d691']:['#a46820','#c18e42','#996325'];
 return (g,t)=>{
  g.save();g.translate(380,380);g.rotate(-.28);
  function stroke(c,w,a){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=a;g.stroke()}
  function mark(x,y,r,c,a=1){
   g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.globalAlpha=a;g.fill()
  }
  function circle(radius,c,w,a){
   g.beginPath();g.arc(0,0,radius,0,TAU);stroke(c,w,a)
  }
  const x=u=>656*u-328;
  const y=(u,v,side)=>side*230*deviation(u,v,t);
  circle(311,green,1.3,.43);circle(301,gold,1.1,.52);
  for(let k=0;k<128;k++){
   const a=TAU*k/128,r=k%8===0?290:300;
   g.beginPath();g.moveTo(r*cos(a),r*sin(a));g.lineTo(310*cos(a),310*sin(a));
   stroke(k%8?green:gold,k%8?1.1:2,k%8?.42:.92)
  }
  g.setLineDash([3,7]);circle(218,green,1.1,.37);
  g.beginPath();g.moveTo(0,-316);g.lineTo(0,316);stroke(green,1.2,.3);
  g.setLineDash([]);
  // The vertical bars are the daily distances from one position to its pair.
  for(let k=1;k<32;k++){
   const u=k/32,d=y(u,0,1);
   g.beginPath();g.moveTo(x(u),d);g.lineTo(x(u),-d);stroke(green,1.2,.21)
  }
  for(const side of [-1,1]){
   const palette=side===-1?shades:brass;
   for(let k=0;k<=28;k++){
    const v=k/14-1;
    g.beginPath();
    for(let j=0;j<=128;j++){
     const u=j/128;
     g.lineTo(x(u),y(u,v,side))
    }
    stroke(palette[k%3],k%14===0?2.8:1.42,k%14===0?.95:.76)
   }
  }
  g.beginPath();g.moveTo(-342,0);g.lineTo(342,0);stroke(paper,5,.8);stroke(green,1.45,.97);
  for(let k=0;k<=32;k++){
   const h=k%4===0?7:3;
   g.beginPath();g.moveTo(x(k/32),-h);g.lineTo(x(k/32),h);stroke(green,1.4,.8)
  }
  for(const s of [-1,1]){
   mark(s*328,0,8,gold);mark(s*328,0,5,paper);mark(s*328,0,2.6,green);
  }
  const u=.5-.45*cos(t*.52),p=x(u),d=y(u,0,1);
  g.beginPath();g.moveTo(p,d);g.lineTo(p,-d);stroke(gold,2.5,.92);
  for(const s of [-1,1]){
   mark(p,s*d,8,paper);mark(p,s*d,6,s===1?gold:green);mark(p,s*d,2,paper)
  }
  mark(p,0,4.5,gold);g.restore()
 }
}

// A projected stack of four clock faces. Angles indicate sequence, not measured delays.
const dialAngles=[-2.9,-1.07,.34,2.06,3.53];
function clockPoint(layer,a,r=1){
 return [380+283*r*cos(a),154+150*layer+79*r*sin(a)]
}
// One continuous signal traverses a rim, drops to the next, then follows its scale.
const clockSteps=60,sweepSteps=48;
function clockTrace(){
 const points=[];
 for(let k=0;k<4;k++){
  const start=dialAngles[k],end=dialAngles[k+1];
  for(let step=0;step<=sweepSteps;step++)
   points.push(clockPoint(k,mix(start,end,step/sweepSteps),.79));
  if(k<3)for(let step=sweepSteps+1;step<clockSteps;step++)
   points.push(clockPoint(k+(step-sweepSteps)/(clockSteps-sweepSteps),end,.79))
 }
 return points
}
function clockCover(){
 const at=p=>p.map(x=>x.toFixed(2)).join(',');
 let face='<path d="M380 23V736" stroke-width="3" stroke-dasharray="6 10"/>';
 for(let k=0;k<4;k++){
  const y=154+150*k;
  face+='<ellipse cx="380" cy="'+y+'" rx="283" ry="79" stroke-width="5"/>';
  face+='<ellipse cx="380" cy="'+y+'" rx="243" ry="68" stroke-width="2.8"/>';
  let teeth='';
  for(let j=0;j<48;j++){
   const a=j*TAU/48;
   teeth+='M'+at(clockPoint(k,a))+'L'+at(clockPoint(k,a,j%4?.938:.85))
  }
  const hand=clockPoint(k,dialAngles[k+1],.79);
  face+='<path stroke-width="3" d="'+teeth+'"/><path stroke-width="4" d="M380 '+y+'L'+at(hand)+'"/>';
  face+='<circle cx="380" cy="'+y+'" r="10" fill="currentColor"/>';
  face+='<circle cx="'+hand[0]+'" cy="'+hand[1]+'" r="11" fill="var(--cloth)" stroke-width="5"/>'
 }
 const route=clockTrace().map(at).join('L');
 return '<svg class="etch clockwork" viewBox="0 0 760 760" aria-hidden="true" stroke="currentColor">'+face+
  '<path d="M'+route+'" stroke-width="4.8"/><path class="pulse" d="M'+route+'" pathLength="1" stroke-width="11"/></svg>'
}
function clockPlate(){
 const dark=root.hasAttribute('data-night');
 const ink=dark?'#c4d2cf':'#354347',slate=dark?'#8fa9aa':'#606e73';
 const gold=dark?'#f5c97c':'#a46b26',light=dark?'#ffebad':'#da9b44';
 const paper=getComputedStyle(panel).getPropertyValue('--folio').trim();
 const trace=clockTrace(),route=new Path2D();
 for(const [x,y] of trace)route.lineTo(x,y);
 // Engrave the stationary scales once. Only the hands and travelling marker move.
 const layer=document.createElement('canvas');layer.width=layer.height=1140;
 const base=layer.getContext('2d');base.scale(1.5,1.5);
 function ellipse(g,x,y,rx,ry,c,w,a=1){
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.strokeStyle=c;
  g.lineWidth=w;g.globalAlpha=a;g.stroke()
 }
 base.setLineDash([4,8]);
 segment(base,380,24,380,735,1.4,ink,.54);
 for(const side of [-1,1])segment(base,380+283*side,154,380+283*side,604,1,slate,.5);
 base.setLineDash([]);
 for(let k=3;k>=0;k--){
  const y=154+150*k;
  base.beginPath();base.ellipse(380,y,283,79,0,0,TAU);
  base.fillStyle=paper;base.globalAlpha=.74;base.fill();
  for(const [r,w,a] of [[1,2.2,.96],[.972,1,.6],[.86,1.65,.96],[.814,1,.37],[.51,1,.32]])
   ellipse(base,380,y,283*r,79*r,ink,w,a);
  for(let j=0;j<120;j++){
   const major=j%10===0,angle=j*TAU/120;
   segment(base,...clockPoint(k,angle,.99),...clockPoint(k,angle,major?.84:j%5?.932:.903),major?2.3:1.18,major?gold:ink,major?1:.76);
   if(major){
    segment(base,...clockPoint(k,angle,.098),...clockPoint(k,angle,.81),1,slate,.21);
    dot(base,...clockPoint(k,angle,.77),2.65,ink,.83)
   }
  }
  for(let i=0;i<4;i++){
   base.beginPath();base.ellipse(380,y+3+i*2,283,79,0,0,PI);
   base.lineWidth=i===3?1.8:1.2;base.strokeStyle=ink;base.globalAlpha=i===3?.84:.4;base.stroke()
  }
  const anchor=clockPoint(k,dialAngles[k+1],.79);
  segment(base,380,y,...anchor,1.8,ink,.65);
  ellipse(base,380,y,28,8,ink,1.8,.79);
  ellipse(base,380,y,21,6,gold,1.3,.72);
  dot(base,380,y,5,ink,.96)
 }
 base.lineJoin='round';base.globalAlpha=.96;base.strokeStyle=gold;base.lineWidth=2.7;base.stroke(route);
 const path=trace.map(([x,y])=>({x,y}));
 return (g,t)=>{
  g.save();g.drawImage(layer,0,0,760,760);
  const phase=reduced.matches?2.55:(t*.4)%4.25;
  const n=min(phase*clockSteps,path.length-1),i=floor(n),a=path[i],b=path[min(i+1,path.length-1)];
  const x=mix(a.x,b.x,n-i),y=mix(a.y,b.y,n-i);
  for(let j=0;j<4;j++){
   const dial=154+150*j;
   const hand=mix(dialAngles[j],dialAngles[j+1],sat((phase-j)*clockSteps/sweepSteps));
   const dotPos=clockPoint(j,dialAngles[j+1],.79);
   if(phase>=j){
    const pos=clockPoint(j,hand,.79);
    segment(g,...clockPoint(j,hand+PI,.13),...pos,2.8,gold,.93);
    dot(g,380,dial,5.5,gold,1);dot(g,380,dial,2,paper,1)
   }
   dot(g,...dotPos,8.8,gold,1);dot(g,...dotPos,5.9,phase>=j+sweepSteps/clockSteps?light:paper,1);
   dot(g,...dotPos,2.4,ink,.98)
  }
  for(let h=max(1,i-27);h<=i;h++){
   const a=path[h-1],b=path[h];segment(g,a.x,a.y,b.x,b.y,5.5,light,.98-(i-h)/28)
  }
  const beat=sin(t*3.4);
  ellipse(g,x,y,16+beat*2,16+beat*2,gold,1.7,.77);
  dot(g,x,y,10.5,ink,1);dot(g,x,y,7,light,1);dot(g,x,y,3,paper,1);
  g.restore()
 }
}

const skyPaths = [
  { id:'A', label:[207,145], points:[[150,234],[177,226],[211,214],[228,184],[247,162],[288,142],[309,119]] },
  { id:'B', label:[573,165], points:[[470,183],[508,195],[538,205],[568,249],[626,243]] },
  { id:'C', label:[171,365], points:[[86,403],[113,386],[147,419],[168,451],[169,491]] },
  { id:'D', label:[647,476], points:[[522,546],[537,497],[592,473],[615,448],[629,421]] },
  { id:'E', label:[302,619], points:[[266,564],[293,555],[321,571],[347,595],[395,594],[422,630]] }
];
const skyCover=[
 [[184,162],[220,175],[266,177],[283,126]],
 [[496,244],[511,216],[542,212],[578,201],[611,216]],
 [[98,352],[143,326],[177,354],[186,384],[199,434],[180,479]],
 [[561,559],[578,518],[621,490],[643,421]],
 [[266,613],[300,578],[350,555],[384,578],[408,602],[462,615]]
];


// A fixed engraved sky. Cover and reader share the same projection and ornaments.
function breadthSky(cover=false){
 const rand=generator(5230821),xys=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 const polar=(r,a)=>xys(380+r*cos(a),380+r*sin(a));
 const dot=(x,y,r)=>'M'+xys(x-r,y)+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z';
 function star(x,y,r){
  let d='';
  for(let i=0;i<8;i++)d+=(i?'L':'M')+xys(x+r*cos(i*PI/4)*(i%2?.17:1),y+r*sin(i*PI/4)*(i%2?.17:1));
  return d+'Z'
 }
 const sky={rim:dot(380,380,360)+dot(380,380,355),ticks:'',poles:'',grid:'',axis:'M26 380H734M380 26V734',
  belt:'',dust:'',specks:'',hub:star(380,cover?331:380,31),groups:[]};
 const ticks=cover?60:144;
 for(let i=0;i<ticks;i++){
  const a=TAU*i/ticks;
  sky.ticks+='M'+polar(i%12===0?353:356,a)+'L'+polar(360,a);
  if(i%(ticks/4)===0)sky.poles+=star(380+360*cos(a),380+360*sin(a),cover?19:15)
 }
 function curve(x,y,a,b,tilt){
  let d='';
  for(let j=0;j<=120;j++){
   const u=a*cos(j*TAU/120),v=b*sin(j*TAU/120);
   d+=(j?'L':'M')+xys(x+u*cos(tilt)-v*sin(tilt),y+v*cos(tilt)+u*sin(tilt))
  }
  return d+'Z'
 }
 for(let i=1;i<=5;i++)sky.grid+=curve(380,380,355*sin(i*PI/12),355,0);
 for(let i=-4;i<=4;i++)if(i){
  const a=i*PI/12,h=380-355*sin(a),w=355*cos(a);
  sky.grid+='M'+xys(380-w,h)+'Q'+xys(380,h+.11*355*sin(2*a))+' '+xys(380+w,h)
 }
 sky.belt=curve(380,369,355,92,-PI/15);
 const reserved=[[380,380],[380,331],...skyCover.flat(),...skyPaths.flatMap(p=>[p.label,...p.points])];
 for(let i=0;i<212;){
  const a=rand()*TAU,r=352*Math.sqrt(rand()),x=380+r*cos(a),y=380+r*sin(a);
  if(reserved.some(([u,v])=>Math.hypot(x-u,y-v)<18))continue;
  if(++i%5<2)sky.specks+=dot(x,y,cover?2.6:1.45);
  else if(!cover)sky.dust+=dot(x,y,1.05)
 }
 sky.groups=skyPaths.map(({id,label,points},i)=>{
  const xy=cover?skyCover[i]:points,gr={id,label,xy,line:'',nodes:'',lights:''};
  function addNode([x,y],j){
   gr.line+=(j?'L':'M')+xys(x,y);
   gr.nodes+=dot(x,y,cover?(j%2?6.1:7.4):(j%2?3.5:4.8));
   gr.lights+=star(x,y,j%2?5.8:8.7)
  }
  xy.forEach(addNode);
  if(cover&&(id==='A'||id==='D')){
   gr.line+='M'+xys(...xy[2]);
   if(id==='A'){addNode([270,210],3);addNode([238,231],4)}
   else addNode([634,516],3)
  }
  return gr
 });
 return sky
}


function breadthCover(){
 const z=breadthSky(true);
 const line=(d,w,alpha=1,dash='')=>'<path d="'+d+'" stroke-width="'+w+'" opacity="'+alpha+'" stroke-dasharray="'+(dash||'none')+'"/>';
 const fill=(d,a=1)=>'<path d="'+d+'" fill="currentColor" stroke="none" opacity="'+a+'"/>';
 let svg='<svg class="etch breadth" viewBox="0 0 760 760" aria-hidden="true" stroke="currentColor">';
 svg+=line(z.rim,2.85)+line(z.ticks,2.05,.88)+fill(z.poles)+line(z.grid,1.68,.51,'3 8')+line(z.axis,1.68,.5,'4 7');
 svg+=line(z.belt,2.3,.96,'5 6')+fill(z.dust,.58)+fill(z.specks,.89);
 for(const gr of z.groups)svg+=line(gr.line,3.65,.97)+fill(gr.nodes);
 svg+='<g class="vq-glint">'+fill(z.groups[1].nodes)+fill(z.hub)+'</g>';
 svg+=fill(z.hub,.78)+'</svg>';
 let corners='<svg class="vq-fillet" aria-hidden="true" viewBox="0 0 1000 1660" preserveAspectRatio="none" fill="currentColor">';
 for(const x of [28,972])for(const y of [28,1632])
  corners+='<path transform="translate('+x+' '+y+')" d="M0-17Q6-14 2-3Q14-7 17 0Q13 6 2 3Q6 14 0 17Q-6 14-2 3Q-14 7-17 0Q-14-6-2-3Q-6-13 0-17Z"/>';
 return corners+'</svg>'+svg
}
function breadthPlate(){
 const z=breadthSky();
 for(const key in z)if(typeof z[key]==='string')z[key]=new Path2D(z[key]);
 for(const gr of z.groups)for(const key of ['line','nodes','lights'])gr[key]=new Path2D(gr[key]);
 const strength=skyPaths.map(()=>0);
 let last=-1;
 return (g,t)=>{
  const active=breadthChoice(),still=reduced.matches,compact=compactPlate.matches;
  const dt=last<0||still?1:Math.min(1,Math.abs(t-last));last=t;
  const night=root.hasAttribute('data-night');
  const brass=night?'#cba776':'#d2aa77',ivory=night?'#f6dba0':'#ffe3a1',light=night?'#e4c080':'#ebc681';
  const stroke=(path,width,color,alpha=1,dash=[])=>{
   g.lineWidth=width*(compact?1.46:1);g.strokeStyle=color;g.globalAlpha=alpha;
   g.setLineDash(dash);g.stroke(path)
  };
  const fill=(path,color,alpha=1)=>{g.fillStyle=color;g.globalAlpha=alpha;g.fill(path)};
  function glint(x,y,r,a){
   const l=g.createRadialGradient(x,y,0,x,y,r);
   l.addColorStop(0,'#fffcda');l.addColorStop(.16,'#ffd684a6');l.addColorStop(.55,'#ffc36d30');l.addColorStop(1,'#ffb14600');
   g.globalAlpha=a;g.fillStyle=l;g.fillRect(x-r,y-r,2*r,2*r)
  }
  g.save();
  g.translate(380,380);g.rotate(still?0:.025*cos(t*TAU/76));g.translate(-380,-380);
  fill(z.dust,ivory,.65);fill(z.specks,ivory,.88);g.restore();
  stroke(z.grid,1.18,brass,.34,[1.6,5.1]);stroke(z.axis,1.16,brass,.55,[2.5,3.5]);
  stroke(z.belt,1.55,light,.89,[3.6,4.2]);

  stroke(z.rim,1.8,brass);stroke(z.ticks,1.22,brass,.92);fill(z.poles,light);
  glint(380,380,42,.8);fill(z.hub,ivory);
  g.textBaseline='middle';g.textAlign='center';g.font='italic '+(compact?49:39)+'px "Times New Roman",serif';
  z.groups.forEach((gr,i)=>{
   const enabled=skyAllowed(gr.id);
   const goal=enabled?(active===gr.id?1:!active&&gr.id==='B'?.58:0):0;
   const delta=dt/(goal>strength[i]?.17:.24);
   strength[i]+=Math.max(-delta,Math.min(delta,goal-strength[i]));
   const k=strength[i],brightness=enabled?(!active?1:.65+.35*k):.28;
   stroke(gr.line,1.86+.55*k,k>.4?ivory:light,brightness);
   if(k>0)for(const [x,y] of gr.xy)glint(x,y,22,.92*k);
   fill(gr.nodes,k>.4?ivory:light,brightness);
   fill(gr.lights,k>.4?'#fff0c9':ivory,brightness*(.55+.45*k));
   g.fillStyle=k>.4?ivory:light;g.globalAlpha=brightness;
   g.fillText(gr.id,...gr.label)
  })
 }
}


const breadthCanvas=$('#plate'),skyContent=$('#content');
let skyHover='',skyPress=null;
function skyAllowed(id){
 const part=document.getElementById('part-'+id)?.parentElement;
 return part&&!part.hidden
}
function onSky(){
 return opened>=0&&data[opened]?.slug==='vibe-quant'&&reader.open&&!locking&&breadthCanvas.dataset.illustration==='breadth'
}
function breadthChoice(){
 if(skyHover&&skyAllowed(skyHover))return skyHover;
 const hit=skyContent.querySelector('.part:not([hidden]) :focus-visible');
 if(hit)return hit.closest('.part').querySelector('summary').id.slice(5);
 const open=skyContent.querySelectorAll('.part[open]:not([hidden])');
 return open.length===1?open[0].querySelector('summary').id.slice(5):''
}
function skyHit(ev){
 if(!onSky())return '';
 const r=breadthCanvas.getBoundingClientRect(),size=Math.min(r.width,r.height);
 if(!size)return '';
 const x=380+(ev.clientX-r.left-r.width/2)*760/size,y=380+(ev.clientY-r.top-r.height/2)*760/size;
 let best='',dist=(ev.pointerType==='touch'?22:12)*760/size;
 function test(id,sx,sy){
  const d=Math.hypot(x-sx,y-sy);
  if(d<dist){dist=d;best=id}
 }
 for(const {points,label,id} of skyPaths){
  if(!skyAllowed(id))continue;
  test(id,...label);
  for(let j=1;j<points.length;j++){
   const [x1,y1]=points[j-1],[x2,y2]=points[j],dx=x2-x1,dy=y2-y1;
   const u=sat(((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy));
   test(id,x1+u*dx,y1+u*dy)
  }
 }
 return best
}
function skyPoint(id,canvas=false){
 breadthCanvas.classList.toggle('vq-hover',!!id&&canvas);
 if(skyHover===id)return;
 if(skyHover)document.getElementById('part-'+skyHover)?.classList.remove('vq-over');
 skyHover=id;
 if(id)document.getElementById('part-'+id)?.classList.add('vq-over');
 breadthRefresh()
}
function clearSky(){
 skyPoint('');skyPress=null
}
function breadthRefresh(){
 if(reduced.matches&&breadthCanvas.dataset.illustration==='breadth')requestAnimationFrame(plateFrame)
}
breadthCanvas.addEventListener('pointermove',ev=>{
 if(!onSky())return;
 if(skyPress&&Math.hypot(ev.clientX-skyPress.clientX,ev.clientY-skyPress.clientY)>9)skyPress=null;
 if(ev.pointerType!=='touch')skyPoint(skyHit(ev),true)
});
breadthCanvas.addEventListener('pointerdown',ev=>{if(onSky()&&ev.isPrimary)skyPress=ev});
breadthCanvas.addEventListener('pointerleave',()=>{if(onSky())skyPoint('')});
breadthCanvas.addEventListener('pointercancel',clearSky);
breadthCanvas.addEventListener('click',ev=>{
 if(!skyPress)return;
 const id=skyHit(skyPress);skyPress=null;
 if(!id||skyHit(ev)!==id)return;
 document.getElementById('part-'+id).click()
});
for(const type of ['pointerover','focusin'])skyContent.addEventListener(type,ev=>{
 if(!onSky()||ev.pointerType==='touch')return;
 const s=ev.target.closest('.part')?.querySelector('summary');
 skyPoint(s?s.id.slice(5):'')
});
for(const type of ['pointerout','focusout','input'])skyContent.addEventListener(type,()=>{
 if(onSky()){skyPoint('');breadthRefresh()}
});
skyContent.addEventListener('toggle',breadthRefresh,true);
skyContent.addEventListener('click',breadthRefresh);
reduced.addEventListener('change',breadthRefresh);

const artList=[
 {key:'ginkgo',name:'Ginkgo',desc:'分枝的脉络构成一片银杏叶',draw:specimen,seed:37218,start:8.3},
 {key:'bridge',name:'Brownian Bridge',desc:'一束随机路径在相同的端点收束',draw:bridge,seed:84241,start:2.9},
 {key:'lorenz',name:'Lorenz Attractor',desc:'轨迹在洛伦兹系统的两个旋涡间跃迁',draw:lorenz,seed:98,start:2.2},
 {key:'ranges',name:'Fractional Brownian Motion',desc:'六层由分数布朗运动塑造的山脊',draw:ranges,seed:4198,start:3.6},
 {key:'martingale',name:'',desc:'Lᵖ 鞅收敛。样本点 ω 取遍实数轴，图中显示 −3 到 3。纵深为过程时间 t，高度为 Xₙ(t,ω)。动画逐帧增加 n，末帧展示极限曲面。金线跟踪固定样本点的整条时间路径。',draw:martingalePlate,seed:729,start:0,side:760},
 {key:'deviations',name:'',desc:'日频相对仓位示意。两束曲线围绕同一基准线交错，金色游标逐日标出对应的超配与低配。',draw:deviationPlate,seed:0,start:1.8,side:760},
 {key:'clockwork',name:'',desc:'金线沿四层时盘依次传递，示意行情可见、策略发令、撮合执行和回报发布。刻度不代表实测延迟。',draw:clockPlate,seed:0,start:1.1,side:1140},
 {key:'rotation',name:'',desc:'行业轮动示意。三十片叶子代表三十个行业，金色标出当月模拟入选的至多五个行业。外圈标记十二个月。',draw:sectorCalendar,seed:30512,start:0,side:1080},
 {key:'breadth',name:'',desc:'点击星群或在分卷目录用回车键展开对应卷。A 在左上，B 在右上，C 在左中，D 在右下，E 在下方。',draw:breadthPlate,seed:0,start:1.4,side:988}
];
function artFor(column){
 const idx=artList.findIndex(a=>a.key===column.art);
 return idx<0?3:idx
}
function etching(i){
 if(artList[i].key==='clockwork')return clockCover();
 if(artList[i].key==='breadth')return breadthCover();
 let svg='<svg class="etch" viewBox="0 0 176 122" aria-hidden="true" stroke="currentColor">';
 const line=(d,w=1,a=1)=>{svg+='<path d="'+d+'" stroke-width="'+w+'" opacity="'+a+'"/>'};
 const point=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 const ring=(cx,cy,rad)=>{svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'"/>'};
 if(i===0){
  for(let j=0;j<63;j++){
   let u=j/62,v=(u-.5)*2.74+.16,L=77+6*cos(12*u)+2*sin(54*u)-17*exp(-((u-.51)**2)/.002);
   let x=84+L*sin(v),y=90-L*cos(v);
   line('M84 90Q'+point(91+.3*L*sin(v),90-.5*L*cos(v))+' '+point(x,y),j%3===0?.95:.61,.98);
  }
  line('M84 90Q80 109 60 117',1.7);
 }else if(i===1){
  for(let j=0;j<36;j++){
   let d='M8 88';
   for(let m=1;m<=68;m++){
    let u=m/68,z=sin(u*PI);
    d+=' L'+point(8+160*u,88-48*u-z*(25*sin(TAU*u)+23*cos(.172*j+TAU*u)+12*sin(3.6*PI*u+j*.34)))
   }
   line(d,.79,.85);
  }
  ring(8,88,2.6);ring(168,40,2.6)
 }else if(i===2){
  let x=3,y=7,z=19,d='';
  for(let n=0;n<2300;n++){
   const dx=10*(y-x),dy=x*(28-z)-y,dz=x*y-z*8/3;
   x+=.005*dx;y+=.005*dy;z+=.005*dz;
   if(n>100&&n%3===0)d+=(d?' L':'M')+point(88+x*3.95,117-z*2.25-x*.44)
  }line(d,.59,.95)
 }else if(artList[i].key==='deviations'){
  ring(88,61,53);ring(88,61,49.8);
  for(let j=0;j<48;j++){
   const a=j*TAU/48,r=j%6?50:47;
   line('M'+point(88+r*cos(a),61+r*sin(a))+'L'+point(88+53*cos(a),61+53*sin(a)),.68,.8)
  }
  svg+='<g transform="rotate(-16 88 61)">';
  line('M6 61H170',.9);
  for(let j=1;j<16;j++){
   const x=9+j*158/16,h=41*deviation(j/16,0,0);
   line('M'+point(x,61-h)+'L'+point(x,61+h),.62,.54)
  }
  for(const sign of [-1,1])for(let j=0;j<=12;j++){
   let d='';
   for(let k=0;k<=80;k++)d+=(k?'L':'M')+point(9+158*k/80,61+sign*41*deviation(k/80,j/6-1,0));
   line(d,j%6?.62:1.17,j%6?.85:1)
  }
  ring(9,61,2.2);ring(167,61,2.2);svg+='</g>';
 }else{
  ring(127,26,12);ring(127,26,14.5);
  for(let j=0;j<25;j++){
   let d='M4 103';
   for(let m=1;m<=100;m++){
    let u=m/100,z=sin(PI*u)**.7,h=69-2.05*j+8*sin(11*u+.13*j)+3*cos(17*u+j*.32)+2*sin(48*u);
    d+=' L'+point(4+168*u,103-h*z)
   }line(d,j%5?.6:1)
  }
 }
 return svg+'</svg>'
}
const shelf=$('#shelf'),volumes=$('#volumes');
const covers=[],entries=[];
const markKey=i=>'column-'+data[i].slug;
const saved=new Set((preference('marks')||'').split(',').filter(Boolean));
const isSaved=i=>saved.has(markKey(i));

function layout(list){
 shelf.hidden=list;notes.hidden=!list;
 $('#volView').setAttribute('aria-pressed',!list);$('#listView').setAttribute('aria-pressed',list)
}
$('#volView').onclick=()=>{layout(false);preference('view','books')};
$('#listView').onclick=()=>{layout(true);preference('view','list')};
layout(preference('view')==='list');
function mark(i){
 const yes=isSaved(i);
 entries[i].classList.toggle('saved',yes);covers[i].classList.toggle('saved',yes);
 covers[i].setAttribute('aria-label',(yes?'已收藏 · ':'')+data[i].title);
 $('#save').setAttribute('aria-pressed',yes);
 $('#save').setAttribute('aria-label',yes?'取消收藏专栏':'收藏专栏');
}
function collectionSection(host,c){
 const section=document.createElement('section');
 section.className='collection';
 section.dataset.shelf=c.id;
 const caption=document.createElement('div');
 caption.className='shelf-caption';
 const title=document.createElement('h3'),sub=document.createElement('i'),count=document.createElement('small');
 title.id=host.id+'-'+c.id;
 title.textContent=c.title;
 sub.lang='en';sub.textContent=c.subtitle;
 count.textContent=c.books.length+' 册　·　'+c.books.reduce((sum,b)=>sum+b.studies.length,0)+' 篇';
 section.setAttribute('aria-labelledby',title.id);
 caption.append(title,sub,count);section.append(caption);host.append(section);
 return section
}
function bookButton(i,view){
 const d=data[i],button=document.createElement('button');
 button.type='button';button.className=view;
 button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','reader');
 button.dataset.binding=d.binding||'evergreen';
 button.dataset.column=d.slug;
 button.onclick=()=>openColumn(i);
 const maths=d.slug==='mathematical-methods';
 if(view==='note'){
  button.innerHTML='<span class="no"></span><span class="title"></span><span class="kind"></span><span class="count"></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12"/></svg>';
  button.classList.toggle('math-edition',maths);
  button.querySelector('.no').textContent=bookNumber(i);
  setColumnTitle(button.querySelector('.title'),d);
  button.querySelector('.kind').textContent=d.subject||'';
  button.querySelector('.count').textContent=d.studies.length?d.studies.length+' 篇':'待更新'
 }else{
  button.innerHTML='<span class="book"><span class="jacket"><span class="plateNo">Nº &nbsp;'+bookNumber(i)+'</span><span class="plateTitle"></span>'+etching(artFor(d))+'<span class="bm"></span></span></span>';
  button.querySelector('.jacket').classList.toggle('math-edition',maths);
  setColumnTitle(button.querySelector('.plateTitle'),d)
 }
 return button
}
$('.sampletag').textContent=data.length+' 个专栏';
$('.pagefoot').hidden=data.length<2;
const narrowShelf=matchMedia('(max-width:740px)');
for(const c of columnShelves){
 if(!c.books.length)continue;
 const display=collectionSection(volumes,c),list=collectionSection(notes,c);
 const books=c.books.map(d=>{
  const i=data.indexOf(d);
  covers[i]=bookButton(i,'volume');
  entries[i]=bookButton(i,'note');
  list.append(entries[i]);mark(i);
  return covers[i]
 });
 // Each tier has its own walnut ledge. Reuse the buttons to retain marks and handlers.
 function arrange(){
  const perRow=narrowShelf.matches?2:3;
  for(const el of display.querySelectorAll('.rack,.plank'))el.remove();
  for(let i=0;i<books.length;i+=perRow){
   const rack=document.createElement('div'),plank=document.createElement('div');
   rack.className='rack';plank.className='plank';plank.setAttribute('aria-hidden','true');
   rack.append(...books.slice(i,i+perRow));display.append(rack,plank)
  }
 }
 arrange();
 if(books.length>2)narrowShelf.addEventListener('change',arrange)
}

function partHash(d, key){ return columnHash(d)+(key?'/'+key:'') }
function selectedPart(d){
 const key=location.hash.slice(columnHash(d).length+1);
 return d.parts?.some(v=>v.id===key)?key:''
}
// Keep short books searchable as a second volume is added.
function volumeSearch(bar,group,track,d){
 const wrap=document.createElement('label'),box=document.createElement('input');
 wrap.className='volume-search';
 wrap.innerHTML='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';
 const volumes=track===group?[...group.querySelectorAll('details.part')]:[];
 const expand=bar.querySelector('.parts-toggle');
 let opened;
 box.type='search';box.placeholder=volumes.length?'查找全书':'查找本卷';box.setAttribute('aria-label',box.placeholder);
 wrap.append(box);bar.append(wrap);
 const empty=document.createElement('p');empty.className='no-matches';
 empty.setAttribute('role','status');empty.hidden=true;group.append(empty);
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
 const rows=Array.from(track.querySelectorAll('li'),li=>{
  const link=li.querySelector('a'),p=d.studies.find(item=>item.slug===link.dataset.slug);
  return {li,link,text:norm([d.title,d.subject,d.parts.find(v=>v.id===p.volume)?.name,p.code,p.title,p.researchPeriod,p.keywords].join(' '))}
 });
 function apply(){
  const terms=box.value.trim().split(/\s+/).map(norm);
  if(box.value&&!volumes.length)track.open=true;
  for(const r of rows)r.li.hidden=!terms.every(term=>r.text.includes(term));
  if(volumes.length){
   const active=!!box.value.trim();
   if(active&&!opened)opened=volumes.map(v=>v.open);
   expand.hidden=active;
   volumes.forEach((v,i)=>{
    v.hidden=active&&!v.querySelector('li:not([hidden])');
    if(active)v.open=!v.hidden;
    else if(opened)v.open=opened[i]
   });
   if(!active){
    opened=null;
    const all=volumes.every(v=>v.open);
    expand.textContent=all?'收起全部':'展开全部';
    expand.setAttribute('aria-expanded',String(all))
   }
  }
  empty.hidden=rows.some(r=>!r.li.hidden);
  empty.textContent=empty.hidden?'':'没有匹配的文章';
  if(d.slug==='vibe-quant')breadthRefresh()
 }
 box.addEventListener('input',apply);
 if(location.protocol!=='file:'&&rows.length>0){
  box.addEventListener('focus',()=>{
   // Load each article independently so a slow or unavailable page never hides other matches.
   Promise.allSettled(rows.map(async row=>{
    const res=await fetch(row.link.href);
    if(!res.ok)return;
    const doc=new DOMParser().parseFromString(await res.text(),'text/html');
    row.text+=norm(Array.from(doc.querySelectorAll('.mast .deck,article'),el=>el.textContent).join(' '));
    if(box.isConnected&&box.value)apply()
   }))
  },{once:true})
 }
}

function fillContents(d){
 clearSky();
 const tools=$('#reader .tools');
 tools.querySelector('#vqSearch')?.remove();
 let search=tools.querySelector('.catalogue-link');
 if(d.catalogue){
  if(!search){
   search=document.createElement('a');search.className='catalogue-link';
   search.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>全书检索';
   tools.prepend(search);
  }
  search.href=d.catalogue;
 }else search?.remove();
 if(!d.parts?.length)return baseContents(d);
 const body=$('#content');body.replaceChildren();
 const add=(parent,tag,cls,txt)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(txt)el.textContent=txt;
  parent.append(el);return el
 };
 if(d.intro)add(body,'p','volume-deck',d.intro);
 const bar=add(body,'div','tocLabel');
 const named=d.parts.filter(part=>part.id!=='Z').length;
 add(bar,'span','',named+' 卷'+(named<d.parts.length?'与附录':'')+'　·　'+d.studies.length+' 篇');
 if(d.slug==='mathematical-methods'){
  bar.firstElementChild.textContent=named+' 卷 · '+d.studies.length+' 篇独立推导';
  const link=add(bar,'a','method-list','数学总目 ↗');link.href=d.catalogue;
 }
 const turnCount=d.studies.filter(s=>s.turningPoint).length;
 if(d.catalogue&&turnCount){
  const link=add(bar,'a','turn-list',turnCount+' 处转折');
  link.href=d.catalogue+'#turns';
  link.prepend(turnLeaf());link.title='按研究顺序阅读金叶标出的转折篇目'
 }
 const methods=d.studies.filter(v=>v.methodArticle).length;
 if(d.catalogue&&methods){
  const tally=bar.firstElementChild;
  tally.classList.add('full-count');
  const shortCount=add(bar,'span','short-count',d.studies.length+' 篇');tally.after(shortCount);
  const methodLink=add(bar,'a','method-list',methods+' 篇方法');
  methodLink.href=d.catalogue+'#methods';methodLink.title='阅读统计学习与模型推导';
 }
 const single=d.parts.length===1&&!d.catalogue;
 // When the entries share one date, print it once in the volume heading.
 const first=d.studies[0];
 const sharedPeriod=single&&d.studies.length>2&&first.researchPeriod&&
  d.studies.every(p=>p.researchPeriod===first.researchPeriod&&p.periodLabel===first.periodLabel&&!p.methodArticle&&!p.turningPoint);
 if(sharedPeriod){
  bar.classList.add('shared-period');
  bar.firstElementChild.textContent=(first.periodLabel||'研究时间')+'　'+first.researchPeriod.replace(/ /g,'')
 }
 const jump=add(bar,'button','parts-toggle','展开全部');
 jump.type='button';jump.setAttribute('aria-expanded','false');
 const group=add(body,'div','parts'),active=selectedPart(d),tracks=[];
 const reveal=s=>requestAnimationFrame(()=>{
  if(!reader.open)return;
  copy.scrollTo({top:copy.scrollTop+s.getBoundingClientRect().top-copy.getBoundingClientRect().top-10,behavior:'instant'})
 });
 function syncToggle(){
  const all=tracks.length>0&&tracks.every(x=>x.open);
  jump.textContent=all?'收起全部':'展开全部';
  jump.setAttribute('aria-expanded',String(all))
 }
 function renderPapers(list,papers){
  for(const paper of papers){
   const li=add(list,'li',''),item=add(li,'a','');
   item.href='studies/'+encodeURIComponent(paper.slug)+'.html';item.dataset.slug=paper.slug;
   item.addEventListener('click',ev=>{
    if(!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey&&d.parts.some(x=>x.id===paper.volume))
     history.replaceState({...history.state,fromStudy:paper.slug},'',partHash(d,paper.volume))
   });
   add(item,'span','seq',paper.code||num(d.studies.indexOf(paper)));
   const label=add(item,'span','paperTitle',paper.title);
   if(paper.researchPeriod&&!sharedPeriod)add(label,'small','',(paper.periodLabel||'研究时间')+'　'+paper.researchPeriod.replace(/ /g,''));
   else if(paper.date&&!sharedPeriod)add(label,'small','',paper.date);
   if(paper.methodArticle){
    item.classList.add('essay-method');
    const line=label.querySelector('small');
    if(line)add(line,'span','method-kind','方法篇')
   }
   if(paper.turningPoint){
    item.classList.add('is-turn');
    item.title=paper.turningPoint;
    const mark=add(label.querySelector('small')||label,'span','turn-label','研究转折');
    mark.prepend(turnLeaf());
   }
   add(item,'span','east','→')
  }
 }
 for(const part of d.parts){
  const papers=d.studies.filter(item=>item.volume===part.id);
  if(!papers.length)continue;
  const details=add(group,'details','part');details.open=single||active===part.id;
  const summary=add(details,'summary','');summary.id='part-'+part.id;
  add(summary,'i','',part.id==='Z'?'附':part.id);
  const name=add(summary,'b','',part.name);
  const turns=papers.filter(p=>p.turningPoint);
  if(turns.length){
   const mark=add(name,'span','turn-hint');
   mark.title='研究转折 · '+turns.map(p=>p.code+' '+p.title).join('、');
   mark.setAttribute('aria-label',mark.title);mark.setAttribute('role','img');
   mark.append(turnLeaf());
  }
  add(summary,'small','',papers.length+' 篇');
  renderPapers(add(details,'ol','toc'),papers);
  tracks.push(details);
  summary.onclick=ev=>{
   if(d.slug==='vibe-quant'&&$('#vqQuery')?.value.trim()){
    ev.preventDefault();if(!details.hidden)reveal(summary);return
   }
   ev.preventDefault();const opening=!details.open;
   if(opening)for(const el of tracks)el.open=false;
   details.open=opening;
   history.replaceState(history.state,'',partHash(d,opening?part.id:''));
   if(opening)reveal(summary);
   syncToggle();
  };
  if(details.open&&active){
   const focus=Array.from(details.querySelectorAll('a')).find(x=>x.dataset.slug===history.state?.fromStudy);
   if(focus||!single)reveal(focus||summary)
  }
 }
 const extra=d.studies.filter(p=>!d.parts.some(part=>p.volume===part.id));
 if(extra.length)renderPapers(add(group,'ol','toc'),extra);
 jump.onclick=()=>{
  const open=!tracks.every(x=>x.open);
  for(const el of tracks)el.open=open;
  history.replaceState(history.state,'',partHash(d,''));
  syncToggle()
 };
 if(single&&tracks.length===1){
  jump.remove();volumeSearch(bar,group,tracks[0],d)
 }else if(['daily-long-short','vibe-quant'].includes(d.slug)&&tracks.length>1){
  bar.style.flexWrap='wrap';
  volumeSearch(bar,group,group,d)
 }

 if(d.slug==='vibe-quant'){
  $('#kind').textContent='Miscellany';
  const count=bar.firstElementChild;
  count.textContent=d.parts.length+' 卷 · '+d.studies.length+' 篇';
  const heading=document.createElement('h4');
  heading.textContent='分卷目录';bar.prepend(heading);
  // Keep each date with its separator, allowing the subject to wrap as a unit.
  for(const name of group.querySelectorAll('.part summary b')){
   const text=name.firstChild;
   if(text?.nodeType!==Node.TEXT_NODE)continue;
   const parts=text.data.match(/^(.+?\s·\s)(.+)$/u);
   if(!parts)continue;
   const date=document.createElement('span'),subject=document.createElement('span');
   date.textContent=parts[1];subject.textContent=parts[2];
   text.replaceWith(date,subject)
  }
  const input=bar.querySelector('.volume-search input');
  if(input){
   const button=document.createElement('button');
   button.type='button';button.className='ico tip';button.id='vqSearch';
   button.setAttribute('aria-label','查找全书');
   button.setAttribute('aria-expanded','false');
   input.id='vqQuery';button.setAttribute('aria-controls',input.id);
   button.append(bar.querySelector('.volume-search svg').cloneNode(true));
   tools.prepend(button);
   function toggleSearch(open){
    bar.classList.toggle('searching',open);
    button.setAttribute('aria-expanded',String(open));
    if(open){
     copy.scrollTop=0;input.focus()
    }else{
     if(input.value){input.value='';input.dispatchEvent(new Event('input'))}
     button.focus()
    }
   }
   button.onclick=()=>toggleSearch(!bar.classList.contains('searching'));
   input.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
     event.preventDefault();event.stopPropagation();toggleSearch(false)
    }
   })
  }
 }
 syncToggle();showPaperMarks()
}
function baseContents(d){
 const body=$('#content');
 body.replaceChildren();
 if(d.intro){
  const intro=document.createElement('p');intro.className='introtext';
  intro.textContent=d.intro;body.append(intro)
 }
 const label=document.createElement('div');label.className='tocLabel';
 if(!d.studies.length){
  label.textContent='专栏目录';
  const empty=document.createElement('p');empty.className='introtext';
  empty.textContent='暂未收录子研究。';
  body.append(label,empty);
  return
 }
 label.innerHTML='<span>专栏目录</span><span>共 '+d.studies.length+' 篇</span>';
 const list=document.createElement('ol');list.className='toc';list.setAttribute('aria-label',d.title+'子研究');
 for(const [index,paper] of d.studies.entries()){
  const item=document.createElement('li'),link=document.createElement('a');
  link.href='studies/'+encodeURIComponent(paper.slug)+'.html';
  link.innerHTML='<span class="seq" aria-hidden="true">'+num(index)+'</span><span class="paperTitle"></span><span class="east" aria-hidden="true">→</span>';
  link.querySelector('.paperTitle').textContent=paper.title;
  link.dataset.slug=paper.slug;
  item.append(link);list.append(item);
 }
 body.append(label,list);showPaperMarks()
}
function showPaperMarks(){
 for (const a of document.querySelectorAll('.toc a[data-slug]')){
  const yes=preference('paper.'+a.dataset.slug)==='1';
  a.classList.toggle('marked',yes);
  a.setAttribute('aria-label',(yes?'已收藏 · ':'')+a.querySelector('.paperTitle').textContent)
 }
}
let opened=-1,anchor=null,locking=false,plateDraw,plateTime=0,plateLast=0;
const panel=$('.openbook'),copy=$('#reader .copy'),flight=$('#flight');
function plateFrame(){
 if(opened<0||!plateDraw)return;
 const g=$('#plate').getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);
 g.clearRect(0,0,g.canvas.width,g.canvas.height);g.lineCap=g.lineJoin='round';
 if(g.canvas.width===g.canvas.height)g.scale(g.canvas.width/760,g.canvas.height/760);
 plateDraw(g,plateTime,true);g.restore()
}
function preparePage(i){
 opened=i;plateDraw=null;copy.scrollTop=0;copy.closest('#leaf').style.removeProperty('--turn');
 const d=data[i],illustration=artList.find(a=>a.key===d.plateArt)||artList[artFor(d)];
 panel.dataset.binding=d.binding||'evergreen';
 panel.classList.toggle('math-edition',d.slug==='mathematical-methods');setColumnTitle($('#headline'),d);$('#kind').textContent=d.subject||'研究专栏';
 fillContents(d);
 $('#folioId').textContent=(author.alias||author.name).toUpperCase()+'   /   VOL. '+bookNumber(i);
 $('#plateName').textContent=d.slug==='mathematical-methods'?'':illustration.name;
 const canvas=$('#plate');
 canvas.width=illustration.side||760;canvas.height=illustration.side||546;
 canvas.dataset.illustration=illustration.key;
 canvas.setAttribute('aria-label',illustration.desc);
 $('#pageIndex').textContent='Nº '+bookNumber(i);
 $('#pageIndex').setAttribute('aria-label','专栏编号 '+bookNumber(i)+'，共 '+data.length+' 个专栏');
 $('#earlier').disabled=!i;$('#later').disabled=i===data.length-1;
 mark(i);
 const factor=px;px=1;
 try{plateDraw=illustration.draw(generator(illustration.seed))}finally{px=factor}
 plateTime=reduced.matches?8.6:illustration.start;plateLast=0;plateFrame()
}
function columnOrigin(i){return i<0?null:shelf.hidden?entries[i]:covers[i]}
function turnTo(i){
 if(locking||i<0||i>=data.length||i===opened)return;
 const f=i>opened?1:-1;anchor?.classList.remove('taken');anchor=columnOrigin(i);
 anchor.classList.add('taken');preparePage(i);
 history.replaceState(history.state,'',columnHash(data[i]));
 if(!reader.contains(document.activeElement)||document.activeElement.disabled)$('#close').focus({preventScroll:true});
 if(!reduced.matches){
  copy.animate([{opacity:.25,transform:'translateX('+f*20+'px)'},{opacity:1,transform:'none'}],{duration:295,easing:'ease-out'});
  $('#plate').animate([{opacity:.12},{opacity:1}],{duration:380})
 }
}
function fly(close){
 if(reduced.matches)return Promise.resolve();
 const a=panel.getBoundingClientRect(),src=(anchor?.querySelector('[data-binding=indigo] > .book')||anchor)?.getBoundingClientRect(),right=$('#leaf').getBoundingClientRect();
 const isBook=anchor&&anchor.classList.contains('volume')&&innerWidth>860;
 const dur=isBook?close?440:625:close?260:370;
 const opt={duration:dur,easing:'cubic-bezier(.24,.73,.33,1)',direction:close?'reverse':'normal',fill:'both'};
 const anims=[];
 if(src&&isBook){
  // The moving N01 jacket retains its cloth proportions as it reaches the gutter.
  if(anchor.dataset.binding==='indigo')right.width=right.height*.651;
  const jacket=anchor.querySelector('.jacket').cloneNode(true);
  const book=document.createElement('div');book.dataset.binding=anchor.dataset.binding;book.className='flying';book.append(jacket);
  Object.assign(book.style,{left:right.x+'px',top:right.y+'px',width:right.width+'px',height:right.height+'px'});
  flight.replaceChildren(book);
  const dx=src.x-right.x,dy=src.y-right.y+(src.height-right.height)/2;
  anims.push(book.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale('+src.width/right.width+','+src.height/right.height+')',opacity:1},
   {transform:'translate('+(-right.width*.097)+'px,0) scale(.91)',offset:.42,opacity:1},
   {transform:'perspective(1900px) rotateY(-18deg)',offset:.57,opacity:1},
   {transform:'perspective(1900px) rotateY(-93deg)',offset:.84,opacity:0},
   {transform:'perspective(1900px) rotateY(-138deg)',opacity:0}],opt));
  anims.push(panel.animate([{opacity:0,transform:'scale(.82)',clipPath:'inset(0 0 0 46%)'},{offset:.37,opacity:0,transform:'scale(.89)',clipPath:'inset(0 0 0 46%)'},{offset:.60,opacity:1,transform:'scale(.97)',clipPath:'inset(0 0 0 46%)'},{opacity:1,transform:'scale(1)',clipPath:'inset(-90px)'}],opt))
 }else if(src&&opened>=0){
  const ox=(src.left+src.width*.5)-(a.left+a.width*.5),oy=src.y+src.height*.5-a.top-a.height*.5;
  const entry='translate('+ox+'px,'+oy+'px) scale('+Math.min(1,src.width/a.width)+','+Math.min(.8,src.height/a.height)+')';
  anims.push(panel.animate([{opacity:.08,transform:entry},{opacity:1,transform:'none'}],opt));
  anims.push(copy.animate([{opacity:0},{offset:.42,opacity:0},{opacity:1}],opt))
 }else anims.push(panel.animate([{opacity:.1,transform:'translateY(10px)'},{opacity:1,transform:'none'}],opt));
 return Promise.all(anims.map(anim=>anim.finished.catch(()=>{}))).then(()=>{for(const anim of anims)anim.cancel();flight.replaceChildren()})
}
async function unfold(i){
 if(reader.open||locking)return;
 locking=true;anchor=columnOrigin(i);cursor.x=cursor.y=cursor.tx=cursor.ty=0;
 preparePage(i);reader.showModal();$('#close').focus({preventScroll:true});
 anchor?.classList.add('taken');await fly(false);locking=false;
 if(pendingClose){pendingClose=false;shut()}else if(syncLater){syncLater=false;syncColumn()}
}
let pendingClose=false;
async function shut(){
 if(locking){pendingClose=true;return}
 if(!reader.open)return;locking=true;
 const source=anchor;
 // A keyboard page turn may have moved the book to another shelf.
 if(source){
  const bounds=source.getBoundingClientRect();
  if(bounds.top<0||bounds.bottom>innerHeight)source.scrollIntoView({block:'center',behavior:'instant'})
 }
 await fly(true);clearSky();anchor?.classList.remove('taken');reader.close();opened=-1;plateDraw=null;anchor=null;locking=false;pendingClose=false;last=0;
 if(source)source.focus({preventScroll:true});
 // Fragment navigation can move focus to the body after the dialog closes.
 if(source?.dataset.column==='vibe-quant')requestAnimationFrame(()=>{
  if(!reader.open&&document.activeElement===document.body)source.focus({preventScroll:true})
 });
 if(syncLater){syncLater=false;syncColumn()}
}
$('#save').onclick=()=>{
 if(opened<0)return;
 if(isSaved(opened))saved.delete(markKey(opened));else saved.add(markKey(opened));
 preference('marks',Array.from(saved).join(','));mark(opened)
};
$('#earlier').onclick=()=>turnTo(opened-1);
$('#later').onclick=()=>turnTo(opened+1);
$('#close').onclick=dismiss;
reader.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
reader.onclick=e=>{if(e.target===reader)dismiss()};
reader.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#vqSearch')?.getAttribute('aria-expanded')==='true'){
  e.preventDefault();$('#vqSearch').click();return
 }
 if(opened<0)return;
 if(e.target.matches('input,textarea'))return;
 if(data.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();turnTo(opened+(e.key==='ArrowRight'?1:-1))}
});


// Each column has an address. History restores the book when returning from a study.
function openColumn(i){
 if(locking||reader.open)return;
 history.pushState({fromShelf:true},'',columnHash(data[i]));
 unfold(i);
}
function syncColumn(){
 const i=data.findIndex(d=>location.hash===columnHash(d)||location.hash.startsWith(columnHash(d)+'/'));
 if(locking){syncLater=true;return}
 if(i<0){if(reader.open)shut();return}
 if(reader.open&&opened===i){copy.scrollTop=0;fillContents(data[i]);return}
 if(!reader.open){
  const row=columnOrigin(i);
  const {top,bottom}=row.getBoundingClientRect();
  if(bottom<0||top>innerHeight)row.scrollIntoView({block:'center',behavior:'instant'});
  unfold(i);
 }else turnTo(i);
}
function dismiss(){
 if(history.state?.fromShelf){history.back();return}
 history.replaceState(null,'',location.href.split('#')[0]);
 shut()
}
let syncLater=false;
window.addEventListener('storage',e=>{if(e.key?.startsWith('viridis.paper.'))showPaperMarks()});
window.addEventListener('popstate',syncColumn);
window.addEventListener('pageshow',e=>{
 if(e.persisted){
  showPaperMarks();

 }
 syncColumn()
});
