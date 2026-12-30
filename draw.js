/* графика */
function circ(x,y,r,c,line){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill();if(line!==0){g.lineWidth=3;g.strokeStyle='#0a0608';g.stroke()}}
function path(pts,c){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();g.lineWidth=3;g.strokeStyle='#0a0608';g.stroke()}
function line(c,w,...p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()}
const ANIMALS=[['Лис'],['Панда'],['Лягушка'],['Заяц']],INK='#08050a';
function blob(d,c=INK){g.fillStyle=c;g.fill(new Path2D(d));g.strokeStyle='#ffd9a040';g.lineWidth=1;g.stroke(new Path2D(d))}
function animal(k,x,y,col='#ff5a2a'){const T=performance.now()/1000,f=Math.sin(T*9)*4;g.save();g.translate(x,y);
 g.fillStyle=col;g.fill(new Path2D(`M-4 10 C-18 ${6+f} -28 ${16-f} -46 ${7+f} C-34 ${22-f} -20 ${14+f} -2 17Z`));
 if(k==0){blob('M-13 -6 L-15 -30 L-1 -15Z');blob('M-1 -14 L9 -31 L12 -9Z');blob('M-15 0 C-16 -20 8 -21 13 -7 L27 3 C20 9 14 8 9 10 C2 18 -14 14 -15 0Z')}
 if(k==1){circ(-10,-13,8,INK,0);circ(10,-13,8,INK,0);circ(0,0,16,INK,0);g.fillStyle='#e9e2d8';g.beginPath();g.ellipse(7,-3,6,7,.5,0,TAU);g.fill()}
 if(k==2){circ(-6,-12,8,INK,0);circ(8,-13,8,INK,0);blob('M-17 2 C-17 -15 17 -15 19 2 C17 17 -15 17 -17 2Z')}
 if(k==3){blob('M-9 -9 C-30 -34 -26 -46 -16 -38 C-8 -30 -2 -18 -1 -11Z');blob('M0 -12 C-6 -40 2 -50 8 -40 C13 -30 10 -18 8 -10Z');blob('M-14 1 C-14 -17 12 -18 16 -2 C19 12 -11 18 -14 1Z')}
 const ey=k==2?-13:-3;g.shadowColor=col;g.shadowBlur=10;g.fillStyle='#fff3c8';g.beginPath();g.ellipse(8,ey,4,T%3.2<.12?.5:1.9,-.25,0,TAU);g.fill();g.shadowBlur=0;
 line(col,4,-11,11,9,11);g.restore()}
function limb(ax,ay,bx,by,bend){const mx=(ax+bx)/2,my=(ay+by)/2,d=Math.hypot(bx-ax,by-ay)||1,kx=mx+(by-ay)/d*bend,ky=my-(bx-ax)/d*bend;line(INK,10,ax,ay,kx,ky);line(INK,6,kx,ky,bx,by);line(INK,5,bx,by,bx+5,by)}
function drawBike(p){const[a,b]=p.w,h=head(p),roll=a.x/16,col=COL[p.i];
 g.save();g.translate((a.x+b.x)/2,(a.y+b.y)/2);g.rotate(h.an);
 const px=Math.cos(roll)*8,py=2+Math.sin(roll)*8;
 if(!p.dead)limb(-9,-24,-px,4-py,-11);
 for(const x of[-28,28]){g.beginPath();g.arc(x,0,15,0,TAU);g.strokeStyle=INK;g.lineWidth=7;g.stroke();g.beginPath();g.arc(x,0,10.5,0,TAU);g.strokeStyle=col;g.lineWidth=1.5;g.stroke();for(let s=0;s<4;s++){const q=roll+s*.785;line(INK,1.5,x-Math.cos(q)*11,-Math.sin(q)*11,x+Math.cos(q)*11,Math.sin(q)*11)}circ(x,0,4,INK,0)}
 line(INK,6,-28,0,-10,-18,17,-20,0,2,-28,0);line(INK,6,-10,-18,0,2);line(INK,5,28,0,16,-28,23,-31);line(INK,6,-17,-21,-4,-21);line('#ffd9a066',1.5,-9,-20,16,-22,27,-2);
 if(!p.dead){limb(-9,-24,px,py,-11);blob('M-15 -24 C-13 -36 -5 -43 5 -44 C12 -39 6 -31 1 -28 L-4 -20Z');limb(1,-38,18,-29,7);animal(p.a,4,-50,col)}
 g.restore();
 if(p.dead){const r=p.rag;g.save();g.translate(r.x,r.y);g.rotate(r.a);limb(0,10,-18,26,8);limb(0,10,16,27,-8);line(INK,13,0,0,0,12);limb(0,2,-20,0,6);limb(0,2,20,-6,6);animal(p.a,0,-12,col);g.restore()}
 else{g.fillStyle='#ffe9c4';g.font='bold 13px system-ui,sans-serif';g.textAlign='center';g.fillText(p.n,h.x,h.y-44-p.i*14)}}
function ridge(w,h,base,amp,step,off,c){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=-((off%step)+step)%step-step;x<=w+step;x+=step){const n=Math.floor((x+off)/step);g.lineTo(x,h*base-Math.abs(Math.sin(n*12.9))*amp)}g.lineTo(w,h);g.fill()}
function scene(M,t,w,h){g.fillStyle=grad(0,h,M.sky[0],M.sky[1],M.sky[0]);g.fillRect(0,0,w,h);
 const sx=w*.7,sy=h*(M.ufo?.25:.46),R=h*(M.ufo?.13:.23),glow=g.createRadialGradient(sx,sy,R*.6,sx,sy,R*3);glow.addColorStop(0,M.rim+'99');glow.addColorStop(1,M.rim+'00');g.fillStyle=glow;g.fillRect(0,0,w,h);
 if(M.ufo)for(let n=0;n<60;n++){g.globalAlpha=.3+.5*Math.abs(Math.sin(t+n));circ((n*137.5)%w,(n*71.3)%(h*.6),n%9?1:2,'#fff',0)}g.globalAlpha=1;
 circ(sx,sy,R,M.ufo?'#e6ecff':'#ffd88a',0);
 ridge(w,h,.68,h*.25,90,view.x*.08,'#1b0a1c55');ridge(w,h,.78,h*.17,55,view.x*.18,'#12071299');
 const off=view.x*.3,span=520;for(let n=-1;n<w/span+2;n++){const x=n*span-(off%span),y=h*.82;g.fillStyle=g.strokeStyle='#0c0509cc';
  for(let k=0;k<3;k++){const yy=y-k*42,ww=54-k*12;g.fillRect(x-ww*.55,yy-30,ww*1.1,34);g.fill(new Path2D(`M${x-ww-16} ${yy-24}Q${x-ww*.5} ${yy-32} ${x} ${yy-52}Q${x+ww*.5} ${yy-32} ${x+ww+16} ${yy-24}Z`))}
  const tx=x+250;line('#0c0509cc',9,tx-32,h,tx-28,y-70);line('#0c0509cc',9,tx+32,h,tx+28,y-70);line('#0c0509cc',8,tx-34,y-52,tx+34,y-52);g.fill(new Path2D(`M${tx-56} ${y-86}Q${tx} ${y-68} ${tx+56} ${y-86}L${tx+48} ${y-72}Q${tx} ${y-58} ${tx-48} ${y-72}Z`))}
 g.fillStyle=grad(h*.6,h,'#00000000','#000000aa');g.fillRect(0,0,w,h);
 if(cfg.fx)for(let n=0;n<26;n++){const x=((n*173-t*(25+n%5*9))%w+w)%w,y=(n*97+t*(18+n%4*7))%h;g.save();g.translate(x,y);g.rotate(t*2+n);g.fillStyle=M.rim+'aa';g.beginPath();g.ellipse(0,0,4,2,0,0,TAU);g.fill();g.restore()}}
function grad(y0,y1,...c){const q=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q}
function rr(x,y,w,h,r,c,edge=1){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fillStyle=c;g.fill();if(edge){g.lineWidth=3;g.strokeStyle='#0a0608';g.stroke()}}
const wood=(y0,y1)=>grad(y0,y1,'#7a4a30','#43261a','#24130e');
function plank(w){rr(-w,-12,w*2,24,6,wood(-12,12));line('#e8b56a',2,-w+8,-8,w-8,-8);for(let u=-w+30;u<w-20;u+=48)line('#00000088',2,u,2,u+22,4);for(const u of[-w+9,w-9])circ(u,0,3.5,'#c9a267')}
function drawItem(i,t){const z=hazard(i,t),k=i.t;
 if(z){if(k=='pend'){for(let n=1;n<9;n++)circ(i.x+(z[0]-i.x)*n/9,i.y+(z[1]-i.y)*n/9,5,'#8d99ab');circ(i.x,i.y,10,'#596273')}
  g.save();g.translate(z[0],z[1]);g.rotate(k=='saw'?t*9:t);const n=k=='saw'?16:9,p=[];for(let q=0;q<n*2;q++){const r=q%2?z[2]+(k=='saw'?5:9):z[2]-5,a=q/n*Math.PI;p.push([Math.cos(a)*r,Math.sin(a)*r])}
  path(p,grad(-30,30,'#f4f8fc','#aab6c8','#6d7890'));circ(0,0,12,k=='saw'?'#e8483f':'#4a5366');circ(-3,-3,4,'#ffffff88',0);g.restore();return}
 if((k=='coin'||k=='mine')&&i.used)return;
 g.save();g.translate(i.x,i.y);
 if(k=='coin'){g.scale(Math.abs(Math.cos(t*3))*.8+.2,1);circ(0,0,20,grad(-20,20,'#fff3a0','#ffc61a','#e08a00'));circ(0,0,13,'#ffd94a');const p=[];for(let q=0;q<10;q++){const r=q%2?4:10,a=q*Math.PI/5-1.571;p.push([Math.cos(a)*r,Math.sin(a)*r])}path(p,'#fff6b8')}
 else if(k=='mine'){for(let a=0;a<6;a++)line('#0a0608',6,0,0,Math.cos(a*1.047)*21,Math.sin(a*1.047)*21);circ(0,0,15,grad(-15,15,'#69748a','#232a38'));circ(0,0,6,t*4%2<1?'#ff4136':'#8a201b')}
 else{g.rotate(i.rot*Math.PI/4);if(i.m)g.scale(-1,1);
  if(k=='beam')plank(110);if(k=='long')plank(200);
  if(k=='block'){rr(-40,-40,80,80,8,wood(-40,40));rr(-29,-29,58,58,4,'#3a2016');line('#e5ac68',8,-27,27,27,-27);for(const u of[-33,33])for(const v of[-33,33])circ(u,v,3,'#e8edf2',0)}
  if(k=='ramp'){path([[-100,45],[100,-45],[100,45]],wood(-45,45));for(let u=-50;u<100;u+=30)line('#00000066',3,u,43,u,-u*.45+6);line('#ffe0ac',5,-90,41,95,-42)}
  if(k=='spring'){line('#8d99ab',4,-18,9,18,4,-18,-1,18,-6);rr(-40,6,80,7,3,'#596273');rr(-40,-13,80,10,5,grad(-13,-3,'#ff8fab','#e62e5c'))}
  if(k=='spike'){for(let u=-50;u<50;u+=20)path([[u,2],[u+10,-20],[u+20,2]],grad(-18,2,'#ffffff','#8793a8'));rr(-50,0,100,10,3,'#4a5366')}
  if(k=='honey'){rr(-90,-8,180,16,8,grad(-8,8,'#ffd75a','#f29a00'));for(const[u,r]of[[-54,6],[6,9],[60,5]])circ(u,8,r,'#f29a00',0);line('#ffffffaa',3,-72,-3,-18,-3)}
  if(k=='boost'){rr(-90,-8,180,16,8,grad(-8,8,'#63f0cf','#108a70'));for(let n=0;n<6;n++){const u=-78+(n*26+t*70)%150;line('#fff',4,u,-5,u+9,0,u,5)}}}
 g.restore()}
function render(){const d=devicePixelRatio||1,w=innerWidth,h=innerHeight;if(cv.width!=w*d||cv.height!=h*d){cv.width=w*d;cv.height=h*d}g.setTransform(d,0,0,d,0,0);
 const M=MAPS[S?S.m:0],t=S?S.time:performance.now()/1000;scene(M,t,w,h);
 if(S){let s,x,y;if(S.ph=='pick'||S.ph=='place'){const z=S.ph=='place'?(cam.z>1?2.3:1):1;s=Math.min(w/W,h/520)*z;x=(z>1?cam.x:W/2)-w/s/2;y=z>1?cam.y-h/s*.45:480-h*.62/s}
  else{const p=S.pl[me].dead?S.pl.find(q=>!q.dead&&!q.fin)||S.pl[me]:S.pl[me],mx=(p.w[0].x+p.w[1].x)/2,my=(p.w[0].y+p.w[1].y)/2;s=Math.min(h/400,w/640);x=mx-w/s*.34;y=Math.min(my-h/s*.6,660-h/s)}
  const k=.12;view={s:view.s+(s-view.s)*k,x:view.x+(x-view.x)*k,y:view.y+(y-view.y)*k}}
 if(!S)return;
 g.save();g.scale(view.s,view.s);g.translate(-view.x,-view.y);
 for(const[x,y,W2,H]of M.solid){rr(x,y,W2,H+420,8,grad(y,y+220,M.dirt,'#030203'),0);line(M.rim,3,x+6,y+2,x+W2-6,y+2);for(let u=8;u<W2-6;u+=13)line(INK,2.5,x+u,y+2,x+u+Math.sin(u+t*2)*4,y-7-u*7%9)}
 line('#0a0608',6,M.fin,M.solid[1][1],M.fin,M.solid[1][1]-140);for(let n=0;n<12;n++){g.fillStyle=(n+(n/4|0))%2?'#fff':'#111';g.fillRect(M.fin+(n%4)*14,M.solid[1][1]-140+(n/4|0)*14,14,14)}
 S.it.forEach(i=>drawItem(i,t));
 if(S.ph=='place')S.pl.forEach(p=>{const a=p.i==me?ghost&&gArr():p.gh;if(p.placed||!a||!p.sel)return;const[x,y,rot,m]=a;g.globalAlpha=.6;drawItem({t:p.sel,x,y,rot,m},t);g.globalAlpha=1;g.setLineDash([14,10]);g.lineDashOffset=-t*30;g.strokeStyle=COL[p.i];g.lineWidth=5;g.beginPath();g.arc(x,y,p.sel=='long'?220:130,0,TAU);g.stroke();g.setLineDash([]);g.fillStyle=COL[p.i];g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.fillText(p.n,x,y-60)});
 S.pl.forEach(drawBike);
 if(M.ufo){const x=ufoX(t),y=95+Math.sin(t*2.4)*7,q=g.createLinearGradient(0,y,0,490);q.addColorStop(0,'#a8fff0aa');q.addColorStop(1,'#a8fff000');g.fillStyle=q;g.beginPath();g.moveTo(x-26,y+10);g.lineTo(x+26,y+10);g.lineTo(x+72,490);g.lineTo(x-72,490);g.fill();
  for(let n=0;n<5;n++){const f=(t*.45+n/5)%1,yy=490-f*370,ww=70-f*45;g.strokeStyle=`rgba(200,255,240,${.5*(1-f)})`;g.lineWidth=3;g.beginPath();g.ellipse(x,yy,ww,ww*.2,0,0,Math.PI);g.stroke()}
  g.save();g.translate(x,y);g.rotate(Math.sin(t*1.7)*.06);
  g.beginPath();g.arc(0,-8,30,Math.PI,0);g.fillStyle=grad(-38,-8,'#e8ffff','#62cbe8');g.fill();g.lineWidth=3;g.strokeStyle='#0a0608';g.stroke();
  circ(0,-17,12,'#8ee36b');for(const u of[-5,5]){g.fillStyle='#0a0608';g.beginPath();g.ellipse(u,-18,3.5,5,u/20,0,TAU);g.fill()}line('#ffffffcc',3,-21,-16,-13,-29);
  g.beginPath();g.ellipse(0,0,74,20,0,0,TAU);g.fillStyle=grad(-20,20,'#f6f8ff','#9aa6c9','#56608a');g.fill();g.lineWidth=3;g.strokeStyle='#0a0608';g.stroke();
  for(let n=-2;n<3;n++){const on=(t*5+n+10|0)%3==0;circ(n*27,5-n*n,on?6:4.5,on?'#fff6a0':'#ffb13b')}g.restore()}
 parts=parts.filter(p=>--p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy+=.2;circ(p.x,p.y,p.l/10+1,p.c,0)});
 g.restore();
 if(S.ph=='score'||S.ph=='win'){const bw=Math.min(w-30,520),x=(w-bw)/2,y=h/2-110,grow=Math.min(1,(360-S.t)/90),C=['#4caf50','#ffc93c','#29a9e0','#e8483f'];
  g.fillStyle='#fff6df';g.beginPath();g.roundRect?g.roundRect(x,y,bw,220,18):g.rect(x,y,bw,220);g.fill();g.stroke();g.textAlign='left';g.font='18px "Russo One",system-ui,sans-serif';g.fillStyle='#0a0608';
  const win=[...S.pl].sort((a,b)=>b.sc-a.sc)[0];g.fillText(S.ph=='win'?'Победа: '+win.n:'Кто ближе к финишу',x+16,y+30);
  const u=(bw-50)/GOAL;line('#0a0608',3,x+16+u*GOAL,y+44,x+16+u*GOAL,y+200);
  S.pl.forEach((p,i)=>{const yy=y+75+i*75;g.fillStyle='#0a0608';g.font='15px "Russo One",system-ui,sans-serif';g.fillText(p.n+'  '+p.sc+' из '+GOAL,x+16,yy-8);
   const add=p.gain.reduce((s,q)=>s+q[1],0);let at=x+16;const seg=(n,c)=>{const l=Math.min(n*u,x+bw-16-at);if(l>0){g.fillStyle=c;g.fillRect(at,yy,l,22);at+=l}};
   seg(p.sc-add,COL[i]);p.gain.forEach(([n,v],j)=>seg(v*grow,C[j%4]));g.fillStyle='#0a0608';g.font='12px "Russo One",system-ui,sans-serif';g.fillText(p.gain.map(q=>q[0]+' +'+q[1]).join(', ')||'Без очков',x+16,yy+38)})}}
