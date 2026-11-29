const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hd=$('#hd');
const onScroll=()=>hd.classList.toggle('solid',scrollY>40);onScroll();addEventListener('scroll',onScroll,{passive:true});
const setMenu=o=>{hd.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);$('#burger').setAttribute('aria-expanded',o);$('#burger').setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')};
$('#burger').onclick=()=>setMenu(!hd.classList.contains('open'));
/* botón de cotizar dentro del menú (celular) */
(()=>{const m=$('#menu'),b=$('.right .btn');if(m&&b){const c=document.createElement('a');c.className='menu-cta';c.href=b.getAttribute('href');c.textContent=b.textContent;m.appendChild(c);}})();
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>980)setMenu(false)});
/* marca la página actual en el menú */
(()=>{const p=location.pathname.split('/').pop()||'index.html';
const k=/^herramienta-/.test(p)?'#herramientas':/^modelo-/.test(p)?'modelos.html':p;
$$('#menu a').forEach(a=>{const h=a.getAttribute('href')||'';if(h!==''&&h.endsWith(k)&&k!=='index.html')a.setAttribute('aria-current','page')});})();

// testimonios
const T=[["“Elegimos Estuardo por la calidad, la atención y porque nos dieron confianza desde el primer momento.”","Familia González · MAITEN"],
["“Cumplieron los plazos y el resultado superó lo que imaginábamos para nuestro terreno.”","Familia Rojas · MAITEN"],
["“Nos acompañaron en cada decisión, desde el diseño hasta la entrega.”","Cabañas del Valle · Proyecto comercial"]];
let ti=0;const q=$('#tq');
const tshow=i=>{ti=(i+T.length)%T.length;q.style.opacity=0;setTimeout(()=>{q.textContent=T[ti][0];$('#tw').textContent=T[ti][1];$('#tc').textContent='0'+(ti+1)+' / 0'+T.length;q.style.opacity=1},300)};
if(q){$('#tn').onclick=()=>tshow(ti+1);$('#tp').onclick=()=>tshow(ti-1);}

// FAQ: una abierta a la vez
$$('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('details').forEach(o=>o!==d&&(o.open=false))}));

/* Etiquetas de columna para tablas que se apilan en celular */
window.estLabel=function(t){if(!t)return;var h=[].map.call(t.querySelectorAll('thead th'),function(x){return x.textContent;});[].forEach.call(t.querySelectorAll('tbody tr'),function(r){[].forEach.call(r.children,function(c,i){if(h[i])c.setAttribute('data-l',h[i]);});});};
