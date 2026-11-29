/* Galería de obras con filtro y visor. Datos en contenido.js */
(function(){
var D=(window.EST_CONTENIDO||{}).obras||[],g=document.getElementById('obras-grid'),fl=document.getElementById('obras-filtros');if(!g)return;
var only=g.dataset.modelo,list=only?D.filter(function(o){return o.modelo===only;}):D,cur='Todas';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function draw(){if(only&&!list.length){g.innerHTML='<p class="note">Muy pronto vas a ver acá las obras realizadas con '+esc(only)+'.</p>';return;}g.innerHTML=list.map(function(o,i){return (cur==='Todas'||o.tipo===cur)?'<button type="button" class="ob" data-i="'+i+'"><div class="scene"><img src="'+o.img+'" alt="'+esc(o.titulo)+'" loading="lazy"></div><div class="cap2"><b>'+esc(o.titulo)+'</b><span>'+esc(o.lugar)+' · '+esc(o.tipo)+'</span></div></button>':'';}).join('');}
if(fl){fl.innerHTML=['Todas','Hogar','Negocio'].map(function(t){return '<button type="button" data-f="'+t+'" aria-pressed="'+(t===cur)+'">'+t+'</button>';}).join('');
fl.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;cur=b.dataset.f;[].forEach.call(fl.children,function(x){x.setAttribute('aria-pressed',x===b);});draw();});}
var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<button type="button" class="x" aria-label="Cerrar">×</button><figure><div class="scene"><img alt=""></div><figcaption></figcaption></figure>';document.body.appendChild(lb);
function open(i){var o=list[i];lb.querySelector('img').src=o.img;lb.querySelector('img').alt=o.titulo;lb.querySelector('figcaption').innerHTML='<b>'+esc(o.titulo)+'</b><span>'+esc(o.lugar)+' · '+esc(o.modelo)+' · '+esc(o.anio)+'</span>';lb.hidden=false;lb.querySelector('.x').focus();}
g.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b)open(+b.dataset.i);});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))lb.hidden=true;});
addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true;});
draw();})();
