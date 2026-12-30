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
const norm=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s\-_–—.]/g,'');
function update(){
 const only=filter.value,words=query.value.trim().split(/\s+/).map(norm);
 let n=0;
 for(let row of all('.topic')){
   const q=query.value.trim().toUpperCase(),isArticle=/^[A-Z][1-9](\.[1-9])?$/.test(q),isChapter=/^[A-Z][0-9]{2}$/.test(q);
   const hit=isArticle?row.dataset.articles.split(',').includes(q):isChapter?q===row.id:words.every(t=>row.dataset.index&&norm(row.dataset.index).includes(t));
   const kept=only==='all'||row.dataset.type.split(' ').includes(only)||only==='star'&&get('paper.'+row.dataset.slug);
   row.hidden=!(hit&&kept);if(!row.hidden)n++
 }
 for(let section of all('.volume')){
   const total=section.querySelectorAll('.topic:not([hidden])').length;
   section.hidden=!total;
   section.querySelector('h2 small').textContent=total+' 篇';one('[data-link="'+section.id+'"]').hidden=!total;
   one('[data-link="'+section.id+'"] em').textContent=total;
 }
 for(const v of all('.collection-title'))v.hidden=!all('aside [data-set="'+v.dataset.group+'"]:not([hidden])').length;
 one('#counter').textContent=n+' 篇';one('aside .line small').textContent=all('.volume:not([hidden])').length+' 卷 · '+n+' 篇';one('#empty').hidden=!!n
}
function reset(){query.value='';filter.value='all';ref=null;try{history.replaceState(null,'',location.pathname)}catch{}update()}
if(query){
 const view=new URLSearchParams(location.search).get('view');
 if(view&&[...filter.options].some(f=>f.value===view))filter.value=view;
 if(ref)query.value=ref;
 for(const a of all('a[href^="#"]'))a.onclick=()=>{const t=document.getElementById(a.hash.slice(1));if(t?.hidden||t?.closest('[hidden]'))reset()};
 function choose(){
  const url=new URL(location.href);url.searchParams.delete('study');url.hash='';
  if(query.value)url.searchParams.set('q',query.value);else url.searchParams.delete('q');
  if(filter.value!=='all')url.searchParams.set('view',filter.value);else url.searchParams.delete('view');
  try{history.replaceState(null,'',url.href)}catch{}update()
 }
 if(!ref)query.value=new URLSearchParams(location.search).get('q')||'';
 query.oninput=choose;filter.onchange=choose;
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
}else if(one('#size')){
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

// The bibliography is searchable offline. Its external links open only on demand.
if(one('#litquery')){
 const input=one('#litquery');
 function findPapers(){
  let words=input.value.trim().split(/\s+/).map(norm),count=0;
  for(const paper of all('.source')){
   const content=norm(paper.textContent+' '+paper.dataset.index+' '+paper.id);
   paper.hidden=!words.every(x=>content.includes(x));
   if(!paper.hidden)count++
  }
  for(const section of all('.volume')){
   let n=section.querySelectorAll('.source:not([hidden])').length;
   section.hidden=n===0;
   let link=one('[data-letter="'+section.id.slice(5)+'"]');link.hidden=!n;
   link.querySelector('em').textContent=n
  }
  one('#nomatch').hidden=!!count;one('#matches').textContent=count+' 份'
 }
 input.addEventListener('input',findPapers);
 one('#litclear').onclick=()=>{input.value='';findPapers();input.focus()};
 function showReference(){
   const el=document.getElementById(location.hash.slice(1));
   if(el?.closest('[hidden]')){input.value='';findPapers();el.scrollIntoView({block:'center'})}
 }
 findPapers();showReference();addEventListener('hashchange',showReference);
 addEventListener('pageshow',()=>{findPapers();showReference()})
}


// The reading path is explicit in the URL, independent of the reader's saved places.
const choosePath=()=>new URLSearchParams(location.search).get('route');
if(one('#paths')){
 const panel=one('#paths'),choices=all('[data-pick]');
 function openTopic(key,expand){
  if(!choices.some(link=>link.dataset.pick===key))key=choices[0].dataset.pick;
  for(const a of choices){
   if(key===a.dataset.pick)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')
  }
  for(const s of all('[data-journey]'))s.hidden=s.dataset.journey!==key;
  if(expand)panel.open=true
 }
 function restore(){openTopic(choosePath(),Boolean(choosePath())||location.hash==='#paths')}
 for(const a of choices)a.addEventListener('click',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const url=new URL(location.href);url.searchParams.set('route',a.dataset.pick);url.hash='paths';
  try{history.replaceState(null,'',url.href)}catch{}
  e.preventDefault();openTopic(a.dataset.pick,true)
 });
 restore();addEventListener('popstate',restore)
}
for(const el of all('[data-guided]'))if(el.dataset.guided===choosePath()){
 el.hidden=false;if(el.classList.contains('after'))one('.sides').hidden=true
}
// On small screens a native picker keeps the visible results close to the search field.
if(one('.volume')&&one('.tools')){
 const side=one('aside'),pipe=one('.tools'),jump=document.createElement('select'),links=all('aside a[data-link],aside a[data-letter]');
 jump.className='jump';jump.setAttribute('aria-label','选择分卷');
 jump.add(new Option('分卷',''));pipe.prepend(jump);
 for(const l of links){
  const id=l.hash.slice(1),nm=l.cloneNode(true);nm.querySelector('em')?.remove();nm.querySelector('i')?.remove();
  const opt=new Option(l.querySelector('i').textContent+'　'+nm.textContent,id);jump.add(opt);
  function tone(){opt.hidden=l.hidden;opt.disabled=l.hidden}
  tone();new MutationObserver(tone).observe(l,{attributes:true,attributeFilter:['hidden']})
 }
 jump.onchange=()=>{const id=jump.value;if(!id)return;jump.value='';if(location.hash==='#'+id)document.getElementById(id).scrollIntoView();else location.hash=id};
 side.classList.add('has-jump');
 const vols=all('.volume');let current='',queued=false;
 function position(){
  queued=false;if(innerWidth<=730)return;
  let item=vols.filter(s=>!s.hidden&&s.getBoundingClientRect().top<innerHeight*.36).at(-1);
  let id=item?.id||'';if(id===current)return;current=id;
  for(const link of links){
   if(link.hash==='#'+id){
    link.setAttribute('aria-current','location');
    const a=link.getBoundingClientRect(),b=side.getBoundingClientRect();
    if(!side.matches(':hover')&&(a.top<b.top||a.bottom>b.bottom))side.scrollTop+=a.top-b.top-35
   }else link.removeAttribute('aria-current')
  }
 }
 function check(){if(!queued){queued=true;requestAnimationFrame(position)}}
 addEventListener('scroll',check,{passive:true});addEventListener('resize',check);addEventListener('pageshow',check);
 pipe.addEventListener('input',check);pipe.addEventListener('change',check);pipe.addEventListener('click',check);
 position()
}
if(one('article .formula')){
 const items=all('.formula');let frame=0;
 function fit(){
  frame=0;
  for(const eq of items){
   const wide=eq.scrollWidth>eq.clientWidth+2;
   eq.classList.toggle('wide',wide);
   if(wide){
    eq.setAttribute('aria-label','长公式，可横向滚动或点按展开');
    eq.title='点按完整查看，或向左右滚动';
   }else{eq.removeAttribute('aria-label');eq.removeAttribute('title')}
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(fit)}
 const modal=document.createElement('dialog');
 modal.className='eq-window';modal.setAttribute('aria-label','查看公式');
 modal.innerHTML='<div><b lang="en">Equation</b><button type="button">关闭 ×</button></div><div class="eq-content"></div>';
 document.body.appendChild(modal);
 modal.querySelector('button').onclick=()=>modal.close();
 modal.onpointerdown=e=>{if(e.target===modal)modal.close()};
 function sizeFormula(){
  if(!modal.open)return;
  const frame=modal.querySelector('.eq-content'),m=frame.querySelector('math');
  m.style.fontSize='25px';
  const w=m.getBoundingClientRect().width;
  if(w>frame.clientWidth-4)m.style.fontSize=Math.max(15,Math.floor(25*(frame.clientWidth-4)/w))+'px';
 }
 function view(eq){
  if(!eq.classList.contains('wide'))return;
  modal.querySelector('.eq-content').replaceChildren(eq.querySelector('math').cloneNode(true));
  modal.showModal();sizeFormula()
 }
 for(const eq of items){
  eq.addEventListener('click',()=>{if(!String(getSelection()))view(eq)});
  eq.addEventListener('keydown',e=>{
   if(e.key!=='Enter'||!eq.classList.contains('wide'))return;
   // Opening the dialog focuses its close button. Do not activate it with the same Enter.
   e.preventDefault();view(eq)
  });
 }
 one('#size').addEventListener('click',schedule);addEventListener('resize',()=>{schedule();sizeFormula()});
 document.fonts.ready.then(schedule);schedule()
}
