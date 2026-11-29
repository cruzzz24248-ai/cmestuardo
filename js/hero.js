/* Hero tipo carrusel: cada .slide es un modelo. Con un solo slide no muestra controles. */
(function(){
var h=document.querySelector('.hero');if(!h)return;
var sl=[].slice.call(h.querySelectorAll('.slide'));if(!sl.length)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cur=0,timer,dots=[];
var cap=document.createElement('div');cap.className='cap';h.appendChild(cap);
function show(i){cur=(i+sl.length)%sl.length;var s=sl[cur];
sl.forEach(function(x,j){x.classList.toggle('on',j===cur);});
dots.forEach(function(b,j){b.classList.toggle('on',j===cur);b.setAttribute('aria-current',j===cur?'true':'false');});
cap.innerHTML='<span>'+s.dataset.name+' · '+s.dataset.m2+'</span><a href="'+s.dataset.href+'">Ver modelo →</a>';}
function play(){if(RM||sl.length<2)return;stop();timer=setInterval(function(){show(cur+1);},6500);}
function stop(){clearInterval(timer);}
if(sl.length>1){
var c=document.createElement('div');c.className='ctrl';
c.innerHTML='<button type="button" aria-label="Modelo anterior">←</button><div class="dots"></div><button type="button" aria-label="Modelo siguiente">→</button>';
var d=c.querySelector('.dots'),bs=c.querySelectorAll('button');
sl.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ver '+s.dataset.name);b.onclick=function(){show(i);play();};d.appendChild(b);dots.push(b);});
bs[0].onclick=function(){show(cur-1);play();};bs[bs.length-1].onclick=function(){show(cur+1);play();};
h.appendChild(c);
var x0=null;h.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;stop();},{passive:true});
h.addEventListener('touchend',function(e){if(x0!==null){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));x0=null;}play();});
h.addEventListener('mouseenter',stop);h.addEventListener('mouseleave',play);h.addEventListener('focusin',stop);h.addEventListener('focusout',play);
document.addEventListener('visibilitychange',function(){document.hidden?stop():play();});}
show(0);play();
})();
