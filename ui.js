/* управление */
const KEYS={ArrowRight:'g',ArrowLeft:'b',Space:'j',ArrowUp:'j',KeyA:'l',KeyD:'r'};
function key(k,v){input[me][k]=v;if(!host)send({k:input[me]})}
addEventListener('keydown',e=>KEYS[e.code]&&key(KEYS[e.code],1));addEventListener('keyup',e=>KEYS[e.code]&&key(KEYS[e.code],0));
document.querySelectorAll('[data-k]').forEach(b=>{const up=()=>{b.classList.remove('on');key(b.dataset.k,0)};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);b.classList.add('on');key(b.dataset.k,1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=up});
const gArr=()=>[ghost.x,ghost.y,ghost.rot,ghost.m];
function share(){if(!ghost||!S)return;if(host)S.pl[me].gh=gArr();else send({gh:gArr()})}
const cam={x:700,y:420,z:1};let drag=null;
const world=e=>[e.clientX/view.s+view.x,e.clientY/view.s+view.y];
function put(e){const[x,y]=world(e);ghost.x=Math.round(Math.max(270,Math.min(2760,x))/20)*20;ghost.y=Math.round(Math.max(160,Math.min(600,y))/20)*20;share()}
cv.onpointerdown=e=>{if(!S||S.ph!='place'||!ghost)return;cv.setPointerCapture(e.pointerId);const[x,y]=world(e);
 drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,item:cam.z==1||Math.hypot(x-ghost.x,y-ghost.y)<110,moved:0};if(drag.item)put(e)};
cv.onpointermove=e=>{if(!drag||!ghost)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=1;
 if(drag.item){put(e);if(cam.z>1){const edge=70;if(e.clientX>innerWidth-edge)cam.x+=14;if(e.clientX<edge)cam.x-=14}}else if(drag.moved){cam.x=drag.cx-dx/view.s;cam.y=drag.cy-dy/view.s}
 cam.x=Math.max(300,Math.min(2700,cam.x));cam.y=Math.max(250,Math.min(520,cam.y))};
cv.onpointerup=e=>{if(drag&&!drag.item&&!drag.moved&&ghost)put(e);drag=null};cv.onpointercancel=()=>drag=null;
function icon(c,t){const main=g;g=c.getContext('2d');g.translate(45,27);const q={long:.2,beam:.36,ramp:.4,honey:.43,boost:.43,spike:.7,pend:.42,block:.6,spring:.85}[t]||.95;g.scale(q,q);drawItem({t,x:0,y:t=='pend'?-65:0,rot:0},0);g=main}
function ui(){document.body.classList.toggle('ingame',!!S);const p=S&&S.pl[me],k=S?[S.ph,S.round,S.pick,S.took,p.sel,p.placed].join():'';
 $('#pad').hidden=!S||(S.ph!='race'&&S.ph!='count');const sec=S?Math.ceil(S.t/60):0;
 $('#top').textContent=S?`Раунд ${S.round}. ${S.pl.map(p=>p.n+': '+p.sc).join('   ')}   ${S.ph=='pick'?'Выбор '+S.pick+' из 2, '+sec+' с':S.ph=='place'?(p.placed?'Ждём друга':'Перетащи предмет и поставь')+', '+sec+' с':S.ph=='count'?'Старт через '+sec:S.ph=='race'?sec+' с':''}`:'';
 if(k==uiKey)return;uiKey=k;const b=$('#build');b.hidden=!S||!(S.ph=='pick'||S.ph=='place'&&!p.placed);b.className=S&&S.ph=='pick'?'pick':'';
 if(!S||S.ph!='place')ghost=null;if(b.hidden)return;
 if(S.ph=='pick'){b.innerHTML=S.offer.map((t,n)=>`<button data-n="${n}" ${S.took[n]!=null||p.sel?'disabled':''} class="${S.took[n]!=null?'taken':''}"><canvas width="90" height="54"></canvas><br>${ITEMS[t]}<small>${S.took[n]!=null?S.pl[S.took[n]].n:'&nbsp;'}</small></button>`).join('');
  b.querySelectorAll('[data-n]').forEach(x=>{const n=+x.dataset.n;icon(x.querySelector('canvas'),S.offer[n]);x.onclick=()=>host?take(me,n):send({take:n})});return}
 if(!ghost){ghost={t:p.sel,x:1050,y:440,rot:0,m:0};share()}
 b.innerHTML=`<button id="rl">↺</button><button id="rr">↻</button><button id="mr">Отразить</button><button id="zm">${cam.z>1?'Вся карта':'Ближе'}</button><button id="ok">Поставить</button>`;
 $('#rl').onclick=()=>{ghost.rot=(ghost.rot+7)%8;share()};$('#rr').onclick=()=>{ghost.rot=(ghost.rot+1)%8;share()};
 $('#zm').onclick=()=>{cam.z=cam.z>1?1:2;cam.x=ghost.x;cam.y=ghost.y;$('#zm').textContent=cam.z>1?'Вся карта':'Ближе'};
 $('#mr').onclick=()=>{ghost.m^=1;share()};
 $('#ok').onclick=()=>host?place(me,gArr()):send({put:gArr()})}


/* без увеличения в Safari */
['gesturestart','gesturechange','dblclick'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
let lastTap=0;document.addEventListener('touchend',e=>{const now=Date.now();if(now-lastTap<350&&!e.target.closest('button,input'))e.preventDefault();lastTap=now},{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
function fullScreen(){const d=document.documentElement;if(navigator.standalone)return snd('coin');
 if(d.requestFullscreen)return d.requestFullscreen().then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{});
 alert('На iPhone: нажми «Поделиться» внизу Safari, затем «На экран „Домой“». Запускай игру с новой иконки — она откроется на весь экран.')}
