// A river at night with one lamp per poem, laid out by date. The camera floats from June 2022 to today.
(function(){
var sec=document.getElementById('nadi'),cv=document.getElementById('rc'),g=cv.getContext('2d'),box=document.getElementById('rcard'),sl=document.getElementById('rt');
var hi=document.documentElement.lang==='hi',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var COL=['#D0402B','#4E9A5B','#D6557C','#3F87B5','#E6A42A','#E2632B','#A65A9A','#2E9E8F'];
var MH=['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
var num=function(s){return hi?String(s).replace(/\d/g,function(c){return '०१२३४५६७८९'[c]}):String(s)};
var L=[],W=0,H=0,D=1,GAP=.42,FAR=40,cam=0,want=0,len=0,run=false,seen=false,drift=true,hov=-1,sel=-1,shown=[],spr={},glow,moon=new Image();
moon.onload=function(){if(!run)draw(0)};
function rnd(i){var x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}
function make(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
function lamp(col){return make(200,200,function(c){c.translate(100,120);
  c.fillStyle=col;c.beginPath();c.moveTo(-78,0);c.bezierCurveTo(-64,54,-34,66,0,66);c.bezierCurveTo(34,66,64,54,78,0);c.closePath();c.fill();
  c.fillStyle='rgba(20,8,24,.28)';c.beginPath();c.moveTo(10,64);c.bezierCurveTo(40,62,66,50,78,0);c.bezierCurveTo(60,30,36,44,10,64);c.fill();
  c.strokeStyle='#F3E8D3';c.lineWidth=4;c.lineCap='round';c.setLineDash([1,11]);c.beginPath();c.moveTo(-58,28);c.quadraticCurveTo(0,58,58,28);c.stroke();c.setLineDash([]);
  c.fillStyle='#F3E8D3';c.beginPath();c.ellipse(0,0,78,13,0,0,7);c.fill();
  c.fillStyle='#F2A93B';c.beginPath();c.moveTo(0,-92);c.bezierCurveTo(30,-50,32,-22,22,-8);c.bezierCurveTo(14,6,-14,6,-22,-8);c.bezierCurveTo(-32,-22,-30,-50,0,-92);c.fill();
  c.fillStyle='#FFF3D0';c.beginPath();c.moveTo(0,-54);c.bezierCurveTo(12,-32,12,-18,8,-9);c.bezierCurveTo(4,-3,-4,-3,-8,-9);c.bezierCurveTo(-12,-18,-12,-32,0,-54);c.fill()})}
function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D}
var hz=function(){return H*.4};
function draw(t){
  g.setTransform(D,0,0,D,0,0);g.fillStyle='#141B40';g.fillRect(0,0,W,H);var y0=hz(),i,k;
  // stars
  g.fillStyle='#F3E8D3';for(i=0;i<70;i++){var tw=still?1:.55+.45*Math.sin(t/900+i*2);g.globalAlpha=.75*tw;var sr=rnd(i+3)*1.5+.5;g.beginPath();g.arc(rnd(i)*W,rnd(i+99)*y0*.92,sr,0,7);g.fill()}g.globalAlpha=1;
  var mr=Math.min(W*.3,y0*.62,190),mx=W>800?W*.8:W*.76;if(moon.complete&&moon.naturalWidth)g.drawImage(moon,mx-mr/2,(W<600?y0*.72:y0*.5)-mr/2,mr,mr);
  // far bank with temples
  g.fillStyle='#0D122E';g.beginPath();g.moveTo(0,y0);for(i=0;i<=40;i++)g.lineTo(i/40*W,y0-8-10*rnd(i+7)-9*Math.sin(i/4));g.lineTo(W,y0);g.fill();
  for(i=0;i<5;i++){var bx=W*[.07,.2,.42,.62,.95][i],s=[1,.7,.9,.6,1.1][i]*Math.min(1,W/900+.35);g.beginPath();g.moveTo(bx-26*s,y0);g.lineTo(bx-26*s,y0-34*s);g.quadraticCurveTo(bx-20*s,y0-78*s,bx,y0-98*s);g.quadraticCurveTo(bx+20*s,y0-78*s,bx+26*s,y0-34*s);g.lineTo(bx+26*s,y0);g.fill();g.fillRect(bx-1,y0-116*s,2,20*s);g.beginPath();g.moveTo(bx,y0-116*s);g.lineTo(bx+13*s,y0-111*s);g.lineTo(bx,y0-106*s);g.fill()}
  // water
  g.fillStyle='#1B2A5C';g.fillRect(0,y0,W,H-y0);g.strokeStyle='#33508A';g.lineCap='round';
  for(i=0;i<70;i++){var wz=1.3+((i*.71-cam*1)%30+30)%30,wy=y0+(H-y0)*1.25/wz;if(wy>H+4)continue;var ww=90/wz*(1+rnd(i)*1.5)*Math.max(1,W/900),wx=W/2+(rnd(i+40)*2-1)*W*2.2/wz+(still?0:Math.sin(t/1700+i)*8/wz);
    g.lineWidth=Math.max(.7,5/wz);g.globalAlpha=Math.min(.9,3/wz+.2);g.beginPath();g.moveTo(wx-ww,wy);g.quadraticCurveTo(wx-ww/2,wy-7/wz,wx,wy);g.quadraticCurveTo(wx+ww/2,wy+7/wz,wx+ww,wy);g.stroke()}g.globalAlpha=1;
  // lamps, far to near
  shown=[];var a=Math.max(0,Math.floor((cam+.9)/GAP)),b=Math.min(L.length-1,Math.floor((cam+FAR)/GAP));
  var span=Math.max(W*.6,260),big=Math.min(1.25,Math.max(.72,W/1000));
  for(k=b;k>=a;k--){var z=k*GAP-cam+1.1,q=Math.pow(z,-.82),x=W/2+(rnd(k+500)*2-1)*span*(.3+1.5*q),y=y0+(H-y0)*1.15*q;
    if(x<-120||x>W+120||y>H+90)continue;var r=205*big*q,bob=still?0:Math.sin(t/1100+k*1.7)*r*.035,fade=Math.min(1,(FAR+1-z)/12)*Math.min(1,(z-.2)/.7);
    if(k===hov||k===sel)r*=1.22;
    g.globalAlpha=fade*.85;g.drawImage(glow,x-r*1.15,y-r*1.25+bob,r*2.3,r*2.3);
    g.globalAlpha=fade*.5;g.fillStyle='#F2A93B';for(i=0;i<3;i++){var rw=r*(.3-.08*i)*(1+(still?0:.25*Math.sin(t/300+k+i)));g.fillRect(x-rw/2,y+r*(.36+i*.11),rw,Math.max(1,r*.035))}
    g.globalAlpha=fade;g.drawImage(spr[L[k][3]],x-r/2,y-r*.6+bob,r,r);shown.push([k,x,y-r*.1,Math.max(20,r*.5)])}
  g.globalAlpha=1;
  // the month the camera is passing
  var at=L[Math.max(0,Math.min(L.length-1,Math.round((cam+3)/GAP)))];
  if(at){var d=at[2].split('-');g.fillStyle='#F3E8D3';g.textAlign='left';g.textBaseline='alphabetic';g.font=(W<600?26:40)+'px "Yatra One",serif';
    g.fillText((hi?MH:ME)[d[1]-1]+' '+num(d[0]),W<600?16:Math.max(24,(W-1160)/2),y0-Math.min(130,y0*.3))}
  if(hov>-1&&hov!==sel){var s0=shown.filter(function(q){return q[0]===hov})[0];if(s0&&L[hov][1]){g.font='600 17px "Baloo 2",sans-serif';g.textAlign='center';var tt=L[hov][1],tw2=g.measureText(tt).width/2+14,cx=Math.max(tw2+6,Math.min(W-tw2-6,s0[1])),cy=s0[2]-s0[3]*1.5-12;
    g.fillStyle='#F3E8D3';g.beginPath();g.rect(cx-tw2,cy-22,tw2*2,34);g.fill();g.fillStyle='#22315F';g.fillText(tt,cx,cy+1)}}
}
var last=0;
function loop(t){if(!run)return;var dt=Math.min(60,t-last)/1000;last=t;
  if(drift&&!still){want+=dt*.42;if(want>len)want=0,cam=0}
  cam+=(want-cam)*(still?1:Math.min(1,dt*4));if(document.activeElement!==sl||drift)sl.value=Math.round(cam/len*1000);
  draw(t);requestAnimationFrame(loop)}
function hit(e){var b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,best=-1,bd=1e9;shown.forEach(function(q){var d=Math.hypot(q[1]-x,q[2]-y);if(d<q[3]*1.15&&d/q[3]<bd){bd=d/q[3];best=q[0]}});return best}
function open(k){sel=k;drift=false;var p=L[k],d=p[2].split('-');box.textContent='';
  function el(t,c,s,h){var n=document.createElement(t);if(c)n.className=c;n.textContent=s;if(h)n.lang=h;box.appendChild(n);return n}
  var x=el('button','x','×');x.type='button';x.setAttribute('aria-label',hi?'बंद करें':'Close');x.onclick=function(){box.hidden=true;sel=-1;drift=true;want=cam};
  el('h3','',p[1]||(hi?'बिना शीर्षक':'Untitled'),p[1]?'hi':'');
  if(p[4])el('p','rl',p[4]+(p[5]?'\n'+p[5]:''),'hi');
  el('p','rd',num(+d[2])+' '+(hi?MH:ME)[d[1]-1]+' '+num(d[0]));
  var a=el('a','btn',hi?'पूरी रचना पढ़ें':'Read it');a.href=(window.KBLINK||function(i){return 'p/'+i+'.html'})(p[0]);
  box.style.setProperty('--c',COL[p[3]]);box.hidden=false}
function go(v){want=Math.max(0,Math.min(len,v))}
var down=null;
cv.addEventListener('pointerdown',function(e){down={x:e.clientX,y:e.clientY,w:want,m:false}});
addEventListener('pointermove',function(e){if(down){var dx=e.clientX-down.x;if(Math.abs(dx)>7)down.m=true;if(down.m){drift=false;go(down.w-dx*.035)}}
  else if(e.target===cv&&e.pointerType==='mouse'){hov=hit(e);cv.style.cursor=hov>-1?'pointer':'grab'}});
addEventListener('pointerup',function(e){if(down&&!down.m&&e.target===cv){var k=hit(e);if(k>-1)open(k)}down=null});
addEventListener('pointercancel',function(){down=null});
cv.addEventListener('pointerleave',function(){hov=-1});
sl.addEventListener('input',function(){drift=false;go(sl.value/1000*len)});
document.getElementById('rany').onclick=function(){var k;do{k=Math.floor(Math.random()*L.length)}while(!L[k][1]);go(k*GAP-5);open(k)};
new IntersectionObserver(function(es){var v=es[es.length-1].isIntersecting;if(v&&!seen){seen=true;moon.src=sec.dataset.moon;
  fetch(sec.dataset.src).then(function(r){return r.json()}).then(function(j){L=j;len=(L.length-6)*GAP;COL.forEach(function(c,i){spr[i]=lamp(c)});
    glow=make(200,200,function(c){var q=c.createRadialGradient(100,100,4,100,100,100);q.addColorStop(0,'rgba(255,190,90,.6)');q.addColorStop(.4,'rgba(242,150,60,.22)');q.addColorStop(1,'rgba(242,150,60,0)');c.fillStyle=q;c.fillRect(0,0,200,200)});
    want=cam=Math.max(0,len-22);size();sec.classList.add('on');start(v)}).catch(function(){sec.classList.add('off')})}
  else start(v)},{rootMargin:'300px'}).observe(sec);
function start(v){if(!L.length)return;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)run=false}
addEventListener('resize',function(){if(L.length){size();draw(0)}});
})();
