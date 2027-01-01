(function(){
'use strict';
const root=document.getElementById('corporate');if(!root)return;
const ea=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const CAP={};D.work.forEach(w=>{CAP[w.f.replace('.jpg','')]=w.c});
const ids=a=>a.filter(i=>CAP[i]);
const SEG=[
{k:'office',pj:'office',n:'Corporate offices',s:'Reception, cabins, cafeterias, open floors',img:'w62_2',
 h:'Planting that suits how your floors are used',
 p:'Planters for reception and corridors, plants beside desks and meeting tables, and green walls for lobbies. Buy outright or take plants on rent.',
 it:['Office plant decoration planned around your layout','Plants on rent for the period you need','Vertical gardens and artificial plants for low-light rooms','Monthly or annual care for every plant on the floor'],
 note:'Office, cafeteria and meeting-room projects.',
 g:['w62_1','w62_2','w62_3','w62_5','w63_2','w63_3','w63_4','w63_5','w64_1','w64_3','w65_1','w65_4','w65_5','w61_4']},
{k:'hotel',pj:'hotel and restaurant',n:'Hotels & restaurants',s:'Entrances, lobbies, courtyards, cafe terraces',img:'w55_2',
 h:'First impressions at the door and on the table',
 p:'Greenery for entrances, lobbies and dining areas, from potted palms to artificial grass mats and planter beds. Artificial plants suit areas with little light.',
 it:['Palms and tall plants for entrances and corners','Artificial grass and plants where light or upkeep is a problem','Hanging plants and decorative pots on request','Plants on rent for events, weddings and festive seasons'],
 note:'Cafe and restaurant installations from our portfolio.',
 g:['w55_2','w56_4','w62_4','w77_4','w63_1','w65_2']},
{k:'mall',pj:'mall',n:'Shopping malls',s:'Entrances, atriums, festival displays',img:'w71_1',
 h:'Seasonal displays that fill an entrance',
 p:'Flower displays for festivals and seasons, entrance planting and store-front greenery, delivered to site and set up by our team.',
 it:['Seasonal flower displays for entrances and atriums','Flowering plants in bulk, moved to site on trolleys','Plants on rent for events and exhibitions','Vertical gardens for store frontages'],
 note:'Mall, retail and festival projects.',
 g:['w71_1','w71_2','w71_3','w71_4','w71_5','w77_3','w64_4','w61_2']},
{k:'society',pj:'society',n:'Housing societies',s:'Entrances, podiums, terraces, compound gardens',img:'w67_2',
 h:'Compound gardens that are kept, not just planted',
 p:'Entrance planters, podium and terrace beds, compound lawns and garden care by contract for residential buildings.',
 it:['Planter boxes with plants for building entrances','Lawn laying, bed preparation and border planting','Terrace and pool-side planting','Monthly or annual garden maintenance contracts'],
 note:'Society and residential building projects.',
 g:['w50_1','w50_2','w51_2','w51_3','w67_1','w67_2','w67_3','w69_1','w69_4','w68_2','w69_3','w70_1','w70_2','w70_3','w70_4']},
{k:'commercial',pj:'commercial building',n:'Commercial buildings',s:'Showrooms, frontages, facades, factories',img:'w66_1',
 h:'Frontages and lobbies that look cared for',
 p:'Frontage beds, lobby greenery, boundary hedges and lawns. At Mahindra Rise, Kandivali our team prepared the beds and cleaned and watered the lawn.',
 it:['Entrance and frontage plant beds','Hedge planters along walkways and boundaries','Large palms shifted and planted with crane support','Maintenance contracts for beds and lawns'],
 note:'Showroom, office-building and factory frontages.',
 g:['w66_1','w66_2','w66_3','w66_4','w66_5','w51_6','w65_3','w64_2','w60_4','w70_5','w53_4','w77_1','w77_2']},
{k:'school',pj:'school and campus',n:'Schools & institutions',s:'Campuses, lawns, entrance gardens',img:'w52_3',
 h:'Campus gardens and lawns built to last',
 p:'Campus garden beds, natural lawns laid on prepared soil, and entrance planting, with yearly care so the grounds stay in shape.',
 it:['Garden beds and paver-path planting','Natural lawns: soil levelling, turf laying and watering','Indoor plants for reception and common areas','Annual garden care contracts'],
 note:'Campus garden and lawn work from our portfolio.',
 g:['w52_3','w58_1','w58_2','w58_4','w58_6','w57_4']}
];
SEG.forEach(s=>{s.g=ids(s.g)});
const VG={k:'vertical',n:'Vertical gardens',note:'Green walls for lobbies, exhibitions, balconies and storefronts.',g:ids(['w59_1','w59_2','w59_3','w59_4','w59_5','w60_1','w60_2','w60_3','w60_4','w60_5','w61_1','w61_2','w61_3','w61_4','w61_5'])};
const SVC=['Bulk plant orders','Office and lobby plant decoration','Plant rental','Landscaping','Garden maintenance contract','Corporate gifting'];

/* images */
const fillImgs=el=>el.querySelectorAll('img[data-img]').forEach(i=>{i.src=u('work/'+i.dataset.img+'.jpg')});
fillImgs(root);

/* segment explorer */
const tabs=document.getElementById('cg-tabs'),panel=document.getElementById('cg-panel');
tabs.innerHTML=SEG.map((s,i)=>`<button type="button" role="tab" id="cg-t-${s.k}" data-k="${s.k}" aria-selected="${i==0}" aria-controls="cg-panel" tabindex="${i?-1:0}"><b>${ea(s.n)}</b><small>${ea(s.s)}</small></button>`).join('');
function showSeg(k,focus){
 const s=SEG.find(x=>x.k==k);if(!s)return;
 tabs.querySelectorAll('button').forEach(b=>{const on=b.dataset.k==k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
 panel.setAttribute('aria-labelledby','cg-t-'+k);
 panel.innerHTML=`<div class="cg-pn"><img loading=lazy decoding=async src="${u('work/'+s.img+'.jpg')}"${dm('work/'+s.img+'.jpg')} alt="${ea(CAP[s.img])}"><div class="cg-pt"><h3>${ea(s.h)}</h3><p>${ea(s.p)}</p><ul class="cg-ul">${s.it.map(x=>'<li>'+ea(x)+'</li>').join('')}</ul><div class="cg-act"><button type="button" class="cg-b d" data-cg-p="${s.k}">Request a quotation</button><button type="button" class="cg-b o" data-cg-g="${s.k}">See ${ea(s.pj)} projects</button></div></div></div>`;
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)showSeg(b.dataset.k)});
tabs.addEventListener('keydown',e=>{
 const keys=['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'];if(!keys.includes(e.key))return;
 e.preventDefault();const i=SEG.findIndex(s=>s.k==tabs.querySelector('[aria-selected=true]').dataset.k);
 let j=e.key=='Home'?0:e.key=='End'?SEG.length-1:(e.key=='ArrowDown'||e.key=='ArrowRight')?(i+1)%SEG.length:(i-1+SEG.length)%SEG.length;
 showSeg(SEG[j].k,true)});
showSeg(SEG[0].k);

/* gallery */
const gt=document.getElementById('cg-gt'),gn=document.getElementById('cg-gn'),gal=document.getElementById('cg-gal');
const ALL=(()=>{const src=[...SEG.map(s=>s.g),VG.g],out=[];for(let i=0;out.length<28&&i<20;i++)src.forEach(g=>{if(g[i]&&!out.includes(g[i]))out.push(g[i])});return out})();
const GT=[{k:'all',n:'All projects',g:ALL,note:'A mix from every kind of premises. Pick a tab to see more.'},...SEG,VG];
let curList=[];
gt.innerHTML=GT.map((t,i)=>`<button type="button" data-k="${t.k}" aria-pressed="${i==0}">${ea(t.n)}</button>`).join('');
function showGal(k){
 const t=GT.find(x=>x.k==k)||GT[0];curList=t.g;
 gt.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==t.k));
 gn.textContent=t.note+' '+t.g.length+' photos.';
 gal.innerHTML=t.g.map((id,i)=>`<figure><button type="button" data-i="${i}" aria-label="Open photo: ${ea(CAP[id])}"><img loading="lazy" src="${u('work/'+id+'.jpg')}"${dm('work/'+id+'.jpg')} alt="${ea(CAP[id])}"></button><figcaption>${ea(CAP[id])}</figcaption></figure>`).join('');
}
gt.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)showGal(b.dataset.k)});
gal.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;
 cur=curList.map(id=>({f:id+'.jpg',c:CAP[id]}));lbo(+b.dataset.i)});
showGal('all');

/* quotation form */
const F=document.getElementById('cgf'),pm=document.getElementById('cg_pm'),sv=document.getElementById('cg_sv'),er=document.getElementById('cg_er'),ok=document.getElementById('cg_ok');
pm.innerHTML='<option value="">Select</option>'+SEG.map(s=>'<option>'+ea(s.n)+'</option>').join('')+'<option>Other</option>';
sv.innerHTML=SVC.map((s,i)=>`<label><input type="checkbox" value="${ea(s)}"><span>${ea(s)}</span></label>`).join('');
const V=id=>document.getElementById(id).value.trim();
function quoteFor(prem,svc){
 if(prem){const s=SEG.find(x=>x.k==prem);if(s)pm.value=s.n}
 if(svc)sv.querySelectorAll('input').forEach(c=>{if(c.value==svc)c.checked=true});
 F.scrollIntoView({behavior:'smooth',block:'start'});
 setTimeout(()=>{const f=[...F.querySelectorAll('input[type=text],input[type=tel],select')].find(x=>!x.value)||document.getElementById('cg_org');f.focus({preventScroll:true})},500);
}
root.addEventListener('click',e=>{
 let b=e.target.closest('[data-cg-q]');if(b){quoteFor('',b.dataset.cgQ);return}
 b=e.target.closest('[data-cg-p]');if(b){quoteFor(b.dataset.cgP,'');return}
 b=e.target.closest('[data-cg-g]');if(b){showGal(b.dataset.cgG);document.getElementById('cg-gt').scrollIntoView({behavior:'smooth',block:'start'})}
});
function collect(){
 [...F.querySelectorAll('.bad')].forEach(x=>x.classList.remove('bad'));er.textContent='';ok.hidden=true;
 const svcs=[...sv.querySelectorAll('input:checked')].map(c=>c.value),digits=V('cg_ph').replace(/\D/g,''),ph=digits.length>10&&digits.startsWith('91')?digits.slice(2):digits;
 const miss=[];const need=(id,t)=>{if(!V(id)){document.getElementById(id).classList.add('bad');miss.push(t)}};
 need('cg_org','company name');need('cg_nm','contact person');need('cg_pm','type of premises');need('cg_lc','location');
 if(ph.length!=10){document.getElementById('cg_ph').classList.add('bad');miss.push('a 10-digit mobile number')}
 const em=V('cg_em');if(em&&!/^\S+@\S+\.\S+$/.test(em)){document.getElementById('cg_em').classList.add('bad');miss.push('a valid email or leave it empty')}
 if(!svcs.length)miss.push('at least one service');
 if(miss.length){er.textContent='Please add: '+miss.join(', ')+'.';const f=F.querySelector('.bad');if(f)f.focus();return null}
 const L=['Corporate quotation request','Organisation: '+V('cg_org'),'Contact person: '+V('cg_nm'),'Mobile: '+ph];
 if(em)L.push('Email: '+em);
 L.push('Premises: '+V('cg_pm'),'Location: '+V('cg_lc'),'Services: '+svcs.join(', '));
 if(V('cg_sz'))L.push('Size or quantity: '+V('cg_sz'));
 L.push('Arrangement: '+V('cg_ct'),'Needed: '+V('cg_tm'));
 if(V('cg_nt'))L.push('Notes: '+V('cg_nt'));
 return L.join('\n');
}
F.addEventListener('submit',e=>{e.preventDefault();const m=collect();if(!m)return;
 window.open(WA(m),'_blank');
 ok.textContent='Your request has opened in WhatsApp. Press send there, then share photos of the space on the same chat.';ok.hidden=false});
document.getElementById('cg_mail').addEventListener('click',()=>{const m=collect();if(!m)return;
 location.href='mailto:harishankarnursery@gmail.com?subject='+encodeURIComponent('Corporate quotation request: '+V('cg_org'))+'&body='+encodeURIComponent(m);
 ok.textContent='Your email app should open with the request filled in. Add photos of the space before you send.';ok.hidden=false});
})();
