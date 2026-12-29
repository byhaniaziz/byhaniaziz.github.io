(function(){function inkPos(){var cta=document.querySelector('.cta');if(!cta)return;var ink=cta.querySelector('.ink');if(!ink)return;var el=cta.classList.contains('alt')?cta.querySelector('.lnk'):cta.querySelector('.btn');if(!el)return;var cr=cta.getBoundingClientRect(),r=el.getBoundingClientRect();ink.style.left=(r.left-cr.left)+'px';ink.style.top=(r.top-cr.top)+'px';ink.style.width=r.width+'px';ink.style.height=r.height+'px';}
window.addEventListener('load',inkPos);window.addEventListener('resize',inkPos);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(inkPos);inkPos();
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
if(t.closest('.burger')){document.querySelector('.hdr').classList.toggle('mnav');return;}
var hs=t.closest('.menu .has-sub > a');if(hs&&window.innerWidth<=820){if(t.closest('.cv')){e.preventDefault();hs.parentElement.classList.toggle('open');return;}}
var sw=t.closest('.cta .lnk, .cta .btn');
if(sw){var cta=t.closest('.cta');var go=sw.getAttribute('href');
if(cta&&!cta.classList.contains('alt')&&!sw.classList.contains('lnk')){return;}
e.preventDefault();if(cta){cta.classList.toggle('alt');inkPos();}
if(go){setTimeout(function(){window.location.href=go;},270);}return;}
var lg=t.closest('[data-lang]');if(lg){var en=lg.getAttribute('data-lang')==='en';
document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('on',b===lg)});
document.documentElement.classList.toggle('lang-en',en);document.documentElement.setAttribute('dir',en?'ltr':'rtl');
document.querySelectorAll('.site-v4').forEach(function(w){w.classList.toggle('lang-en',en);w.setAttribute('dir',en?'ltr':'rtl')});return;}
var c=t.closest('.chip');if(c){Array.prototype.forEach.call(c.parentElement.children,function(x){x.classList.remove('on')});c.classList.add('on');return;}
var a=t.closest('a[href$=".html"], a[href^="/"]');if(a){document.querySelector('.hdr').classList.remove('mnav');}
},false);
document.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('sent');if(s)s.style.display='block';},false);
})();
/* WhatsApp button: pulse (CSS) + scroll-linked drift */
(function(){var wa=document.querySelector('.wa');if(!wa)return;
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var last=window.scrollY,off=0,tgt=0,running=false;
function loop(){off+=(tgt-off)*0.16;
 if(Math.abs(tgt)<0.1&&Math.abs(off)<0.1){off=0;tgt=0;wa.style.setProperty('--wy','0px');running=false;return;}
 wa.style.setProperty('--wy',off.toFixed(2)+'px');requestAnimationFrame(loop);}
window.addEventListener('scroll',function(){var y=window.scrollY,d=y-last;last=y;if(!d)return;
 tgt=Math.max(-20,Math.min(20,d*1.8));if(!running){running=true;requestAnimationFrame(loop);}},{passive:true});
})();
