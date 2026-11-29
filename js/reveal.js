/* Aparición suave al hacer scroll (respeta reducir movimiento) */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
var els=[].slice.call(document.querySelectorAll('main section:not(.hero) .wrap > *, .tcard, .card, .res, .path'));
document.documentElement.classList.add('rv');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el,i){el.classList.add('rvi');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el);});
})();
