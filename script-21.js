(function(){
function rgb(s){var m=(s||'').match(/[\d.]+/g);return m&&{r:+m[0],g:+m[1],b:+m[2],a:m[3]===undefined?1:+m[3]}}
function L(c){var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
function bg(e){var st=[];for(;e;e=e.parentElement){var s=getComputedStyle(e),c=rgb(s.backgroundColor);
if(s.backgroundImage.indexOf('gradient')>-1&&e.tagName!=='BODY'&&e.tagName!=='H2'&&(!c||c.a<.5)){var g=rgb((s.backgroundImage.match(/rgba?\([^)]+\)/)||[])[0]);if(g&&g.a>.6){st.push(g);break}return null}
if(c&&c.a>0){st.push(c);if(c.a>=1)break}}
var o={r:20,g:28,b:18};for(var i=st.length-1;i>=0;i--){var c=st[i],a=c.a;o={r:c.r*a+o.r*(1-a),g:c.g*a+o.g*(1-a),b:c.b*a+o.b*(1-a)}}return o}
function fix(){var all=document.body.getElementsByTagName('*'),n=0;
for(var i=0;i<all.length;i++){var e=all[i];
if(!e.getClientRects().length||!([].some.call(e.childNodes,function(t){return t.nodeType===3&&t.nodeValue.trim()})||/INPUT|SELECT|TEXTAREA/.test(e.tagName)))continue;
var b=bg(e),c=b&&rgb(getComputedStyle(e).color);if(!c)continue;
var x=L(b),y=L(c);if((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4)continue;
var v=x>.18?'#14241a':'#eef4e8';e.style.setProperty('color',v,'important');e.style.setProperty('-webkit-text-fill-color',v,'important');n++}
window.dkFixed=n}
var t;function run(){clearTimeout(t);t=setTimeout(fix,150)}
new MutationObserver(run).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','open','hidden']});
['load','hashchange','click','transitionend','animationend'].forEach(function(n){addEventListener(n,run,true)});run();
})();
