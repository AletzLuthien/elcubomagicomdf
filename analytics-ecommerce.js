/* ECM Analytics Ecommerce 1.0 — piloto, modo local por defecto */
(function () {
  'use strict';
  if (window.ECMAnalytics) return;
  const config = Object.assign({send:false, debug:true}, window.ECMAnalyticsConfig);
  const seen = new Set();
  const meta = k => document.querySelector('meta[property="'+k+'"]')?.content;
  const form = () => document.querySelector('#add_to_cart-form');
  const field = n => form()?.elements.namedItem(n)?.value;
  const consent = () => {
    let state;
    for (const entry of window.dataLayer || []) {
      if (entry?.[0] === 'consent' && ['default','update'].includes(entry[1]) && entry[2]?.analytics_storage) state = entry[2].analytics_storage;
    }
    return state === 'granted';
  };
  const emit = (name, params={}, key) => {
    if (key && seen.has(key)) return;
    if (config.send && (!consent() || typeof window.gtag !== 'function')) return;
    if (key) seen.add(key);
    if (config.debug) console.info('[ECM Analytics]', name, params);
    if (config.send) window.gtag('event',name,{...params,send_to:'G-M0CNSNRX4N',...(config.debug?{debug_mode:true}:{})});
  };
  const item = (p,q) => ({item_id:String(p.id),item_name:String(p.nombre),price:Number(p.precio_unitario),quantity:q,...(p.sku?{item_variant:String(p.sku)}:{})});
  const valid = p => p?.id && p.nombre && Number.isFinite(Number(p.precio_unitario)) && Number(p.precio_unitario)>=0;
  const commerce = items => ({currency:'ARS',value:items.reduce((s,p)=>s+p.price*p.quantity,0),items});
  const productView = () => {
    const id=field('product'), name=document.querySelector('h1')?.innerText.trim(), price=meta('product:price:amount');
    if(id && name && price && Number.isFinite(Number(price))) emit('view_item',commerce([{item_id:String(id),item_name:name,price:Number(price),quantity:1}]),'view:'+id);
  };
  let pending = null;
  document.addEventListener('submit', e => {
    if(e.target.id==='add_to_cart-form') pending={stock:field('stock'),id:field('product'),qty:Number(field('quantity')),time:Date.now()};
    if(e.target.querySelector('#step-2') && location.pathname==='/checkout') emit('checkout_submit');
  },true);
  let hooked=false;
  function hookCart(){
    if(hooked || !window.jQuery) return;
    hooked=true;
    window.jQuery(document).on('ajaxComplete.ecmAnalytics',function(e,xhr,settings){
      try {
        if(new URL(settings.url,location.href).pathname!=='/v4/cart/add') return;
        const r=xhr.responseJSON, attempt=pending; pending=null;
        if(xhr.status!==200 || r?.message?.code!==0 || !attempt || Date.now()-attempt.time>30000) return;
        const p=r.data?.productos?.[attempt.stock];
        if(!valid(p) || String(p.id)!==String(attempt.id) || !Number.isInteger(attempt.qty) || attempt.qty<1 || Number(p.cantidad)<attempt.qty) return;
        emit('add_to_cart',commerce([item(p,attempt.qty)]));
      } catch(err){if(config.debug) console.warn('[ECM Analytics] carrito',err.message);}
    });
  }
  let lastPayment=null, lastShipping=null;
  function checkout(){
    if(location.pathname!=='/checkout') return;
    emit('checkout_page_view',{},'checkout-page');
    const tab=document.querySelector('.checkout__tab.uk-active')?.innerText || '';
    if(!/PAGO/i.test(tab)) return;
    emit('checkout_payment_step',{},'payment-step');
    const p=document.querySelector('[name="payment_option_radio"]:checked');
    if(p && /^\d+$/.test(p.value) && p.value!==lastPayment){
      emit('payment_option_selected',{payment_option_id:p.value}); lastPayment=p.value;
    }
  }
  const originalFetch=window.fetch;
  let wrapped;
  if(typeof originalFetch==='function'){
    wrapped=function(...args){
      const result=originalFetch.apply(this,args);
      result.then(response=>{
        try{
          const u=new URL(response.url,location.href);
          if(u.origin!==location.origin || u.pathname!=='/v4/cart/change-shipment-option' || !response.ok) return;
          const b=args[1]?.body; let option;
          if(b instanceof FormData || b instanceof URLSearchParams) option=b.get('shipment_option');
          else if(typeof b==='string'){try{option=JSON.parse(b).shipment_option;}catch{option=new URLSearchParams(b).get('shipment_option');}}
          if(!/^\d+$/.test(String(option))) return;
          response.clone().json().then(r=>{if(r?.message?.code===0 && String(option)!==lastShipping){emit('shipping_option_selected',{shipment_option_id:String(option)});lastShipping=String(option);}}).catch(()=>{});
        }catch{}
      },()=>{});
      return result;
    };
    window.fetch=wrapped;
  }
  const tick=()=>{hookCart();productView();checkout();};
  const timer=setInterval(tick,1000); tick();
  window.ECMAnalytics={version:'1.0-pilot',config,stop(){clearInterval(timer);if(window.fetch===wrapped)window.fetch=originalFetch;window.jQuery?.(document).off('.ecmAnalytics');config.send=false;config.debug=false;}};
  console.info('[ECM Analytics] piloto activo; envío:',config.send);
})();
