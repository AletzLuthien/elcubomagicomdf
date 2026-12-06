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
function init(){let queued=false;const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;update();});}};update();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});setInterval(update,1000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* V4: move WhatsApp only when its normal position overlaps the purchase button. */
(function(){
 'use strict';
 function init(){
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
