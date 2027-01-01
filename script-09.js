(function(){
'use strict';
const root=document.getElementById('events');if(!root)return;
const ea=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const CAP={};D.work.forEach(w=>{CAP[w.f.replace('.jpg','')]=w.c});
const ids=a=>a.filter(i=>CAP[i]);
root.querySelectorAll('img[data-img]').forEach(i=>{i.src=u('work/'+i.dataset.img+'.jpg')});

const OC=[
{k:'wedding',n:'Wedding decoration',img:'w71_2',p:'Potted palms and flowering plants for entrances, stage sides and photo corners, along with marigold and flower displays.',it:['Palms and tall plants for entrances and corners','Hanging plants and decorative pots on request','Flower and marigold displays','Natural or artificial, to suit the light at your venue']},
{k:'film',n:'Film shooting',img:'w72_4',p:'Trees and greenery for sets, natural or made to order in artificial form, with set decoration such as climbing greenery and flower boxes.',it:['Natural trees for shoots','Made-to-order artificial trees','Climbing greenery and flower boxes for sets','Rate depends on type, height, quantity and period']},
{k:'tv',n:'Television & advertisement shoots',img:'w72_1',p:'Greenery for TV sets, ad films and photo shoots: potted plants, hanging plants and artificial trees chosen for your frame.',it:['Artificial blossom and leafy trees','Potted palms and foliage plants','Hanging plants and wall greenery','Natural and artificial options to match your schedule']},
{k:'exhibition',n:'Exhibitions',img:'w60_2',p:'Green walls and plants for stalls and pavilions. We have prepared greenery panels for exhibition stall walls.',it:['Greenery panels for stall walls','Potted plants for stall corners and entrances','Vertical green walls','Natural or artificial for the exhibition period']},
{k:'corporate',n:'Corporate events',img:'w62_1',p:'Plants for launches, conferences, annual days and office celebrations, from entrance planters to registration areas.',it:['Planters and tall plants for entrances and registration desks','Hall planters and table plants','Plants in custom-logo pots for gifting','Pair with a long-term rental or care contract']},
{k:'mall',n:'Shopping mall decorations',img:'w71_1',p:'Seasonal flower displays and entrance greenery for mall festivals and campaigns, set up on site by our team.',it:['Tiered petunia and marigold displays','Flower plants in bulk, moved to site on trolleys','Festival and seasonal themes','Plants on rent for the campaign period']}
];
const ITEMS=[
{g:'Natural plants',l:[['snake','Snake Plant'],['zz','ZZ Plant'],['money','Money Plant'],['areca','Areca Palm'],['dracaena','Dracaena'],['bougain','Bougainvillea'],['croton','Croton'],['ixora','Ixora'],['palm','Palms and tall plants'],['hang','Hanging plants'],['ntree','Trees for shoots and events']]},
{g:'Artificial plants',l:[['apot','Artificial plants in pots'],['acreep','Hanging creepers and garlands'],['awall','Wall greenery and panels'],['aflow','Artificial flowers and arrangements'],['atree','Made-to-order artificial tree']]}
];
const NAME={};ITEMS.forEach(g=>g.l.forEach(i=>NAME[i[0]]=i[1]));
const Q={};

/* occasions */
document.getElementById('ev_oc').innerHTML=OC.map(o=>`<div class="ev-o"><img loading=lazy decoding=async src="${u('work/'+o.img+'.jpg')}"${dm('work/'+o.img+'.jpg')} alt="${ea(CAP[o.img])}"><h3>${ea(o.n)}</h3><p>${ea(o.p)}</p><ul class="cg-ul">${o.it.map(x=>'<li>'+ea(x)+'</li>').join('')}</ul><button type="button" class="cg-b d" data-ev-oc="${o.k}">Plan this event</button></div>`).join('');

/* picker */
const list=document.getElementById('ev_list'),sum=document.getElementById('ev_sum');
list.innerHTML=ITEMS.map(g=>`<div class="ev-grp"><h4>${ea(g.g)}</h4>${g.l.map(i=>`<div class="ev-r" id="ev_r_${i[0]}"><label for="ev_q_${i[0]}">${ea(i[1])}</label><div class="ev-sp"><button type="button" data-id="${i[0]}" data-d="-1" aria-label="Fewer ${ea(i[1])}">&minus;</button><input type="number" id="ev_q_${i[0]}" data-id="${i[0]}" min="0" max="999" value="0" inputmode="numeric"><button type="button" data-id="${i[0]}" data-d="1" aria-label="More ${ea(i[1])}">+</button></div></div>`).join('')}</div>`).join('');
function setQ(id,v){v=Math.max(0,Math.min(999,Math.floor(+v)||0));Q[id]=v;const inp=document.getElementById('ev_q_'+id);if(inp&&+inp.value!==v)inp.value=v;document.getElementById('ev_r_'+id).classList.toggle('on',v>0);render()}
function chosen(){return Object.keys(Q).filter(k=>Q[k]>0).map(k=>[NAME[k],Q[k]])}
function render(){
 const c=chosen(),t=c.reduce((a,x)=>a+x[1],0);
 sum.innerHTML=c.length?`<b>Your list: ${t} plant${t==1?'':'s'}</b><ul>${c.map(x=>`<li><span>${ea(x[0])}</span><b>${x[1]}</b></li>`).join('')}</ul>`:'<b>Your list is empty.</b> Choose plants on the left, or tick the option below if you want our advice.';
}
list.addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(b)setQ(b.dataset.id,(Q[b.dataset.id]||0)+(+b.dataset.d))});
list.addEventListener('input',e=>{const i=e.target.closest('input[data-id]');if(i&&i.value!=='')setQ(i.dataset.id,i.value)});
list.addEventListener('change',e=>{const i=e.target.closest('input[data-id]');if(i)setQ(i.dataset.id,i.value)});
render();

/* form */
const F=document.getElementById('evf'),ty=document.getElementById('ev_ty'),er=document.getElementById('ev_er'),ok=document.getElementById('ev_ok'),dt=document.getElementById('ev_dt');
ty.innerHTML='<option value="">Select</option>'+OC.map(o=>'<option>'+ea(o.n)+'</option>').join('')+'<option>Other event</option>';
const pad=n=>String(n).padStart(2,'0'),now=new Date(),today=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
dt.min=today;
const V=id=>document.getElementById(id).value.trim();
const go=id=>document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'});
root.addEventListener('click',e=>{
 let b=e.target.closest('[data-ev-oc]');if(b){const o=OC.find(x=>x.k==b.dataset.evOc);ty.value=o.n;go('ev_pick');return}
 b=e.target.closest('[data-ev-go]');if(b)go('ev_pick');
});
function fmt(s){const p=s.split('-').map(Number);return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}
function collect(){
 [...F.querySelectorAll('.bad')].forEach(x=>x.classList.remove('bad'));er.textContent='';ok.hidden=true;
 const c=chosen(),adv=document.getElementById('ev_adv').checked,digits=V('ev_ph').replace(/\D/g,''),ph=digits.length>10&&digits.startsWith('91')?digits.slice(2):digits,miss=[];
 const need=(id,t)=>{if(!V(id)){document.getElementById(id).classList.add('bad');miss.push(t)}};
 need('ev_ty','type of event');need('ev_dt','event date');need('ev_lc','venue and area');need('ev_nm','your name');
 if(V('ev_dt')&&V('ev_dt')<today){dt.classList.add('bad');miss.push('a date that is today or later')}
 if(ph.length!=10){document.getElementById('ev_ph').classList.add('bad');miss.push('a 10-digit mobile number')}
 const em=V('ev_em');if(em&&!/^\S+@\S+\.\S+$/.test(em)){document.getElementById('ev_em').classList.add('bad');miss.push('a valid email or leave it empty')}
 if(!c.length&&!adv)miss.push('plants and quantity, or tick "please advise me"');
 if(miss.length){er.textContent='Please add: '+miss.join(', ')+'.';const f=F.querySelector('.bad');if(f)f.focus();return null}
 const t=c.reduce((a,x)=>a+x[1],0),L=['Event and plant rental enquiry','Name: '+V('ev_nm'),'Mobile: '+ph];
 if(em)L.push('Email: '+em);
 L.push('Event: '+V('ev_ty'),'Event date: '+fmt(V('ev_dt')),'Rental duration: '+V('ev_du'),'Venue: '+V('ev_lc'));
 if(c.length)L.push('Plants ('+t+' in total):',...c.map(x=>'- '+x[0]+' x '+x[1]));
 if(adv)L.push(c.length?'Please advise on more plants if needed.':'Plants: not sure yet, please advise.');
 if(V('ev_nt'))L.push('Notes: '+V('ev_nt'));
 return L.join('\n');
}
F.addEventListener('submit',e=>{e.preventDefault();const m=collect();if(!m)return;
 window.open(WA(m),'_blank');
 ok.textContent='Your request has opened in WhatsApp. Press send there. You can also share photos of the venue on the same chat.';ok.hidden=false});
document.getElementById('ev_mail').addEventListener('click',()=>{const m=collect();if(!m)return;
 location.href='mailto:harishankarnursery@gmail.com?subject='+encodeURIComponent('Plant rental enquiry: '+V('ev_ty')+', '+fmt(V('ev_dt')))+'&body='+encodeURIComponent(m);
 ok.textContent='Your email app should open with the request filled in.';ok.hidden=false});

/* gallery */
const GT=[
{k:'film',n:'Film & TV sets',note:'Artificial trees and set decoration.',g:ids(['w72_1','w72_2','w72_3','w72_4','w72_5','w72_6'])},
{k:'expo',n:'Exhibitions & green walls',note:'Exhibition stall walls and green-wall work.',g:ids(['w60_1','w60_2','w60_3','w60_4','w60_5'])},
{k:'mall',n:'Mall & flower displays',note:'Mall entrance flower displays and festival decoration.',g:ids(['w71_1','w71_2','w71_3','w71_4','w71_5','w77_3'])},
{k:'stock',n:'Plants at our nursery',note:'Ready stock at our nursery.',g:ids(['w79_1','w79_2','w79_3','w79_4','w80_1','w80_2','w80_3','w77_6'])}
];
const ALL={k:'all',n:'All photos',note:'A mix of our event, set and display work.',g:[...new Set(GT.flatMap(t=>t.g))]};
const TABS=[ALL,...GT],gt=document.getElementById('ev_gt'),gn=document.getElementById('ev_gn'),gal=document.getElementById('ev_gal');let curList=[];
gt.innerHTML=TABS.map((t,i)=>`<button type="button" data-k="${t.k}" aria-pressed="${i==0}">${ea(t.n)}</button>`).join('');
function showGal(k){const t=TABS.find(x=>x.k==k)||ALL;curList=t.g;
 gt.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==t.k));
 gn.textContent=t.note+' '+t.g.length+' photos.';
 gal.innerHTML=t.g.map((id,i)=>`<figure><button type="button" data-i="${i}" aria-label="Open photo: ${ea(CAP[id])}"><img loading="lazy" src="${u('work/'+id+'.jpg')}"${dm('work/'+id+'.jpg')} alt="${ea(CAP[id])}"></button><figcaption>${ea(CAP[id])}</figcaption></figure>`).join('')}
gt.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)showGal(b.dataset.k)});
gal.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;cur=curList.map(id=>({f:id+'.jpg',c:CAP[id]}));lbo(+b.dataset.i)});
showGal('all');
})();
