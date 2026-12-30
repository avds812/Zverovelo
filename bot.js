/* Бот: выбирает предметы, строит мост и едет сам */
function botThink(){const p=S.pl[1];if(!p||!p.bot)return;const M=MAPS[S.m];
 if(S.ph=='pick'&&!p.sel&&(S.t<27*60||S.pl[0].sel)){const free=S.offer.map((t,n)=>n).filter(n=>S.took[n]==null);take(1,free.find(n=>TRACK.includes(S.offer[n]))??free[0])}
 if(S.ph=='place'&&!p.placed&&S.t<37*60){const track=TRACK.includes(p.sel),n=S.it.filter(i=>TRACK.includes(i.t)).length;
  place(1,[track?[600,1040,1480,1920,2360][n%5]:700+Math.random()*1600,track?490-(n%2)*20:p.sel=='coin'?380:430,0,0])}
 if(S.ph!='race')return;const[a,b]=p.w,x=(a.x+b.x)/2,y=(a.y+b.y)/2,an=Math.atan2(b.y-a.y,b.x-a.x),sol=solids();
 const ground=u=>sol.some(q=>{const xs=q.p.map(v=>v[0]),ys=q.p.map(v=>v[1]);return u>Math.min(...xs)&&u<Math.max(...xs)&&Math.min(...ys)>y-10&&Math.min(...ys)<y+110});
 const danger=S.it.some(i=>['saw','pend','spike','mine'].includes(i.t)&&i.x-x>40&&i.x-x<150&&Math.abs(i.y-y)<90);
 const jump=p.gr>0?(!ground(x+75)||danger):(p.air>14&&!p.dbl&&b.y>a.y-10&&!ground(x+40)&&b.y-b.py>0);
 input[1]={g:1,j:jump||(p.gr<=0&&b.y-b.py<0)?1:0,r:p.gr<=0&&an<-.2,l:p.gr<=0&&an>.2};
 if(jump&&p.jh)input[1].tap=1}
