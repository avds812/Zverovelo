/* Связь через публичные MQTT-серверы: лобби и игра без своего сервера */
const URLS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'],PRE='zverovelo-v3/';
const uid=Math.random().toString(36).slice(2,9),lobbies={},nets=[];
let room=null,screen='menu',seen=0,myA=cfg.a;myName=cfg.name;applyCfg();
const esc=s=>String(s).replace(/[<>&"]/g,'').slice(0,12);
function panel(h){const m=$('#menu');m.hidden=!h;m.innerHTML=h||'';delete m.dataset.h}
const pub=(c,t,o)=>c&&c.connected&&c.publish(PRE+t,JSON.stringify(o));
function connect(){if(!window.mqtt)return;URLS.forEach(u=>{const c=mqtt.connect(u,{clientId:'zv'+uid+nets.length,connectTimeout:8000,reconnectPeriod:3000});nets.push(c);
 c.on('connect',()=>{c.subscribe(PRE+'lobby/+');if(room)c.subscribe(PRE+'r/'+room.code+(host?'/up':'/down'));refresh()});
 c.on('error',()=>{});c.on('message',(t,m)=>{let d;try{d=JSON.parse(m)}catch{return}onMsg(c,t.slice(PRE.length),d)})})}
const online=()=>nets.filter(c=>c.connected).length;
function onMsg(c,t,d){
 if(t.startsWith('lobby/')){const code=t.slice(6);if(d.bye)delete lobbies[code];else if(!lobbies[code]||lobbies[code].c===c||Date.now()-lobbies[code].at>3000)lobbies[code]={...d,c,at:Date.now()};return}
 if(!room||t.split('/')[1]!==room.code)return;
 if(host){if(d.join){if(room.guest&&room.guest.id!==d.id)return pub(c,'r/'+room.code+'/down',{full:d.id});const fresh=!room.guest;room.guest={id:d.id,n:esc(d.join.n),a:d.join.a&3};room.c=c;seen=Date.now();if(fresh)snd('coin');roomScreen();return beat()}
  if(!room.guest||d.id!==room.guest.id)return;seen=Date.now();
  if(d.bye)return drop();if(d.k){const tap=input[1].tap||(d.k.j&&!input[1].j);input[1]={...d.k,tap}}
  if(S&&d.take!=null)take(1,d.take);if(S&&d.gh)S.pl[1].gh=d.gh;if(S&&d.put)place(1,d.put)}
 else{if(d.full===uid)return leave('Это лобби уже занято.');if(d.bye)return leave('Хозяин вышел из лобби.');
  if(d.room&&d.to===uid){seen=Date.now();room.info=d.room;if(S){S=null;uiKey=''}roomScreen()}
  if(d.s&&d.to===uid){seen=Date.now();const old=S;S=d.s;if(!old)panel('');
   if(old&&old.ph=='race'&&S.ph=='race')S.pl.forEach((p,i)=>p.w.forEach((w,j)=>{const o=old.pl[i].w[j];w.tx=w.x;w.ty=w.y;if(Math.hypot(w.x-o.x,w.y-o.y)<150){w.x=o.x;w.y=o.y}}));d.e.forEach(play)}}}
function send(o){if(room&&!host)pub(room.c,'r/'+room.code+'/up',{...o,id:uid})}
const hostSend=o=>room&&room.guest&&pub(room.c,'r/'+room.code+'/down',{...o,to:room.guest.id});
function beat(){if(!room||!host||room.bot)return;const o={n:myName,a:myA,m:room.map,full:!!room.guest};nets.forEach(c=>pub(c,'lobby/'+room.code,o));if(room.guest&&!S)hostSend({room:{n:myName,a:myA,m:room.map,g:room.guest}})}
function drop(){room.guest=null;S=null;uiKey='';input[1]={};roomScreen();beat()}
function leave(msg){if(room){if(host){hostSend({bye:1});nets.forEach(c=>pub(c,'lobby/'+room.code,{bye:1}))}else send({bye:1});nets.forEach(c=>c.connected&&c.unsubscribe(PRE+'r/'+room.code+(host?'/up':'/down')))}
 room=null;S=null;uiKey='';host=true;me=0;input=[{},{}];menu(msg)}
setInterval(()=>{if(room){if(host){beat();if(room.guest&&Date.now()-seen>9000)drop()}else{send(room.info?{ping:1}:{join:{n:myName,a:myA}});if(Date.now()-seen>9000)leave('Связь с хозяином потеряна.')}}refresh()},1500);

/* экраны */
function face(el,a){const main=g;g=el.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,60,60);animal(a,26,38);g=main}
const faces=()=>document.querySelectorAll('canvas[data-a]').forEach(c=>{c.width=c.height=120;face(c,+c.dataset.a)});
function applyCfg(){const s=document.documentElement.style;s.setProperty('--bs',cfg.size);s.setProperty('--op',cfg.op)}
function show(h,cls){panel(h);$('#menu').className='panel '+(cls||'')}
function menu(msg){screen='menu';show(`<div class="hero"><canvas id="hero" width="440" height="360"></canvas><div class="row">${ANIMALS.map((z,i)=>`<button data-z="${i}" class="${i==myA?'on':''}">${z[0]}</button>`).join('')}</div></div><div class="col"><h1>Зверовело</h1>${msg?`<p>${msg}</p>`:''}<input id="nm" maxlength="12" placeholder="Твоё имя" value="${esc(myName)}"><button id="bot" class="main">Бой с ботом</button><button id="lb" class="main">Лобби</button><button id="set">Настройки</button> <button id="full">На весь экран</button></div>`,'home');
 const keep=()=>{myName=esc($('#nm').value.trim())||'Игрок';cfg.name=myName;cfg.a=myA;saveCfg()};
 document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{myName=$('#nm').value;myA=cfg.a=+b.dataset.z;saveCfg();menu()});
 $('#bot').onclick=()=>{keep();room={bot:1,map:0,code:'bot'};host=true;$('#menu').className='panel';roomScreen()};$('#lb').onclick=()=>{keep();$('#menu').className='panel';browse()};$('#full').onclick=fullScreen;$('#set').onclick=()=>{keep();settings()}}
function settings(){screen='set';const row=(n,k,o)=>`<p>${n}</p><div class="row">${o.map(([v,l])=>`<button data-c="${k}" data-v="${v}" class="${cfg[k]==v?'on':''}">${l}</button>`).join('')}</div>`;
 show(`<h1>Настройки</h1>${row('Звук','vol',[[0,'Выкл'],[.35,'Тихо'],[.7,'Громко']])}${row('Размер кнопок','size',[[.85,'Мелкие'],[1,'Средние'],[1.15,'Крупные']])}${row('Яркость кнопок','op',[[.55,'Бледные'],[.9,'Яркие']])}${row('Лепестки и эффекты','fx',[[0,'Выкл'],[1,'Вкл']])}<button id="back">Назад</button>`);
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cfg[b.dataset.c]=+b.dataset.v;saveCfg();applyCfg();snd('coin');settings()});$('#back').onclick=()=>menu()}
function hero(){const c=$('#hero');if(!c||$('#menu').hidden)return;const main=g,T=performance.now()/1000;g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,440,360);g.translate(220,285);g.scale(4.5,4.5);
 g.fillStyle='#00000066';g.beginPath();g.ellipse(0,17,52,5,0,0,TAU);g.fill();const y=Math.sin(T*3)*.8;drawBike({w:[{x:-28,y},{x:28,y}],a:myA,i:0,n:''});g=main}
function browse(){screen='list';const l=Object.entries(lobbies).filter(([k,v])=>Date.now()-v.at<5000);
 const h=`<h1>Лобби</h1><p>Серверов на связи: ${online()} из 3</p>${l.map(([k,v])=>`<button data-j="${k}" ${v.full?'disabled':''}>${esc(v.n)}, ${MAPS[v.m%3].n}${v.full?' (занято)':''}</button>`).join('')||'<p>Открытых лобби пока нет</p>'}<p><button id="new" ${online()?'':'disabled'}>Создать лобби</button><button id="back">Назад</button></p>`;
 if($('#menu').dataset.h!==h){panel(h);$('#menu').dataset.h=h;$('#new').onclick=create;$('#back').onclick=()=>menu();document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>join(b.dataset.j))}}
function refresh(){if(screen=='list'&&!room)browse()}
function create(){host=true;me=0;room={code:uid,map:0,guest:null};nets.forEach(c=>c.connected&&c.subscribe(PRE+'r/'+uid+'/up'));roomScreen();beat()}
function join(code){const l=lobbies[code];if(!l)return;host=false;me=1;room={code,c:l.c};seen=Date.now();screen='room';panel('<p>Захожу в лобби…</p>');l.c.subscribe(PRE+'r/'+code+'/down',()=>send({join:{n:myName,a:myA}}))}
function roomScreen(){if(S)return;screen='room';const i=room.info,h=host,map=h?room.map:i.m;
 const A=h?{n:myName,a:myA}:i,B=h?(room.bot?{n:'Бот',a:(myA+1)%4}:room.guest):i.g;
 const slot=p=>`<div class="slot">${p?`<canvas data-a="${p.a&3}"></canvas><br>${esc(p.n)}`:'Ждём второго игрока'}</div>`;
 const html=`<h1>${room.bot?'Игра с ботом':'Лобби'}</h1><div class="row">${slot(A)}${slot(B)}</div><p>${MAPS.map((m,n)=>`<button data-m="${n}" class="${n==map?'on':''}" ${h?'':'disabled'}>${m.n}</button>`).join('')}</p>${h?`<button id="st" ${B?'':'disabled'}>Начать гонку</button>`:'<p>Ждём, когда хозяин начнёт</p>'}<button id="out">Выйти</button>`;
 if($('#menu').dataset.h===html&&!$('#menu').hidden)return;panel(html);$('#menu').dataset.h=html;faces();$('#out').onclick=()=>leave();
 if(!h)return;document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{room.map=+b.dataset.m;roomScreen();beat()});
 $('#st').onclick=()=>{me=0;newGame(room.map,[A,B]);if(room.bot)S.pl[1].bot=1;panel('')}}

/* цикл */
let last=performance.now(),acc=0;
function loop(now){acc+=Math.min(100,now-last);last=now;
 while(acc>16.66){acc-=16.66;if(!S)continue;
  if(host){botThink();step();ev.forEach(play);if(room&&room.guest){room.ev=(room.ev||[]).concat(ev);if(++tick%3==0){hostSend({s:S,e:room.ev});room.ev=[]}}ev=[]}
  else if(S.ph=='race')S.pl.forEach(p=>p.w.forEach(w=>{if(w.tx!=null){w.x+=(w.tx-w.x)*.25;w.y+=(w.ty-w.y)*.25}}))}
 ui();render();hero();requestAnimationFrame(loop)}
connect();menu();requestAnimationFrame(loop);
