// The poem page: full-screen reading with a tanpura, a poster maker, and text size.
(function(){
var T=document.querySelector('.ptools');if(!T)return;
var hi=document.documentElement.lang==='hi',root=document.documentElement,$=function(q,c){return (c||document).querySelector(q)};
var title=$('.phead h1').textContent,em=T.dataset.em,share=$('.share').dataset;
var t=function(a,b){return hi?a:b};
// text size
var ps=parseFloat(root.style.getPropertyValue('--ps'))||1;
$('.size').onclick=function(e){var b=e.target.closest('button');if(!b)return;ps=Math.max(.85,Math.min(1.75,ps+b.dataset.d*.15));root.style.setProperty('--ps',ps.toFixed(2));try{localStorage.setItem('kb-size',ps.toFixed(2))}catch(x){}};
// the poem in small groups of lines; stanzas stay whole when they are short
var groups=[];document.querySelectorAll('.ptb p:not(.ptn)').forEach(function(p){var l=p.innerHTML.split(/<br\s*\/?>/).map(function(x){var d=document.createElement('i');d.innerHTML=x;return d.textContent.trim()}).filter(Boolean);
  for(var k=0;k<l.length;){var c=l.length-k===5?5:4;groups.push(l.slice(k,k+c));k+=c}});
if(!groups.length){T.hidden=true;return}
function dlg(cls,label){var d=document.createElement('dialog');d.className=cls;d.setAttribute('aria-label',label);document.body.appendChild(d);return d}
function btn(txt,cls,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.className=cls;b.onclick=fn;return b}

/* ---- tanpura: four plucked strings (Pa Sa Sa low-Sa), computed here, no recording */
var ac,out,tm,strings;
function pluck(rate,f){var n=Math.floor(rate*5),b=new Float32Array(n),h,i;for(h=1;h<=18&&f*h<rate/2.2;h++){var a=Math.pow(h,-.75)*(h%5===0?.5:1),w=2*Math.PI*f*h*(1+.00004*h*h)/rate,late=.05*h,dec=1.1+.11*h;
  for(i=0;i<n;i++){var s=i/rate;b[i]+=a*Math.sin(w*i+h)*(1-Math.exp(-s/(.004+late*.35)))*Math.exp(-s*dec*.62)}}
  var m=0;for(i=0;i<n;i++)m=Math.max(m,Math.abs(b[i]));for(i=0;i<n;i++)b[i]*=.32/m*Math.min(1,(n-i)/(rate*.3));return b}
window.kbPluck=pluck;
function music(on){if(on){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;out.connect(lp);lp.connect(ac.destination);
    strings=[103.83,138.59,138.59,69.3].map(function(f){var d=pluck(22050,f),b=ac.createBuffer(1,d.length,22050);b.copyToChannel(d,0);return b})}
    ac.resume();out.gain.cancelScheduledValues(ac.currentTime);out.gain.setTargetAtTime(.8,ac.currentTime,.4);
    var k=0,next=ac.currentTime+.1;clearInterval(tm);tm=setInterval(function(){while(next<ac.currentTime+1.5){var s=ac.createBufferSource();s.buffer=strings[k%4];s.connect(out);s.start(next);next+=k%4===3?1.5:.95;k++}},300)}
  else if(ac){clearInterval(tm);out.gain.cancelScheduledValues(ac.currentTime);out.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(function(){if(!R||!R.open||!snd)ac.suspend()},1500)}}

/* ---- full-screen reading */
var R,at=0,snd=false,auto=null,pg,bars,bs,ba;
function slide(){pg.textContent='';var end=at===groups.length+1,g=at?groups[at-1]:null;R.dataset.k=at%4;
  if(!g){var i=new Image();i.src=em;i.alt='';i.className='em';pg.appendChild(i);var h=document.createElement('h2');h.textContent=end?'मीना कुमारी':title;h.lang='hi';if(end)h.className='sig';pg.appendChild(h);
    if(end){var a=$('.share .wa').cloneNode(true);a.onclick=function(e){e.preventDefault();$('.share .wa').click()};a.className='btn';pg.appendChild(a)}}
  else{var w=0,big=Math.max.apply(0,g.map(function(l){return l.length}));pg.style.setProperty('--n',Math.max(12,big));g.forEach(function(l){var s=document.createElement('span');s.className='vl';s.lang='hi';l.split(/\s+/).forEach(function(x,j){if(j)s.append(' ');var b=document.createElement('span');b.className='w';b.style.animationDelay=(w++*110)+'ms';b.textContent=x;s.append(b)});pg.append(s)})}
  [].forEach.call(bars.children,function(b,j){b.className=j<=at?'on':''});
  if(auto){clearTimeout(auto);auto=end?(setAuto(false),null):setTimeout(function(){go(1)},g?2200+g.length*1900:2600)}}
function go(d){var n=Math.max(0,Math.min(groups.length+1,at+d));if(n!==at){at=n;slide()}}
function setAuto(v){clearTimeout(auto);auto=v?1:null;ba.setAttribute('aria-pressed',!!v);if(v)slide()}
function setSnd(v){snd=v;bs.setAttribute('aria-pressed',v);music(v)}
$('#read').onclick=function(){
  if(!R){R=dlg('reader',title);bars=document.createElement('div');bars.className='bars';for(var i=0;i<groups.length+2;i++)bars.appendChild(document.createElement('i'));
    pg=document.createElement('div');pg.className='rpage';pg.setAttribute('aria-live','polite');var c=document.createElement('div');c.className='rbar';
    bs=btn(t('तानपूरा','Tanpura'),'btn ghost',function(){setSnd(!snd)});ba=btn(t('अपने आप चले','Auto play'),'btn ghost',function(){setAuto(!auto)});
    var pv=btn('←','arr',function(){go(-1)}),nx=btn('→','arr',function(){go(1)});pv.setAttribute('aria-label',t('पीछे','Back'));nx.setAttribute('aria-label',t('आगे','Next'));
    var x=btn('×','x',function(){R.close()});x.setAttribute('aria-label',t('बंद करें','Close'));c.append(pv,bs,ba,nx);R.append(bars,x,pg,c);
    pg.onclick=function(e){if(!e.target.closest('a'))go(e.clientX<innerWidth*.3?-1:1)};
    R.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' '&&e.target===R)go(1);if(e.key==='ArrowLeft')go(-1)});
    R.addEventListener('close',function(){setAuto(false);setSnd(false)})}
  at=0;R.showModal();setAuto(false);setSnd(false);slide()};

/* ---- poster maker: her own lines on a printed card, 1080 x 1350 */
var C=[['#D0402B','#FBF4E6','#F2C14E'],['#E6A42A','#5A1B2C','#B8321F'],['#0F5A50','#FBF4E6','#F2B53A'],['#22315F','#FBF4E6','#F2B53A'],['#F3E8D3','#5A1B2C','#C2371F']],M,cv,gi=0,ci=0,ei=new Image(),shareB;ei.src=em;
function paint(){var g=cv.getContext('2d'),c=C[ci],W=1080,H=1350,i;g.fillStyle=c[0];g.fillRect(0,0,W,H);
  if(ei.complete&&ei.naturalWidth)g.drawImage(ei,W/2-215,110,430,430);
  var L=groups[gi],z=98;g.textAlign='center';g.fillStyle=c[1];
  do{z--;g.font='800 '+z+'px "Baloo 2",sans-serif'}while(z>30&&Math.max.apply(0,L.map(function(l){return g.measureText(l).width}))>930);
  z=Math.min(z,84);g.font='800 '+z+'px "Baloo 2",sans-serif';var lh=z*1.45,y=850-(L.length-1)*lh/2+z*.32;L.forEach(function(l,k){g.fillStyle=k===L.length-1&&L.length>1?c[2]:c[1];g.fillText(l,W/2,y+k*lh)});
  g.fillStyle=c[1];g.font='700 54px Amita,serif';g.fillText('मीना कुमारी',W/2,1226);g.font='600 27px "Baloo 2",sans-serif';g.fillText('shammi-yellow.github.io/kavitaandbhajan',W/2,1284);
  // paper fibre and ink speckle
  var s=9;function r(){s=(s*16807)%2147483647;return s/2147483647}
  g.fillStyle='#FBF4E6';for(i=0;i<1500;i++){g.globalAlpha=.1+r()*.28;var q=r()*1.9+.4;g.fillRect(r()*W,r()*H,q,q)}g.fillStyle='#200810';for(i=0;i<1300;i++){g.globalAlpha=.025;g.fillRect(r()*W-60,r()*H,60+r()*200,1.4)}g.globalAlpha=1}
$('#make').onclick=function(){
  if(!M){M=dlg('maker',t('पोस्टर बनाएँ','Make a poster'));cv=document.createElement('canvas');cv.width=1080;cv.height=1350;
    var s=document.createElement('div');s.className='mside';var h=document.createElement('h2');h.textContent=t('पोस्टर बनाएँ','Make a poster');s.append(h);
    if(groups.length>1){var r=document.createElement('p');r.className='mrow';r.append(btn('←','arr',function(){gi=(gi+groups.length-1)%groups.length;paint()}),t('पंक्तियाँ बदलें','Change lines'),btn('→','arr',function(){gi=(gi+1)%groups.length;paint()}));s.append(r)}
    var sw=document.createElement('p');sw.className='mrow';C.forEach(function(c,i){var b=btn('','sw',function(){ci=i;[].forEach.call(sw.children,function(q,j){q.setAttribute('aria-pressed',j===i)});paint()});b.style.background=c[0];b.setAttribute('aria-label',t('रंग ','Colour ')+(i+1));b.setAttribute('aria-pressed',!i);sw.append(b)});s.append(sw);
    var blob=function(f){cv.toBlob(function(b){f(new File([b],'kavita-poster.jpg',{type:'image/jpeg'}))},'image/jpeg',.92)};
    var save=function(f){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4e3)};
    shareB=btn(t('पोस्टर भेजें','Share poster'),'btn',function(){blob(function(f){if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:'“'+title+'” — मीना कुमारी\n'+(($('link[rel=canonical]')||location).href)}).catch(function(){});else save(f)})});
    s.append(shareB,btn(t('डाउनलोड करें','Download'),'btn ghost',function(){blob(save)}));
    var x=btn('×','x',function(){M.close()});x.setAttribute('aria-label',t('बंद करें','Close'));M.append(x,cv,s);
    if(!(navigator.canShare&&navigator.share))shareB.hidden=true;
    M.addEventListener('click',function(e){if(e.target===M)M.close()})}
  M.showModal();var f=document.fonts,go=function(){paint()};Promise.all([f.load('800 40px "Baloo 2"','क'),f.load('700 40px Amita','क')]).then(go,go);if(!ei.complete)ei.onload=paint};
})();
