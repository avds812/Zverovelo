const VER='2.2',cfg={vol:.7,size:1,op:.9,fx:1,name:'',a:0};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('zv-cfg')))}catch{}
const saveCfg=()=>{try{localStorage.setItem('zv-cfg',JSON.stringify(cfg))}catch{}};

const $=s=>document.querySelector(s),cv=$('#c');let g=cv.getContext('2d');const TAU=Math.PI*2;
const W=3020,GOAL=10,COL=['#ff6b35','#8e5bef'];
const MAPS=[
 {n:'Храм на закате',sky:['#2a0d2e','#ff8a3d'],rim:'#ffb056',top:'#0b0609',dirt:'#160b0f',start:90,fin:2900,
  solid:[[0,480,360,200],[2660,480,360,200]]},
 {n:'Ночь с НЛО',ufo:1,sky:['#04081c','#35468a'],rim:'#8fa8ff',top:'#0b0609',dirt:'#160b0f',start:90,fin:2900,
  solid:[[0,480,360,200],[2660,480,360,200]]},
 {n:'Красное ущелье',sky:['#26060d','#e8482a'],rim:'#ff7a4a',top:'#0b0609',dirt:'#160b0f',start:90,fin:2900,
  solid:[[0,480,360,200],[2660,420,360,260]]}];
const ITEMS={beam:'Балка',long:'Длинная балка',ramp:'Подъём',block:'Блок',boost:'Ускоритель',spring:'Пружина',saw:'Пила',pend:'Маятник',spike:'Шипы',honey:'Мёд',mine:'Мина',coin:'Монета +1'};
const TRACK=['beam','long','ramp','block'],EXTRA=['spring','boost','saw','pend','spike','honey','mine','coin'],mix=a=>[...a].sort(()=>Math.random()-.5);
let g2,S,me=0,host=true,peer,conn,view={x:0,y:0,s:1},input=[{},{}],parts=[],ev=[],ghost=null,myName='',ac,uiKey='',tick=0;

/* звук */
function snd(k){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),v=ac.createGain();
 const p={jump:['square',260,620,.15],die:['sawtooth',300,50,.5],coin:['sine',900,1600,.2],spring:['triangle',150,900,.3],boom:['sawtooth',120,30,.6],fin:['triangle',500,1000,.6],put:['sine',300,200,.1],go:['square',440,880,.3]}[k];if(!p||!cfg.vol)return;
 o.type=p[0];o.frequency.setValueAtTime(p[1],t);o.frequency.exponentialRampToValueAtTime(p[2],t+p[3]);v.gain.setValueAtTime(.17*cfg.vol,t);v.gain.exponentialRampToValueAtTime(.001,t+p[3]);o.connect(v).connect(ac.destination);o.start();o.stop(t+p[3])}
addEventListener('pointerdown',()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()});
function fx(k,x,y){ev.push([k,x|0,y|0])}
function play([k,x,y]){snd(k);const n=k=='boom'?30:k=='put'?6:14;for(let i=0;i<n;i++)parts.push({x,y,vx:Math.random()*6-3,vy:Math.random()*-5,l:40,c:k=='die'||k=='boom'?'#ff5a3c':k=='coin'||k=='fin'?'#ffd23f':'#fff'})}

/* состояние (считает хост) */
function newGame(map,names){S={m:map,ph:'build',t:0,time:0,round:0,it:[],pl:names.map((p,i)=>({n:p.n,a:p.a,i,sc:0}))};newRound()}
function newRound(){S.round++;S.pick=0;S.it.forEach(i=>i.used=0);S.pl.forEach(p=>{p.gain=[];p.dead=false;p.fin=0;spawn(p)});deal()}
function deal(){S.ph='pick';S.pick++;S.t=30*60;S.offer=mix([...mix(TRACK).slice(0,3),...mix(EXTRA).slice(0,1)]);S.took=[null,null,null,null];S.pl.forEach(p=>{p.sel=null;p.placed=false;p.gh=null})}
function take(i,n){const p=S.pl[i];if(S.ph!='pick'||p.sel||!S.offer[n]||S.took[n]!=null)return;S.took[n]=i;p.sel=S.offer[n];fx('put',600,300)}
function spawn(p){const x=MAPS[S.m].start+p.i*48,y=455;p.w=[{x:x-28,y,px:x-28,py:y},{x:x+28,y,px:x+28,py:y}];p.rag=null;p.buf=0;p.dbl=0;p.wh=0;p.air=0;p.spin=0;p.dir=1;p.gr=0;p.jh=0;p.cool=0}
function place(i,[x,y,rot,m]){const p=S.pl[i],M=MAPS[S.m];if(S.ph!='place'||p.placed||!p.sel)return;
 x=Math.max(M.start+180,Math.min(M.fin-100,x));S.it.push({t:p.sel,x,y,rot,m,o:i});p.placed=true;fx('put',x,y)}
function poly(x,y,pts,rot,m){const a=rot*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return pts.map(([u,v])=>{if(m)u=-u;return[x+u*c-v*s,y+u*s+v*c]})}
const box=(w,h)=>[[-w,-h],[w,-h],[w,h],[-w,h]];
function shape(i){return{beam:box(110,12),long:box(200,12),ramp:[[-100,45],[100,-45],[100,45]],spring:box(40,12),spike:box(50,10),honey:box(90,8),block:box(40,40),boost:box(90,8)}[i.t]}
function solids(){const a=MAPS[S.m].solid.map(([x,y,w,h])=>({p:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}));
 S.it.forEach(i=>{const s=shape(i);if(s)a.push({p:poly(i.x,i.y,s,i.rot,i.m),i})});return a}
function near(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return[a[0]+dx*t,a[1]+dy*t]}
const hazard=(i,t)=>i.t=='saw'?[i.x,i.y,26]:i.t=='pend'?[i.x+Math.sin(Math.sin(t*2.2)*1.1)*100,i.y+Math.cos(Math.sin(t*2.2)*1.1)*100,24]:null;
const ufoX=t=>1510+900*Math.sin(t*.35);
const head=p=>{const[a,b]=p.w,an=Math.atan2(b.y-a.y,b.x-a.x);return{an,x:(a.x+b.x)/2+Math.sin(an)*44,y:(a.y+b.y)/2-Math.cos(an)*44}};
function die(p,by){if(p.dead||p.fin)return;p.dead=true;const h=head(p);p.rag={x:h.x,y:h.y,vx:(p.w[1].x-p.w[1].px)*4,vy:-6,a:h.an};fx('die',h.x,h.y);
 if(by!=null&&by!=p.i)S.pl[by].gain.push(['Ловушка',1])}
function bike(p,k,sol){const[a,b]=p.w;
 if(p.dead){const r=p.rag;r.vy+=.4;r.x+=r.vx;r.y+=r.vy;r.a+=.15;if(r.y>455&&r.y<490&&onGround(r.x)){r.y=455;r.vy*=-.4;r.vx*=.8}}
 if(p.fin||p.dead)k={b:1};
 const tap=(k.j&&!p.jh)||k.tap;k.tap=0;const rel=!k.j&&p.jh;p.jh=k.j;
 if(tap)p.buf=8;else p.buf--;
 if(rel&&p.gr<=0&&!p.cut){p.cut=1;p.w.forEach(w=>{const vy=w.y-w.py;if(vy<-1)w.py=w.y-vy*.72})}
 if(p.buf>0&&p.gr<=0&&!p.dbl&&p.air>8){p.dbl=1;p.buf=0;p.cut=0;p.w.forEach(w=>w.py=w.y+1.7);fx('jump',a.x,a.y)}
 if(p.buf>0&&p.gr>0){p.buf=0;p.cut=0;const h=head(p),nx=Math.sin(h.an),ny=-Math.cos(h.an);p.w.forEach(w=>{w.px-=nx*2.3;w.py-=ny*2.3});p.gr=0;fx('jump',a.x,a.y)}
 const before=Math.atan2(b.y-a.y,b.x-a.x);
 for(let s=0;s<4;s++){
  for(const w of p.w){let vx=(w.x-w.px)*.9995,vy=(w.y-w.py)*.9995;w.px=w.x;w.py=w.y;w.x+=vx;w.y+=vy+.028}
  const an=Math.atan2(b.y-a.y,b.x-a.x),lean=(k.r?1:0)-(k.l?1:0),om=((b.x-b.px-a.x+a.px)*-Math.sin(an)+(b.y-b.py-a.y+a.py)*Math.cos(an))/56*4;
  if(lean&&om*lean<.13){const f=(p.gr>0?.003:.0065)*lean;b.x-=Math.sin(an)*f;b.y+=Math.cos(an)*f;a.x+=Math.sin(an)*f;a.y-=Math.cos(an)*f}
  if(p.gr<=0&&!lean){const na=Math.atan2(Math.sin(an),Math.cos(an)),f=-om*.11-na*.00025;b.x-=Math.sin(an)*f;b.y+=Math.cos(an)*f;a.x+=Math.sin(an)*f;a.y-=Math.cos(an)*f}
  if(p.gr<=0)p.w.forEach(w=>w.x+=k.g?.0025:k.b?-.0025:0);
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),c=(d-56)/d/2;a.x+=dx*c;a.y+=dy*c;b.x-=dx*c;b.y-=dy*c;
  p.w.forEach((w,wi)=>{for(const q of sol)for(let e=0;e<q.p.length;e++){const n=near(w.x,w.y,q.p[e],q.p[(e+1)%q.p.length]),ox=w.x-n[0],oy=w.y-n[1],l=Math.hypot(ox,oy);
   if(l>=17||!l)continue;const nx=ox/l,ny=oy/l,i=q.i;let vx=w.x-w.px,vy=w.y-w.py;w.x=n[0]+nx*17;w.y=n[1]+ny*17;
   if(i&&i.t=='spike')die(p,i.o);
   const vn=vx*nx+vy*ny;if(vn<0){vx-=vn*nx;vy-=vn*ny}
   if(ny<-.45){p.gr=8;const tx=-ny,ty=nx,v=vx*tx+vy*ty;let dv=-v*.002;
    if(k.g&&v<2.2)dv+=.016;if(k.b&&v>-.8)dv-=v>0?.04:.012;
    if(i&&i.t=='honey')dv-=v*.08;vx+=tx*dv;vy+=ty*dv}
   w.px=w.x-vx;w.py=w.y-vy;
   if(i&&i.t=='spring'&&p.cool<=0){p.cool=20;p.w.forEach(z=>{z.px=z.x-(z.x-z.px)*.6-nx*3.3;z.py=z.y-ny*3.3});fx('spring',w.x,w.y)}
   if(i&&i.t=='boost'&&p.cool<=0){p.cool=25;const q2=i.rot*Math.PI/4,f=i.m?-3.6:3.6;p.w.forEach(z=>{z.px=z.x-Math.cos(q2)*f;z.py=z.y-Math.sin(q2)*f});fx('spring',w.x,w.y)}
  }})
 }
 p.gr--;p.cool--;if(p.gr>0){p.dbl=0;const q=Math.atan2(b.y-a.y,b.x-a.x);p.wh=q<-.28&&Math.abs(b.x-b.px)>1?(p.wh||0)+1:0;if(p.wh==60&&!p.gain.some(g=>g[0]=='Вилли')){p.gain.push(['Вилли',1]);fx('coin',a.x,a.y-60)}}
 let d=Math.atan2(b.y-a.y,b.x-a.x)-before;d=Math.atan2(Math.sin(d),Math.cos(d));
 if(p.gr<=0){p.air++;p.spin+=d}else{if(p.air>15&&Math.abs(p.spin)>5.2&&!p.dead){p.gain.push(['Сальто',1]);fx('coin',a.x,a.y-60)}p.air=0;p.spin=0}
 if(p.dead||p.fin)return;
 const h=head(p),pts=[[h.x,h.y,10],[a.x,a.y,16],[b.x,b.y,16]];
 for(const q of sol)for(let e=0;e<q.p.length;e++){const n=near(h.x,h.y,q.p[e],q.p[(e+1)%q.p.length]);if(Math.hypot(h.x-n[0],h.y-n[1])<10)die(p,q.i&&q.i.o)}
 for(const i of S.it){const z=hazard(i,S.time);
  for(const[x,y,r]of pts){if(z&&Math.hypot(x-z[0],y-z[1])<r+z[2]-4)die(p,i.o);
   if(i.t=='coin'&&!i.used&&Math.hypot(x-i.x,y-i.y)<r+18){i.used=1;p.gain.push(['Монета',1]);fx('coin',i.x,i.y)}
   if(i.t=='mine'&&!i.used&&Math.hypot(x-i.x,y-i.y)<r+14){i.used=1;p.w.forEach((w,n)=>{w.py=w.y+4.5-n;w.px=w.x+1});fx('boom',i.x,i.y)}}}
 if(MAPS[S.m].ufo&&Math.abs((a.x+b.x)/2-ufoX(S.time))<70&&a.y>100)p.w.forEach(w=>{w.py+=(w.y-w.py>-1.6?.47:.4)/4;w.px+=(w.x-w.px)*.008});
 if(a.y>760||b.y>760)die(p);
 if((a.x+b.x)/2>MAPS[S.m].fin&&!p.dead){const first=!S.pl.some(o=>o.fin);p.fin=(S.time*60)|0;fx('fin',a.x,a.y-40);if(first)p.gain.push(['Финиш',2],['Первый',1]);else p.gain.push(['Финиш',2])}
}
const onGround=x=>MAPS[S.m].solid.some(s=>x>s[0]&&x<s[0]+s[2]);
function step(){if(!S)return;S.time+=1/60;S.t--;
 if(S.ph=='pick'&&(S.t<=0||S.pl.every(p=>p.sel))){S.pl.forEach(p=>p.sel||take(p.i,S.took.indexOf(null)));S.ph='place';S.t=40*60}
 else if(S.ph=='place'&&(S.t<=0||S.pl.every(p=>p.placed))){S.pl.forEach(p=>p.gh&&place(p.i,p.gh));if(S.pick<2)deal();else{S.ph='count';S.t=180}}
 else if(S.ph=='count'&&S.t<=0){S.ph='race';S.t=60*60;fx('go',100,400)}
 else if(S.ph=='race'){const sol=solids();S.pl.forEach(p=>bike(p,input[p.i],sol));
  if(S.t>0&&S.pl.every(p=>p.dead||p.fin))S.t=Math.min(S.t,90);
  if(S.t<=0){S.pl.forEach(p=>p.sc+=p.gain.reduce((s,x)=>s+x[1],0));const max=Math.max(...S.pl.map(p=>p.sc));
   S.ph=max>=GOAL&&S.pl.filter(p=>p.sc==max).length==1?'win':'score';S.t=360}}
 else if(S.ph=='score'&&S.t<=0)newRound();else if(S.ph=='win'&&S.t<=-300){S.pl.forEach(p=>p.sc=0);S.it=[];S.round=0;newRound()}}

