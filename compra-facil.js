(() => {
'use strict';
if(window.__ecmCompraFacil) return; window.__ecmCompraFacil=true;
function init(){
 const form=document.querySelector('#add_to_cart-form'), native=document.querySelector('#add_to_cart-btn');
 if(!form||!native) return;
 const make=(cls,label)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b;};
 const extra=document.createElement('div');extra.className='ecm-cf-extra';
 const buy=make('ecm-cf-buy','Comprar ahora');
 const note=document.createElement('small');note.textContent='Agregá al carrito y continuá con tu compra.';
 extra.append(buy,note);form.after(extra);
 const benefits=document.createElement('div');benefits.className='ecm-cf-benefits';benefits.innerHTML='<span>✓ Fabricación propia</span><span>✓ Entrega armada</span><span>✓ Envíos a todo el país</span><span>✓ Envío gratis desde $200.000*</span><small>*Consultá las opciones de envío en el carrito.</small>';extra.after(benefits);
 const bar=document.createElement('div');bar.className='ecm-cf-bar';bar.hidden=true;
 const sticky=make('ecm-cf-buy','Ir a comprar');bar.append(sticky);document.body.append(bar);
 let pending=false, timer;
 const cart=()=>document.querySelector('#cart-sidenav');
 const open=()=>{const c=cart();return !!c&&(c.classList.contains('uk-open')||c.getAttribute('aria-hidden')==='false');};
 function reset(){pending=false;clearTimeout(timer);buy.disabled=false;}
 buy.addEventListener('click',()=>{if(native.disabled||pending||open())return;const q=form.querySelector('[name=quantity]');if(q&&(!/^[1-9]\d*$/.test(q.value)||!q.checkValidity())){q.focus();q.reportValidity();return;}pending=true;buy.disabled=true;timer=setTimeout(reset,12000);native.click();});
 sticky.addEventListener('click',()=>{if(!native.disabled){form.scrollIntoView({block:'center',behavior:'smooth'});native.focus({preventScroll:true});}});
 function update(){const r=native.getBoundingClientRect();const blocked=open()||!!document.querySelector('.uk-modal.uk-open,.uk-offcanvas.uk-open');bar.hidden=!(innerWidth<=767&&r.bottom<0&&!blocked&&!native.disabled&&native.getClientRects().length);if(pending&&open()){reset();const checkout=document.querySelector('#start_checkout-btn');if(checkout&&!checkout.disabled){checkout.focus({preventScroll:true});}}}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);new MutationObserver(update).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','disabled','aria-hidden'],childList:true});update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
