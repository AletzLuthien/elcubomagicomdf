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
      panel.innerHTML = '<div class="ecm-eg-title"><i class="fas fa-truck" aria-hidden="true"></i> <span></span></div><div class="ecm-eg-message" aria-live="polite"></div><div class="ecm-eg-track" role="progressbar" aria-label="Progreso para envío gratis" aria-valuemin="0" aria-valuemax="100"><div class="ecm-eg-fill"></div></div><div class="ecm-eg-labels"><span></span><span></span></div>';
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
    new MutationObserver(schedule).observe(document.body, {childList:true, subtree:true, characterData:true});
    document.addEventListener('shown', schedule);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
