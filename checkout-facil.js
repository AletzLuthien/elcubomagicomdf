(() => {
 'use strict';
 if (!/^\/checkout(?:\/|$)/.test(location.pathname)) return;
 if(window.__ecmCheckoutV2) return; window.__ecmCheckoutV2=true;
 const fields={contact_email:['email','email','Tu correo electrónico'],shipment_zip_code:['postal-code','numeric','Código postal'],contact_name:['given-name','text','Nombre'],contact_surname:['family-name','text','Apellido'],contact_identification_number:['off','numeric','Sin puntos'],contact_phone:['tel','tel','Código de área + número'],shipment_street_name:['address-line1','text','Nombre de la calle'],shipment_street_number:['off','text','Altura'],shipment_floor:['off','text','Piso'],shipment_apartment:['off','text','Departamento'],shipment_city:['address-level2','text','Localidad'],shipment_state:['address-level1']};
 const seen=new WeakSet(); let newsletterTouched=false;
 function attr(el,k,v){if(v && el.getAttribute(k)!==v)el.setAttribute(k,v);}
 function enhance(){
 const root=document.getElementById('checkout'); if(!root)return;
 root.dataset.ecmCheckout='1';
 for(const [id,[ac,mode,ph]] of Object.entries(fields)){const el=root.querySelector('#'+id);if(!el)continue;attr(el,'autocomplete',ac);attr(el,'inputmode',mode);if(ph&&!el.placeholder)attr(el,'placeholder',ph);}
 const email=root.querySelector('#contact_email');if(email){attr(email,'autocapitalize','none');attr(email,'spellcheck','false');}
 for(const el of root.querySelectorAll('input[type=checkbox]')){const label=el.closest('label');if(!label||!/recibir ofertas y novedades/i.test(label.textContent)||seen.has(el))continue;seen.add(el);if(!newsletterTouched&&el.checked){el.checked=false;el.dispatchEvent(new Event('change',{bubbles:true}));}}
 const floor=root.querySelector('#shipment_floor'),apt=root.querySelector('#shipment_apartment');
 if(floor&&apt&&!root.querySelector('.ecm-optional-toggle')){
 const a=floor.closest('.field'),b=apt.closest('.field');const aw=a?.parentElement,bw=b?.parentElement;
 if(aw&&bw&&aw!==bw&&aw.parentElement===bw.parentElement&&aw.querySelectorAll('input,select').length===1&&bw.querySelectorAll('input,select').length===1&&!floor.required&&!apt.required){
 const btn=document.createElement('button');btn.type='button';btn.className='ecm-optional-toggle';
 let open=!!(floor.value||apt.value);const render=()=>{btn.textContent=(open?'− Ocultar':'+ Agregar')+' piso y departamento (opcional)';btn.setAttribute('aria-expanded',String(open));aw.classList.toggle('ecm-optional-hidden',!open);bw.classList.toggle('ecm-optional-hidden',!open);};
 btn.addEventListener('click',()=>{open=!open;render();if(open)floor.focus();});
 const wrap=document.createElement('div');wrap.className='uk-width-1-1 ecm-optional-wrap';wrap.append(btn);aw.before(wrap);render();
 }}
 const next=root.querySelector('#step-1');if(next&&root.querySelector('#contact_name')&&next.textContent.trim()==='Siguiente'&&next.childElementCount===0)next.textContent='Continuar al pago';
 const finish=root.querySelector('#step-2');if(finish&&finish.textContent.trim()==='Finalizar'&&finish.childElementCount===0)finish.textContent='Finalizar compra';
 }
 function init(){document.addEventListener('change',e=>{if(e.isTrusted&&e.target.matches('input[type=checkbox]')&&/recibir ofertas y novedades/i.test(e.target.closest('label')?.textContent||''))newsletterTouched=true;},true);enhance();let pending=false;new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;enhance();});}}).observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
