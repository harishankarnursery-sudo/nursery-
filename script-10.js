(function(){
/* ============ SMART DELIVERY CONFIG (owner edits only this block) ============
 Nothing here is invented. Every empty value means "not set": the website then
 says our team confirms it on WhatsApp.
 zones: one entry per PIN code you serve (or do not serve):
   {pin:'400101', area:'Kandivali East', available:true,
    charge:null,        // number in rupees, 0 = free, null = not set
    freeAbove:null,     // order value in rupees above which delivery is free, or null
    slots:[],           // e.g. ['9 AM to 12 PM','12 PM to 4 PM'] ; [] = not set
    note:''}            // optional short note shown to customer
   For a PIN you do NOT serve use available:false.
 defaultSlots: slots used for a PIN when its own slots are empty ([] = not set).
 orders: your order status records, keyed by order number:
   'HS1001':{mobileLast4:'1234', steps:[ {s:'Order received', t:'19 Dec 2026, 10:30 AM'}, {s:'Confirmed'} ], current:'Confirmed', note:''}
   steps = the real updates you have made so far, in order. current = latest status text. */
var DV={
 mumbaiPinMin:400001, mumbaiPinMax:400104,
 zones:[],
 defaultSlots:[],
 orders:{}
};
var FLOW=['Order received','Confirmed','Packed','Out for delivery','Delivered'];
/* ================================================================== */
function $(i){return document.getElementById(i)}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function wa(m){return 'https://wa.me/917870973192?text='+encodeURIComponent(m)}
function inr(n){return '\u20B9'+Number(n).toLocaleString('en-IN')}
function zone(pin){for(var i=0;i<DV.zones.length;i++)if(DV.zones[i].pin===pin)return DV.zones[i];return null}
function inMumbai(pin){var n=+pin;return n>=DV.mumbaiPinMin&&n<=DV.mumbaiPinMax}
function slotsFor(z){return (z&&z.slots&&z.slots.length)?z.slots:(DV.defaultSlots||[])}
function fillSlots(z){
 var sl=slotsFor(z),h='<option value="">'+(sl.length?'Any slot':'Our team will confirm the time')+'</option>';
 sl.forEach(function(x){h+='<option>'+esc(x)+'</option>'});$('dv_s').innerHTML=h}
function show(el,cls,html){el.className='dv-res on '+cls;el.innerHTML=html}
function chk(pin){
 var r=$('dv_res'),e=$('dv_pe');e.style.display='none';
 if(!/^\d{6}$/.test(pin)){r.className='dv-res';e.textContent='Please enter a 6-digit PIN code.';e.style.display='block';return}
 $('dv_rp').value=pin;var z=zone(pin);fillSlots(z);
 if(z&&z.available===false){
  show(r,'no','<b class="h">\u274C We do not deliver to '+esc(pin)+(z.area?' ('+esc(z.area)+')':'')+'</b>'+(z.note?esc(z.note)+'<br>':'')+'You can still ask us on WhatsApp.<br><a class="btn wa" style="margin-top:10px" href="'+wa('Hello, do you deliver to PIN code '+pin+'?')+'" target="_blank" rel="noopener">\uD83D\uDCAC Ask on WhatsApp</a>');return}
 if(z&&z.available===true){
  var ch=(typeof z.charge==='number')?(z.charge===0?'Free delivery':inr(z.charge)):'Not set. Our team confirms it on WhatsApp',
      fa=(typeof z.freeAbove==='number')?'<br>Free delivery on orders above '+inr(z.freeAbove):'',
      sl=slotsFor(z),
      sh=sl.length?'<div class="dv-chips">'+sl.map(function(x){return '<i>'+esc(x)+'</i>'}).join('')+'</div>':'Not set. Our team confirms the time on WhatsApp';
  show(r,'ok','<b class="h">\u2705 We deliver to '+esc(pin)+(z.area?' ('+esc(z.area)+')':'')+'</b><div class="dv-kv"><span>Delivery charge</span><div>'+ch+fa+'</div><span>Slots</span><div>'+sh+'</div></div>'+(z.note?'<p class="dv-note">'+esc(z.note)+'</p>':'')+'<a class="btn dk" style="margin-top:12px" href="#dv_rq" onclick="document.getElementById(\'dv_rq\').scrollIntoView({behavior:\'smooth\'});return false">Request delivery</a>');return}
 if(inMumbai(pin)){
  show(r,'tbc','<b class="h">\uD83D\uDD50 '+esc(pin)+' is a Mumbai PIN code. Our team will confirm</b>We serve Mumbai, but we have not listed this exact PIN yet, so we do not show a charge or slots for it. Send a request and we confirm availability, charge and time on WhatsApp.<br><a class="btn dk" style="margin-top:12px" href="#dv_rq" onclick="document.getElementById(\'dv_rq\').scrollIntoView({behavior:\'smooth\'});return false">Request delivery</a>');return}
 show(r,'tbc','<b class="h">\uD83D\uDCCD '+esc(pin)+' is outside the Mumbai PIN range</b>We have not listed this PIN. Navi Mumbai and Thane are handled case by case, so please ask us.<br><a class="btn wa" style="margin-top:10px" href="'+wa('Hello, can you deliver to PIN code '+pin+'?')+'" target="_blank" rel="noopener">\uD83D\uDCAC Ask on WhatsApp</a>')}
$('dv_cf').addEventListener('submit',function(e){e.preventDefault();chk($('dv_pin').value.trim())});
$('dv_pin').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'')});
$('dv_ph').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'')});
$('dv_rp').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'');if(this.value.length===6)fillSlots(zone(this.value))});
$('dv_om').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'')});
fillSlots(null);
var t=new Date();$('dv_d').min=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');

$('dv_tf').addEventListener('submit',function(e){
 e.preventDefault();var id=$('dv_oid').value.trim(),m=$('dv_om').value.trim(),er=$('dv_te'),r=$('dv_tr');er.style.display='none';r.className='dv-res';
 if(!id||!/^\d{4}$/.test(m)){er.textContent='Enter your order number and the last 4 digits of your mobile.';er.style.display='block';return}
 var key=null;Object.keys(DV.orders).forEach(function(k){if(k.toLowerCase()===id.toLowerCase())key=k});
 var o=key?DV.orders[key]:null;
 if(!o||o.mobileLast4!==m){
  show(r,'tbc','<b class="h">No status found</b>We could not find a status for these details. Our team may not have updated it yet. Please check the order number or ask us directly.<br><a class="btn wa" style="margin-top:10px" href="'+wa('Hello, I want the status of my order '+id+'.')+'" target="_blank" rel="noopener">\uD83D\uDCAC Ask on WhatsApp</a>');return}
 var st=o.steps||[],cur=o.current||(st.length?st[st.length-1].s:'');
 var h='<b class="h">Order '+esc(key)+': '+esc(cur||'Status not set')+'</b><ul class="dv-tl">'+st.map(function(x,i){return '<li class="'+(i===st.length-1?'c':'d')+'">'+esc(x.s)+(x.t?'<small>'+esc(x.t)+'</small>':'')+'</li>'}).join('')+'</ul>'+(o.note?'<p class="dv-note">'+esc(o.note)+'</p>':'');
 show(r,'ok',h)});

$('dv_rf').addEventListener('submit',function(e){
 e.preventDefault();var er=$('dv_re');er.style.display='none';
 var n=$('dv_n').value.trim(),p=$('dv_ph').value.trim(),a=$('dv_a').value.trim(),pin=$('dv_rp').value.trim(),it=$('dv_i').value.trim(),
     d=$('dv_d').value,sl=$('dv_s').value;
 function f(m){er.textContent=m;er.style.display='block'}
 if(!n||!a||!it)return f('Please fill your name, address and what you want delivered.');
 if(!/^\d{10}$/.test(p))return f('Please enter a 10-digit mobile number.');
 if(!/^\d{6}$/.test(pin))return f('Please enter a 6-digit PIN code.');
 var z=zone(pin);if(z&&z.available===false)return f('We do not deliver to this PIN code. Please ask us on WhatsApp.');
 if(!$('dv_ok').checked)return f('Please tick the box to confirm this is a request.');
 var dt=d?new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'Not chosen';
 var msg='\uD83D\uDE9A *DELIVERY REQUEST*\nNAME: '+n+'\nMOBILE: '+p+'\nADDRESS: '+a+' - '+pin+'\nITEMS: '+it+'\nPREFERRED DATE: '+dt+'\nPREFERRED SLOT: '+(sl||'Not chosen')+'\n\nPlease confirm availability, delivery charge and time.';
 window.open(wa(msg),'_blank','noopener')});
})();
