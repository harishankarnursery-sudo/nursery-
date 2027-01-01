/*work-reel*/
(function(){try{var v=document.getElementById('wreel-v');if(!v)return;
v.muted=true;v.defaultMuted=true;
var play=function(){var p=v.play();if(p&&p.catch)p.catch(function(){})};
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){play()}else{v.pause()}})},{threshold:.25}).observe(v)}else{play()}
document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause()});
document.addEventListener('touchstart',function f(){if(v.paused&&v.getBoundingClientRect().top<innerHeight&&v.getBoundingClientRect().bottom>0)play();document.removeEventListener('touchstart',f)},{passive:true});
}catch(e){console.error(e)}})();
