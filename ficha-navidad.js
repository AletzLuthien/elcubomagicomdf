(function(){
'use strict';
const start=Date.parse('2026-12-01T00:00:00-03:00'), end=Date.parse('2026-12-25T00:00:00-03:00');
const id='ecm-ficha-navidad';
const money=s=>{const m=s.match(/\$\s*([\d.]+(?:,\d{2})?)/);return m?Math.round(Number(m[1].replace(/\./g,'').replace(',','.'))*100):NaN;};
const fmt=n=>'$'+(n/100).toLocaleString('es-AR',{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2});
function update(){
 const old=document.getElementById(id), p=document.querySelector('.product-vip__price'), v=p?.querySelector('.product-vip__price-value'), d=v?.querySelector('del');
 const remove=()=>old?.remove();
 if(Date.now()<start||Date.now()>=end||!d||!document.querySelector('.product-vip__title'))return remove();
 const clone=v.cloneNode(true);clone.querySelectorAll('del').forEach(e=>e.remove());
 const a=money(d.textContent), b=money(clone.textContent), off=Number(p.querySelector('.product-vip__off-value')?.textContent.trim());
 if(!Number.isFinite(a)||!Number.isFinite(b)||a<=b||b<=0||off!==30||Math.abs((a-b)/a*100-30)>0.1)return remove();
 const installments=document.querySelector('.product-vip__promo-installments-value')?.textContent||'';
 const benefit='30% OFF'+(/3\s+cuotas sin inter[eé]s/i.test(installments)?' + 3 CUOTAS SIN INTERÉS':'');
 const t=money(p.parentElement.querySelector('.product-vip__show-payment-offers-discount[data-discount] .final-price')?.textContent||'');
 const valid=Number.isFinite(t)&&t>0&&t<b;
 const key=[a,b,benefit,valid?t:''].join('|');
 if(old?.dataset.key===key&&p.nextElementSibling===old)return;
 remove();const box=document.createElement('div');box.id=id;box.dataset.key=key;
 [['heading','🎄 OFERTA ESPECIAL DE NAVIDAD'],['saving','¡AHORRÁS '+fmt(a-b)+'!'],['benefit',benefit],['date','Promoción válida hasta el 24 de diciembre']].forEach(([c,t])=>{const el=document.createElement('div');el.className='ecm-nav-'+c;el.textContent=t;box.appendChild(el);});
 if(valid){const panel=document.createElement('div');panel.className='ecm-nav-transfer';
 [['heading','¡AHORRÁ TODAVÍA MÁS!'],['saving',fmt(t)],['benefit','PAGANDO POR TRANSFERENCIA'],['total','AHORRO TOTAL: '+fmt(a-t)],['percent',Number(((a-t)/a*100).toFixed(2)).toLocaleString('es-AR')+'% DE DESCUENTO TOTAL']].forEach(([c,text])=>{const el=document.createElement('div');el.className='ecm-nav-'+c;el.textContent=text;panel.appendChild(el);});box.appendChild(panel);}
 p.insertAdjacentElement('afterend',box);
}
function init(){let queued=false;const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;update();});}};update();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});setInterval(update,1000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
