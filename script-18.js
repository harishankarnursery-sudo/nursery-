(function(){
var $=function(q,r){return(r||document).querySelector(q)},$$=function(q,r){return[].slice.call((r||document).querySelectorAll(q))};
var C=window.HS_CHECKOUT;
function E(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){return '\u20B9'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})}
function API(){return window.HS_ORDER_API||''}
function PRR(){return typeof PR!=='undefined'?PR:null}
function lines(){return $$('#cl .ci2').map(function(r){var nm=$('b',r).textContent,q=+($('.qt span',r)||{}).textContent||1,sm=$('small',r).textContent,u=+(sm.replace(/\D/g,'')||0),A=PRR(),p=A&&A.find(function(x){return x.n===nm});
 return{name:nm,qty:q,unit:u,amount:u*q,from:/From/i.test(sm),cat:p?p.c:''}})}
function calc(){var L=lines(),sub=0,tax=0;L.forEach(function(x){sub+=x.amount;tax+=x.amount*((C.tax||{})[x.cat]||0)/100});tax=Math.round(tax*100)/100;
 var del=(!sub||sub>=C.freeAbove)?0:C.delivery;return{L:L,sub:sub,tax:tax,del:del,fin:Math.round((sub+tax+del)*100)/100}}
function paint(){var c=calc();$('#cks').innerHTML='<b>Order summary</b><table class="hs-t"><tr><th>Product</th><th class="n">Qty</th><th class="r">Price</th><th class="r">Amount</th></tr>'
 +c.L.map(function(x){return'<tr><td>'+E(x.name)+'</td><td class="n">'+x.qty+'</td><td class="r">'+(x.from?'from ':'')+inr(x.unit)+'</td><td class="r">'+inr(x.amount)+'</td></tr>'}).join('')+'</table>'
 +'<div class="hs-tot"><div><span>Subtotal</span><span>'+inr(c.sub)+'</span></div><div><span>Delivery charges</span><span>'+(c.del?inr(c.del):'Free')+'</span></div><div><span>Applicable taxes (GST)</span><span>'+inr(c.tax)+'</span></div><div class="g"><span>Final payable amount</span><span>'+inr(c.fin)+'</span></div></div>'
 +(c.L.some(function(x){return x.from})?'<p class="hs-note">Some items show starting prices. We confirm the final rate before you pay.</p>':'')+(c.del?'<p class="hs-note">Free delivery on orders of '+inr(C.freeAbove)+' or more.</p>':'')}
var _o=window.ckOpen;if(typeof _o==='function')window.ckOpen=function(){var r=_o.apply(this,arguments);paint();return r};
function ref(){var d=new Date(),y=d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2),a=new Uint32Array(1);crypto.getRandomValues(a);return'HSN-'+y+'-'+a[0].toString(36).toUpperCase().slice(0,5).padStart(5,'0')}
function clear(){$$('#ckf .bad').forEach(function(i){i.classList.remove('bad')})}
function check(){var v={n:$('#ck_n').value.trim(),p:$('#ck_p').value.replace(/\D/g,''),e:$('#ck_e').value.trim(),a1:$('#ck_a1').value.trim(),b:$('#ck_b').value.trim(),a2:$('#ck_a2').value.trim(),c:$('#ck_c').value.trim(),s:$('#ck_s').value,pin:$('#ck_pin').value.trim()},m=[];
 function bad(id,t){m.push([id,t])}
 if(!/^[A-Za-z\u0900-\u097F][A-Za-z\u0900-\u097F .'-]{2,79}$/.test(v.n))bad('ck_n','Please enter your full name.');
 if(!/^[6-9]\d{9}$/.test(v.p))bad('ck_p','Please enter a valid 10-digit mobile number.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.e))bad('ck_e','Please enter a valid email address.');
 if(!v.a1)bad('ck_a1','Please enter your house or flat number.');if(!v.b)bad('ck_b','Please enter your building name.');if(!v.a2)bad('ck_a2','Please enter your street and area.');
 if(!/^[A-Za-z\u0900-\u097F .'-]{2,}$/.test(v.c))bad('ck_c','Please enter your city.');if(!v.s)bad('ck_s','Please select your state.');
 if(!/^[1-9]\d{5}$/.test(v.pin))bad('ck_pin','Please enter a valid 6-digit PIN code.');
 if(!$('input[name=pm]:checked'))bad('ck_er','Please choose a payment option.');
 if(!lines().length)bad('ck_er','Your cart is empty.');
 return{v:v,m:m}}
var busy=0;
function place(){if(busy)return;var er=$('#ck_er');er.style.display='none';clear();var r=check();
 if(r.m.length){r.m.forEach(function(x){var el=$('#'+x[0]);el&&el.classList.add('bad')});er.textContent=r.m[0][1]+(r.m.length>1?' ('+(r.m.length-1)+' more to fix)':'');er.style.display='block';var f=$('#'+r.m[0][0]);if(f&&f.focus)f.focus();return}
 var v=r.v,c=calc(),pm=$('input[name=pm]:checked').value,hp=$('#ckf [name=website]');
 var d={action:'order',name:v.n,phone:v.p,email:v.e,house:v.a1,building:v.b,street:v.a2,landmark:$('#ck_l').value.trim(),city:v.c,state:v.s,pin:v.pin,address:[v.a1,v.b,v.a2,$('#ck_l').value.trim(),v.c,v.s,v.pin].filter(Boolean).join(', '),
  delivery:$('#ck_d').value,slot:$('#ck_t').value,instructions:$('#ck_x').value.trim(),payment:pm,
  items:c.L.map(function(x){return{name:x.name,qty:x.qty,unitPrice:x.unit,amount:x.amount,priceType:x.from?'starting':'fixed'}}),subtotal:c.sub,deliveryCharge:c.del,tax:c.tax,total:c.fin,hp:hp?hp.value:''};
 try{localStorage.setItem('hsn_cust',JSON.stringify({n:v.n,p:v.p,em:v.e,a1:v.a1,a2:v.a2,c:v.c,pin:v.pin}))}catch(x){}
 var snap={d:d,L:c.L};
 if(!API()){var id=ref();window.open('https://wa.me/917870973192?text='+encodeURIComponent(msg(id,d,c)),'_blank');return done(id,snap,{saved:false})}
 var sb=$('#ckf button[type=submit]'),old=sb.textContent;busy=1;sb.disabled=true;sb.textContent='Placing your order\u2026';var ac=new AbortController(),to=setTimeout(function(){ac.abort()},25000);
 fetch(API(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),signal:ac.signal}).then(function(x){return x.json()}).then(function(j){clearTimeout(to);busy=0;sb.disabled=false;sb.textContent=old;
  if(j&&j.ok&&j.orderNo){try{localStorage.setItem('hs_lastorder',JSON.stringify({no:j.orderNo,l4:v.p.slice(-4)}))}catch(x){}done(j.orderNo,snap,{saved:true,emailed:!!j.emailed})}
  else{er.textContent=(j&&j.error)||'We could not place the order. Please check your details and try again.';er.style.display='block'}})
 .catch(function(){clearTimeout(to);busy=0;sb.disabled=false;sb.textContent=old;er.textContent='We could not reach our order system. Your order was not placed. Please try again, or send it on WhatsApp.';er.style.display='block';
  if(!$('#hs-wab')){var w=document.createElement('button');w.type='button';w.id='hs-wab';w.className='btn wa';w.style.marginTop='8px';w.textContent='\uD83D\uDCAC Send on WhatsApp instead';w.onclick=function(){var id=ref();window.open('https://wa.me/917870973192?text='+encodeURIComponent(msg(id,d,c)),'_blank')};er.after(w)}})}
function msg(id,d,c){return'Hello Harishankar Shah Nursery, new order '+id+':\n'+c.L.map(function(x){return x.qty+' x '+x.name+' = '+inr(x.amount)}).join('\n')+'\nSubtotal: '+inr(c.sub)+'\nDelivery: '+(c.del?inr(c.del):'Free')+'\nTax: '+inr(c.tax)+'\nFINAL PAYABLE: '+inr(c.fin)+'\n\nNAME: '+d.name+'\nMOBILE: '+d.phone+'\nEMAIL: '+d.email+'\nADDRESS: '+d.address+'\nDELIVERY: '+d.delivery+', '+d.slot+'\nPAYMENT: '+d.payment+(d.instructions?'\nNOTE: '+d.instructions:'')+'\n\nPlease confirm the final rate and availability.'}
function done(id,s,o){var d=s.d,upi=d.payment==='UPI',ps=upi?'Awaiting UPI payment':'Pay on delivery',ok=$('#lx-ok');
 if(!ok){ok=document.createElement('div');ok.id='lx-ok';document.body.appendChild(ok)}ok.setAttribute('role','dialog');ok.setAttribute('aria-modal','true');
 var pay=upi?(C.upiId?'<a class="btn gold" style="margin:8px 0" href="upi://pay?pa='+encodeURIComponent(C.upiId)+'&pn='+encodeURIComponent(C.upiName||'')+'&am='+d.total.toFixed(2)+'&cu=INR&tn='+encodeURIComponent(id)+'">Pay '+inr(d.total)+' with UPI</a><p class="hs-note">Use the order number as the payment note. We update the status once the payment reaches us.</p>':'<p>We will send you the UPI payment details on WhatsApp shortly.</p>'):'<p>Please keep <b>'+inr(d.total)+'</b> ready when your order arrives.</p>';
 var note=o.saved?(o.emailed?'A confirmation email has been sent to <b>'+E(d.email)+'</b>.':'We could not send the confirmation email, but your order is saved. We will contact you on <b>'+E(d.phone)+'</b>.'):'<b>Almost done:</b> your order was opened in WhatsApp. Please press Send there to complete it.';
 ok.innerHTML='<div><h3>'+(o.saved?'\u2705 Order confirmed':'\u2705 Order ready')+'</h3><p>Order number</p><div class="no">'+E(id)+'</div><p>Payment status: <span class="hs-st">'+ps+'</span></p><div class="ls">'+s.L.map(function(x){return E(x.name)+' \u00D7 '+x.qty+' = '+inr(x.amount)}).join('<br>')+'<br>Delivery: '+(d.deliveryCharge?inr(d.deliveryCharge):'Free')+' · Taxes: '+inr(d.tax)+'<br><b>Final payable '+inr(d.total)+'</b></div><p>Delivering to: '+E(d.address)+'</p>'+pay+'<p>'+note+'</p><button class="btn dk" id="hs_c" type="button">Continue shopping</button></div>';
 ok.classList.add('on');$('#hs_c').onclick=function(){ok.classList.remove('on')};var cx=$('#cx');cx&&cx.click();var x=$('#ckm .cl');x&&x.click()}
/* PIN note: Mumbai PINs are confirmed by us; others are asked on WhatsApp (does not block the order) */
(function(){var p=document.getElementById('ck_pin');if(!p)return;var n=document.createElement('div');n.id='ck_pn';n.className='hs-note';n.style.display='none';p.insertAdjacentElement('afterend',n);
p.addEventListener('input',function(){var v=p.value.trim();if(!/^[1-9]\d{5}$/.test(v)){n.style.display='none';return}
var mum=/^4000\d\d$|^40010[0-4]$/.test(v);n.textContent=mum?'Mumbai PIN: we confirm delivery slot and charge on WhatsApp.':'This PIN is outside Mumbai. You can still order; we will confirm availability and the delivery charge on WhatsApp.';n.style.display='block'})})();
document.addEventListener('submit',function(e){if(e.target.id!=='ckf')return;e.preventDefault();e.stopPropagation();place()},true);
})()
