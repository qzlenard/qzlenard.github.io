'use strict';
function setPaperMode(){
 const dark=preference('night')==='1';
 root.toggleAttribute('data-night',dark);
 $('#night').innerHTML=icon(dark?'sun':'moon');
 $('#night').setAttribute('aria-label',dark?'浅色模式':'深色模式')
}
$('#night').onclick=()=>{
 preference('night',root.hasAttribute('data-night')?'0':'1');setPaperMode()
};
setPaperMode();
window.addEventListener('pageshow',setPaperMode);

const slug=decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html$/,'');
const volume=columns.findIndex(c=>c.studies.some(s=>s.slug===slug));
const parentColumn=columns[volume];
if(parentColumn){
 const group=parentColumn.studies;
 const position=group.findIndex(s=>s.slug===slug), paper=group[position];
 const part=parentColumn.parts?.find(item=>item.id===paper.volume);
 const back='../research.html'+columnHash(parentColumn)+(part?'/'+encodeURIComponent(part.id):'');
 const makeLink=p=>encodeURIComponent(p.slug)+'.html';
 document.title=paper.title+' · '+parentColumn.title+' — '+(author.name||author.alias);
 $('.paperAuthor').textContent=author.name||author.alias;
 $('.research h1').textContent=paper.title;
 $('.backTo').href=back;
 $('.backTo').textContent=part?'← 返回'+(part.id==='Z'?'附录':part.id+' 卷'):'← 返回专栏';
 $('.backTo').setAttribute('aria-label','返回专栏 · '+parentColumn.title);
 $('.sideName span').textContent=parentColumn.title;
 $('.sideName i').textContent=parentColumn.subject||'';
 $('.paperMeta .serial').textContent='VOL. '+columnNumber(volume)+'  /  '+num(position);
 $('.paperMeta .type').textContent='子研究'+(paper.date?' · '+paper.date:'');
 for(const [n,s] of group.entries()){
  if(part&&paper.volume!==s.volume)continue;
  const item=document.createElement('li'),a=document.createElement('a');
  a.href=makeLink(s);
  a.innerHTML='<i></i><span></span>';a.querySelector('i').textContent=s.code||num(n);
  a.querySelector('span').textContent=s.title;
  if(n===position)a.setAttribute('aria-current','page');
  item.append(a);$('.companions ol').append(item)
 }
 for(const dir of [-1,1]){
  const neighbor=group[position+dir];
  const a=document.createElement('a');
  a.href=neighbor?makeLink(neighbor):back;
  const tag=document.createElement('small');
  tag.textContent=dir<0?(neighbor?'← 上一篇':'← 返回专栏'):(neighbor?'下一篇 →':'专栏目录 →');
  a.append(tag,neighbor?neighbor.title:parentColumn.title);
  $('.paperNav').append(a)
 }
 if(paper.pdf){
  try{
   const url=new URL(paper.pdf,new URL('../',location.href));
   if(['https:','http:'].includes(url.protocol)||(location.protocol==='file:'&&url.protocol==='file:')){
    const a=document.createElement('a');a.className='pdf';a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';
    a.textContent='阅读完整研报　PDF ↗';$('.writing').append(a)
   }
  }catch{}
 }
}
const button=$('.studyMark');
function reflectMark(){
 const active=preference('paper.'+slug)==='1';
 button.setAttribute('aria-pressed',active);
 button.setAttribute('aria-label',active?'移除书签':'夹入书签')
}
button.onclick=()=>{preference('paper.'+slug,button.getAttribute('aria-pressed')==='true'?'0':'1');reflectMark()};
reflectMark();
window.addEventListener('pageshow',reflectMark);

const chart=$('.graph svg');
if(chart){
 let t=.5;
 function update(value){
  t=Math.max(0,Math.min(1,Math.round(value*100)/100));
  const x=42+632*t,v=t*(1-t),y=184-600*v;
  $('#probe').setAttribute('cx',x);$('#probe').setAttribute('cy',y);
  $('#guide').setAttribute('d','M'+x+' '+y+'V184');
  $('#variance').textContent='t = '+t.toFixed(2)+'　 Var = '+v.toFixed(4);
  chart.setAttribute('aria-valuenow',t);
  chart.setAttribute('aria-valuetext','时刻 '+t.toFixed(2)+'，方差 '+v.toFixed(4))
 }
 function drag(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse());
  update((p.x-42)/632)
 }
 chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);drag(e)};
 chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))drag(e)};
 chart.onkeydown=e=>{
  const values={ArrowLeft:t-.01,ArrowRight:t+.01,ArrowDown:t-.01,ArrowUp:t+.01,Home:0,End:1};
  if(Object.hasOwn(values,e.key)){e.preventDefault();update(values[e.key])}
 };
 update(t)
}
