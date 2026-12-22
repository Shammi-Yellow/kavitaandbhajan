(function(){
var $=function(i){return document.getElementById(i)},still=matchMedia('(prefers-reduced-motion: reduce)').matches,hi=document.documentElement.lang==='hi';
// greeting for the time of day
$('greet').textContent={morning:hi?'सुप्रभात':'Good morning',day:hi?'नमस्ते':'Namaste',evening:hi?'शुभ संध्या':'Good evening',night:hi?'शुभ रात्रि':'Good night'}[document.documentElement.dataset.sky]||'नमस्ते';
// the poster's layers move at different depths with the pointer and the scroll
var hero=$('hero'),tx=0,ty=0,x=0,y=0,on=false;
function step(){x+=(tx-x)*.08;y+=(ty-y)*.08;hero.style.setProperty('--x',x.toFixed(4));hero.style.setProperty('--y',y.toFixed(4));
  hero.style.setProperty('--s',Math.min(1,scrollY/hero.offsetHeight).toFixed(4));
  if(Math.abs(tx-x)+Math.abs(ty-y)>.002)requestAnimationFrame(step);else on=false}
function kick(){if(!on&&!still){on=true;requestAnimationFrame(step)}}
hero.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var b=hero.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1;kick()});
addEventListener('scroll',function(){if(scrollY<hero.offsetHeight*1.1)kick()},{passive:true});
// lines are inked in word by word
function ink(box,lines){box.textContent='';var k=0;lines.forEach(function(l){var s=document.createElement('span');s.className='vl';
  l.split(/\s+/).filter(Boolean).forEach(function(w,i){if(i)s.appendChild(document.createTextNode(' '));var b=document.createElement('span');b.className='w';b.style.animationDelay=(k++*70)+'ms';b.textContent=w;s.appendChild(b)});
  box.appendChild(s)})}
// today's lines: a new set each day (Indian date), more on request
var V=KB.v,day=Math.floor((Date.now()+19800000)/86400000),vi=day%V.length;
function verse(){var v=V[vi];ink($('vtext'),v.l);$('vname').textContent=v.t;$('vname').href=$('vread').href=$('leaf').href=v.u;$('vimg').src=v.i}
verse();
$('vnext').onclick=function(){vi=(vi+1)%V.length;verse();var l=$('leaf');if(l.animate&&!still)l.animate([{transform:'rotate(9deg) translateX(40px)',opacity:.3},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.8,.3,1)'})};
var leaf=$('leaf');if(!still)leaf.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var b=leaf.getBoundingClientRect();
  leaf.firstElementChild.style.transform='rotateY('+((e.clientX-b.left)/b.width-.5)*18+'deg) rotateX('+(.5-(e.clientY-b.top)/b.height)*14+'deg)'});
leaf.addEventListener('pointerleave',function(){leaf.firstElementChild.style.transform=''});
// a poem for the mood
var M=KB.m,mi=0,at=M.map(function(m){return day%m.p.length});
function mood(){var m=M[mi],p=m.p[at[mi]];$('mann').dataset.mood=m.k;$('mem').src=m.e;$('mname').textContent=p.t;ink($('mtext'),p.l);$('mread').href=p.u;$('mnext').hidden=m.p.length<2}
mood();
$('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;mi=+b.dataset.m;
  this.querySelectorAll('button').forEach(function(c){c.setAttribute('aria-pressed',c===b)});mood();
  var i=$('mem');if(i.animate&&!still)i.animate([{transform:'rotate(-40deg) scale(.7)'},{transform:'none'}],{duration:600,easing:'cubic-bezier(.2,1.3,.4,1)'})};
$('mnext').onclick=function(){at[mi]=(at[mi]+1)%M[mi].p.length;mood()};
// latest poems strip
var st=$('strip');document.querySelectorAll('.arr').forEach(function(b){b.onclick=function(){st.scrollBy({left:b.dataset.d*st.clientWidth*.8,behavior:still?'auto':'smooth'})}});
})();
