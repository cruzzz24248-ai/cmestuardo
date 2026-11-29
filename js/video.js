/* Video de la fábrica: se activa solo cuando se completa EST_CONFIG.video en js/config.js */
(function(){
var b=document.getElementById('vbox'),v=(window.EST_CONFIG||{}).video||{};if(!b)return;
if(v.youtube){b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.youtube)+'?rel=0" title="Video de la fábrica Estuardo" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>';b.classList.add('on');}
else if(v.archivo){var m=document.createElement('video');m.src=v.archivo;m.controls=true;m.preload='metadata';m.playsInline=true;if(v.poster)m.poster=v.poster;b.innerHTML='';b.appendChild(m);b.classList.add('on');}
})();
