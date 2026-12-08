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
