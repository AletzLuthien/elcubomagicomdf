;
(()=>{'use strict';const end=Date.parse('2026-12-25T00:00:00-03:00'),start=Date.parse('2026-12-01T00:00:00-03:00');function init(){if(window.ecmProductosNavidad)return;window.ecmProductosNavidad=true;let observer,timer;const selector='a.block-products-set__product-link,a.products-feed__product-link';function update(){if(Date.now()>=end){document.documentElement.classList.remove('ecm-nav-active');observer?.disconnect();clearInterval(timer);return}if(Date.now()<start)return;document.documentElement.classList.add('ecm-nav-active');document.querySelectorAll(selector).forEach(a=>{if(!a.querySelector('img.block-products-set__product-image,img.products-feed__product-image')||a.querySelector('.ecm-nav-frame'))return;const frame=document.createElement('span');frame.className='ecm-nav-frame';frame.setAttribute('aria-hidden','true');const badge=document.createElement('span');badge.className='ecm-nav-badge';const top=document.createElement('span');top.textContent='✦ DESCUENTOS';const bottom=document.createElement('span');bottom.textContent='NAVIDEÑOS';badge.append(top,bottom);frame.append(badge);a.append(frame);a.classList.add('ecm-nav-product')})}update();if(Date.now()>=end)return;observer=new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.classList.contains('ecm-nav-frame'))))update()});observer.observe(document.body,{childList:true,subtree:true});timer=setInterval(update,15000)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();

;
(function(){
'use strict';
const start=Date.parse('2026-12-01T00:00:00-03:00'), end=Date.parse('2026-12-25T00:00:00-03:00');
const id='ecm-ficha-navidad';
const money=s=>{const m=s.match(/\$\s*([\d.]+(?:,\d{2})?)/);return m?Math.round(Number(m[1].replace(/\./g,'').replace(',','.'))*100):NaN;};
const fmt=n=>'$'+(n/100).toLocaleString('es-AR',{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2});
function update(){
 const old=document.getElementById(id), p=document.querySelector('.product-vip__price'), v=p?.querySelector('.product-vip__price-value'), d=v?.querySelector('del');
 const restore=()=>document.querySelectorAll('.ecm-nav-transfer-hidden').forEach(e=>e.classList.remove('ecm-nav-transfer-hidden'));
 const remove=()=>{old?.remove();restore();};
 if(Date.now()<start||Date.now()>=end||!d||!document.querySelector('.product-vip__title'))return remove();
 const clone=v.cloneNode(true);clone.querySelectorAll('del').forEach(e=>e.remove());
 const a=money(d.textContent), b=money(clone.textContent), off=Number(p.querySelector('.product-vip__off-value')?.textContent.trim());
 if(!Number.isFinite(a)||!Number.isFinite(b)||a<=b||b<=0||off!==30||Math.abs((a-b)/a*100-30)>0.1)return remove();
 const installments=document.querySelector('.product-vip__promo-installments-value')?.textContent||'';
 const benefit='30% OFF'+(/3\s+cuotas sin inter[eé]s/i.test(installments)?' + 3 CUOTAS SIN INTERÉS':'');
 const transfer=p.parentElement.querySelector('.product-vip__show-payment-offers-discount[data-discount]');
 const t=money(transfer?.querySelector('.final-price')?.textContent||'');
 const extra=Number(transfer?.dataset.discount); 
 const valid=Number.isFinite(t)&&t>0&&t<b;
 const key=[a,b,benefit,valid?t:'',extra].join('|');
 if(old?.dataset.key===key&&p.nextElementSibling===old){if(valid&&transfer)transfer.classList.add('ecm-nav-transfer-hidden');return;}
 remove();const box=document.createElement('div');box.id=id;box.dataset.key=key;
 [['heading','🎄 OFERTA ESPECIAL DE NAVIDAD'],['saving','¡AHORRÁS '+fmt(a-b)+'!'],['benefit',benefit]].forEach(([c,t])=>{const el=document.createElement('div');el.className='ecm-nav-'+c;el.textContent=t;box.appendChild(el);});
 if(valid){const panel=document.createElement('div');panel.className='ecm-nav-transfer';
 [['heading',Number.isFinite(extra)&&extra>0&&Math.abs((b-t)/b*100-extra)<0.1?'¡'+extra+'% EXTRA POR TRANSFERENCIA!':'¡AHORRÁ MÁS POR TRANSFERENCIA!'],['saving','$'+(t/100).toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2})],['total','AHORRO TOTAL: '+fmt(a-t)],['percent',Number(((a-t)/a*100).toFixed(2)).toLocaleString('es-AR')+'% DE DESCUENTO TOTAL']].forEach(([c,text])=>{const el=document.createElement('div');el.className='ecm-nav-'+c;el.textContent=text;panel.appendChild(el);});box.appendChild(panel);}
 const date=document.createElement('div');date.className='ecm-nav-date';date.textContent='Promoción válida hasta el 24 de diciembre';box.appendChild(date);
 p.insertAdjacentElement('afterend',box);
 if(valid&&transfer)transfer.classList.add('ecm-nav-transfer-hidden');
}
function init(){if(!document.querySelector('.product-vip__title')||Date.now()<start||Date.now()>=end)return;let queued=false;const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;update();});}};update();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});const expiry=setTimeout(()=>{update();},Math.max(0,end-Date.now()));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* V4: move WhatsApp only when its normal position overlaps the purchase button. */
(function(){
 'use strict';
 function init(){
  if(!document.querySelector('#add_to_cart-btn'))return;
  const mobile=window.matchMedia('(max-width:767px)');
  let queued=false, previous=null;
  function update(){
   queued=false;
   const button=document.querySelector('#add_to_cart-btn');
   const bubble=document.querySelector('.chat .chat__bubble--whatsapp');
   const chat=bubble?.closest('.chat');
   if(previous&&previous!==chat){previous.classList.remove('ecm-mobile-chat');previous.style.removeProperty('--ecm-chat-shift');}
   previous=chat;
   if(!chat)return;
   if(!mobile.matches||!button||!button.getClientRects().length){chat.classList.remove('ecm-mobile-chat');chat.style.removeProperty('--ecm-chat-shift');return;}
   chat.classList.add('ecm-mobile-chat');
   const shift=parseFloat(chat.style.getPropertyValue('--ecm-chat-shift'))||0;
   const r=bubble.getBoundingClientRect(), b=button.getBoundingClientRect();
   const top=r.top-shift,bottom=r.bottom-shift;
   const overlap=r.right>b.left&&r.left<b.right&&bottom>b.top-8&&top<b.bottom+8;
   let next=0;
   if(overlap){const up=b.top-bottom-12,down=b.bottom-top+12;next=top+up>=8?up:bottom+down<=window.innerHeight-8?down:up;}
   const value=Math.round(next)+'px';
   if(chat.style.getPropertyValue('--ecm-chat-shift')!==value)chat.style.setProperty('--ecm-chat-shift',value);
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
  schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

;
(()=>{
'use strict';
if(location.pathname!=='/')return;
const key='ecm-newsletter-dismissed', subscribed='ecm-newsletter-subscribed', week=604800000, nextKey="ecm-newsletter-next", day=86400000;
let launcher;
function showLauncher(){if(launcher)return;try{if(localStorage.getItem(subscribed))return;}catch(e){} launcher=document.createElement("button");launcher.id="ecmn-launcher";launcher.type="button";launcher.textContent="✉ Recibí ofertas";launcher.addEventListener("click",()=>init(true));document.body.append(launcher);}
function hideLauncher(){launcher?.remove();launcher=null;};
function init(manual=false){
 if(location.pathname!=='/' || document.getElementById('ecm-newsletter-popup')) return;
 try{if(localStorage.getItem(subscribed))return;if(!manual && Date.now()<Number(localStorage.getItem(nextKey)|| (Number(localStorage.getItem(key)||0)+week))){showLauncher();return;}}catch(e){}
 const form=document.querySelector('#newsletter-form');
 if(!form||!form.querySelector('#newsletter_email')||!form.querySelector('#newsletter-btn'))return;
 hideLauncher();
 const popup=document.createElement('aside'); popup.id='ecm-newsletter-popup'; popup.setAttribute('aria-label','Newsletter de El Cubo Mágico');
 popup.innerHTML='<button type="button" class="ecmn-close" aria-label="Cerrar">×</button><div class="ecmn-head"><div class="ecmn-brand">EL CUBO MÁGICO MDF</div><span class="ecmn-mail" aria-hidden="true">✉</span></div><h2>¡Tu colección merece más!</h2><p>Suscribite y recibí beneficios exclusivos.</p><ul><li>Descuentos y promociones</li><li>Nuevos productos y reposiciones</li></ul><div class="ecmn-form"></div><button type="button" class="ecmn-later">Ahora no, gracias</button>';
 const marker=document.createComment('newsletter original'); form.before(marker);
 const btn=form.querySelector('#newsletter-btn'), email=form.querySelector('#newsletter_email');
 const oldText=btn.innerHTML, oldLabel=btn.getAttribute('data-label'), oldPlaceholder=email.placeholder;
 let observer, timer, pending=false, done=false, closed=false;
 function close(delay=day){if(closed)return;closed=true;form.removeEventListener("submit",markPending,true);btn.removeEventListener("click",markPending,true);observer?.disconnect();clearTimeout(timer);try{if(!done){localStorage.setItem(key,String(Date.now()));localStorage.setItem(nextKey,String(Date.now()+delay));}}catch(e){} if(marker.parentNode)marker.replaceWith(form);btn.innerHTML=oldText;if(oldLabel===null)btn.removeAttribute('data-label');else btn.setAttribute('data-label',oldLabel);email.placeholder=oldPlaceholder;document.body.classList.remove("ecmn-newsletter-open");popup.classList.add("ecmn-out");setTimeout(()=>{popup.remove();if(!done)showLauncher();},220);document.removeEventListener('keydown',escape);}
 function escape(e){if(e.key==='Escape')close();}
 popup.querySelector('.ecmn-close').addEventListener('click',()=>close(day));popup.querySelector('.ecmn-later').addEventListener('click',()=>close(3*day));
 btn.textContent='¡QUIERO SUSCRIBIRME!';btn.setAttribute('data-label','¡QUIERO SUSCRIBIRME!');email.placeholder='Tu correo electrónico';
 const logo=[...document.querySelectorAll('header img, .header img, img[class*="logo"], img[alt*="Cubo" i]')].find(i=>/logo|cubo/i.test([i.className,i.alt,i.src,i.parentElement?.className].join(' ')) && i.naturalWidth>0);
 if(logo){const img=document.createElement('img');img.src=logo.currentSrc||logo.src;img.alt='El Cubo Mágico MDF';popup.querySelector('.ecmn-brand').replaceChildren(img);}
 function success(){if(done||closed)return;done=true;observer.disconnect();try{localStorage.setItem(subscribed,'1');}catch(e){} if(marker.parentNode)marker.replaceWith(form);btn.innerHTML=oldText;if(oldLabel===null)btn.removeAttribute('data-label');else btn.setAttribute('data-label',oldLabel);email.placeholder=oldPlaceholder;popup.innerHTML='<div class="ecmn-thanks" role="status"><span aria-hidden="true">✓</span><h2>¡Gracias por suscribirte!</h2><p>Ya sos parte de nuestra comunidad de coleccionistas.</p><p>Pronto recibirás nuestras novedades y promociones exclusivas.</p><button type="button" class="ecmn-continue">SEGUIR COMPRANDO</button></div>';popup.querySelector('button').addEventListener('click',close);timer=setTimeout(close,5000);}
 observer=new MutationObserver(records=>{if(!pending||done||closed)return;for(const r of records){const nodes=r.type==='characterData'?[r.target]:[...r.addedNodes];for(const n of nodes){const t=(n.textContent||'').trim();if(t.length<400 && /te has subscripto a nuestro newsletter satisfactoriamente|suscripci[oó]n (exitosa|realizada correctamente|confirmada)|te (has )?suscribiste correctamente|te has suscrito correctamente|gracias por suscribirte|suscripto correctamente|suscrito correctamente/i.test(t)){success();return;}}}});
 function markPending(){if(email.value.trim()&&email.checkValidity())pending=true;}
 form.addEventListener('submit',markPending,true);
 btn.addEventListener('click',markPending,true);
 observer.observe(popup,{childList:true,subtree:true,characterData:true});
 popup.querySelector('.ecmn-form').append(form);document.body.append(popup);document.body.classList.add("ecmn-newsletter-open");document.addEventListener('keydown',escape);
}
function start(){setTimeout(()=>init(),8000);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

;
(() => {
  'use strict';
  if (window.__ecmEnvioGratisV1) return;
  window.__ecmEnvioGratisV1 = true;
  const META = 20000000; // centavos: $200.000
  const fmt = n => '$' + (n / 100).toLocaleString('es-AR', {maximumFractionDigits: 2});
  const parse = s => {
    const t = s.trim().replace(/\s/g, '').replace(/^\$/, '');
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{2})?$/.test(t)) return NaN;
    return Math.round(Number(t.replace(/\./g, '').replace(',', '.')) * 100);
  };
  let pending = false;
  function update() {
    const cart = document.querySelector('#cart-sidenav');
    if (!cart) return;
    const title = cart.querySelector('.cart-sidenav__title');
    const row = [...cart.querySelectorAll('.cart-sidenav__item--detail')].find(el => el.querySelector('.cart-sidenav__detail-title')?.textContent.trim().toLowerCase() === 'subtotal');
    const total = parse(row?.querySelector('.cart-sidenav__detail-price')?.textContent || '');
    let panel = cart.querySelector('#ecm-envio-gratis');
    if (!title || !Number.isFinite(total) || total <= 0 || !cart.querySelector('.cart-sidenav__product-title')) { panel?.remove(); return; }
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'ecm-envio-gratis';
      panel.innerHTML = '<div class="ecm-eg-title"><span aria-hidden="true">🚚</span> <span></span></div><div class="ecm-eg-message" aria-live="polite"></div><div class="ecm-eg-track" role="progressbar" aria-label="Progreso para envío gratis" aria-valuemin="0" aria-valuemax="100"><div class="ecm-eg-fill"></div></div><div class="ecm-eg-labels"><span></span><span></span></div>';
      title.insertAdjacentElement('afterend', panel);
    }
    if (panel.dataset.total === String(total)) return;
    panel.dataset.total = String(total);
    const done = total >= META;
    const pct = Math.min(100, total / META * 100);
    panel.classList.toggle('ecm-eg-done', done);
    panel.querySelector('.ecm-eg-title span').textContent = done ? '¡ALCANZASTE EL ENVÍO GRATIS!' : '¡CONSEGUÍ TU ENVÍO GRATIS!';
    const msg = panel.querySelector('.ecm-eg-message');
    msg.replaceChildren();
    if (done) msg.textContent = 'Alcanzaste el monto mínimo. Verificá las opciones de envío.';
    else { const b = document.createElement('strong'); b.textContent = fmt(META-total); msg.append('Te faltan ', b, ' para conseguirlo.'); }
    panel.querySelector('.ecm-eg-fill').style.width = pct + '%';
    panel.querySelector('.ecm-eg-track').setAttribute('aria-valuenow', String(Math.round(pct)));
    panel.querySelector('.ecm-eg-labels span:first-child').textContent = fmt(total);
    panel.querySelector('.ecm-eg-labels span:last-child').textContent = fmt(META);
  }
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; update(); }); }
  function init() {
    new MutationObserver(records => {
      const cart = document.querySelector('#cart-sidenav');
      if (records.some(r => (cart && cart.contains(r.target)) || [...r.addedNodes, ...r.removedNodes].some(n => n.nodeType === 1 && (n.id === 'cart-sidenav' || n.querySelector('#cart-sidenav'))))) schedule();
    }).observe(document.body, {childList:true, subtree:true, characterData:true});
    document.addEventListener('shown', schedule);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();

;
(() => {
'use strict';
if(window.__ecmCompraFacil) return; window.__ecmCompraFacil=true;
function init(){
 const form=document.querySelector('#add_to_cart-form'), native=document.querySelector('#add_to_cart-btn');
 if(!form||!native) return;
 const make=(cls,label)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b;};
 const extra=document.createElement('div');extra.className='ecm-cf-extra';
 const buy=make('ecm-cf-buy','Comprar ahora');
 const note=document.createElement('small');note.textContent='Continuá directamente al proceso de compra.';
 extra.append(buy,note);form.after(extra);
 const benefits=document.createElement('div');benefits.className='ecm-cf-benefits';benefits.innerHTML='<span>✓ Fabricación propia</span><span>✓ Entrega armada</span><span>✓ Envíos a todo el país</span><span>✓ Envío gratis desde $200.000*</span><small>*Consultá las opciones de envío en el carrito.</small>';extra.after(benefits);
 let pending=null, timer, readySince=0, navigating=false;
 const cart=()=>document.querySelector('#cart-sidenav');
 const open=()=>{const c=cart();return !!c&&(c.classList.contains('uk-open')||c.getAttribute('aria-hidden')==='false');};
 function count(product,stock){
   return [...(cart()?.querySelectorAll('.cart-sidenav__product-qty-container')||[])].reduce((sum,row)=>{
     const match=[...row.querySelectorAll('[data-product][data-stk]')].some(e=>e.dataset.product===product&&e.dataset.stk===stock);
     return sum+(match?(Number(row.querySelector('.cart-sidenav__product-qty')?.textContent)||0):0);
   },0);
 }
 function reset(message){pending=null;navigating=false;readySince=0;clearInterval(timer);buy.disabled=false;buy.textContent='Comprar ahora';note.textContent=message||'Continuá directamente al proceso de compra.';}
 function start(){
   if(native.disabled||pending||navigating||open())return;
   const q=form.querySelector('[name=quantity]'), product=form.querySelector('[name=product]')?.value, stock=form.querySelector('[name=stock]')?.value;
   if(q&&(!/^[1-9]\d*$/.test(q.value)||!q.checkValidity())){form.scrollIntoView({block:'center'});q.focus();q.reportValidity();return;}
   if(!product||!stock||!cart()){form.scrollIntoView({block:'center'});native.focus();return;}
   pending={product,stock,target:count(product,stock)+Number(q?.value||1),deadline:Date.now()+15000};
   buy.disabled=true;buy.textContent='Procesando…';
   timer=setInterval(update,100);native.click();
 }
 buy.addEventListener('click',start);
 function update(){
   if(!pending)return;
   if(Date.now()>pending.deadline){reset('Revisá tu carrito antes de volver a intentar.');return;}
   if(navigating)return;
   const checkout=cart()?.querySelector('#start_checkout-btn');
   const confirmed=open()&&count(pending.product,pending.stock)>=pending.target&&!native.disabled&&checkout&&!checkout.disabled&&checkout.getClientRects().length;
   if(!confirmed){readySince=0;return;}
   if(!readySince){readySince=Date.now();return;}
   if(Date.now()-readySince<350)return;
   navigating=true;clearInterval(timer);checkout.click();
 }

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
;
(() => {
  'use strict';
  if (!/^\/checkout(?:\/|$)/.test(location.pathname)) return;
  const fields = {
    contact_email: {autocomplete:'email',inputmode:'email',autocapitalize:'none',spellcheck:'false'},
    shipment_zip_code: {autocomplete:'postal-code',inputmode:'numeric'},
    contact_name: {autocomplete:'given-name'},
    contact_surname: {autocomplete:'family-name'},
    contact_identification_number: {inputmode:'numeric'},
    contact_phone: {autocomplete:'tel',inputmode:'tel'},
    shipment_street_name: {autocomplete:'address-line1'},
    shipment_city: {autocomplete:'address-level2'},
    shipment_state: {autocomplete:'address-level1'}
  };
  function init() {
    const root = document.getElementById('checkout');
    if (!root || root.dataset.ecmCheckout === '1') return;
    root.dataset.ecmCheckout = '1';
    function enhance() {
      for (const [id, attrs] of Object.entries(fields)) {
        const el = root.querySelector('#' + id);
        if (!el || !el.matches('input, select')) continue;
        for (const [key, value] of Object.entries(attrs)) {
          if (el.getAttribute(key) !== value) el.setAttribute(key, value);
        }
      }
    }
    enhance();
    new MutationObserver(enhance).observe(root, {childList:true, subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();

;
(() => {
 'use strict';
 if (location.pathname.replace(/\/$/, '') !== '/checkout' || window.ecmResumenV6) return;
 window.ecmResumenV6 = true;
 const mq = matchMedia('(max-width: 959px)');
 let queued = false;
 function update() {
  queued = false;
  const existing = document.getElementById('ecm-resumen-v6');
  const button = document.getElementById('checkout__side-btn');
  const source = [...document.querySelectorAll('.checkout__detail-container')].find(e => e.parentElement.classList.contains('uk-visible@m'));
  const total = source?.querySelector('.checkout__detail-resume-price--bigger');
  if (!mq.matches || !button || !source || !total?.textContent.trim()) {
   existing?.remove(); document.documentElement.classList.remove('ecm-resumen-v6-ready'); return;
  }
  let panel = existing;
  if (!panel) { panel = document.createElement('section'); panel.id = 'ecm-resumen-v6'; panel.setAttribute('aria-label','Resumen de tu compra'); }
  const signature = source.innerHTML;
  if (panel.dataset.signature !== signature) {
   const clone = source.cloneNode(true);
   clone.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
   panel.replaceChildren(clone); panel.dataset.signature = signature;
  }
  const target = [...document.querySelectorAll('button, input[type=submit]')].find(e => e.getClientRects().length && /^(finalizar|finalizar compra|siguiente|continuar al pago)$/i.test((e.textContent || e.value || '').trim()));
  if (target && target.parentElement && target.parentElement !== panel && !panel.contains(target)) {
   const anchor = target.closest('.checkout__button-area') || target; 
   if (panel.nextElementSibling !== anchor) anchor.before(panel);
  } else if (panel.previousElementSibling !== button) button.after(panel);
  if (panel.isConnected && !document.documentElement.classList.contains('ecm-resumen-v6-ready')) document.documentElement.classList.add('ecm-resumen-v6-ready');
 }
 function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
 function start() { new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden']}); mq.addEventListener('change',schedule); document.addEventListener('change',schedule); schedule(); }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();

;
(()=>{'use strict';const src=document.currentScript?.src;if(!src||location.pathname.replace(/\/+$/,'')!=='')return;async function init(){if(document.getElementById('ecm-resenas-ml'))return;const footer=document.querySelector('footer, .footer');if(!footer)return;let data;try{const r=await fetch('https://cdn.jsdelivr.net/gh/AletzLuthien/elcubomagicomdf@a09a2c9b3703564e2ef23e859e887847c9824111/resenas-mercadolibre.json');if(!r.ok)return;data=await r.json()}catch{return}if(!Array.isArray(data)||!data.length||document.getElementById('ecm-resenas-ml'))return;const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};const section=el('section');section.id='ecm-resenas-ml';section.setAttribute('aria-label','Reseñas de nuestros clientes');section.append(el('h2','','Reseñas de nuestros clientes'),el('p','ecm-r-sub','Selección de opiniones destacadas de 5 estrellas publicadas en Mercado Libre'));const track=el('div','ecm-r-track');track.tabIndex=0;for(const r of data){if(typeof r.text!=='string'||!r.text.trim()||r.stars!==5)continue;let url;try{url=new URL(r.url);if(url.origin!=='https://www.mercadolibre.com.ar')continue}catch{continue}const card=el('article','ecm-r-card');const head=el('div','ecm-r-head');head.append(el('span','ecm-r-avatar','ML'),el('strong','','Comprador de Mercado Libre'),el('span','ecm-r-brand','Mercado Libre'));const stars=el('div','ecm-r-stars','★'.repeat(r.stars)+'☆'.repeat(5-r.stars));stars.setAttribute('aria-label',r.stars+' de 5 estrellas');const link=el('a','ecm-r-source',r.product+' · Ver publicación');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';card.append(head,stars,el('p','ecm-r-comment',r.text),link);track.append(card)}if(!track.children.length)return;section.append(track);const nav=el('div','ecm-r-nav');const dots=el('div','ecm-r-dots');const reduced=matchMedia('(prefers-reduced-motion: reduce)');const cards=[...track.children];let stride=0,extent=0,total=1,scrollQueued=false;const index=()=>stride?Math.min(total-1,Math.round(track.scrollLeft/stride)):0;const go=i=>track.scrollTo({left:Math.min(extent,i*stride),behavior:reduced.matches?'auto':'smooth'});const updateDots=()=>{const active=index();[...dots.children].forEach((d,i)=>{const value=String(i===active);if(d.getAttribute('aria-current')!==value)d.setAttribute('aria-current',value)})};const refresh=()=>{stride=cards[0].getBoundingClientRect().width+16;extent=Math.max(0,track.scrollWidth-track.clientWidth);total=Math.max(1,Math.round(extent/stride)+1);nav.hidden=total<2;if(dots.children.length!==total){const frag=document.createDocumentFragment();for(let i=0;i<total;i++){const d=el('button','ecm-r-dot');d.type='button';d.setAttribute('aria-label','Posición '+(i+1));d.onclick=()=>go(i);frag.append(d)}dots.replaceChildren(frag)}updateDots()};nav.append(dots);section.append(nav);track.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(()=>{scrollQueued=false;updateDots()})}},{passive:true});if(typeof ResizeObserver!=='undefined')new ResizeObserver(refresh).observe(track);requestAnimationFrame(refresh);const a=el('a','ecm-r-store','Ver nuestra tienda en Mercado Libre');a.href='https://www.mercadolibre.com.ar/pagina/elcubomagicomdf';a.target='_blank';a.rel='noopener noreferrer';section.append(a);footer.before(section)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();

;
/* El Cubo Mágico MDF | Envíos 1.1 */
(() => {
  'use strict';
  const init = () => {
    const form = document.querySelector('#shipment_cost-form');
    const cp = document.querySelector('#shipment_cost-cp');
    const btn = document.querySelector('#shipment_cost-btn');
    if (!form || !cp || !btn || form.dataset.ecmEnvios) return;
    form.dataset.ecmEnvios = '1';
    const valid = v => /^[1-9][0-9]{3}$/.test(v);
    const key = 'ecm_envios_cp_v1';
    let timer, last = '', pending = false, watchdog;
    const status = document.createElement('p');
    status.className = 'ecm-envios-status';
    status.setAttribute('role','status');
    cp.closest('.field').append(status);
    cp.setAttribute('inputmode','numeric');
    cp.setAttribute('autocomplete','postal-code');
    const finish = () => { pending = false; clearTimeout(watchdog); status.textContent = ''; };
    const busy = () => btn.disabled || btn.getAttribute('aria-busy') === 'true' || !!btn.querySelector('.uk-spinner,[uk-spinner]');
    const decorate = () => {
      form.querySelectorAll('.product-vip_shipment-result-list-item').forEach(el => {
        const title = el.querySelector('.product-vip__shipment-result-item-info-title')?.textContent || '';
        const kind = /feria/i.test(title) ? 'calendar' : /acordar/i.test(title) ? 'chat' : /taller|retiro/i.test(title) ? 'store' : 'truck';
        el.dataset.ecmKind = kind;
      });
      form.querySelectorAll('.product-vip__shipment-result-item-info-price-wrapper').forEach(el => el.classList.toggle('ecm-free', /^gratis$/i.test(el.textContent.trim())));
    };
    const results = form.querySelector('.product-vip__shipping-results');
    if (results) new MutationObserver(() => { decorate(); if (pending) finish(); }).observe(results,{childList:true,subtree:true,characterData:true});
    form.addEventListener('submit', () => {
      clearTimeout(timer);
      if (!valid(cp.value)) return;
      last = cp.value;
      try { sessionStorage.setItem(key,last); } catch (_) {}
      pending = true; status.textContent = 'Calculando envío…';
      clearTimeout(watchdog); watchdog = setTimeout(finish,15000);
    },true);
    const calculate = () => {
      if (!valid(cp.value) || cp.value === last) return;
      if (pending || busy()) { timer = setTimeout(calculate,500); return; }
      btn.click();
    };
    cp.addEventListener('input', () => {
      clearTimeout(timer);
      if (cp.value !== last) last = '';
      if (valid(cp.value)) timer = setTimeout(calculate,650);
      else if (!pending) status.textContent = cp.value ? 'Ingresá los 4 números del código postal.' : '';
    });
    decorate();
    try {
      const saved = sessionStorage.getItem(key);
      if (!cp.value && valid(saved)) { cp.value = saved; timer = setTimeout(calculate,900); }
    } catch (_) {}
  };
  if (document.readyState === 'complete') init();
  else window.addEventListener('load',init,{once:true});
})();

;
(() => {
  'use strict';
  const label = (el, name) => { if (!el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby') && !el.textContent.trim()) el.setAttribute('aria-label', name); };
  const run = () => {
    document.querySelectorAll('#search-btn').forEach(e => label(e,'Buscar productos'));
    document.querySelectorAll('.mobile__hamburger-btn').forEach(e => label(e,'Abrir menú de navegación'));
    document.querySelectorAll('.uk-slider-nav').forEach(nav => nav.querySelectorAll('li > a').forEach((e,i) => label(e,`Ir a diapositiva ${i+1}`)));
    document.querySelectorAll('.footer__top__social-media-link').forEach(e => { const host = new URL(e.href, location.href).hostname; if (/facebook\.com$/.test(host)) label(e,'Facebook'); if (/instagram\.com$/.test(host)) label(e,'Instagram'); });
    document.querySelectorAll('.footer__bottom__copyright a[href*="empretienda.com"]').forEach(e => label(e,'Empretienda'));
    document.querySelectorAll('.chat a[href*="wa.me/"]').forEach(e => label(e,'Contactar por WhatsApp'));
    document.querySelectorAll('meta[name="viewport"]').forEach(e => { e.content = e.content.split(',').filter(s => !/^\s*(user-scalable|maximum-scale|minimum-scale)\s*=/i.test(s)).join(','); });
    document.querySelectorAll('#shipment_cost-cp').forEach(e => { if (!e.hasAttribute('autocomplete')) e.autocomplete='postal-code'; });
    if (location.pathname === '/') {
      const hero = document.querySelector('.block-carrousel__image');
      if (hero) { hero.fetchPriority='high'; hero.loading='eager'; }
      document.querySelectorAll('footer img').forEach(e => { if (!e.complete) e.loading='lazy'; });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',run,{once:true}); else run();
  window.addEventListener('load',run,{once:true});
})();

/* ECM 1.3: mejoras conservadoras, sin modificar checkout ni imágenes originales. */
(() => {
  'use strict';
  function run() {
    if (location.pathname !== '/') return;
    document.querySelectorAll('.block-composed-images__item-image').forEach(img => {
      if (!img.hasAttribute('width')) img.setAttribute('width','600');
      if (!img.hasAttribute('height')) img.setAttribute('height','600');
    });
    document.querySelectorAll('.block-carrousel__image').forEach(img => {
      if (img.getAttribute('src')?.includes('c7b22338f4f4522a02b171d14349876767372d315814d58e660cbf1ecbd8b2ed433790.jpg')) {
        if (!img.hasAttribute('width')) img.setAttribute('width','1920');
        if (!img.hasAttribute('height')) img.setAttribute('height','767');
      }
    });
    document.querySelectorAll('footer h5.footer__top__title').forEach(el => {
      el.setAttribute('role','heading'); el.setAttribute('aria-level','2');
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',run,{once:true}); else run();
})();

;
/* ECM Performance 1.4 - autocomplete, sin modificar valores ni validaciones */
(() => {
  'use strict';
  const fields = {
    login_email:'username', login_password:'current-password', recover_email:'email',
    register_name:'given-name', register_surname:'family-name', register_email:'email',
    register_phone:'tel', register_password:'new-password', register_repeat_password:'new-password',
    wholesaler_name:'given-name', wholesaler_surname:'family-name', wholesaler_email:'email',
    wholesaler_phone:'tel', wholesaler_password:'new-password', wholesaler_repeat_password:'new-password',
    contact_full_name:'name', contact_email:'email', contact_phone:'tel',
    regret_full_name:'name', regret_email:'email', regret_phone:'tel',
    newsletter_email:'email', 'shipment_cost-cp':'postal-code'
  };
  function apply(root) {
    if (!root.querySelectorAll) return;
    const inputs = root.matches?.('input[id]') ? [root] : root.querySelectorAll('input[id]');
    for (const input of inputs) {
      if (Object.prototype.hasOwnProperty.call(fields,input.id) && !input.hasAttribute('autocomplete') && !['hidden','checkbox','radio','submit','button','file'].includes(input.type)) input.setAttribute('autocomplete',fields[input.id]);
    }
  }
  function init() {
    apply(document);
    new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) apply(node);
    }).observe(document.body,{childList:true,subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();

/* ECM 1.9 - Jerarquía de encabezados y accesibilidad */
;(() => {
    'use strict';
    function run() {
        if (location.pathname === '/' && !document.querySelector('h1')) {
            const categorias = document.querySelector('.block-composed-images__heading-wrapper');
            if (categorias) {
                const h1 = document.createElement('h1');
                h1.id = 'ecm-home-h1';
                h1.className = 'text--primary uk-text-center';
                h1.textContent = 'Repisas y exhibidores para Hot Wheels y autos a escala';
                h1.style.cssText = 'font-size:clamp(18px,2.2vw,28px);font-weight:700;line-height:1.3;margin:20px auto;padding:0 15px;text-align:center;';
                categorias.before(h1);
            }
        }
        const props=['font-size','font-weight','font-family','line-height','letter-spacing','text-transform','color','margin-top','margin-bottom','margin-left','margin-right','padding'];
        const titles=[...document.querySelectorAll('h5.footer__top__title')].map(original=>{
            const css=getComputedStyle(original);
            return {original,values:props.map(prop=>css.getPropertyValue(prop))};
        });
        titles.forEach(({original,values})=>{
            const h2=document.createElement('h2');
            [...original.attributes].forEach(attr=>h2.setAttribute(attr.name,attr.value));
            props.forEach((prop,i)=>h2.style.setProperty(prop,values[i]));
            while(original.firstChild)h2.appendChild(original.firstChild);
            original.replaceWith(h2);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
    else run();
})();

/* ECM 2.2 - accesibilidad y áreas táctiles */
;(() => {
  'use strict';
  const sections = '.block-carrousel,.block-composed-images,.block-products-set,.block-composed-images-text,.block-purchase-info,#ecm-resenas-ml';
  function init() {
    if (window.__ecmAccesibilidad20) return;
    window.__ecmAccesibilidad20 = true;
    window.__ecmAccesibilidad21 = true;
    window.__ecmAccesibilidad22 = true;
    const style = document.createElement('style');
    style.id = 'ecm-accesibilidad-20';
    style.textContent = `
      .product-preview-carrousel__dotnav li > button {width:24px!important;height:24px!important;min-width:24px!important;min-height:24px!important;padding:0!important;border:0!important;background:transparent!important;position:relative;box-shadow:none!important;}
      .product-preview-carrousel__dotnav li > button::after {content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:8px;height:8px;box-sizing:border-box;border:1px solid white;border-radius:50%;background:rgba(0,0,0,.25);}
      .product-preview-carrousel__dotnav li.is-active > button::after {background:white;}
      .product-preview-carrousel__dotnav li > button::before {content:none!important;}
      /* ECM 2.1: uniformar el último indicador y ampliar el carrito móvil. */
      .product-preview-carrousel__dotnav li.dotnav--more,
      .product-preview-carrousel__dotnav li.dotnav--more > button {transform:none!important;}
      .mobile__actions-list a.actions-list__item[uk-toggle*="cart-sidenav"] {display:inline-flex!important;align-items:center;justify-content:center;min-width:24px!important;min-height:24px!important;}
      /* ECM 2.2: indicadores del carrusel de información de compra. */
      .block-purchase-info .uk-slider-nav > li > a {width:24px!important;height:24px!important;min-width:24px!important;min-height:24px!important;position:relative!important;background:transparent!important;border:0!important;box-sizing:border-box!important;transform:none!important;}
      .block-purchase-info .uk-slider-nav > li > a::after {content:"";position:absolute;top:50%;left:50%;width:8px;height:8px;border-radius:50%;transform:translate(-50%,-50%);background:transparent;border:1px solid #999;box-sizing:border-box;}
      .block-purchase-info .uk-slider-nav > li.uk-active > a::after {background:#666;border-color:#666;}
      #ecm-resenas-ml .ecm-r-dot {min-width:24px!important;min-height:24px!important;}
      .footer__top__social-media-link {display:inline-flex;align-items:center;justify-content:center;min-width:24px;min-height:24px;}
      .footer__top__info-item a,.ecm-r-source,.header-announcement__link {display:inline-block;min-height:24px;}
      .product-preview-carrousel__dotnav button:focus-visible,.ecm-r-dot:focus-visible {outline:2px solid #fff;outline-offset:1px;box-shadow:0 0 0 3px #222!important;}
    `;
    document.head.append(style);
    let queued = false;
    function run() {
      queued = false;
      if (location.pathname === '/') {
        let main = document.querySelector('main,[role="main"]');
        const blocks = [...document.querySelectorAll(sections)].filter(e=>e.parentElement===document.body || e.parentElement===main);
        if (!main && blocks.length && blocks.every(e=>e.parentElement===document.body)) {
          main=document.createElement('main');main.id='ecm-main';blocks[0].before(main);
        }
        if (main?.id==='ecm-main') blocks.forEach(e=>{if(e.parentElement!==main)main.append(e);});
      }
      document.querySelectorAll('.product-preview-carrousel__dotnav').forEach(nav=>nav.querySelectorAll('li > button').forEach((b,i)=>{
        if(!b.hasAttribute('aria-label')&&!b.hasAttribute('aria-labelledby')) b.setAttribute('aria-label','Ver imagen '+(i+1));
        const active=b.parentElement.classList.contains('is-active');
        if(b.getAttribute('aria-current')!==String(active))b.setAttribute('aria-current',String(active));
      }));
    }
    function schedule(){if(!queued){queued=true;requestAnimationFrame(run);}}
    run();
    new MutationObserver(records => {
      const nav = '.product-preview-carrousel__dotnav';
      for (const r of records) {
        if (r.type === 'attributes') {
          if (r.target.closest(nav)) { schedule(); return; }
        } else {
          if (r.target.nodeType === 1 && r.target.closest(nav)) { schedule(); return; }
          for (const n of r.addedNodes) {
            if (n.nodeType === 1 && (n.matches(nav + ',' + sections) || n.querySelector(nav + ',' + sections))) { schedule(); return; }
          }
        }
      }
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* ECM 2.3 - indicador de versión; conserva íntegro ECM 2.2. */
window.__ecmPerformance23 = true;

window.__ecmPerformance24 = true;

window.__ecmPerformance25 = true;
