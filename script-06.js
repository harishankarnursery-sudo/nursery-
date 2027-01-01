/* ===== Plant Subscription Club: enquiry only, NO online payment ===== */
(()=>{
/* EDIT HERE. items: [shop item name prefix, qty, label]. DISC = % off shop value per duration (0 = no discount). */
const DISC={1:0,3:0,6:0,12:0};
const CP=[
{c:'i',n:'Indoor Starter',t:'Easy greens for desk or shelf',i:[['Golden Pothos',1,'Golden Pothos'],['Vermi Compost',1,'Vermi compost 1 kg']]},
{c:'i',n:'Indoor Classic',t:'Two hardy plants and soil mix',i:[['ZZ Plant',1,'ZZ Plant'],['Peace Lily',1,'Peace Lily'],['Cocopeat',1,'Cocopeat 1 kg']],pm:1},
{c:'i',n:'Indoor Premium',t:'Statement plants with feeding',i:[['Fiddle Leaf Fig',1,'Fiddle Leaf Fig'],['Calathea',1,'Calathea'],['Vermi Compost',1,'Vermi compost 1 kg'],['NPK',1,'NPK 250 g']]},
{c:'o',n:'Outdoor Starter',t:'Cheerful flowers for pots',i:[['Marigold',1,'Marigold'],['Sadabahar',1,'Sadabahar'],['Vermi Compost',1,'Vermi compost 1 kg']]},
{c:'o',n:'Outdoor Classic',t:'Flowering balcony set',i:[['Ixora',1,'Ixora'],['Desi Gulab',1,'Desi Gulab (rose)'],['Pentas',1,'Pentas'],['NPK',1,'NPK 250 g']],pm:1},
{c:'o',n:'Outdoor Premium',t:'Fragrant and flowering favourites',i:[['Bougainvillea',1,'Bougainvillea'],['Champa',1,'Champa'],['Madhukamini',1,'Madhukamini'],['Bat Mogra',1,'Bat Mogra'],['Vermi Compost',1,'Vermi compost 1 kg']]},
{c:'k',n:'Fertiliser Kit',t:'Monthly feeding for your plants',i:[['Vermi Compost',1,'Vermi compost 1 kg'],['NPK',1,'NPK 250 g'],['Neem Khali',1,'Neem khali 500 g']]},
{c:'k',n:'Plant Protection Kit',t:'Pest and fungus care',i:[['Bug Remover',1,'Bug remover spray'],['Neem Khali',1,'Neem khali 500 g'],['Fungicide',1,'Fungicide 25 g'],['Jeevan',1,'Jeevan 50 ml']]},
{c:'k',n:'Gardening Kit',t:'Soil, feed and boost for pots',i:[['Cocopeat',1,'Cocopeat 1 kg'],['Vermi Compost',1,'Vermi compost 1 kg'],['NPK',1,'NPK 250 g'],['DAP',1,'DAP 10 g']]}];
const CT={all:'All plans',i:'Indoor plants',o:'Outdoor plants',k:'Care and gardening kits'},$c=s=>document.querySelector(s);
const pr=p=>{const L=PR.filter(x=>x.n.startsWith(p));return L.length?Math.min(...L.map(x=>x.p)):0};
CP.forEach(p=>{p.w=p.i.reduce((a,x)=>a+pr(x[0])*x[1],0)});
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');let cur='all';
$c('#cb_t').innerHTML=Object.keys(CT).map(k=>'<button class="tab'+(k=='all'?' on':'')+'" data-c="'+k+'">'+CT[k]+'</button>').join('');
function rend(){$c('#cb_g').innerHTML=CP.map((p,x)=>[p,x]).filter(([p])=>cur=='all'||p.c==cur).map(([p,x])=>'<div class="cbc'+(p.pm?' pm':'')+'">'+(p.pm?'<span class="bd">POPULAR</span>':'')+'<h3>'+esc(p.n)+'</h3><div class="tg">'+esc(p.t)+'</div><b style="font-size:.74rem;letter-spacing:1px;color:var(--gold)">EXAMPLE BOX</b><ul>'+p.i.map(i=>'<li>'+esc(i[2])+'</li>').join('')+'</ul><div class="pz">'+money(p.w*(1-DISC[1]))+'<small> / month</small></div><div class="wv">Value at shop prices: '+money(p.w)+'. Contents vary by month.</div><button class="btn dk" data-cp="'+x+'" type="button" style="justify-content:center">Choose this plan</button></div>').join('')}
rend();
$c('#cb_p').innerHTML='<option value="">Choose a plan *</option>'+CP.map((p,x)=>'<option value="'+x+'">'+esc(p.n)+' ('+money(p.w*(1-DISC[1]))+' / month)</option>').join('');
const mo=[],d=new Date();for(let k=1;k<=4;k++){const m=new Date(d.getFullYear(),d.getMonth()+k,1);mo.push(m.toLocaleString('en-IN',{month:'long',year:'numeric'}))}
$c('#cb_m').innerHTML='<option value="">Start month: first available</option>'+mo.map(m=>'<option>'+m+'</option>').join('');
document.addEventListener('click',e=>{const t=e.target.closest('#cb_t .tab');if(t){cur=t.dataset.c;document.querySelectorAll('#cb_t .tab').forEach(b=>b.classList.toggle('on',b==t));rend()}
const b=e.target.closest('[data-cp]');if(b){$c('#cb_p').value=b.dataset.cp;$c('#cb_reg').scrollIntoView({behavior:'smooth'})}});
$c('#cb_f').addEventListener('submit',e=>{e.preventDefault();const v=i=>$c('#'+i).value.trim(),er=$c('#cb_e'),ph=v('cb_ph').replace(/\D/g,''),f=m=>{er.textContent=m;er.style.display='block'};
if(v('cb_p')==='')return f('Please choose a plan.');if(!v('cb_n'))return f('Please enter your name.');if(ph.length!=10)return f('Please enter a 10-digit mobile number.');if(!v('cb_a')||!v('cb_c')||!/^\d{6}$/.test(v('cb_pin')))return f('Please enter your address, city and a 6-digit pincode.');if(!$c('#cb_ok').checked)return f('Please tick the box to confirm this is an enquiry.');er.style.display='none';
const p=CP[+v('cb_p')],n=+v('cb_d'),pm=p.w*(1-DISC[n]);
window.open(WA('Hello Harishankar Shah Nursery, I want to join the Plant Subscription Club.\nPLAN: '+p.n+' (example box value '+money(p.w)+' per month at shop prices)\nDURATION: '+(n==1?'Month by month':n+' months')+(DISC[n]?' ('+DISC[n]+'% off)':'')+'\nESTIMATED: '+money(pm)+' per month\nSTART: '+(v('cb_m')||'First available')+'\n\nNAME: '+v('cb_n')+'\nMOBILE: '+ph+'\nADDRESS: '+v('cb_a')+', '+v('cb_c')+' - '+v('cb_pin')+(v('cb_x')?'\nNOTES: '+v('cb_x'):'')+'\n\nPlease confirm plan, delivery charge and payment method.'),'_blank')});
})();
