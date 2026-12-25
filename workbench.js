(() => {
'use strict';
const ink='var(--ink)',mut='var(--sub)',jade='var(--green)',gold='var(--brass)',hair='var(--hair)',bg='var(--paper)';
const fmt=(x,d=3)=>Math.abs(x)<.5*10**(-d)?'0':Number(x.toFixed(d)).toString().replace('-','−');
const dot=(x,y,c=jade,r=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,t,c=mut,anchor='middle',f=14)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+f+'" font-family="Georgia, SimSun, serif" text-anchor="'+anchor+'">'+t+'</text>';
const path=(pairs,c=jade,w=2,dash='',fill='none')=>'<polyline points="'+pairs.map(a=>a.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+c+'" stroke-linecap="'+(w>=9?'butt':'round')+'" stroke-linejoin="round" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const line=(x,y,u,v,c=hair,w=1,d='')=>path([[x,y],[u,v]],c,w,d);
const svg=(h,title,s)=>'<svg viewBox="0 0 520 '+h+'" role="img" aria-label="'+title+'">'+s+'</svg>';
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
function graph(x0,x1,y0,y1,xs,ys,cursor,curves,axis=''){
 const X=x=>50+(x-x0)/(x1-x0)*448,Y=y=>193-(y-y0)/(y1-y0)*173;
 let s='';
 for(const y of ys)s+=line(50,Y(y),498,Y(y))+label(40,Y(y)+5,fmt(y),mut,'end',15);
 for(const x of xs)s+=line(X(x),193,X(x),198,mut)+label(X(x),217,fmt(x),mut,'middle',15);
 s+=line(50,20,50,193,mut)+line(50,193,498,193,mut);
 if(axis)s+=label(518,217,axis,jade,'end',14);
 for(const [f,col,dash] of curves){
  const pts=range(321,i=>x0+(x1-x0)*i/320).map(x=>[X(x),Y(f(x))]);
  s+=path(pts,col,dash?1.65:2.6,dash||'')
 }
 s+=line(X(cursor),18,X(cursor),193,mut,1,'3 3');
 for(const [f,col] of curves)s+=dot(X(cursor),Y(f(cursor)),col);
 return s
}
function bars(v,total,first){
 const high=Math.max(...v),w=448/v.length,y=x=>192-x/high*146;
 let s=line(36,192,504,192,mut);
 v.forEach((x,i)=>{
  const b=45+i*w;
  s+='<rect x="'+(b+.13*w)+'" y="'+y(x)+'" width="'+.74*w+'" height="'+(192-y(x))+'" rx="1.5" fill="'+jade+'" fill-opacity=".76"/>';
  s+=label(b+.5*w,214,i+first,mut,'middle',16);
  if(v.length<=7||i===0||i===v.length-1)s+=label(b+.5*w,y(x)-8,fmt(x,2),ink,'middle',15);
 });
 s+=line(36,y(total/v.length),504,y(total/v.length),gold,2,'5 4');
 return svg(225,'逐笔成交量与等量路径的对照',s)
}
// In the finite queue model each row is a first-step equation, multiplied by its exit rate.
// Use partial pivoting for the at most 36 interior states. Indices start at 1 on each axis.
function queues(k,p,r){
 const n=k*k,index=(i,j)=>(i-1)*k+j-1;
 const a=range(n,()=>new Float64Array(n+1));
 for(let i=1;i<=k;i++)for(let j=1;j<=k;j++){
  const d=index(i,j),row=a[d];
  for(const [u,v,rate] of [[i-1,j,2*(1-p)],[i,j-1,2*p],[i+1,j,r],[i,j+1,r]]){
   if(u>k||v>k)continue;
   row[d]+=rate;
   if(v===0)row[n]+=rate;
   else if(u>0)row[index(u,v)]-=rate;
  }
 }
 for(let c=0;c<n;c++){
  let m=c;
  for(let i=c+1;i<n;i++)if(Math.abs(a[i][c])>Math.abs(a[m][c]))m=i;
  [a[c],a[m]]=[a[m],a[c]];
  for(let i=c+1;i<n;i++){
   const f=a[i][c]/a[c][c];if(f===0)continue;
   for(let j=c;j<=n;j++)a[i][j]-=f*a[c][j];
  }
 }
 const x=new Float64Array(n);
 for(let i=n-1;i>=0;i--){
  let z=a[i][n];
  for(let j=i+1;j<n;j++)z-=a[i][j]*x[j];
  x[i]=z/a[i][i];
 }
 return (i,j)=>x[index(i,j)]
}
function inventory(q,s,t){
 // A nonnegative shift prevents cancellation in the exponential series.
 // On the control domain, (shift+2)*t < 30. The common exponential factor cancels in ratios.
 const shift=.5*s*s*q*q,diag=range(2*q+1,i=>shift-.5*s*s*(i-q)**2);
 let w=diag.map(()=>1),v=w.slice();
 for(let n=1;n<=150;n++){
  w=w.map((a,i)=>t/n*((w[i-1]||0)+diag[i]*a+(w[i+1]||0)));
  v=v.map((a,i)=>a+w[i])
 }
 return (i,j)=>Math.LN2+Math.log(v[q+i]/v[q+j])
}
const proportion=x=>x<.000005&&x>0?'<0.0005%':x>.999995&&x<1?'>99.9995%':fmt(x*100,4)+'%';
const tools={
 J01:({a,b,c})=>{
  const t=[a,b,c].map(x=>x/(a+b+c)),u=[20,30,10].map(x=>x/60);
  let s='';
  for(let i=0;i<=4;i++)s+=line(50,195-40*i,500,195-40*i)+label(43,200-40*i,i*25+'%',mut,'end');
  for(let i=0;i<3;i++){
   const x=123+150*i;s+=label(x,219,i+' 手',mut,'middle',16);
   for(const [dx,f,col]of [[-30,t[i],jade],[30,u[i],gold]]){
    const y=195-160*f;
    s+=line(x+dx,y,x+dx,195,col,43)+label(x+dx,y-7,fmt(f*100,1)+'%',ink)
   }
  }
  return [svg(230,'按秒数与按事件计数的三档频率',s),[['空档占时',proportion(t[0])],['空档事件占比',proportion(u[0])],['空档新增率',fmt(20/a)+' / 秒'],['一手退出率',fmt(30/b)+' / 秒']]]
 },
 J06:({a,b})=>{
  let x=1,y=0,s='',rows=[],r=a+b;
  for(let n=0;n<=10;n++){rows.push([x,y]);[x,y]=[a*x+b*y,b*x+a*y]}
  const top=Math.ceil(Math.max(1,...rows.map(([x,y])=>x+y))*10)/10;
  const Y=v=>193-163*v/top;
  for(const v of [0,top/2,top])s+=line(56,Y(v),502,Y(v))+label(48,Y(v)+5,fmt(v,2),mut,'end');
  rows.forEach(([x,y],i)=>{
   const center=77+40*i;
   s+=line(center,193,center,Y(x),jade,24)+line(center,Y(x),center,Y(x+y),gold,24)+label(center,216,i,mut,'middle',15);
  });
  const stable=r<1-1e-12,d=(1-r)*(1-a+b);
  return [svg(228,'从单个买事件开始的多代期望数',s),[['谱半径',r],['整簇期望',stable?1/(1-r):'发散'],['买事件 / 秒',stable?(2*(1-a)+b)/d:'无有限稳态'],['卖事件 / 秒',stable?(1-a+2*b)/d:'无有限稳态']]]
 },
 R01:({t})=>{
  const x=2*t,y=1-t,u=1-t,area=(x-2*y)/2,
   start=[76,194],end=[444,24],p=[76+184*x,194-170*y];
  const A12=x*y/2+x*(1-y)+(2-x)*(1-y)/2;
  let s='';
  for(let j=0;j<=4;j++)s+=line(76+92*j,24,76+92*j,194);
  for(let j=0;j<=2;j++)s+=line(76,24+85*j,444,24+85*j);
  s+='<polygon points="'+[start,p,end].map(q=>q.join(',')).join(' ')+'" fill="'+(area>=0?jade:gold)+'" opacity=".12"/>';
  s+=path([end,start],gold,1.6,'5 5')+path([start,p,end],jade,3)+dot(...start)+dot(...end)+dot(...p,gold,6);
  s+=label(71,218,'(0, 0)',mut)+label(458,16,'(2, 1)',mut);
  s+=label(Math.max(88,Math.min(418,p[0])),p[1]+(t<.5?-10:22),'('+fmt(x,2)+', '+fmt(y,2)+')',gold,'middle',16);
  return [svg(230,'从原点经过中间顶点到达同一终点的两段折线',s),[['A¹²',A12],['A²¹',2-A12],['有向面积',area]]]
 },
 C02:({n,rho})=>{
  const b=t=>Math.sqrt((t+rho)*(2*Math.log(20)+Math.log1p(t/rho)))/t;
  const c=t=>Math.sqrt(2*Math.log(40)/t);
  let s=graph(1,150,-1,1.5,[1,25,50,75,100,125,150],[-1,-.5,0,.5,1,1.5],n,[[t=>Math.log10(c(t)),gold,'5 4'],[t=>Math.log10(b(t)),jade]],'n');
  s+=label(55,14,'log₁₀(radius)',mut,'start',14);
  return [svg(228,'半径以十为底的对数随观测数的变化',s),[['同时覆盖半径',b(n)],['固定时刻半径',c(n)]]]
 },
 H03:({c,theta})=>{
  const crit=1+Math.sqrt(c),edge=crit**2,f=x=>x<=crit?edge:x*(1+c/(x-1));
  const s=graph(1,5,0,8,[1,2,3,4,5],[0,2,4,6,8],theta,[[x=>x,mut,'4 5'],[f,jade]],'θ');
  const cx=50+(crit-1)*112,cy=193-edge/8*173;
  return [svg(228,'总体特征值与样本谱顶端的极限曲线',s+dot(cx,cy,gold,5)+label(cx+9,cy-14,'θ* = '+fmt(crit),gold,'start',16)),[['分离阈值',crit],['噪声上边缘',edge],['样本极限',f(theta)]]]
 },
 K02:({n,x,y},root)=>{
  for(const k of ['x','y']){
   const slider=root.querySelector('#dial-'+k);slider.max=n;
   root.querySelector('[for=dial-'+k+']').value=slider.value
  }
  x=Math.min(n,x);y=Math.min(n,y);
  const within=i=>(i*(i-1)+(n-i)*(n-i-1))/(n*(n-1));
  const cross=(x*y+(n-x)*(n-y))/(n*n),v=2*((x-y)/n)**2,u=within(x)+within(y)-2*cross;
  let s='';
  for(const [j,k] of [[0,x],[1,y]]){
   s+=label(25,34+54*j,j?'Y':'X',jade,'middle',19);
   for(let i=0;i<n;i++){
    const w=410/n;
    s+='<rect x="'+(46+i*w)+'" y="'+(12+j*54)+'" width="'+(w-3)+'" height="32" rx="2" fill="'+(i<k?jade:hair)+'"/>'
   }
   s+=label(465,34+54*j,k+'/'+n,mut,'start',16)
  }
  return [svg(112,'两组中的甲乙类别计数',s),[['跨组均值',cross],['非负估计 V',v],['无偏估计 U',u]]]
 },

 L03:({a,b})=>{
  const f=x=>a+(a-1)**2*x*(1-x),m=a+(a-1)**2/6;
  const s=graph(0,1,.9,4.2,[0,.25,.5,.75,1],[1,2,3,4],b,[[f,jade],[()=>m,gold,'5 4']]);
  return [svg(229,'固定比例账户的两期终值与均匀混合终值',s),[['比例 b 的终值',f(b)],['混合终值',m],['混合第二期权重',(.5+(a-1)/3)/(1+(a-1)/2)],['最优固定终值',f(.5)]]]
 },
 Q02:({g})=>{
  const f=x=>-3+x/(1-x),k=1/(1-g),u=-2+2*g/(1-g);
  let s=graph(0,.9,-3.4,6.6,[0,.3,.6,.75,.9],[-3,0,3,6],g,[[f,jade],[()=>0,gold,'6 4']]);
  s+=dot(50+448*.75/.9,193-3.4*17.3,gold,3);
  return [svg(229,'升级价值差随折扣变化',s),[['一直留在 A',k],['立即升级',u],['升级优势',f(g)],['最优价值',Math.max(u,k)]]]
 },
 Q08:({p,e})=>{
  const a=x=>2*x-1,f=x=>Math.min(a(x),e);
  const s=graph(0,1,-1.07,1.07,[0,.25,.5,.75,1],[-1,-.5,0,.5,1],p,[[a,gold,'5 4'],[f,jade]]);
  return [svg(229,'代理目标在新动作概率较高时停止增长',s),[['裁剪目标',f(p)],['平坦区起点',.5*(1+e)],['概率比',fmt(2*p)+' / '+fmt(2-2*p)],['KL 散度',fmt(-.5*Math.log(4*p*(1-p)),5)]]]
 },
 J02:({b,a,p,r,k})=>{
  const grid=queues(k,p,r),q=grid(b,a),pure=r?queues(k,p,0)(b,a):q,w=408/k,h=204/k;
  let s=label(1,13,'卖一',mut,'start',15)+label(507,235,'买一',mut,'end',16);
  for(let i=1;i<=k;i++){
   const x=48+(i-.5)*w;
   s+=label(32,217-(i-.5)*h,i,mut,'middle',16)+label(x,235,i,mut,'middle',16);
   for(let j=1;j<=k;j++){
    const y=212-(j-.5)*h,v=grid(i,j),t=v<.005?'&lt;1':v>=.995?'&gt;99':String(Math.round(100*v+1e-9));
    s+='<g data-bid="'+i+'" data-ask="'+j+'" style="cursor:pointer"><title>买一 '+i+' 手，卖一 '+j+' 手，卖一先空 '+proportion(v).replace('<','&lt;')+'</title><rect x="'+(x-w/2+2)+'" y="'+(y-h/2+2)+'" width="'+(w-4)+'" height="'+(h-4)+'" rx="2" fill="'+jade+'" fill-opacity="'+(.045+.27*v)+'" stroke="'+(i===b&&j===a?gold:'none')+'" stroke-width="2.5"/>'+label(x,y+6,t,ink,'middle',16)+'</g>'
   }
  }
  const prob=v=>v<.00005?'<0.00005':v>.99995?'>0.99995':fmt(v,4);
  return [svg(246,'两侧深度与卖一先耗尽的百分比',s),[['卖一先空',prob(q)],['买一先空',prob(1-q)],['不补单时',prob(pure)],['变化',fmt((q-pure)*100,2)+' 个百分点']]]
 },
 J03:({n,m,c,d})=>{
  const calc=(i,k)=>{let p=1,t=0,u=0;for(let j=0;j<=i;j++){const r=m+k*j;p*=r/(r+d);t+=1/(r+d);u+=1/r}return [p,t,u]};
  let s=graph(0,24,0,1,[0,4,8,12,16,20,24],[0,.25,.5,.75,1],n,[]);
  for(const [k,col,dash] of [[0,gold,'4 4'],[c,jade,'']]){
   const pts=range(25,i=>[50+i*448/24,193-173*calc(i,k)[0]]);
   s+=path(pts,col,2,dash)+pts.map(([x,y],i)=>dot(x,y,col,i===n?4:1.8)).join('')
  }
  const [p,t,u]=calc(n,c);
  return [svg(228,'有无前方撤单的成交概率',s),[['成交概率',proportion(p)],['成功时等待',fmt(t)+' 秒'],['无失效时等待',fmt(u)+' 秒']]]
 },
 J04:({i})=>{
  const rows=[[100,8,102,6],[100,11,102,6],[100,11,102,2],[101,5,102,2],[100,11,102,2],[100,11,103,9]];
  const [B,b,A,a]=rows[i];
  const flows=rows.map(([B,b,A,a],k)=>{if(!k)return 0;const [x,y,z,w]=rows[k-1];return (B>=x?b:0)-(B<=x?y:0)-(A<=z?a:0)+(A>=z?w:0)});
  let s=label(124,16,'买一',jade)+label(253,16,'序号',mut)+label(388,16,'卖一',gold);
  for(let j=0;j<=5;j++){
   const [B,b,A,a]=rows[j],y=40+34*j;
   s+='<g opacity="'+(j<=i?1:.32)+'">'+label(253,y+6,j,mut,'middle',16)+line(219-b*11,y,219,y,jade,10)+line(288,y,288+a*11,y,gold,10)+label(14,y+5,B+' × '+b,ink,'start',16)+label(499,y+5,A+' × '+a,ink,'end',16)+'</g>';
   if(j===i)s+='<rect x="4" y="'+(y-15)+'" width="504" height="30" rx="2" fill="none" stroke="'+gold+'" stroke-width="1.5"/>'
  }
  return [svg(232,'逐事件盘口更新',s),[['本次贡献',flows[i]],['累计 OFI',flows.slice(0,i+1).reduce((a,b)=>a+b,0)],['盘口不平衡',(b-a)/(b+a)],['中间价',(B+A)/2]]]
 },
 J07:({m,a,b})=>{
  const hi=Math.ceil(m+a*(1+Math.exp(-b))+.1),X=t=>50+t*448/3,Y=y=>193-173*y/hi;
  let s=graph(0,3,0,hi,[0,1,2,3],[0,hi/2,hi],1,[]);
  let integral=3*m,terms=0,h=0;
  for(let j=0;j<3;j++){
   const pts=range(80,k=>[X(j+k/79),Y(m+h*Math.exp(-b*k/79))]);
   s+=path(pts,jade,2.4);
   h*=Math.exp(-b);
   if(j===2)break;
   const x=X(j+1),y=Y(m+h);
   terms+=Math.log(m+h);integral-=a/b*Math.expm1(-b*(2-j));h+=a;
   s+=line(x,y,x,Y(m+h),gold,1.7,'3 2')+'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+bg+'" stroke="'+jade+'" stroke-width="1.7"/>'+dot(x,Y(m+h),gold);
  }
  return [svg(230,'强度随两次事件跳升及其后衰减',s),[['分枝比',a/b],['对数强度和',terms],['积分',integral],['对数似然',terms-integral]]]
 },
 E01:({p,r})=>{
  const mid=x=>90+20*x,post=(x,s)=>90+20*x*(1+s)/(x*(1+s)+(1-x)*(1-s)),ask=x=>post(x,r),bid=x=>post(x,-r);
  let s=graph(0,1,89.5,110.5,[0,.25,.5,.75,1],[90,95,100,105,110],p,[[mid,mut,'5 4'],[bid,gold],[ask,jade]]);
  return [svg(226,'买卖方向对应的条件价格',s),[['卖价',ask(p)],['买价',bid(p)],['价差',ask(p)-bid(p)],['成交前价值',mid(p)]]]
 },
 E02:({v,u,n})=>{
  const beta=u/4,lambda=2/u,x=(v-100)*beta,p=q=>100+lambda*q,price=q=>p(q+n);
  const s=graph(-2*u,2*u,86,114,[-2*u,-u,0,u,2*u],[88,94,100,106,112],x,[[p,jade],[price,gold,'5 4']]);
  return [svg(229,'净订单的噪声与知情者实现的价格',s),[['冲击斜率',lambda],['知情订单',x],['成交价',price(x)],['实际利润',(v-price(x))*x],['期望利润',(v-p(x))*x]]]
 },
 E03:({q,s,t,k})=>{
  const u=.1*s*s*t,b=100-u*(q+.5),a=100-u*(q-.5),h=10*Math.log1p(.1/k);
  const spread=Math.max(2,Math.ceil(Math.max(100-b+h,a+h-100))),X=x=>290+165*(x-100)/spread;
  let marks=line(X(100),14,X(100),185,mut,1.3,'4 3')+line(125,185,455,185,mut);
  for(const [y,l,x1,x2]of [[50,'无差异价',b,a],[138,'短时报价',b-h,a+h]]){
   marks+=label(6,y+5,l,mut,'start',16)+line(X(x1),y,X(x2),y,mut,1.4);
   marks+=dot(X(x1),y,jade,5)+dot(X(x2),y,gold,3)+label(X(x1),y-13,fmt(x1,3),jade,'middle',16)+label(X(x2),y+24,fmt(x2,3),gold,'middle',16)
  }
  for(let j=-2;j<=2;j++)marks+=label(X(100+j*spread/2),208,fmt(100+j*spread/2),mut,'middle',15);
  return [svg(218,'静态保留价和单侧瞬时最优报价',marks),[['风险价差',u],['无差异中心',100-q*u],['每侧附加',h],['报价价差',u+2*h]]]
 },
 E04:({q,s,z})=>{
  const t=z*Math.LN2/Math.SQRT2,delta=inventory(q,s,t);
  const bid=range(2*q,i=>[i-q,delta(i-q,i-q+1)]),ask=range(2*q,i=>[1+i-q,delta(1+i-q,i-q)]);
  const ys=bid.map(v=>v[1]),lo=Math.min(0,Math.floor(Math.min(...ys)*2)/2),hi=Math.max(1,Math.ceil(Math.max(...ys)*2)/2);
  const X=i=>65+(i+q)*215/q,Y=x=>190-160*(x-lo)/(hi-lo);
  let marks='';
  for(const y of [lo,(lo+hi)/2,hi])marks+=line(65,Y(y),495,Y(y))+label(50,Y(y)+5,fmt(y,2),mut,'end',15);
  marks+=line(65,Y(0),495,Y(0),mut,1,'3 4');
  for(let i=-q;i<=q;i++)marks+=label(X(i),213,i,mut,'middle',15);
  for(const [values,col]of [[bid,jade],[ask,gold]]){
   const pts=values.map(([i,x])=>[X(i),Y(x)]);marks+=path(pts,col,col===jade?2.5:2,col===jade?'':'5 3');
   for(const [x,y]of pts)marks+=dot(x,y,col,col===jade?5:3)
  }
  return [svg(225,'库存对最优买卖报价距离的影响',marks),[['剩余时间',t],['空仓任一侧',delta(0,1)],['多头上限卖侧',delta(q,q-1)],['空头上限买侧',delta(-q,1-q)]]]
 },
 E05:({m,l})=>{
  const cost=x=>m*(10-x)+.5*(2*x+5*Math.max(x-3,0)+3*Math.max(x-8,0));
  const c=range(11,cost),min=Math.min(...c),lo=c.findIndex(v=>v-min<1e-8),hi=10-c.slice().reverse().findIndex(v=>v-min<1e-8);
  const cap=Math.ceil(Math.max(...c)/10)*10,tick=x=>50+44.8*x,Y=y=>193-173*y/cap;
  let s=graph(0,10,0,cap,[0,1,2,3,4,5,6,7,8,9,10],[0,cap/2,cap],l,[]);
  s+=line(50,Y(min),498,Y(min),gold,1.5,'5 4')+path([0,3,8,10].map(x=>[tick(x),Y(cost(x))]),jade,2.4);
  s+=line(tick(lo),Y(min),tick(hi),Y(min),gold,6)+dot(tick(lo),Y(min),gold,6)+dot(tick(hi),Y(min),gold,6)+dot(tick(l),Y(cost(l)),jade,3.5);
  return [svg(225,'分段线性成本函数及其最小值',s),[['临界概率',m/5],['最优手数',lo===hi?lo:lo+' 至 '+hi],['最小成本',min],['试选成本',cost(l)],['多付',cost(l)-min]]]
 },
 F06:({s,p})=>{
  const a=x=>s*(1-x),c=-(a(p)**2)/4,top=Math.ceil(2*s*20)/20;
  const marks=graph(-.9,.9,0,top,[-.9,-.45,0,.45,.9],[0,top/2,top],p,[[()=>s,gold,'5 4'],[a,jade]]);
  return [svg(228,'方向持续性对推算价差的影响',marks),[['延续概率',(1+p)/2],['自协方差',fmt(c,8)],['推算全价差',a(p)],['偏差',a(p)-s]]]
 },
 E06:({n,g})=>{
  const t=Math.acosh(1+g/2),x=range(n+1,i=>g===0?12*(1-i/n):12*Math.sinh((n-i)*t)/Math.sinh(n*t));
  const sales=range(n,i=>x[i]-x[i+1]),c=sales.reduce((s,a)=>s+a*a,0),r=x.slice(1).reduce((s,v)=>s+g*v*v,0);
  return [bars(sales,12,1),[['首次成交',sales[0]],['临时冲击',c],['风险项',r],['目标值',c+r]]]
 },
 E07:({n,a})=>{
  const d=14/(2+(n-1)*(1-a)),v=range(n+1,i=>(i===0||i===n)?d:d*(1-a));
  function cost(xs){let c=0,z=0;for(const x of xs){c+=x*(z+x/2);z=a*(z+x)}return c}
  return [bars(v,14,0),[['端点数量',d],['内部数量',d*(1-a)],['最优成本',cost(v)],['均匀成本',cost(v.map(()=>14/(n+1)))]]]
 },
 F02:({t})=>{
  const X=x=>50+110*x,A=[0,t,4],B=[0,1,3,4],x=[2,-1],y=[1,3,-2];
  let s='',H=0,len=0,k=0;
  for(const [r,u,v,c] of [[0,A,x,jade],[1,B,y,gold]]){
   s+=label(22,31+40*r,r?'Y':'X',mut);
   for(let j=0;j<v.length;j++){
    const w=X(u[j+1])-X(u[j]);
    s+='<rect x="'+(X(u[j])+1)+'" y="'+(10+r*40)+'" width="'+(w-2)+'" height="32" fill="'+c+'" fill-opacity=".25"/>'+label(X(u[j])+w/2,32+r*40,fmt(v[j]),ink,'middle',16)
   }
  }
  for(let j=0;j<=4;j++)s+=label(X(j),103,j,mut);
  s+=line(X(t),5,X(t),91,jade,1.8,'2 3');
  for(let i=0;i<2;i++){
   s+=label(50,169+39*i,'X'+(i+1),jade);
   for(let j=0;j<3;j++){
    const d=Math.max(0,Math.min(A[i+1],B[j+1])-Math.max(A[i],B[j])),m=x[i]*y[j],xx=157+j*124;
    if(d>0){k++;H+=m;len+=d}
    if(!i)s+=label(xx,132,'Y'+(j+1),gold);
    s+='<rect x="'+(xx-60)+'" y="'+(147+39*i)+'" width="120" height="33" fill="'+jade+'" opacity="'+(d>0?.18:.04)+'"/>'+label(xx,169+39*i,d>0?fmt(m):'—',d>0?ink:mut,'middle',16)
   }
  }
  return [svg(232,'相交区间和保留的收益乘积',s),[['保留配对数',k],['总交长',len],['乘积和',H]]]
 },
 F04:({t,l,r})=>{
  const f=x=>x===0?0:1+Math.expm1(-l*x)/(l*x);
  const s=graph(0,30,0,1,[0,5,10,15,20,25,30],[0,.25,.5,.75,1],t,[[x=>r*f(x),jade],[()=>r,gold,'5 4']]);
  return [svg(226,'泊松观测时钟下的埃普斯曲线',s),[['平均观测笔数',l*t],['共同秒数',f(t)*t],['衰减因子',f(t)],['观测相关',r*f(t)]]]
 },
 J05:({p,n})=>{
  const r=2*p-1,g=.1/(1-r),f=i=>g*(1-r**i),scale=Math.max(.125,g*1.1),pt=i=>[50+i/24*448,193-f(i)/scale*173];
  const s=graph(0,24,0,scale,[0,4,8,12,16,20,24],[0,scale/2,scale],n,[[()=>g,gold,'4 4']])+path(range(25,pt),jade)+range(25,i=>dot(...pt(i),jade,i===n?4.5:2)).join('');
  return [svg(227,'若干次价格变化后的条件期望',s),[['本次修正',.1*r**(n-1)],['期望中间价',100+f(n)],['极限微价格',100+g],['剩余修正',g-f(n)]]]
 },
 M03:({y,v})=>{
  const f=x=>Math.tanh(x/v);
  const s=graph(-2,2,-2,2,[-2,-1,0,1,2],[-2,-1,0,1,2],y,[[x=>x,gold,'5 4'],[f,jade]]);
  return [svg(229,'从带噪观测到原始信号的条件均值',s),[['后验均值',f(y)],['得分',(f(y)-y)/v],['后验方差',1-f(y)**2]]]
 },
 M04:({x,a,b})=>{
  const den=1-a*b,p=1/(1+Math.exp(-2*Math.sqrt(a*b)*x/den)),c=Math.sqrt(a)*(1-b)/den,d=Math.sqrt(b)*(1-a)*x/den,v=(1-a)*(1-b)/den;
  const gauss=z=>Math.exp(-z*z/(2*v))/Math.sqrt(2*Math.PI*v);
  const f=y=>p*gauss(y-d-c),k=y=>(1-p)*gauss(y-d+c),sum=y=>f(y)+k(y),m=d+(2*p-1)*c;
  const ymax=Math.ceil(Math.max(...range(501,i=>sum(-4+.016*i)))*2.1)/2;
  const s=graph(-4,4,0,ymax,[-4,-2,0,2,4],[0,ymax/2,ymax],m,[[f,gold,'5 4'],[k,mut,'2 5'],[sum,jade]]);
  return [svg(229,'给定当下观测时两种初始样本对应的条件密度混合',s),[['正值后验概率',p],['条件均值',m],['桥方差',v],['完整方差',v+4*p*(1-p)*c*c]]]
 },
 M05:({x,t,y})=>{
  const D=u=>(1-u)**2+4*u*u,f=u=>Math.sqrt(D(u))*x,h=u=>(1-u)*x+u*y,s=graph(0,1,-3.1,3.1,[0,.25,.5,.75,1],[-3,-1.5,0,1.5,3],t,[[h,gold,'5 4'],[f,jade]]);
  return [svg(228,'一条训练直线和从同一点出发的连续流',s),[['样本位置',h(t)],['流的位置',f(t)],['流的速度',(5*t-1)*f(t)/D(t)],['边际方差',D(t)]]]
 },
 A01:({p})=>{
  const f=x=>8*x-3,s=graph(0,1,-3.2,5.2,[0,.25,.5,.75,1],[-3,-1,1,3,5],p,[[()=>1,gold,'5 4'],[f,jade]]);
  return [svg(229,'未调整组间差与总体平均效应',s),[['原始差异',f(p)],['调整后',1],['原始偏差',f(p)-1],['最大权重',1/Math.min(p,1-p)]]]
 },
 A05:({p,n,c})=>{
  const v=Math.min(c,1/p),f=x=>(1-p)**x;
  let s=graph(0,500,0,1,[0,100,200,300,400,500],[0,.25,.5,.75,1],n,[]);
  s+=path(range(501,i=>[50+448*i/500,193-173*f(i)]),jade)+dot(50+448*n/500,193-173*f(n),jade);
  return [svg(229,'从未命中目标动作的概率',s),[['零命中概率',proportion(f(n))],['原始方差',(1-p)/p/n],['截后期望',p*v],['截后方差',p*(1-p)*v*v/n]]]
 },
};
// The offline numerical audit loads these same functions with Node.
if(typeof document==='undefined'&&typeof module!=='undefined'){module.exports={queues,inventory,tools};return}
for(const root of document.querySelectorAll('.workbench')){
 const el=root.querySelector('.visual'),out=root.querySelector('.answer'),sliders=[...root.querySelectorAll('input')];
 if(root.dataset.tool==='J02'){
  const control=name=>root.querySelector('#dial-'+name);
  el.addEventListener('click',event=>{
   const cell=event.target.closest('[data-bid]');if(!cell)return;
   control('b').value=cell.dataset.bid;control('a').value=cell.dataset.ask;
   update()
  });
  const demo=document.createElement('button');demo.type='button';demo.className='preset';demo.textContent='代入补单例';
  root.querySelector('.reset').before(demo);
  demo.onclick=()=>{for(const [n,x]of Object.entries({k:2,b:2,a:1,p:.5,r:1}))control(n).value=x;update()}
 }
 function update(){
  if(root.dataset.tool==='J02')for(const n of ['b','a'])root.querySelector('#dial-'+n).max=root.querySelector('#dial-k').value;
  const args={};
  for(const field of sliders){
   args[field.id.slice(5)]=Number(field.value);root.querySelector('[for="'+field.id+'"]').value=field.value
  }
  const [content,values]=tools[root.dataset.tool](args,root);
  el.innerHTML=content;
  out.replaceChildren(...values.map(([k,x])=>{const a=document.createElement('span'),b=document.createElement('b');a.textContent=k;b.textContent=typeof x==='string'?x:fmt(x,4);a.appendChild(b);return a}))
 }
 for(const f of sliders)f.dataset.originalMax=f.max;
 root.querySelector('.reset').onclick=()=>{for(const f of sliders.slice().reverse()){f.max=f.getAttribute("data-original-max");f.value=f.defaultValue}update()};
 root.addEventListener('input',update);update()
}
})();