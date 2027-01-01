/*tile-extras*/
(function(){try{
var C={"indoor": "plants", "outdoor": "plants", "artificial": "plants", "shop": "plants", "care": "services", "rent": "services", "services": "services", "work": "services", "events": "services", "corporate": "services", "gdesign": "ai", "doctor": "ai", "ar": "ai", "qrpass": "ai", "club": "ai"};
var g=document.getElementById('tl'),tabs=document.getElementById('tlx-tabs');
if(!g||!tabs)return;
var cards=[].slice.call(g.querySelectorAll('a.tl'));
if(!cards.length)return;
cards.forEach(function(a){var id=(a.getAttribute('href')||'').slice(1);a.setAttribute('data-c',C[id]||'plants')});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target,i=cards.indexOf(el);setTimeout(function(){el.classList.add('tlx-in')},(i%4)*90);io.unobserve(el)}})},{threshold:.12,rootMargin:'0px 0px -30px 0px'}):null;
if(io){g.classList.add('tlx-ready');cards.forEach(function(a){io.observe(a)});setTimeout(function(){cards.forEach(function(a){a.classList.add('tlx-in')})},4000)}
tabs.addEventListener('click',function(e){var b=e.target.closest('button[data-f]');if(!b)return;
[].forEach.call(tabs.children,function(x){x.classList.toggle('on',x===b)});
var f=b.getAttribute('data-f');
cards.forEach(function(a){var show=f==='all'||a.getAttribute('data-c')===f;a.classList.toggle('tlx-hide',!show);if(show)a.classList.add('tlx-in')})});
}catch(err){console.error(err)}})();
