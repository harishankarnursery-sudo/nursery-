(function(){
var $=function(q,r){return(r||document).querySelector(q)},$$=function(q,r){return[].slice.call((r||document).querySelectorAll(q))};
function API(){return window.HS_ORDER_API||''}
function E(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){return '\u20B9'+Number(n).toLocaleString('en-IN')}
function PRR(){return typeof PR!=='undefined'?PR:null}
/* ---- real prices, sizes and stock from catalog.json (written by the admin dashboard) ---- */
function applyCat(list){var A=PRR();if(!A)return;list.forEach(function(c){var p=A.find(function(x){return x.n.toLowerCase()===String(c.name||'').toLowerCase()&&!x.hidden});if(!p)return;
 if(typeof c.price==='number'&&c.price>0){p.p=c.price;p.exact=c.fixed===true}
 p.stock=typeof c.stock==='number'?c.stock:undefined;
 if(c.sizes&&c.sizes.length&&!p.vars){p.vars=c.sizes.filter(function(z){return z.label&&+z.price>0}).map(function(z){var v={k:A.length,n:p.n+' ('+z.label+')',d:p.d,p:+z.price,c:p.c,i:p.i,stock:typeof z.stock==='number'?z.stock:undefined,hidden:1,exact:1,label:z.label};A.push(v);return v})}});
 var st=$('#lx-hid')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'lx-hid'}));st.textContent=A.filter(function(p){return p.hidden}).map(function(p){return '.sp[data-pd="'+p.k+'"]{display:none!important}'}).join('');
 $$('#sg .sp').forEach(function(c){delete c.dataset.lx2});var q=$('#sq');q&&q.dispatchEvent(new Event('input',{bubbles:true}))}
window.hsApplyCatalog=applyCat;
fetch('catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():[]}).then(function(j){applyCat(Array.isArray(j)?j:(j.products||[]))}).catch(function(){});
/* ---- product cards: availability, sizes, exact prices ---- */
function dec(){var A=PRR();if(!A)return;$$('#sg .sp:not([data-lx2])').forEach(function(c){c.dataset.lx2=1;var p=A[+c.dataset.pd],pr=$('.pr2',c);if(!p||!pr)return;$$('.lx-av,.lx-sz',c).forEach(function(x){x.remove()});
 var av=document.createElement('div');pr.after(av);
 function paint(v){$('.pr2',c).innerHTML=(v.exact?'':'<small>From</small> ')+inr(v.p);var s=v.stock,t,k='';if(s===0){t='Out of stock';k='o'}else if(typeof s==='number'){t=s<=5?'Only '+s+' left':'In stock';k=s<=5?'l':'i'}else t='Availability confirmed after you order';
  av.textContent=t;av.className='lx-av '+k;[$('.ad',c),$('.by',c)].forEach(function(b){if(b){b.disabled=s===0;b.style.opacity=s===0?.45:''}});var a=$('.ad',c),b=$('.by',c);if(a)a.dataset.add=v.k;if(b)b.dataset.buy=v.k}
 if(p.vars&&p.vars.length){var sel=document.createElement('select');sel.className='lx-sz';sel.setAttribute('aria-label','Select size for '+p.n);sel.innerHTML=p.vars.map(function(v,i){return '<option value="'+i+'">'+E(v.label)+' \u00B7 '+inr(v.p)+'</option>'}).join('');pr.before(sel);sel.onchange=function(){paint(p.vars[+sel.value])};paint(p.vars[0])}else paint(p)})}
var sg=$('#sg');if(sg){new MutationObserver(dec).observe(sg,{childList:true});dec()}
/* ---- cart: remove, continue shopping, stock limits ---- */
function cl(){$$('#cl .ci2:not([data-lx])').forEach(function(r){r.dataset.lx=1;var b=$('b',r),A=PRR(),pp=A&&A.find(function(x){return x.n===b.textContent});if(pp&&pp.exact)$('small',r).textContent=inr(pp.p);
 var m=$('[data-qt^="-"]',r);if(!m)return;var k=m.dataset.qt.slice(1),d=document.createElement('button');d.type='button';d.className='lx-rm';d.textContent='Remove';d.setAttribute('aria-label','Remove '+b.textContent+' from cart');
 d.onclick=function(){var q=+($('.qt span',r)||{}).textContent||1;for(var i=0;i<q;i++){var x=$('#cl [data-qt="-'+k+'"]');x&&x.click()}};$('.qt',r).after(d)})}
var cle=$('#cl');if(cle){new MutationObserver(cl).observe(cle,{childList:true});cl()}
var df=$('#dr .df');if(df&&!$('#lx-cs')){var cs=document.createElement('button');cs.type='button';cs.className='btn dk';cs.id='lx-cs';cs.textContent='\u2190 Continue shopping';cs.onclick=function(){var x=$('#dr .dh button');x&&x.click()};df.insertBefore(cs,$('#po'));
 var pt=$('p',df);if(pt&&pt.firstChild&&/Estimated total/.test(pt.firstChild.nodeValue))pt.firstChild.nodeValue='Subtotal ';var sm=$('small',df);if(sm&&API())sm.textContent='Delivery charge (by PIN code) and final rates for starting-price items are confirmed by us before you pay.'}
document.addEventListener('click',function(e){var t=e.target.closest('[data-add],[data-qt^="+"],[data-buy]');if(!t)return;var A=PRR();if(!A)return;var k=t.dataset.add||t.dataset.buy||t.dataset.qt.slice(1),p=A[+k];if(!p||typeof p.stock!=='number')return;
 var line=$$('#cl .ci2').find(function(r){var m=$('[data-qt^="-"]',r);return m&&m.dataset.qt.slice(1)===String(k)}),q=line?+$('.qt span',line).textContent:0;
 if(q>=p.stock){e.stopPropagation();e.preventDefault();alert(p.stock===0?'Sorry, this item is out of stock.':'Only '+p.stock+' available in stock.')}},true);
/* ---- Buy Now: straight to on-site checkout ---- */
document.addEventListener('click',function(e){var t=e.target.closest('[data-buy]');if(!t||!API())return;e.stopPropagation();e.preventDefault();var b=document.createElement('button');b.dataset.add=t.dataset.buy;b.hidden=true;document.body.appendChild(b);b.click();b.remove();var po=$('#po');po&&po.click()},true);
/* ---- place order on the website ---- */
if(API()){var f=$('#ckf');if(f){var sb=$('button[type=submit]',f);if(sb)sb.textContent='\u2705 Place Order';sb&&sb.insertAdjacentHTML('beforebegin','<p class="lx-n">Placing an order sends your request to our team. You pay only after we confirm the final rate, size and delivery charge.</p><input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">')}}
var busy=0;
document.addEventListener('submit',function(e){if(e.target.id!=='ckf'||!API()||window.__hsWA)return;e.preventDefault();e.stopPropagation();place()},true);
function place(){if(busy)return;var er=$('#ck_er');function bad(m){er.textContent=m;er.style.display='block'}er.style.display='none';
 var n=$('#ck_n').value.trim(),ph=$('#ck_p').value.replace(/\D/g,''),em=$('#ck_e').value.trim(),a1=$('#ck_a1').value.trim(),a2=$('#ck_a2').value.trim(),c=$('#ck_c').value.trim(),pin=$('#ck_pin').value.trim();
 if(n.length<2)return bad('Please enter your full name.');if(ph.length!==10)return bad('Please enter a 10-digit mobile number.');if(em&&!/^\S+@\S+\.\S+$/.test(em))return bad('Please check your email address.');if(!a1||!a2)return bad('Please enter your full address.');if(!/^\d{6}$/.test(pin))return bad('Please enter a 6-digit PIN code.');
 var items=$$('#cl .ci2').map(function(r){return{name:$('b',r).textContent,qty:+$('.qt span',r).textContent||1,unitPrice:+($('small',r).textContent.replace(/\D/g,'')||0),priceType:/From/i.test($('small',r).textContent)?'starting':'fixed'}});
 if(!items.length)return bad('Your cart is empty.');var total=items.reduce(function(a,x){return a+x.qty*x.unitPrice},0),pm=$('input[name=pm]:checked',$('#ckf')),hp=$('#ckf [name=website]');
 var data={action:'order',name:n,phone:ph,email:em,address:a1+', '+a2,city:c,pin:pin,delivery:$('#ck_d').value,slot:$('#ck_t').value,payment:pm?pm.value:'',note:$('#ck_x').value.trim(),items:items,total:total,hp:hp?hp.value:''};
 try{localStorage.setItem('hsn_cust',JSON.stringify({n:n,p:ph,em:em,a1:a1,a2:a2,c:c,pin:pin}))}catch(x){}
 var sb=$('#ckf button[type=submit]'),old=sb.textContent;busy=1;sb.disabled=true;sb.textContent='Placing your order\u2026';var ac=new AbortController(),to=setTimeout(function(){ac.abort()},25000);
 fetch(API(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data),signal:ac.signal}).then(function(r){return r.json()}).then(function(j){clearTimeout(to);busy=0;sb.disabled=false;sb.textContent=old;
  if(j&&j.ok&&j.orderNo){try{localStorage.setItem('hs_lastorder',JSON.stringify({no:j.orderNo,l4:ph.slice(-4)}))}catch(x){}var cx=$('#cx');cx&&cx.click();var x=$('#ckm .cl');x&&x.click();done(j.orderNo,data)}
  else bad((j&&j.error)||'We could not place the order. Please check your details and try again.')}).catch(function(){clearTimeout(to);busy=0;sb.disabled=false;sb.textContent=old;
  bad('We could not reach our order system. Please try again in a moment, or send this order on WhatsApp.');if(!$('#lx-wab')){var w=document.createElement('button');w.type='button';w.id='lx-wab';w.className='btn wa';w.style.marginTop='8px';w.textContent='\uD83D\uDCAC Send on WhatsApp instead';w.onclick=function(){window.__hsWA=1;$('#ckf').requestSubmit?$('#ckf').requestSubmit():$('#ckf').dispatchEvent(new Event('submit',{cancelable:true}));window.__hsWA=0};er.after(w)}})}
var ok=document.createElement('div');ok.id='lx-ok';ok.setAttribute('role','dialog');ok.setAttribute('aria-modal','true');ok.setAttribute('aria-label','Order placed');document.body.appendChild(ok);
function done(no,d){ok.innerHTML='<div><h3>\u2705 Order placed</h3><div class="no">'+E(no)+'</div><p>Please save this order number.</p><div class="ls">'+d.items.map(function(x){return E(x.name)+' \u00D7 '+x.qty}).join('<br>')+'<br><b>Subtotal '+inr(d.total)+'</b></div><p>Our team will call or message you on <b>'+E(d.phone)+'</b> to confirm the final rate, size, availability and delivery charge. You pay only after confirmation ('+E(d.payment)+').</p><button class="btn gold" id="ok_t" type="button">\uD83D\uDE9A Track this order</button> <button class="btn dk" id="ok_c" type="button">Continue shopping</button></div>';ok.classList.add('on');$('#ok_c').focus();
 $('#ok_c').onclick=function(){ok.classList.remove('on')};$('#ok_t').onclick=function(){ok.classList.remove('on');var a=$('.mn a[href="#delivery"]');a&&a.click();setTimeout(function(){var i=$('#dv_oid'),m=$('#dv_om');if(i)i.value=no;if(m)m.value=d.phone.slice(-4)},300)}}
ok.addEventListener('click',function(e){if(e.target===ok)ok.classList.remove('on')});document.addEventListener('keydown',function(e){if(e.key==='Escape')ok.classList.remove('on')});
/* ---- live order tracking ---- */
var FL=['Order received','Confirmed','Packed','Out for delivery','Delivered'];
document.addEventListener('submit',function(e){if(e.target.id!=='dv_tf'||!API())return;e.preventDefault();e.stopPropagation();var id=$('#dv_oid').value.trim(),m=$('#dv_om').value.trim(),er=$('#dv_te'),r=$('#dv_tr');er.style.display='none';r.className='dv-res';
 if(!id||!/^\d{4}$/.test(m)){er.textContent='Enter your order number and the last 4 digits of your mobile.';er.style.display='block';return}
 r.className='dv-res on tbc';r.textContent='Checking\u2026';
 fetch(API()+(API().indexOf('?')>-1?'&':'?')+'action=track&no='+encodeURIComponent(id)+'&last4='+encodeURIComponent(m)).then(function(x){return x.json()}).then(function(j){
  if(!j||!j.ok){r.className='dv-res on tbc';r.innerHTML='<b class="h">No order found</b>Please check the order number and mobile digits, or ask us directly.<br><a class="btn wa" style="margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/917870973192?text='+encodeURIComponent('Hello, I want the status of order '+id)+'">\uD83D\uDCAC Ask on WhatsApp</a>';return}
  var i=FL.indexOf(j.status),h='<b class="h">Order '+E(j.orderNo)+': '+E(j.status)+'</b>';
  h+=i>-1?'<ul class="dv-tl">'+FL.slice(0,i+1).map(function(s,n){return '<li class="'+(n===i?'c':'d')+'">'+E(s)+(n===0&&j.placed?'<small>'+E(j.placed)+'</small>':'')+'</li>'}).join('')+'</ul>':'';
  if(j.note)h+='<p class="dv-note">'+E(j.note)+'</p>';r.className='dv-res on '+(j.status==='Cancelled'?'no':'ok');r.innerHTML=h}).catch(function(){r.className='dv-res on tbc';r.textContent='Could not check right now. Please try again or ask us on WhatsApp.'})},true);
})()
