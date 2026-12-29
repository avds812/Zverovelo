/* управление */
const KEYS={ArrowRight:'g',ArrowLeft:'b',Space:'j',ArrowUp:'j',KeyA:'l',KeyD:'r'};
function key(k,v){input[me][k]=v;if(!host)send({k:input[me]})}
addEventListener('keydown',e=>KEYS[e.code]&&key(KEYS[e.code],1));addEventListener('keyup',e=>KEYS[e.code]&&key(KEYS[e.code],0));
document.querySelectorAll('[data-k]').forEach(b=>{const up=()=>{b.classList.remove('on');key(b.dataset.k,0)};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);b.classList.add('on');key(b.dataset.k,1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=up});
const gArr=()=>[ghost.x,ghost.y,ghost.rot,ghost.m];
function share(){if(!ghost||!S)return;if(host)S.pl[me].gh=gArr();else send({gh:gArr()})}
function move(e){if(S&&S.ph=='place'&&ghost){ghost.x=Math.round((e.clientX/view.s+view.x)/10)*10;ghost.y=Math.round((e.clientY/view.s+view.y)/10)*10;share()}}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);move(e)};cv.onpointermove=e=>{if(e.buttons)move(e)};
function icon(c,t){const main=g;g=c.getContext('2d');g.translate(45,27);g.scale(.36,.36);drawItem({t,x:0,y:t=='pend'?-65:0,rot:0},0);g=main}
function ui(){const p=S&&S.pl[me],k=S?[S.ph,S.round,S.pick,S.took,p.sel,p.placed].join():'';
 $('#pad').hidden=!S||(S.ph!='race'&&S.ph!='count');const sec=S?Math.ceil(S.t/60):0;
 $('#top').textContent=S?`Раунд ${S.round}. ${S.pl.map(p=>p.n+': '+p.sc).join('   ')}   ${S.ph=='pick'?'Выбор '+S.pick+' из 2, '+sec+' с':S.ph=='place'?(p.placed?'Ждём друга':'Перетащи предмет и поставь')+', '+sec+' с':S.ph=='count'?'Старт через '+sec:S.ph=='race'?sec+' с':''}`:'';
 if(k==uiKey)return;uiKey=k;const b=$('#build');b.hidden=!S||!(S.ph=='pick'||S.ph=='place'&&!p.placed);b.className=S&&S.ph=='pick'?'pick':'';
 if(!S||S.ph!='place')ghost=null;if(b.hidden)return;
 if(S.ph=='pick'){b.innerHTML=S.offer.map((t,n)=>`<button data-n="${n}" ${S.took[n]!=null||p.sel?'disabled':''} class="${S.took[n]!=null?'taken':''}"><canvas width="90" height="54"></canvas><br>${ITEMS[t]}<small>${S.took[n]!=null?S.pl[S.took[n]].n:'&nbsp;'}</small></button>`).join('');
  b.querySelectorAll('[data-n]').forEach(x=>{const n=+x.dataset.n;icon(x.querySelector('canvas'),S.offer[n]);x.onclick=()=>host?take(me,n):send({take:n})});return}
 if(!ghost){ghost={t:p.sel,x:1050,y:440,rot:0,m:0};share()}
 b.innerHTML='<button id="rl">Наклон ↺</button><button id="rr">Наклон ↻</button><button id="mr">Отразить</button><button id="ok">Поставить</button>';
 $('#rl').onclick=()=>{ghost.rot=(ghost.rot+7)%8;share()};$('#rr').onclick=()=>{ghost.rot=(ghost.rot+1)%8;share()};
 $('#mr').onclick=()=>{ghost.m^=1;share()};
 $('#ok').onclick=()=>host?place(me,gArr()):send({put:gArr()})}

