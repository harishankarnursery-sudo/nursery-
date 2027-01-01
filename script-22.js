(function(){
const show=pdShow,openP=pdOpen,openA=pdOpenArt;let cur='',art=false;
pdOpen=k=>{art=false;cur=String(k);openP(k)};
pdOpenArt=i=>{art=true;cur=String(i);openA(i)};
pdShow=h=>{show(h);
 const box=document.createElement('div');box.className='mp';box.innerHTML='<h4>More plants</h4><div class="mpg"></div>';
 $('#pdb').appendChild(box);
 const grid=box.lastChild,isArt=art,keys=Object.keys(isArt?AD:PR).filter(k=>k!==cur);
 const at=keys.findIndex(k=>+k>+cur);if(at>0)keys.push(...keys.splice(0,at));
 let n=0;
 const more=()=>{keys.slice(n,n+10).forEach(k=>{
  let name,img,price='';
  if(isArt){name=AD[k][0];img=AI[k]}
  else{const p=PR[k];name=p.n;price=inr(p.p);img=SI[p.k]||(p.i?u((p.i[0]=='w'?'work/':'plants/')+p.i+'.jpg'):'');
   if(!img){const x=pdInfo(p);if(x&&x.imgs&&x.imgs[0])img=u('plants/'+x.imgs[0])}}
  const c=document.createElement('button');c.type='button';c.className='mpc';
  c.innerHTML=(img?'<img loading="lazy" src="'+img+'" alt="">':'')+'<span>'+esc(name)+'</span><b>'+price+'</b>';
  c.onclick=()=>isArt?pdOpenArt(+k):pdOpen(+k);
  grid.appendChild(c)});n+=10};
 more();
 $('#pdb').onscroll=function(){if(n<keys.length&&this.scrollTop+this.clientHeight>this.scrollHeight-600)more()};
};
})();
