(function(){var mn=document.getElementById('mn');if(!mn||mn.querySelector('.mn-more'))return;
var P=['#home','#shop','#indoor','#outdoor','#artificial','#services','#work','#about','#contact','#delivery'];
var rest=[].slice.call(mn.children).filter(function(a){return a.tagName==='A'&&P.indexOf(a.getAttribute('href'))<0});if(!rest.length)return;
var w=document.createElement('div');w.className='mn-more';w.innerHTML='<button type="button" aria-haspopup="true" aria-expanded="false">More <i style="font-style:normal;font-size:.7em">\u25BE</i></button><div class="mn-dd"></div>';
var dd=w.querySelector('.mn-dd');rest.forEach(function(a){dd.appendChild(a)});
var ct=mn.querySelector('a[href="#contact"]');ct?ct.after(w):mn.appendChild(w);
var b=w.querySelector('button');function set(o){w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(e){e.stopPropagation();set(!w.classList.contains('open'))});
document.addEventListener('click',function(e){if(!w.contains(e.target))set(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
dd.addEventListener('click',function(){set(false)});
var prim=[].slice.call(mn.children).filter(function(x){return x!==w}),PR=['#about','#work','#services','#artificial','#outdoor','#indoor'],tk=0;
function fit(){tk=0;var ref=w;for(var i=prim.length-1;i>=0;i--){var el=prim[i];if(el.parentNode!==mn)mn.insertBefore(el,ref);ref=el}
 if(innerWidth<=960)return;for(var j=0;j<PR.length&&mn.scrollWidth>mn.clientWidth+1;j++){var a=mn.querySelector('a[href="'+PR[j]+'"]');if(a)dd.insertBefore(a,dd.firstChild)}}
function q(){if(!tk)tk=requestAnimationFrame(fit)}addEventListener('resize',q,{passive:true});addEventListener('load',q);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(q);fit()})()
