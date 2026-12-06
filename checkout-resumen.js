(() => {
 'use strict';
 if (location.pathname.replace(/\/$/, '') !== '/checkout' || window.ecmResumenV5) return;
 window.ecmResumenV5 = true;
 const mq = matchMedia('(max-width: 959px)');
 let queued = false;
 function update() {
  queued = false;
  const existing = document.getElementById('ecm-resumen-v5');
  const button = document.getElementById('checkout__side-btn');
  const source = [...document.querySelectorAll('.checkout__detail-container')].find(e => e.parentElement.classList.contains('uk-visible@m'));
  const total = source?.querySelector('.checkout__detail-resume-price--bigger');
  if (!mq.matches || !button || !source || !total?.textContent.trim()) {
   existing?.remove(); document.documentElement.classList.remove('ecm-resumen-v5-ready'); return;
  }
  let panel = existing;
  if (!panel) { panel = document.createElement('section'); panel.id = 'ecm-resumen-v5'; panel.setAttribute('aria-label','Resumen de tu compra'); }
  const signature = source.innerHTML;
  if (panel.dataset.signature !== signature) {
   const clone = source.cloneNode(true);
   clone.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
   panel.replaceChildren(clone); panel.dataset.signature = signature;
  }
  const target = [...document.querySelectorAll('button, input[type=submit]')].find(e => e.getClientRects().length && /^(finalizar|finalizar compra|siguiente|continuar al pago)$/i.test((e.textContent || e.value || '').trim()));
  if (target && target.parentElement && target.parentElement !== panel && !panel.contains(target)) {
   const anchor = target.parentElement;
   if (panel.nextElementSibling !== anchor) anchor.before(panel);
  } else if (panel.previousElementSibling !== button) button.after(panel);
  if (panel.isConnected && !document.documentElement.classList.contains('ecm-resumen-v5-ready')) document.documentElement.classList.add('ecm-resumen-v5-ready');
 }
 function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
 function start() { new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden']}); mq.addEventListener('change',schedule); document.addEventListener('change',schedule); schedule(); }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();
