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
 const bar=document.createElement('div');bar.className='ecm-cf-bar';bar.hidden=true;
 const sticky=make('ecm-cf-buy','Ir a comprar');bar.append(sticky);document.body.append(bar);
 let pending=null, timer, readySince=0, navigating=false;
 const cart=()=>document.querySelector('#cart-sidenav');
 const open=()=>{const c=cart();return !!c&&(c.classList.contains('uk-open')||c.getAttribute('aria-hidden')==='false');};
 function count(product,stock){
   return [...(cart()?.querySelectorAll('.cart-sidenav__product-qty-container')||[])].reduce((sum,row)=>{
     const match=[...row.querySelectorAll('[data-product][data-stk]')].some(e=>e.dataset.product===product&&e.dataset.stk===stock);
     return sum+(match?(Number(row.querySelector('.cart-sidenav__product-qty')?.textContent)||0):0);
   },0);
 }
 function reset(message){pending=null;navigating=false;readySince=0;clearInterval(timer);buy.disabled=false;sticky.disabled=false;buy.textContent='Comprar ahora';sticky.textContent='Comprar ahora';note.textContent=message||'Continuá directamente al proceso de compra.';}
 function start(){
   if(native.disabled||pending||navigating||open())return;
   const q=form.querySelector('[name=quantity]'), product=form.querySelector('[name=product]')?.value, stock=form.querySelector('[name=stock]')?.value;
   if(q&&(!/^[1-9]\d*$/.test(q.value)||!q.checkValidity())){form.scrollIntoView({block:'center'});q.focus();q.reportValidity();return;}
   if(!product||!stock||!cart()){form.scrollIntoView({block:'center'});native.focus();return;}
   pending={product,stock,target:count(product,stock)+Number(q?.value||1),deadline:Date.now()+15000};
   buy.disabled=true;sticky.disabled=true;buy.textContent='Procesando…';sticky.textContent='Procesando…';
   timer=setInterval(update,100);native.click();
 }
 buy.addEventListener('click',start);sticky.textContent='Comprar ahora';sticky.addEventListener('click',start);
 function update(){
   const r=native.getBoundingClientRect();const blocked=open()||!!document.querySelector('.uk-modal.uk-open,.uk-offcanvas.uk-open');
   bar.hidden=!(innerWidth<=767&&r.bottom<0&&!blocked&&!native.disabled&&native.getClientRects().length);
   if(!pending)return;
   if(Date.now()>pending.deadline){reset('Revisá tu carrito antes de volver a intentar.');return;}
   if(navigating)return;
   const checkout=cart()?.querySelector('#start_checkout-btn');
   const confirmed=open()&&count(pending.product,pending.stock)>=pending.target&&!native.disabled&&checkout&&!checkout.disabled&&checkout.getClientRects().length;
   if(!confirmed){readySince=0;return;}
   if(!readySince){readySince=Date.now();return;}
   if(Date.now()-readySince<350)return;
   navigating=true;checkout.click();
 }

 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);new MutationObserver(update).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','disabled','aria-hidden'],childList:true});update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
