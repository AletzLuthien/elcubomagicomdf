/* ECM 2.7 HEAD: font setup, Christmas, image and touch guard. */
/* ECM Performance 1.9 - HEAD */
(function () {
    'use strict';
    var home = location.pathname === '/';
    var base = 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/webfonts/';
    var repo = 'https://cdn.jsdelivr.net/gh/AletzLuthien/elcubomagicomdf@';
    var solid = repo + '71b6aa2f882171a22d175857dc58f4dd888ddc38/';
    var brands = repo + '37d5eaa5c1cd3ec8d764303c645456be685f6561/';
    function font(family, weight, url, range) {
        return '@font-face{font-family:"'+family+'";font-style:normal;font-weight:'+weight+';font-display:block;src:url("'+url+'") format("woff2");'+(range?'unicode-range:'+range+';':'')+'}';
    }
    var rules = font('Font Awesome 6 Free',900,base+'fa-solid-900.woff2')+
        font('Font Awesome 6 Free',400,base+'fa-regular-400.woff2')+
        font('Font Awesome 6 Brands',400,base+'fa-brands-400.woff2')+
        font('Font Awesome 6 Free',900,solid+'fa-solid-900-ecm-171.woff2','U+002B,U+0040,U+F002,U+F023,U+F054,U+F068,U+F078,U+F07A,U+F095,U+F0C9,U+F0D1,U+F0E0,U+F1F8,U+F290,U+F3C5')+
        font('Font Awesome 6 Brands',400,brands+'fa-brands-400-ecm.woff2','U+F16D,U+F232,U+F39E');
    rules += font('ECM Icons Solid',900,solid+'fa-solid-900-ecm-171.woff2')+
        font('ECM Icons Brands',400,brands+'fa-brands-400-ecm.woff2');
    rules += ':is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-at::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-bars::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-navicon::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-lock::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-bag-shopping::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-shopping-bag::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-phone::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-trash::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-envelope::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-truck::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-minus::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-subtract::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-cart-shopping::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-shopping-cart::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-location-dot::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-map-marker-alt::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-magnifying-glass::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-search::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-chevron-down::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-add::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-plus::before,:is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)).fa-chevron-right::before{font-family:"ECM Icons Solid","Font Awesome 6 Free"!important;}';
    rules += ':is(.fab,.fa-brands).fa-facebook-f::before,:is(.fab,.fa-brands).fa-instagram::before,:is(.fab,.fa-brands).fa-whatsapp::before{font-family:"ECM Icons Brands","Font Awesome 6 Brands"!important;}';
    var style = document.createElement('style');
    style.id = 'ecm-fontawesome-fix';
    style.textContent = rules;
    document.head.appendChild(style);
    if (!home) return;
    function roboto() {
        document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link){
            if(link.href.includes('fonts.googleapis.com') && link.href.includes('family=Roboto')) link.media='print';
        });
    }
    roboto();
    document.addEventListener('DOMContentLoaded',roboto,{once:true});
    var css = document.createElement('link');
    css.id='ecm-fontawesome-19';
    css.rel='stylesheet';
    css.href=repo+'9deed06c8a81ec7fe1a2a4938f373f1359548b52/ecm-fontawesome-1.9.css';
    css.onload=function(){
        // Keep the subset font declarations last in cascade order.
        document.head.appendChild(style);
        function swap(){
            document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link){
                if(link.href==='https://d2gsyhqn7794lh.cloudfront.net/all.min.css') link.media='print';
            });
        }
        swap();
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',swap,{once:true});
        console.info('ECM 1.9: Font Awesome optimizado');
    };
    css.onerror=function(){css.remove();console.warn('ECM 1.9: Se mantiene Font Awesome original');};
    document.head.appendChild(css);
})();

;
(()=>{function init(){if(window.ECM_NAVIDAD === false)return;const end=Date.parse('2026-12-25T00:00:00-03:00');if(Date.now()>=end||location.pathname!=='/'||document.getElementById('ecm-navidad'))return;const s=document.createElement('div');s.id='ecm-navidad';s.innerHTML=`<div class="ecm-main"><div class="ecm-brand">✦ EL CUBO MÁGICO MDF ✦</div><div class="ecm-clock" role="timer">${['DÍAS','HORAS','MINUTOS','SEGUNDOS'].map(x=>`<div class="ecm-unit"><strong>00</strong><span>${x}</span></div>`).join('')}</div><div class="ecm-title">🎄 DESCUENTOS NAVIDEÑOS</div><div class="ecm-off">30% OFF</div><div class="ecm-cuotas">+ 3 CUOTAS SIN INTERÉS</div><div class="ecm-sub">🎁 EL REGALO PERFECTO PARA COLECCIONISTAS</div></div><div class="ecm-marquee"><div class="ecm-track">${[0,1].map(i=>`<div ${i?'aria-hidden="true"':''}>${['30% OFF DIRECTO','3 CUOTAS SIN INTERÉS','FABRICACIÓN PROPIA','ENVÍOS A TODO EL PAÍS','REPISAS LISTAS PARA USAR','TU REGALO DE NAVIDAD LO ENCONTRÁS ACÁ'].map(t=>`<span>${t}<b>★</b></span>`).join('')}</div>`).join('')}</div></div>`;const header=document.querySelector('.header-menu--sticky')||document.querySelector('.header-menu')||document.querySelector('header');if(header)header.after(s);else document.body.prepend(s);const mini=document.createElement('div');mini.id='ecm-mini';mini.hidden=true;mini.innerHTML='<div class="ecm-mini-promo"><b>🎄 30% OFF</b><span>+ 3 CUOTAS SIN INTERÉS</span></div><div class="ecm-mini-clock">'+['D','H','M','S'].map(x=>'<div><strong>00</strong><small>'+x+'</small></div>').join('')+'</div>';document.body.append(mini);const nums=s.querySelectorAll('.ecm-unit strong');const miniNums=mini.querySelectorAll('strong');let queued=false,stopped=false;function tick(){const n=Math.max(0,Math.ceil((end-Date.now())/1000));if(!n){stopped=true;s.remove();mini.remove();clearInterval(timer);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);return}const a=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0'));nums.forEach((e,i)=>{if(e.textContent!==a[i])e.textContent=a[i]});miniNums.forEach((e,i)=>{if(e.textContent!==a[i])e.textContent=a[i]})}function scroll(){if(queued||stopped)return;queued=true;requestAnimationFrame(()=>{queued=false;if(stopped)return;const top=header&&['fixed','sticky'].includes(getComputedStyle(header).position)?Math.max(0,header.getBoundingClientRect().bottom):0;const hidden=s.getBoundingClientRect().bottom>top;const offset=(top+5)+'px';if(mini.style.top!==offset)mini.style.top=offset;if(mini.hidden!==hidden)mini.hidden=hidden})}const timer=setInterval(tick,1000);tick();scroll();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll,{passive:true});}if(window.ECM_NAVIDAD===false||location.pathname!=='/'||Date.now()>=Date.parse('2026-12-25T00:00:00-03:00'))return;
let observer;
function early(){if(!document.body||!document.querySelector('.block-carrousel--1243325'))return false;observer?.disconnect();init();return true;}
if(!early()){observer=new MutationObserver(early);observer.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',()=>{observer.disconnect();init();},{once:true});}
})();
;
/* ECM 2.4: bounded image pass, scoped touch correction. */
;(() => {
  'use strict';
  if (window.__ecmPerformance23Head || location.pathname !== '/') return;
  window.__ecmPerformance23Head = true;
  if (!window.ECM_TOUCH_FIX) {
    const original = Event.prototype.preventDefault;
    Event.prototype.preventDefault = function () {
      if (this.type === 'touchmove' && !this.cancelable &&
          this.target instanceof Element &&
          this.target.closest('.product-preview-carrousel')) return;
      return original.apply(this, arguments);
    };
    window.ECM_TOUCH_FIX = true;
  }
  const selector = '.block-products-set__product-image[src]:not([data-src])';
  const stats = window.ECM24Images = {passes:0, marked:0, ms:0};
  function scan() {
    const start = performance.now();
    const limit = innerHeight * 2;
    const candidates = [];
    // Read all geometry before changing any attributes.
    document.querySelectorAll(selector).forEach(img => {
      if (img.loading === 'lazy' && img.fetchPriority === 'low') return;
      const r = img.getBoundingClientRect();
      if (r.width && r.height && r.top >= limit) candidates.push(img);
    });
    for (const img of candidates) {
      img.loading = 'lazy'; img.fetchPriority = 'low';
    }
    stats.passes++; stats.marked += candidates.length;
    stats.ms += performance.now() - start;
  }
  function ready() { requestAnimationFrame(scan); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once:true});
  else ready();
  // One final pass after layout and native carousel initialization.
  if (document.readyState !== 'complete') window.addEventListener('load', () => requestAnimationFrame(scan), {once:true});
  window.__ecmPerformance231Head = true;
  window.__ecmPerformance24Head = true;
  window.__ecmPerformance25Head = true;
})();

window.__ecmPerformance25Head = true;

window.__ecmPerformance27Head = true;
