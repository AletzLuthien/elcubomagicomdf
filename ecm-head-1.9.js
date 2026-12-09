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
