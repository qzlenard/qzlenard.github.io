const html=document.documentElement,one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const get=k=>{try{return localStorage.getItem('viridis.'+k)==='1'}catch{return false}};
const set=(k,v)=>{try{localStorage.setItem('viridis.'+k,v?'1':'0')}catch{}};
function state(){
 let dark=get('night');html.toggleAttribute('data-night',dark);
 one('#night').textContent=dark?'☼':'☾';one('#night').setAttribute('aria-label',dark?'浅色模式':'深色模式');
 for(const a of all('[data-save]')){
   const liked=get('paper.'+a.dataset.save);
   a.setAttribute('aria-pressed',liked);a.textContent=liked?'已收藏':'收藏'
 }
}
one('#night').onclick=()=>{set('night',!get('night'));state()};
for(const el of all('[data-save]'))el.onclick=()=>{const key='paper.'+el.dataset.save;set(key,!get(key));state();if(one('#find'))update()};
let ref=new URLSearchParams(location.search).get('study');const query=one('#find'),filter=one('#filter');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-_–—.]/g,'');
function update(){
 const only=filter.value,words=query.value.trim().split(/\s+/).map(norm);
 let n=0;
 for(let row of all('.topic')){
   const q=query.value.trim().toUpperCase(),isArticle=/^[A-Z][1-9](\.[1-9])?$/.test(q),isChapter=/^[A-Z]0[1-9]$/.test(q);
   const hit=isArticle?row.dataset.articles.split(',').includes(q):isChapter?q===row.id:words.every(t=>row.dataset.index&&norm(row.dataset.index).includes(t));
   const kept=only==='all'||row.dataset.type.split(' ').includes(only)||only==='star'&&get('paper.'+row.dataset.slug);
   row.hidden=!(hit&&kept);if(!row.hidden)n++
 }
 for(let section of all('.volume')){
   const total=section.querySelectorAll('.topic:not([hidden])').length;
   section.hidden=!total;one('[data-link="'+section.id+'"]').hidden=!total;
   one('[data-link="'+section.id+'"] em').textContent=total;
 }
 one('#counter').textContent=n+' 篇';one('#empty').hidden=!!n
}
function reset(){query.value='';filter.value='all';ref=null;try{history.replaceState(null,'',location.pathname)}catch{}update()}
if(query){
 if(ref)query.value=ref;
 for(const a of all('a[href^="#"]'))a.onclick=()=>{const t=document.getElementById(a.hash.slice(1));if(t?.hidden||t?.closest('[hidden]'))reset()};
 query.oninput=update;filter.onchange=update;
 for(const e of all('[data-clear]'))e.onclick=()=>{reset();query.focus()};
 function route(){
  const target=document.getElementById(location.hash.slice(1));if(!target)return;
  if(target.closest('[hidden]'))reset();
  if(target.matches('.topic'))target.scrollIntoView({block:'center'});
 }
 addEventListener('hashchange',route);update();route();
 const canvas=one('#plot'),ctx=canvas.getContext('2d'),fn=martingalePlate();
 const still=matchMedia('(prefers-reduced-motion: reduce), (max-width:730px)');
 let shown=false,frame=0,previous=0,seconds=0;
 function render(){
  ctx.save();ctx.setTransform(canvas.width/760,0,0,canvas.height/760,0,0);
  ctx.clearRect(0,0,760,760);fn(ctx,still.matches?10:seconds);ctx.restore()
 }
 canvas.addEventListener('samplechange',render);
 function animate(now){
  if(now-previous>=14){
   if(previous)seconds+=Math.min(.12,(now-previous)/1000);
   previous=now;render()
  }
  frame=requestAnimationFrame(animate)
 }
 function sync(){
  cancelAnimationFrame(frame);previous=0;render();
  if(shown&&!document.hidden&&!still.matches)frame=requestAnimationFrame(animate)
 }
 new IntersectionObserver(([e])=>{shown=e.isIntersecting;sync()}).observe(canvas);
 new MutationObserver(render).observe(html,{attributes:true,attributeFilter:['data-night']});
 document.addEventListener('visibilitychange',sync);still.addEventListener('change',sync);sync()
}else{
 one('#size').onclick=()=>{let large=html.toggleAttribute('data-large');one('#size').setAttribute('aria-pressed',large);one('#size').textContent=large?'A −':'A ＋'};
 function mark(){
  const a=all('.step').filter(x=>x.getBoundingClientRect().top<innerHeight*.43).at(-1)||one('.step');
  for(const k of all('.anchors a'))k.toggleAttribute('aria-current',k.hash==='#'+a.id);
  one('#rule').style.width=(100*scrollY/Math.max(1,html.scrollHeight-innerHeight))+'%';
 }
 addEventListener('scroll',mark,{passive:true});mark();
 if(one('#retention')){
  const slider=one('#retention'),out=one('#weights');
  function adjust(){
    const z=+slider.value;one('#zt').textContent=z.toFixed(2);
    const w=Array.from({length:7},(_,i)=>i===0?z**6:(1-z)*z**(6-i));
    out.replaceChildren(...w.map((v,i)=>{const el=document.createElement('div');el.style.setProperty('--height',v*100+'%');el.innerHTML='<small>'+(100*v).toFixed(1)+'%</small><b></b><span>'+['h₀','n₁','n₂','n₃','n₄','n₅','n₆'][i]+'</span>';return el}));
  }
  slider.oninput=adjust;adjust()
 }
}
function refresh(){state();if(query)update()}refresh();addEventListener('pageshow',refresh);addEventListener('storage',refresh);