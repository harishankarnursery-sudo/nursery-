/* ===== Smart Plant QR Passport: offline QR generator (byte mode, level M, v1-10) + passport pages ===== */
(()=>{
function QR(txt){const b=[...new TextEncoder().encode(txt)],EC=[0,10,16,26,18,24,16,18,22,22,26],NB=[0,1,1,1,2,2,4,4,4,5,5],raw=x=>{let r=(16*x+128)*x+64;if(x>=2){const a=(x/7|0)+2;r-=(25*a-10)*a-55;if(x>=7)r-=36}return r},rc=x=>raw(x)>>3;
let v=1;for(;v<=10;v++)if(8*(rc(v)-EC[v]*NB[v])>=4+(v<10?8:16)+8*b.length)break;if(v>10)return null;
const N=v*4+17,ne=EC[v],nb=NB[v],dcw=rc(v)-ne*nb,bits=[],put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>>i)&1)};
put(4,4);put(b.length,v<10?8:16);b.forEach(x=>put(x,8));put(0,Math.min(4,dcw*8-bits.length));while(bits.length%8)bits.push(0);for(let p=0xEC;bits.length<dcw*8;p^=0xFD)put(p,8);
const dt=[];for(let i=0;i<bits.length;i+=8)dt.push(parseInt(bits.slice(i,i+8).join(''),2));
const ex=[],lg=[];let q=1;for(let i=0;i<255;i++){ex[i]=q;lg[q]=i;q<<=1;if(q&256)q^=0x11D}const mu=(a,c)=>a&&c?ex[(lg[a]+lg[c])%255]:0;
const dv=Array(ne).fill(0);dv[ne-1]=1;let rt=1;for(let i=0;i<ne;i++){for(let j=0;j<ne;j++){dv[j]=mu(dv[j],rt);if(j+1<ne)dv[j]^=dv[j+1]}rt=mu(rt,2)}
const rs=d=>{const r=Array(ne).fill(0);d.forEach(c=>{const f=c^r.shift();r.push(0);dv.forEach((k,i)=>r[i]^=mu(k,f))});return r};
const sb=nb-rc(v)%nb,sl=rc(v)/nb|0,bl=[];for(let i=0,k=0;i<nb;i++){const d=dt.slice(k,k+sl-ne+(i<sb?0:1));k+=d.length;const e=rs(d);if(i<sb)d.push(0);bl.push(d.concat(e))}
const al=[];for(let i=0;i<bl[0].length;i++)bl.forEach((x,j)=>{if(i!=sl-ne||j>=sb)al.push(x[i])});
const M=Array.from({length:N},()=>Array(N).fill(0)),Fn=Array.from({length:N},()=>Array(N).fill(0)),st=(x,y,c)=>{M[y][x]=c?1:0;Fn[y][x]=1};
for(let i=0;i<N;i++){st(6,i,i%2==0);st(i,6,i%2==0)}
const fp=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<N&&y>=0&&y<N)st(x,y,d!=2&&d!=4)}};fp(3,3);fp(N-4,3);fp(3,N-4);
const ap=[];if(v>1){const na=(v/7|0)+2,sp=Math.ceil((v*4+4)/(na*2-2))*2;ap.push(6);for(let p=N-7;ap.length<na;p-=sp)ap.splice(1,0,p)}
ap.forEach((a,i)=>ap.forEach((c,j)=>{if(i==0&&j==0||i==0&&j==ap.length-1||i==ap.length-1&&j==0)return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)st(c+dx,a+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}));
const fmt=(T,mk)=>{let r=mk;for(let i=0;i<10;i++)r=(r<<1)^((r>>9)*0x537);const B=((mk<<10)|r)^0x5412,g=i=>(B>>i)&1,s=(x,y,c)=>{T[y][x]=c;Fn[y][x]=1};
for(let i=0;i<=5;i++)s(8,i,g(i));s(8,7,g(6));s(8,8,g(7));s(7,8,g(8));for(let i=9;i<15;i++)s(14-i,8,g(i));for(let i=0;i<8;i++)s(N-1-i,8,g(i));for(let i=8;i<15;i++)s(8,N-15+i,g(i));s(8,N-8,1)};
fmt(M,0);if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>11)*0x1F25);const B=(v<<12)|r;for(let i=0;i<18;i++){const c=(B>>i)&1,a=N-11+i%3,d=i/3|0;st(a,d,c);st(d,a,c)}}
let i=0;for(let r=N-1;r>=1;r-=2){if(r==6)r=5;for(let vt=0;vt<N;vt++)for(let j=0;j<2;j++){const x=r-j,y=((r+1)&2)==0?N-1-vt:vt;if(!Fn[y][x]&&i<al.length*8){M[y][x]=(al[i>>3]>>(7-(i&7)))&1;i++}}}
const MK=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>((x/3|0)+(y/2|0))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];let best=null,bp=1e9;
for(let mk=0;mk<8;mk++){const T=M.map((r,y)=>r.map((c,x)=>Fn[y][x]?c:c^(MK[mk](x,y)?1:0)));fmt(T,mk);let p=0;for(let a=0;a<N;a++)for(const g of[(k)=>T[a][k],(k)=>T[k][a]]){let run=1;for(let k=1;k<N;k++){if(g(k)==g(k-1)){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++)if(T[y][x]==T[y][x+1]&&T[y][x]==T[y+1][x]&&T[y][x]==T[y+1][x+1])p+=3;if(p<bp){bp=p;best=T}}
return{n:N,d:(x,y)=>best[y][x]}}
window.plantQR=(t,px)=>{const q=QR(t);if(!q)return'';let d='';for(let y=0;y<q.n;y++)for(let x=0;x<q.n;x++)if(q.d(x,y))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';const s=q.n+8;return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+s+' '+s+'" width="'+(px||150)+'" height="'+(px||150)+'" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="'+s+'" height="'+s+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'};
const $p=s=>document.querySelector(s),slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ALL=[],seen=new Set(),add=(x,m)=>{const s=slug(x.name);if(seen.has(s))return;seen.add(s);ALL.push({s,n:x.name,l:x.latin,c:x.type||x.cat,cat:x.cat,light:x.light,water:x.water,ben:x.benefits||(x.desc?[x.desc]:[]),care:x.care||[],note:x.note,imgs:x.imgs||[],o:x})};
D.plants.forEach(x=>add(x));D.more.forEach(x=>add(x));
const SHP=new Map();PR.forEach((p,k)=>{const i=pdInfo(p);if(i){if(!SHP.has(i))SHP.set(i,[]);SHP.get(i).push(k)}});
const shot=k=>SI[k]||(PR[k].i?u((PR[k].i[0]=='w'?'work/':'plants/')+PR[k].i+'.jpg'):'');
const fert=e=>{const t=e.cat+' '+e.n;return/succul|cactus|jade|aloe/i.test(t)?'Feed lightly: half-strength balanced fertiliser or a little vermicompost every 4 to 6 weeks in the growing season. Skip in winter.':/flower|garden|rose|bougain/i.test(t)?'Feed every 3 to 4 weeks in the growing and flowering season with vermicompost or a balanced NPK. Water first, then feed.':'Feed lightly once a month in the growing season with vermicompost or a diluted balanced NPK. Do not feed a dry or struggling plant.'};
const base=()=>($p('#pq_u').value||SHB).trim(),url=s=>base()+'#passport-'+s,lst=a=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'';
$p('#pq_u').value=SHB;
function list(){const q=$p('#pq_q').value.toLowerCase().trim(),L=ALL.filter(e=>(e.n+' '+(e.l||'')+' '+e.cat).toLowerCase().includes(q)),st=$p('#pq_d').open;
$p('#pq_g').className='cbg pqg'+(st?' st':'');$p('#pq_g').innerHTML=L.length?L.map(e=>{const k=(SHP.get(e.o)||[])[0],im=e.imgs[0]?u('plants/'+e.imgs[0]):(k!=null?shot(k):'');return'<div class="pqc" data-ps="'+e.s+'">'+(im?'<img loading="lazy" alt="" src="'+im+'">':'<span class="pn">🌿</span>')+'<div><b>'+esc(e.n)+'</b><i>'+esc(e.l||e.cat)+'</i></div><input type="checkbox" class="pqk" data-k="'+e.s+'" style="margin-left:auto"></div>'}).join(''):'<p>No plant found. Ask us on WhatsApp.</p>'}
function pass(s){const e=ALL.find(x=>x.s==s),c=$p('#ps_c');if(!e){$p('#ps_h').textContent='Passport not found';$p('#ps_l').textContent='';c.innerHTML='<div class="bx"><p>We could not find this plant. <a href="#qrpass" style="color:var(--g3);font-weight:600">Browse all plant passports</a>.</p></div>';return}
const sh=SHP.get(e.o)||[],ph=[...e.imgs.map(i=>u('plants/'+i)),...sh.map(shot)].filter(Boolean).filter((x,i,a)=>a.indexOf(x)==i).slice(0,6),mn=sh.length?Math.min(...sh.map(k=>PR[k].p)):0;
$p('#ps_h').textContent=e.n;$p('#ps_l').textContent=e.l||'';document.title=e.n+' | Plant Passport | Harishankar Shah Nursery';
const msg='Hello Harishankar Shah Nursery, I scanned the plant passport for '+e.n+'. I have a question.';
c.innerHTML='<div class="psg"><div>'+(ph.length?'<img loading=lazy decoding=async class="psm" id="ps_m" alt="'+sa(e.n)+'" src="'+ph[0]+'">'+(ph.length>1?'<div class="pst">'+ph.map((x,i)=>'<img loading=lazy decoding=async data-pst alt="" src="'+x+'" class="'+(i?'':'on')+'">').join('')+'</div>':''):'<div class="psm">🌿 Photo coming soon</div>')+'<div class="bx psq" style="margin-top:16px"><h3>QR for this plant</h3>'+plantQR(url(s),150)+'<p class="ars">Scan to open this passport.</p><button class="btn dk" type="button" data-cpl="'+sa(url(s))+'">🔗 Copy link</button></div></div>'
+'<div><span class="dct">'+esc(e.c)+'</span><div class="psf"><div><b>☀️ Sunlight</b>'+esc(e.light||'Ask us')+'</div><div><b>💧 Watering</b>'+esc(e.water||'Ask us')+'</div></div><div class="bx dcc"><h4>🌱 Fertilizer guidance</h4><p>'+esc(fert(e))+'</p><p class="ars">General guidance for this type of plant. Use products as per the label.</p>'
+(e.ben.length?'<h4>Benefits</h4>'+lst(e.ben):'')+(e.care.length?'<h4>Care instructions</h4>'+lst(e.care):'<p class="ars" style="margin-top:8px">Ask us for the full care sheet for this plant.</p>')+(e.note?'<div class="dcn"><b>Note:</b> '+esc(e.note)+'</div>':'')+'</div>'
+(sh.length?'<div class="bx dcc"><h3>Buy from our shop</h3><p>From '+inr(mn)+'. Price depends on plant height.</p><div class="dcb">'+sh.slice(0,3).map(k=>'<button class="btn dk" data-add="'+k+'" style="font-size:.78rem;padding:9px 14px">🛒 '+esc(PR[k].n)+'</button>').join('')+'</div></div>':'')
+'<div class="bx dcc"><h3>Harishankar Shah Nursery</h3><p>Ganesh Nagar, Akurli Road, Kandivali East, Mumbai - 400101<br>Open daily, 9:00 AM to 8:00 PM<br>'+'Rahul Shah <a href="tel:+917870973192"><b>7870973192</b></a> · Rajkishor Shah <a href="tel:+917738813070"><b>7738813070</b></a> · Harishankar Shah <a href="tel:+919892952505"><b>9892952505</b></a><br><a href="mailto:harishankarnursery@gmail.com">harishankarnursery@gmail.com</a> · Instagram <a href="https://www.instagram.com/harishankarnursery.in/" target="_blank" rel="noopener">@harishankarnursery.in</a></p><div class="dcb" style="margin-top:10px"><a class="btn wa" href="#" data-wa="'+sa(msg)+'">💬 Ask about this plant</a><a class="btn gold" href="tel:+917870973192">📞 Call</a></div></div></div></div>'}
const og=go;go=function(id,pop){const m=/^passport-(.+)$/.exec(id);if(!m){if(id=='qrpass')list();return og(id,pop)}og('passport',true);pass(m[1]);curPg=id;if(!pop){try{history.pushState({pg:id},'','#'+id)}catch(e){}}};
list();$p('#pq_q').oninput=list;$p('#pq_d').addEventListener('toggle',list);$p('#pq_u').oninput=()=>{};
document.addEventListener('click',e=>{let t=e.target.closest('[data-pst]');if(t){$p('#ps_m').src=t.src;document.querySelectorAll('[data-pst]').forEach(x=>x.classList.toggle('on',x==t));return}
t=e.target.closest('[data-cpl]');if(t){cp(t.dataset.cpl);return}t=e.target.closest('[data-pp]');if(t){const x=ALL.find(y=>y.n==t.dataset.pp);go(x?'passport-'+x.s:'qrpass');return}
if(e.target.closest('.pqk'))return;t=e.target.closest('[data-ps]');if(t)go('passport-'+t.dataset.ps)});
$p('#pq_all').onclick=()=>document.querySelectorAll('.pqk').forEach(x=>x.checked=true);$p('#pq_no').onclick=()=>document.querySelectorAll('.pqk').forEach(x=>x.checked=false);
$p('#pq_pr').onclick=()=>{const ks=[...document.querySelectorAll('.pqk:checked')].map(x=>ALL.find(y=>y.s==x.dataset.k));if(!ks.length){$p('#pq_m').textContent='Tick at least one plant first.';return}$p('#pq_m').textContent='';
const d=document.createElement('div');d.id='pq_sheet';d.innerHTML=ks.map(e=>'<div class="pql">'+plantQR(url(e.s),160)+'<b>'+esc(e.n)+'</b><i>'+esc(e.l||'')+'</i><small>Scan for care guide · Harishankar Shah Nursery · 7870973192</small></div>').join('');document.body.appendChild(d);document.body.classList.add('pq');
const fin=()=>{document.body.classList.remove('pq');d.remove();removeEventListener('afterprint',fin)};addEventListener('afterprint',fin);print()};
const h0=window.__h0||'';if(/^passport-/.test(h0)){go(h0,true);try{history.replaceState({pg:h0},'','#'+h0)}catch(e){}}
})();
