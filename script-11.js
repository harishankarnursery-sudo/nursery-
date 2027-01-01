(function(){var n=document.querySelector('nav'),mn=document.getElementById('mn'),bt=document.querySelector('nav .bg'),bd=document.createElement('div'),tk=0;bd.id='lx-bd';(n||document.body).appendChild(bd);
function f(){tk=0;n&&n.classList.toggle('sc',scrollY>24)}addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(f)},{passive:true});f();
function sync(){var o=mn.classList.contains('on');bd.classList.toggle('on',o);document.body.classList.toggle('lx-lock',o);document.documentElement.classList.toggle('lx-lock',o);if(bt)bt.setAttribute('aria-expanded',o?'true':'false')}
function set(o){if(!mn)return;mn.classList.toggle('on',o);sync()}
if(mn)new MutationObserver(sync).observe(mn,{attributes:true,attributeFilter:['class']});
if(bt){bt.removeAttribute('onclick');bt.setAttribute('aria-controls','mn');bt.addEventListener('click',function(e){e.stopPropagation();set(!mn.classList.contains('on'))})}
bd.addEventListener('click',function(){set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.addEventListener('click',function(e){if(mn.classList.contains('on')&&!mn.contains(e.target)&&!(bt&&bt.contains(e.target)))set(false)});
mn&&mn.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
addEventListener('resize',function(){if(innerWidth>960)set(false)},{passive:true});
addEventListener('pageshow',function(){set(false)});set(false);
var ft=document.querySelector('footer .w');if(ft&&!ft.querySelector('.lx-fl'))ft.insertAdjacentHTML('afterbegin','<div class="lx-fl"><a href="#shop">Shop</a><a href="#delivery">Delivery</a><a href="#services">Services</a><a href="#work">Our Work</a><a href="#about">About</a><a href="#contact">Contact</a><a href="https://www.instagram.com/harishankarnursery.in/" target="_blank" rel="noopener">Instagram</a></div>')})()
