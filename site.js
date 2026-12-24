// Runs in the head: the home page's sky follows the reader's own clock. Then small behaviours shared by every page.
(function(){
var d=document, r=d.documentElement, h=new Date().getHours();
var m=/[?&]sky=(\w+)/.exec(location.search);
r.dataset.sky=m?m[1]:h>=5&&h<10?'morning':h>=10&&h<16?'day':h>=16&&h<19?'evening':'night';
try{var z=localStorage.getItem('kb-size');if(z)r.style.setProperty('--ps',z)}catch(e){}
// the tapped picture grows into the poem page (browsers with cross-page view transitions)
d.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('a.card,a.leaf');if(!c)return;
  var old=d.querySelector('.figs>img,.figs .vid img');if(old)old.style.viewTransitionName='none';
  var i=c.querySelector('img');if(i)i.style.viewTransitionName='poem';
});
addEventListener('pageshow',function(e){if(e.persisted)d.querySelectorAll('a.card img,a.leaf img').forEach(function(i){i.style.viewTransitionName=''})});
// visitor count (GoatCounter, no cookies), on the live site only; opening the site once with #toggle-goatcounter stops counting that browser
if(location.hostname==='shammi-yellow.github.io'){
  var g=d.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';
  g.setAttribute('data-goatcounter','https://kavitaandbhajan.goatcounter.com/count');d.head.appendChild(g);
}
d.addEventListener('DOMContentLoaded',function(){
  // keep the current section in view in the menu
  var cur=d.querySelector('nav.genres [aria-current]');if(cur)cur.parentNode.scrollLeft=cur.offsetLeft-40;
  var bar=d.querySelector('.years');if(!bar)return;
  var cards=[].slice.call(d.querySelectorAll('main .grid .card')),n=d.querySelector('.shead .count'),all=n.textContent;
  bar.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var y=b.dataset.y,k=0;
    bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    cards.forEach(function(c){var on=!y||c.dataset.y===y;c.hidden=!on;if(on)k++});
    var hi=r.lang==='hi',num=hi?String(k).replace(/\d/g,function(c){return '०१२३४५६७८९'[c]}):k;
    n.textContent=y?num+(hi?' रचनाएँ, '+b.textContent:(k===1?' post, ':' posts, ')+y):all;
  });
});
})();
