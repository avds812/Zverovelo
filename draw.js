/* графика */
function circ(x,y,r,c,line){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill();if(line!==0){g.lineWidth=3;g.strokeStyle='#1d2b3a';g.stroke()}}
function path(pts,c){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();g.lineWidth=3;g.strokeStyle='#1d2b3a';g.stroke()}
function line(c,w,...p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()}
const ANIMALS=[['Лис','#ff7a2f'],['Панда','#f4f4f4'],['Лягушка','#63c132'],['Заяц','#c9a3e8']];
function animal(k,x,y){const c=ANIMALS[k][1],d='#1d2b3a';
 for(const s of[-1,1]){if(k==0)path([[x+s*3,y-10],[x+s*15,y-23],[x+s*15,y-3]],c);if(k==1)circ(x+s*11,y-12,7,d);if(k==2)circ(x+s*7+3,y-13,7,c);if(k==3){g.beginPath();g.ellipse(x+s*6-2,y-24,5,15,s*.25-.2,0,TAU);g.fillStyle=c;g.fill();g.stroke()}}
 circ(x,y,15,c);if(k==0||k==1)circ(x+5,y+6,8,'#fff3dc',0);
 if(k==1){circ(x+2,y-3,6,d,0);circ(x+11,y-3,5,d,0)}
 const ey=k==2?y-13:y-4,blink=performance.now()%3200<120;
 for(const dx of[3,11]){circ(x+dx,ey,blink?1:4,'#fff',0);circ(x+dx+1,ey,blink?1:2,d,0)}
 if(k==2)line(d,2,x+1,y+5,x+8,y+8,x+14,y+4);else circ(x+13,y+3,3,d,0)}
function drawBike(p){const[a,b]=p.w,h=head(p),roll=a.x/16;
 g.save();g.translate((a.x+b.x)/2,(a.y+b.y)/2);g.rotate(h.an);
 for(const x of[-28,28]){circ(x,0,16,'#1d2b3a');circ(x,0,11,'#dbe7ee',0);for(let s=0;s<3;s++){const q=roll+s*TAU/6*2;line('#667',2,x-Math.cos(q)*11,-Math.sin(q)*11,x+Math.cos(q)*11,Math.sin(q)*11)}circ(x,0,3,'#1d2b3a',0)}
 line(COL[p.i],6,-28,0,-10,-18,18,-18,0,2,-28,0);line(COL[p.i],6,-10,-18,0,2);line('#1d2b3a',5,28,0,16,-27,24,-29);line('#1d2b3a',6,-17,-21,-5,-21);
 if(!p.dead){const px=Math.cos(roll)*8,py=2+Math.sin(roll)*8;line('#1d2b3a',7,-9,-22,6,-12,px,py);line('#1d2b3a',11,-9,-24,2,-38);line(COL[p.i],7,-9,-24,2,-38);line('#1d2b3a',6,0,-35,18,-27);animal(p.a,3,-47)}
 g.restore();
 if(p.dead){const r=p.rag;g.save();g.translate(r.x,r.y);g.rotate(r.a);line('#1d2b3a',8,-18,18,0,4,18,18);line(COL[p.i],10,0,2,0,14);animal(p.a,0,-8);g.restore()}
 else{g.fillStyle='#fff';g.font='bold 14px system-ui,sans-serif';g.textAlign='center';g.fillText(p.n,h.x,h.y-36-p.i*16)}}
function grad(y0,y1,...c){const q=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q}
function rr(x,y,w,h,r,c,edge=1){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fillStyle=c;g.fill();if(edge){g.lineWidth=3;g.strokeStyle='#1d2b3a';g.stroke()}}
const wood=(y0,y1)=>grad(y0,y1,'#f2c078','#c8854a','#96582f');
function plank(w){rr(-w,-12,w*2,24,6,wood(-12,12));line('#ffffff55',2,-w+8,-7,w-8,-7);for(let u=-w+30;u<w-20;u+=48)line('#7a452588',2,u,2,u+22,4);for(const u of[-w+9,w-9])circ(u,0,3.5,'#e8edf2')}
function drawItem(i,t){const z=hazard(i,t),k=i.t;
 if(z){if(k=='pend'){for(let n=1;n<9;n++)circ(i.x+(z[0]-i.x)*n/9,i.y+(z[1]-i.y)*n/9,5,'#8d99ab');circ(i.x,i.y,10,'#596273')}
  g.save();g.translate(z[0],z[1]);g.rotate(k=='saw'?t*9:t);const n=k=='saw'?16:9,p=[];for(let q=0;q<n*2;q++){const r=q%2?z[2]+(k=='saw'?5:9):z[2]-5,a=q/n*Math.PI;p.push([Math.cos(a)*r,Math.sin(a)*r])}
  path(p,grad(-30,30,'#f4f8fc','#aab6c8','#6d7890'));circ(0,0,12,k=='saw'?'#e8483f':'#4a5366');circ(-3,-3,4,'#ffffff88',0);g.restore();return}
 if((k=='coin'||k=='mine')&&i.used)return;
 g.save();g.translate(i.x,i.y);
 if(k=='coin'){g.scale(Math.abs(Math.cos(t*3))*.8+.2,1);circ(0,0,20,grad(-20,20,'#fff3a0','#ffc61a','#e08a00'));circ(0,0,13,'#ffd94a');const p=[];for(let q=0;q<10;q++){const r=q%2?4:10,a=q*Math.PI/5-1.571;p.push([Math.cos(a)*r,Math.sin(a)*r])}path(p,'#fff6b8')}
 else if(k=='mine'){for(let a=0;a<6;a++)line('#1d2b3a',6,0,0,Math.cos(a*1.047)*21,Math.sin(a*1.047)*21);circ(0,0,15,grad(-15,15,'#69748a','#232a38'));circ(0,0,6,t*4%2<1?'#ff4136':'#8a201b')}
 else{g.rotate(i.rot*Math.PI/4);if(i.m)g.scale(-1,1);
  if(k=='beam')plank(60);if(k=='long')plank(120);
  if(k=='block'){rr(-30,-30,60,60,7,wood(-30,30));rr(-21,-21,42,42,4,'#b9733f');line('#e5ac68',7,-19,19,19,-19);for(const u of[-24,24])for(const v of[-24,24])circ(u,v,3,'#e8edf2',0)}
  if(k=='ramp'){path([[-60,30],[60,-30],[60,30]],wood(-30,30));g.lineWidth=2;for(let u=-20;u<60;u+=26)line('#7a452599',3,u,28,u,-u/2+6);line('#ffe0ac',5,-52,27,56,-27)}
  if(k=='spring'){line('#8d99ab',4,-18,9,18,4,-18,-1,18,-6);rr(-30,6,60,7,3,'#596273');rr(-30,-13,60,10,5,grad(-13,-3,'#ff8fab','#e62e5c'))}
  if(k=='spike'){for(let u=-30;u<30;u+=15)path([[u,2],[u+7.5,-18],[u+15,2]],grad(-18,2,'#ffffff','#8793a8'));rr(-30,0,60,10,3,'#4a5366')}
  if(k=='honey'){rr(-60,-8,120,16,8,grad(-8,8,'#ffd75a','#f29a00'));for(const[u,r]of[[-36,6],[4,9],[40,5]])circ(u,8,r,'#f29a00',0);line('#ffffffaa',3,-48,-3,-12,-3)}
  if(k=='boost'){rr(-60,-8,120,16,8,grad(-8,8,'#63f0cf','#108a70'));for(let n=0;n<4;n++){const u=-48+(n*26+t*70)%90;line('#fff',4,u,-5,u+9,0,u,5)}}}
 g.restore()}
function render(){const d=devicePixelRatio||1,w=innerWidth,h=innerHeight;if(cv.width!=w*d||cv.height!=h*d){cv.width=w*d;cv.height=h*d}g.setTransform(d,0,0,d,0,0);
 const M=MAPS[S?S.m:0],t=S?S.time:performance.now()/1000,sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,M.sky[0]);sky.addColorStop(1,M.sky[1]);g.fillStyle=sky;g.fillRect(0,0,w,h);
 if(!S){view={x:0,y:0,s:1}}
 else if(S.ph=='pick'||S.ph=='place'){const s=Math.min(w/W,h/620);view={s,x:(W-w/s)/2,y:330-h/s/2}}
 else{const p=S.pl[me].dead?S.pl.find(p=>!p.dead&&!p.fin)||S.pl[me]:S.pl[me],s=Math.min(h/440,w/650),tx=(p.w[0].x+p.w[1].x)/2-w/s*.38,ty=Math.min(p.w[0].y-h/s*.6,620-h/s);
  view={s,x:view.s==s?view.x+(tx-view.x)*.12:tx,y:view.s==s?view.y+(ty-view.y)*.08:ty}}
 for(let l=1;l<3;l++){g.globalAlpha=l*.45;g.fillStyle=M.hill;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+40;x+=40){const q=(x+view.x*l*.12)/(150+l*40);g.lineTo(x,h*(.45+l*.12)+Math.sin(q)*35+Math.sin(q*2.3)*14)}g.lineTo(w,h);g.fill()}g.globalAlpha=1;
 if(M.ufo){for(let n=0;n<60;n++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*.7+n));circ((n*137.5)%w,(n*71.3)%(h*.6),n%9?1.2:2.2,'#fff',0)}g.globalAlpha=1;const x=w*.82,y=h*.18;circ(x,y,48,'#dfe6ff18',0);circ(x,y,36,'#dfe6ff28',0);circ(x,y,27,'#f1f0ff',0);for(const[u,v,q]of[[-9,-7,6],[8,5,8],[-4,12,3]])circ(x+u,y+v,q,'#d3d4ee',0)}
 else{circ(w*.82,h*.17,44,'#fff2a855',0);circ(w*.82,h*.17,30,'#fff2a8',0);for(let n=0;n<4;n++){const x=(n*260+t*12-view.x*.05)%(w+200);const cx=x<-100?x+w+200:x-100,cy=50+n*37%90;for(const[u,v,q]of[[0,0,18],[22,-9,24],[48,0,17]])circ(cx+u,cy+v,q,'#ffffffcc',0)}}
 for(let n=0;n<14;n++){const x=((n*190-view.x*.3)%(w+200)+w+200)%(w+200)-100,y=h*.74+n%3*14;g.globalAlpha=.55;g.fillStyle=M.ufo?'#1d1a3d':M.hill;g.beginPath();g.moveTo(x-30,y+60);g.lineTo(x,y-40-n%4*12);g.lineTo(x+30,y+60);g.fill();g.globalAlpha=1}
 if(!S)return;
 g.save();g.scale(view.s,view.s);g.translate(-view.x,-view.y);
 for(const[x,y,W2,H]of M.solid){rr(x,y,W2,H+420,14,grad(y,y+260,M.dirt,'#171430'));for(let u=24;u<W2-10;u+=47){const v=y+42+u*13%110;g.fillStyle='#ffffff14';g.beginPath();g.ellipse(x+u,v,9+u%7,6,0,0,TAU);g.fill()}
  rr(x-4,y-2,W2+8,22,10,grad(y-2,y+20,M.top,M.top));line('#ffffff66',3,x+8,y+3,x+W2-8,y+3);for(let u=10;u<W2-8;u+=22){circ(x+u,y+18,7,M.top,0);line(M.top,3,x+u,y,x+u+3,y-7-u%3*2)}}
 line('#1d2b3a',6,M.fin,M.solid[1][1],M.fin,M.solid[1][1]-140);for(let n=0;n<12;n++){g.fillStyle=(n+(n/4|0))%2?'#fff':'#111';g.fillRect(M.fin+(n%4)*14,M.solid[1][1]-140+(n/4|0)*14,14,14)}
 S.it.forEach(i=>drawItem(i,t));
 if(S.ph=='place')S.pl.forEach(p=>{const a=p.i==me?ghost&&gArr():p.gh;if(p.placed||!a||!p.sel)return;const[x,y,rot,m]=a;g.globalAlpha=.6;drawItem({t:p.sel,x,y,rot,m},t);g.globalAlpha=1;g.fillStyle=COL[p.i];g.font='bold 28px system-ui,sans-serif';g.textAlign='center';g.fillText(p.n,x,y-60)});
 S.pl.forEach(drawBike);
 if(M.ufo){const x=ufoX(t),y=95+Math.sin(t*2.4)*7,q=g.createLinearGradient(0,y,0,490);q.addColorStop(0,'#a8fff0aa');q.addColorStop(1,'#a8fff000');g.fillStyle=q;g.beginPath();g.moveTo(x-26,y+10);g.lineTo(x+26,y+10);g.lineTo(x+72,490);g.lineTo(x-72,490);g.fill();
  for(let n=0;n<5;n++){const f=(t*.45+n/5)%1,yy=490-f*370,ww=70-f*45;g.strokeStyle=`rgba(200,255,240,${.5*(1-f)})`;g.lineWidth=3;g.beginPath();g.ellipse(x,yy,ww,ww*.2,0,0,Math.PI);g.stroke()}
  g.save();g.translate(x,y);g.rotate(Math.sin(t*1.7)*.06);
  g.beginPath();g.arc(0,-8,30,Math.PI,0);g.fillStyle=grad(-38,-8,'#e8ffff','#62cbe8');g.fill();g.lineWidth=3;g.strokeStyle='#1d2b3a';g.stroke();
  circ(0,-17,12,'#8ee36b');for(const u of[-5,5]){g.fillStyle='#1d2b3a';g.beginPath();g.ellipse(u,-18,3.5,5,u/20,0,TAU);g.fill()}line('#ffffffcc',3,-21,-16,-13,-29);
  g.beginPath();g.ellipse(0,0,74,20,0,0,TAU);g.fillStyle=grad(-20,20,'#f6f8ff','#9aa6c9','#56608a');g.fill();g.lineWidth=3;g.strokeStyle='#1d2b3a';g.stroke();
  for(let n=-2;n<3;n++){const on=(t*5+n+10|0)%3==0;circ(n*27,5-n*n,on?6:4.5,on?'#fff6a0':'#ffb13b')}g.restore()}
 parts=parts.filter(p=>--p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy+=.2;circ(p.x,p.y,p.l/10+1,p.c,0)});
 g.restore();
 if(S.ph=='score'||S.ph=='win'){const bw=Math.min(w-30,520),x=(w-bw)/2,y=h/2-110,grow=Math.min(1,(360-S.t)/90),C=['#4caf50','#ffc93c','#29a9e0','#e8483f'];
  g.fillStyle='#fff6df';g.beginPath();g.roundRect?g.roundRect(x,y,bw,220,18):g.rect(x,y,bw,220);g.fill();g.stroke();g.textAlign='left';g.font='18px "Russo One",system-ui,sans-serif';g.fillStyle='#1d2b3a';
  const win=[...S.pl].sort((a,b)=>b.sc-a.sc)[0];g.fillText(S.ph=='win'?'Победа: '+win.n:'Кто ближе к финишу',x+16,y+30);
  const u=(bw-50)/GOAL;line('#1d2b3a',3,x+16+u*GOAL,y+44,x+16+u*GOAL,y+200);
  S.pl.forEach((p,i)=>{const yy=y+75+i*75;g.fillStyle='#1d2b3a';g.font='15px "Russo One",system-ui,sans-serif';g.fillText(p.n+'  '+p.sc+' из '+GOAL,x+16,yy-8);
   const add=p.gain.reduce((s,q)=>s+q[1],0);let at=x+16;const seg=(n,c)=>{const l=Math.min(n*u,x+bw-16-at);if(l>0){g.fillStyle=c;g.fillRect(at,yy,l,22);at+=l}};
   seg(p.sc-add,COL[i]);p.gain.forEach(([n,v],j)=>seg(v*grow,C[j%4]));g.fillStyle='#1d2b3a';g.font='12px "Russo One",system-ui,sans-serif';g.fillText(p.gain.map(q=>q[0]+' +'+q[1]).join(', ')||'Без очков',x+16,yy+38)})}}
