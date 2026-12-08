(function(){
'use strict';
if(window.CuboCookies) return;
const key='cubo-cookie-consent-v1';
let pref=null;
try {const p=JSON.parse(localStorage.getItem(key)); if(p&&typeof p.analytics==='boolean'&&typeof p.ads==='boolean') pref=p;} catch(e){}
function apply(p){
 const a=p&&p.analytics?'granted':'denied', d=p&&p.ads?'granted':'denied';
 if(typeof window.clarity==='function') window.clarity('consentv2',{analytics_Storage:a,ad_Storage:d});
 if(typeof window.gtag==='function') window.gtag('consent','update',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});
}
apply(pref);
function init(){
 const root=document.createElement('div');root.id='cubo-consent';
 root.innerHTML=`<button class="cc-open" type="button" aria-label="Preferencias de cookies">⚙ Cookies</button><section class="cc-panel" role="region" aria-label="Preferencias de privacidad" hidden><h2>Tu privacidad nos importa</h2><p>Utilizamos cookies necesarias para la tienda y, con tu permiso, cookies de análisis y publicidad. Podés cambiar tu elección cuando quieras.</p><div class="cc-actions"><button type="button" data-action="accept">Aceptar todas</button><button type="button" data-action="reject">Rechazar opcionales</button><button type="button" data-action="custom">Personalizar preferencias</button></div><div class="cc-options" hidden><label><input type="checkbox" checked disabled> Necesarias (siempre activas)</label><label><input type="checkbox" name="analytics"> Análisis de navegación</label><label><input type="checkbox" name="ads"> Publicidad</label><button type="button" data-action="save">Guardar preferencias</button></div></section>`;
 document.body.appendChild(root);
 const panel=root.querySelector('.cc-panel'), opts=root.querySelector('.cc-options'), open=root.querySelector('.cc-open');
 function show(){panel.hidden=false;open.hidden=true;opts.hidden=true;root.querySelector('[name=analytics]').checked=!!(pref&&pref.analytics);root.querySelector('[name=ads]').checked=!!(pref&&pref.ads);panel.querySelector('button').focus();}
 function save(p){pref=p;try{localStorage.setItem(key,JSON.stringify(p));}catch(e){} apply(p);panel.hidden=true;open.hidden=false;open.focus();}
 open.addEventListener('click',show);
 root.addEventListener('click',e=>{const action=e.target.dataset.action;if(action==='accept')save({analytics:true,ads:true});if(action==='reject')save({analytics:false,ads:false});if(action==='custom')opts.hidden=!opts.hidden;if(action==='save')save({analytics:root.querySelector('[name=analytics]').checked,ads:root.querySelector('[name=ads]').checked});});
 if(!pref)show();
}
window.CuboCookies={getPreferences:()=>pref,refresh:()=>apply(pref)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
