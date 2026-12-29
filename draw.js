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
 else{g.fillStyle='#fff';g.font='14px Russo One';g.textAlign='center';g.fillText(p.n,h.x,h.y-32)}}
function drawItem(i,t){const s=shape(i);if(s){path(poly(i.x,i.y,s,i.rot,i.m),{spike:'#596273',spring:'#ff4f7b',honey:'#ffb000',ramp:'#d98c46',block:'#b9774a',boost:'#29c5a0'}[i.t]||'#c98f55');
  if(i.t=='boost')for(let u=-30;u<=20;u+=25)path(poly(i.x,i.y,[[u,-6],[u+14,0],[u,6]],i.rot,i.m),'#fff');
  if(i.t=='spike')for(let u=-30;u<=30;u+=15)path(poly(i.x,i.y,[[u-6,-8],[u,-22],[u+6,-8]],i.rot,i.m),'#e8edf2');return}
 const z=hazard(i,t);
 if(i.t=='pend'){line('#1d2b3a',5,i.x,i.y,z[0],z[1]);circ(i.x,i.y,7,'#888')}
 if(z){const p=[];for(let n=0;n<24;n++){const r=n%2?z[2]+6:z[2]-4,q=n/24*TAU+t*9;p.push([z[0]+Math.cos(q)*r,z[1]+Math.sin(q)*r])}path(p,'#cfd8e3');circ(z[0],z[1],7,'#e8483f')}
 if(i.t=='coin'&&!i.used){g.save();g.translate(i.x,i.y);g.scale(Math.abs(Math.cos(t*3))+.15,1);circ(0,0,18,'#ffd23f');circ(0,0,9,'#ffe98a');g.restore()}
 if(i.t=='mine'&&!i.used){circ(i.x,i.y,14,'#343b4a');circ(i.x,i.y,5,t*4%2<1?'#ff3b30':'#701d1a',0)}}
function render(){const d=devicePixelRatio||1,w=innerWidth,h=innerHeight;if(cv.width!=w*d||cv.height!=h*d){cv.width=w*d;cv.height=h*d}g.setTransform(d,0,0,d,0,0);
 const M=MAPS[S?S.m:0],t=S?S.time:performance.now()/1000,sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,M.sky[0]);sky.addColorStop(1,M.sky[1]);g.fillStyle=sky;g.fillRect(0,0,w,h);
 if(!S){view={x:0,y:0,s:1}}
 else if(S.ph=='pick'||S.ph=='place'){const s=Math.min(w/W,h/620);view={s,x:(W-w/s)/2,y:330-h/s/2}}
 else{const p=S.pl[me].dead?S.pl.find(p=>!p.dead&&!p.fin)||S.pl[me]:S.pl[me],s=Math.min(h/440,w/650),tx=(p.w[0].x+p.w[1].x)/2-w/s*.38,ty=Math.min(p.w[0].y-h/s*.6,620-h/s);
  view={s,x:view.s==s?view.x+(tx-view.x)*.12:tx,y:view.s==s?view.y+(ty-view.y)*.08:ty}}
 for(let l=1;l<3;l++){g.globalAlpha=l*.45;g.fillStyle=M.hill;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+40;x+=40){const q=(x+view.x*l*.12)/(150+l*40);g.lineTo(x,h*(.45+l*.12)+Math.sin(q)*35+Math.sin(q*2.3)*14)}g.lineTo(w,h);g.fill()}g.globalAlpha=1;
 if(M.ufo){for(let n=0;n<70;n++){g.globalAlpha=.4+.6*Math.abs(Math.sin(t+n));circ((n*137.5)%w,(n*71.3)%(h*.6),n%7?1:2,'#fff',0)}g.globalAlpha=1;circ(w*.8,h*.17,28,'#f4f1ff',0);circ(w*.8-11,h*.17-6,24,M.sky[0],0)}
 else{circ(w*.82,h*.17,44,'#fff2a855',0);circ(w*.82,h*.17,30,'#fff2a8',0);for(let n=0;n<4;n++){const x=(n*260+t*12-view.x*.05)%(w+200);const cx=x<-100?x+w+200:x-100,cy=50+n*37%90;for(const[u,v,q]of[[0,0,18],[22,-9,24],[48,0,17]])circ(cx+u,cy+v,q,'#ffffffcc',0)}}
 for(let n=0;n<14;n++){const x=((n*190-view.x*.3)%(w+200)+w+200)%(w+200)-100,y=h*.74+n%3*14;g.globalAlpha=.55;g.fillStyle=M.ufo?'#1d1a3d':M.hill;g.beginPath();g.moveTo(x-30,y+60);g.lineTo(x,y-40-n%4*12);g.lineTo(x+30,y+60);g.fill();g.globalAlpha=1}
 if(!S)return;
 g.save();g.scale(view.s,view.s);g.translate(-view.x,-view.y);
 for(const[x,y,W2,H]of M.solid){g.fillStyle=M.dirt;g.fillRect(x,y,W2,H+400);g.fillStyle=M.top;g.fillRect(x,y,W2,18);line('#1d2b3a',4,x,y+400,x,y,x+W2,y,x+W2,y+400);g.fillStyle='#0002';for(let u=20;u<W2;u+=55)circ(x+u,y+45+u*7%80,7,'#0002',0)}
 line('#1d2b3a',6,M.fin,M.solid[1][1],M.fin,M.solid[1][1]-140);for(let n=0;n<12;n++){g.fillStyle=(n+(n/4|0))%2?'#fff':'#111';g.fillRect(M.fin+(n%4)*14,M.solid[1][1]-140+(n/4|0)*14,14,14)}
 S.it.forEach(i=>drawItem(i,t));
 if(S.ph=='place')S.pl.forEach(p=>{const a=p.i==me?ghost&&gArr():p.gh;if(p.placed||!a||!p.sel)return;const[x,y,rot,m]=a;g.globalAlpha=.6;drawItem({t:p.sel,x,y,rot,m},t);g.globalAlpha=1;g.fillStyle=COL[p.i];g.font='28px Russo One';g.textAlign='center';g.fillText(p.n,x,y-60)});
 S.pl.forEach(drawBike);
 if(M.ufo){const x=ufoX(t),y=90+Math.sin(t*3)*8,beam=g.createLinearGradient(0,y,0,520);beam.addColorStop(0,'#b8ffe8aa');beam.addColorStop(1,'#b8ffe822');g.fillStyle=beam;g.beginPath();g.moveTo(x-22,y);g.lineTo(x+22,y);g.lineTo(x+70,520);g.lineTo(x-70,520);g.fill();
  circ(x,y-14,22,'#9ff3ff');g.beginPath();g.ellipse(x,y,62,17,0,0,TAU);g.fillStyle='#b9c2d8';g.fill();g.stroke();for(let n=-2;n<3;n++)circ(x+n*22,y+3,5,(t*6+n|0)%2?'#ffd23f':'#ff5ac8',0)}
 parts=parts.filter(p=>--p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy+=.2;circ(p.x,p.y,p.l/10+1,p.c,0)});
 g.restore();
 if(S.ph=='score'||S.ph=='win'){const bw=Math.min(w-30,520),x=(w-bw)/2,y=h/2-110,grow=Math.min(1,(360-S.t)/90),C=['#4caf50','#ffc93c','#29a9e0','#e8483f'];
  g.fillStyle='#fff6df';g.beginPath();g.roundRect?g.roundRect(x,y,bw,220,18):g.rect(x,y,bw,220);g.fill();g.stroke();g.textAlign='left';g.font='18px Russo One';g.fillStyle='#1d2b3a';
  const win=[...S.pl].sort((a,b)=>b.sc-a.sc)[0];g.fillText(S.ph=='win'?'Победа: '+win.n:'Кто ближе к финишу',x+16,y+30);
  const u=(bw-50)/GOAL;line('#1d2b3a',3,x+16+u*GOAL,y+44,x+16+u*GOAL,y+200);
  S.pl.forEach((p,i)=>{const yy=y+75+i*75;g.fillStyle='#1d2b3a';g.font='15px Russo One';g.fillText(p.n+'  '+p.sc+' из '+GOAL,x+16,yy-8);
   const add=p.gain.reduce((s,q)=>s+q[1],0);let at=x+16;const seg=(n,c)=>{const l=Math.min(n*u,x+bw-16-at);if(l>0){g.fillStyle=c;g.fillRect(at,yy,l,22);at+=l}};
   seg(p.sc-add,COL[i]);p.gain.forEach(([n,v],j)=>seg(v*grow,C[j%4]));g.fillStyle='#1d2b3a';g.font='12px Russo One';g.fillText(p.gain.map(q=>q[0]+' +'+q[1]).join(', ')||'Без очков',x+16,yy+38)})}}
