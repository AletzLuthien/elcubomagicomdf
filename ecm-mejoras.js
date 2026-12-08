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
