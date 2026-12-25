'use strict';
const $=s=>document.querySelector(s);
const PI=Math.PI, TAU=2*PI, {sin,cos,sqrt,abs,pow,min,max,exp,floor}=Math;
const sat=v=>max(0,min(1,v)), mix=(a,b,k)=>a+(b-a)*k, ease=x=>(x=sat(x),x*x*(3-2*x)),num=i=>String(i+1).padStart(2,'0');
function generator(s){return ()=>{s=(s+0x6D2B79F5)|0;let a=Math.imul(s^(s>>>15),1|s);a=(a+Math.imul(a^(a>>>7),61|a))^a;return ((a^(a>>>14))>>>0)/4294967296}}
function normal(r){return sqrt(-2*Math.log(1-r()))*cos(TAU*r())}

const icons={close:'M5 5l14 14M19 5 5 19',moon:'M20.6 14A8.9 8.9 0 0 1 10 3.4 8.9 8.9 0 1 0 20.6 14Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5'};
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
const root=document.documentElement;
const columnHash=column=>'#column/'+encodeURIComponent(column.slug);
for(let i=0;i<18;i++)$('#mark').innerHTML+='<ellipse cx="0" cy="-9" rx="4.4" ry="11.4" transform="rotate('+20*i+')"/>';
function materials(){
 const root=document.documentElement,r=generator(7223);
 function texture(name,w,h,fn){
  const b=document.createElement('canvas');b.width=w;b.height=h;
  const g=b.getContext('2d');fn(g,w,h);
  root.style.setProperty('--'+name,'url("'+b.toDataURL('image/png')+'")')
 }
 function raster(g,w,h,pixel){
  const out=g.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)out.data.set(pixel(x,y),4*(y*w+x));
  g.putImageData(out,0,0)
 }
 texture('fiber',210,210,(g,w,h)=>raster(g,w,h,()=>[76,59,27,r()**3*14]));
 texture('weave',140,140,(g,w,h)=>raster(g,w,h,(x,y)=>{
  const k=(x%2-.5)*.36+(y%2-.5)*.44+(r()-.5)*1.2;
  return k>.08?[255,247,237,abs(k)*28]:[18,15,9,abs(k)*39]
 }));
 const table=Float32Array.from({length:8192},()=>2*r()-1);
 function noise(x){
  let i=floor(x),u=x-i;return mix(table[i&8191],table[(i+1)&8191],u*u*(3-2*u))
 }
 texture('walnut',1536,112,(g,w,h)=>{
  const base=[96,59,39];
  raster(g,w,h,(x,y)=>{
   let X=x/570,Y=y*.068;
   const warp=.71*noise(3*X)+.21*noise(9*X+19)+.08*noise(21*X+103);
   let t=Y+warp*(.54+.41*sin(Y*.67-2*X))+.37*sin(2.4*X-.45*Y)+.015*noise(x*.079+Y);
   const p=2.37*t+.58*noise(1.1*t)+.24*cos(t+2*X);
   const band=pow(.5+.5*sin(TAU*p),3);
   let lum=16*noise(t*1.07)+9*noise(17.4*t)+8*noise(t*54)+6*noise(x*.008+t*84)+5*noise(x*.021+y*17)+9*(r()-.5)-14*band;
   if(noise(x*.035+t*51)>.79)lum-=16;
   return [base[0]+lum*1.25,base[1]+lum,base[2]+lum*.73,255]
  })
 });
 texture('leaves',550,480,(g)=>{
  g.fillStyle=g.strokeStyle='#35492e';
  function sprig(x,y,a,len,d){
   const u=x+len*cos(a),v=y+len*sin(a);
   g.lineWidth=d*1.35+1.35;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)*.5+8,(y+v)*.5-15,u,v);g.stroke();
   if(d){sprig(u,v,a-.24-r()*.42,len*.73,d-1);sprig(u,v,a+.26+r()*.4,len*.69,d-1)}
   if(d<2)for(let i=0;i<5;i++){
    g.save();g.translate(mix(x,u,i*.2),mix(y,v,i*.2));g.rotate(a+(i%2?-1:1)*(.52+r()*.62));g.scale(.48+r()*.74,.54+r()*.73);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(29,-19,58,-10,94,2);g.bezierCurveTo(51,10,22,26,0,0);g.fill();g.restore()
   }
  }
  sprig(-85,-42,.77,165,3);sprig(99,-112,.79,127,2);
 })
}
materials();
function preference(k,v){
 try{if(v!==undefined)localStorage.setItem('viridis.'+k,v);else return localStorage.getItem('viridis.'+k)}catch{}
}


// A page-wide layer behind the type. Each fan turns and drifts on its own clock.
function leafFall(){
 const field=document.createElement('div');
 field.className='falling';field.setAttribute('aria-hidden','true');
 $('#canopy').after(field);
 const settings=[
 // x%, progress, width (px), fall time, opacity, warm tint
  [4,.41,36,19,.84,0], [95,.22,37,20,.84,0], [48,.15,26,24,.67,1],
  [16,.66,25,24,.49,0], [69,.84,23,20,.42,1], [34,.39,19,21,.28,0],
  [84,.59,30,16,.65,0], [6,.92,24,15,.69,1], [96,.74,32,25,.79,1],
  [78,.105,24,22,.48,0], [42,.79,29,27,.55,0], [27,.08,22,17,.55,0],
  [57,.565,25,18,.63,1], [14,.26,22,25,.32,1], [53,.96,20,21,.35,0]
 ];
 const rand=generator(901);
 for(const [x,progress,w,period,alpha,warm] of settings){
  const leaf=document.createElement('div');leaf.className='drop'+(warm?' amber':'');
  const a=rand(),b=rand(),c=rand();
  leaf.style.cssText='left:'+x+'%;--w:'+w+'px;--alpha:'+alpha+';--fall:'+period+'s;--drift:'+(4+a*4)+'s;--spin:'+(5+b*6)+'s;--start:'+(-progress*period)+'s;--shift:'+(a*4-2)+'vw;--twist:'+(c*280-140)+'deg;--gust:'+(12+23*b)+'px';
  const veins=[];
  for(let k=0;k<=22;k++){
   const u=k/22,angle=(u-.5)*2.41,r=33+1.7*sin(8*u)+.8*cos(49*u)-9*exp(-((u-.49)**2)/.0019);
   const dx=r*sin(angle),dy=-r*cos(angle);
   veins.push('M36 41Q'+(36+dx*.51+1.8)+' '+(41+dy*.39)+' '+(36+dx)+' '+(41+dy));
  }
  leaf.innerHTML='<div class="drift"><svg viewBox="0 0 72 70" fill="none">'+
    '<path d="M36 40Q35 54 23 62" stroke="var(--stem)" stroke-width="1.65" stroke-linecap="round"/>'+
    '<path d="M36 41Q22 31 5 29Q6 22 12 18L13 17L14 18Q18 11 26 10Q31 7 34 9L36 17L39 8Q48 8 52 13L54 12Q65 18 67 29Q51 31 36 41Z" fill="var(--face)"/>'+
    '<path d="M36 41Q43 24 39 8Q48 8 52 13L54 12Q65 18 67 29Q51 31 36 41Z" fill="var(--fold)"/>'+
    '<path d="'+veins.join('')+'" stroke="var(--vein)" opacity=".58" stroke-width="1.12"/></svg></div>';
  field.append(leaf)
 }
}
$('.brand .wordmark').textContent=author.alias||author.name;
$('footer span').textContent=(author.name||author.alias)+'   ·   Notes on Randomness';
leafFall();
