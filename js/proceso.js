/* Cómo trabajamos: la casita MAITEN se va armando a medida que bajás por las etapas. */
(function(){
var d=document,root=d.getElementById('pscene'),ls=d.getElementById('plist');
if(!root||!ls)return;
var DOTS=['Idea','Propuesta','Fabricación','Entrega'];
var CAP=['Todo empieza con una charla: qué imaginás, para qué lo querés y dónde.',
'Definimos medidas, aberturas y terminaciones y armamos una propuesta a medida.',
'Tu vivienda toma forma: estructura, revestimiento y aberturas, pieza por pieza.',
'Coordinamos el traslado y la instalación según la ubicación de tu terreno.'];
function tg(px,py,t,cx,cy,dl,s){var w=t.length*6.4+22;
return '<g class="e" data-s="'+s+'" style="--d:'+dl+'s"><path class="tl" d="M'+px+' '+py+'L'+cx+' '+cy+'"/><circle class="td" cx="'+px+'" cy="'+py+'" r="3"/><rect class="tb" x="'+(cx-w/2)+'" y="'+(cy-11)+'" width="'+w+'" height="22" rx="11"/><text class="tt" x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle">'+t+'</text></g>';}
function art(){
var i,x,y,raf='',st='',sk=function(dd,p){return '<path pathLength="1" style="--d:'+dd+'s" d="'+p+'"/>';};
for(x=205;x<=385;x+=30)raf+='<rect x="'+x+'" y="165" width="6" height="9" fill="#4a2a1a"/>';
for(i=0;i<5;i++)st+='<rect class="p" style="--d:'+(1+i*.15)+'s" x="'+(195+i*42)+'" y="160" width="43" height="118" fill="url(#red)"/>';
return '<svg viewBox="0 0 520 360" role="img" aria-label="La vivienda MAITEN tomando forma en cada etapa del proceso">'+
'<defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdde0"/><stop offset="1" stop-color="#f3eee6"/></linearGradient>'+
'<linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a52"/><stop offset=".55" stop-color="#d9694a"/><stop offset="1" stop-color="#f6b36b"/></linearGradient>'+
'<radialGradient id="gl"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient>'+
'<pattern id="red" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#8b2228"/><rect width="1.7" height="10" fill="rgba(0,0,0,.24)"/></pattern>'+
'<pattern id="blk" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#1f1a17"/><rect width="1.7" height="10" fill="rgba(255,255,255,.08)"/></pattern>'+
'<pattern id="gr" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(122,31,43,.14)"/></pattern>'+
'<clipPath id="cf"><rect x="195" y="165" width="210" height="105"/></clipPath></defs>'+
'<rect width="520" height="360" fill="url(#s1)"/><rect class="sunset" width="520" height="360" fill="url(#s2)"/>'+
'<g class="e sun" data-s="4"><circle cx="425" cy="236" r="56" fill="url(#gl)"/><circle cx="425" cy="244" r="22" fill="#ffe2a8"/></g>'+
'<rect class="e" data-s="2" width="520" height="288" fill="url(#gr)"/>'+
'<rect class="gnd" y="288" width="520" height="72"/>'+
'<g class="tree"><rect x="52" y="215" width="8" height="75" fill="#4a3426"/><circle cx="56" cy="200" r="34"/><circle cx="36" cy="220" r="24"/><circle cx="80" cy="216" r="26"/></g>'+
'<g stroke="#5a3f2a" stroke-width="1"><path d="M440 272H520M440 281H520"/></g><g fill="#5a3f2a"><rect x="455" y="264" width="4" height="26"/><rect x="485" y="264" width="4" height="26"/><rect x="514" y="264" width="4" height="26"/></g>'+
/* boceto + plano (etapas 1 y 2) */
'<g class="e sk" data-s="1 2">'+sk(0,'M181 148H419V165H181Z')+sk(.2,'M195 165H405V270H195Z')+sk(.7,'M218 190h56v60h-56zM246 190v60')+sk(.9,'M282 186h36v84h-36z')+sk(1.1,'M326 190h56v60h-56z')+sk(1.3,'M280 270L272 288H328L320 270')+'</g>'+
'<g class="e sk dm" data-s="2">'+sk(.3,'M195 306H405M195 301V311M405 301V311')+sk(.6,'M436 148V270M431 148h10M431 270h10')+'</g>'+
'<g class="e" data-s="1"><circle cx="118" cy="112" r="10" fill="#ffe2a0" stroke="#201b18" stroke-width="1.4"/><path d="M114 125h8M115 129h6M118 94v-6M104 100l-4-4M132 100l4-4M100 112h-6M136 112h6" stroke="#201b18" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>'+
/* casa (vista frontal, simétrica) */
'<g class="hh">'+
'<ellipse class="p late" style="--d:.1s;--y:0px" cx="300" cy="290" rx="135" ry="6" fill="#8d867e"/>'+
'<path class="p late" style="--d:.2s;--y:16px" d="M212 276h10l4 12h-18zM378 276h10l4 12h-18z" fill="#2a2420"/>'+
'<rect class="p" style="--d:.1s;--y:18px" x="195" y="270" width="210" height="6" fill="#1b1714"/>'+
'<g class="frame" fill="none" stroke="#b8895a" stroke-width="2.4" stroke-linecap="round"><path d="M195 270V165M260 270V165M300 270V165M340 270V165M405 270V165M195 165H405M195 270H405M195 270L260 165M405 270L340 165"/></g>'+
'<g clip-path="url(#cf)">'+st+'</g>'+
'<g class="p" style="--d:1.9s;--y:-40px"><rect x="185" y="158" width="230" height="7" fill="#8a5a38"/>'+raf+'<rect x="181" y="148" width="238" height="10" fill="#1b1714"/><circle cx="250" cy="179" r="2.4" fill="#ffe2a0"/><circle cx="350" cy="179" r="2.4" fill="#ffe2a0"/></g>'+
'<g class="p" style="--d:2.4s;--y:0px"><rect x="218" y="190" width="56" height="60" fill="#1b1714"/><rect x="222" y="194" width="48" height="52" fill="#f2eee6"/><rect class="gl" x="225" y="197" width="20" height="46"/><rect class="gl" x="247" y="197" width="20" height="46"/><path d="M232 243q4-14 8-18q2 10 6 18z" fill="#3f6a3a"/></g>'+
'<g class="p" style="--d:2.55s;--y:0px"><rect x="326" y="190" width="56" height="60" fill="#1b1714"/><rect x="330" y="194" width="48" height="52" fill="#f2eee6"/><rect class="gl" x="333" y="197" width="42" height="46"/><path d="M352 243q4-14 8-18q2 10 6 18z" fill="#3f6a3a"/></g>'+
'<g class="p" style="--d:2.7s;--y:0px"><rect x="282" y="186" width="36" height="84" fill="#1b1714"/><rect x="286" y="190" width="28" height="80" fill="#f6f3ec"/><rect class="gl" x="290" y="195" width="20" height="28"/><circle cx="308" cy="236" r="1.8" fill="#8a8a86"/><rect x="290" y="230" width="20" height="34" fill="none" stroke="#d9d3c6"/></g>'+
'<g class="p" style="--d:2.8s;--y:0px" fill="#1b1714"><rect x="205" y="206" width="5" height="10"/><rect x="391" y="206" width="5" height="10"/></g>'+
'<g class="p late" style="--d:3.2s;--y:0px"><rect x="280" y="270" width="40" height="6" fill="#6a3a22"/><rect x="276" y="276" width="48" height="6" fill="#7a4528"/><rect x="272" y="282" width="56" height="6" fill="#6a3a22"/></g>'+
'<g class="p late" style="--d:3.3s;--y:0px"><rect x="257" y="277" width="10" height="11" rx="2" fill="#d8d2c6"/><path d="M262 277q-7-13-2-20q5 9 2 20M262 277q6-12 12-14q-3 9-12 14" fill="#4f7a3d"/><rect x="334" y="266" width="14" height="22" rx="2" fill="#8d9399"/><path d="M341 267q-9-14-4-24q7 10 4 24M341 267q8-12 14-12q-4 9-14 12" fill="#4f7a3d"/></g>'+
'<g class="glow"><circle cx="250" cy="181" r="28" fill="url(#gl)"/><circle cx="350" cy="181" r="28" fill="url(#gl)"/><circle cx="208" cy="211" r="22" fill="url(#gl)"/><circle cx="394" cy="211" r="22" fill="url(#gl)"/></g>'+
'</g>'+
/* camión (etapa 4) */
'<g class="tk"><rect x="150" y="268" width="345" height="7" fill="#3a332d"/><path d="M440 275V240q0-4 4-4h34l16 18v21z" fill="#e9e4da"/><rect x="466" y="243" width="20" height="13" fill="#9fb7c0"/><g fill="#1b1714"><circle cx="205" cy="279" r="9"/><circle cx="232" cy="279" r="9"/><circle cx="470" cy="279" r="9"/></g><g fill="#8a847c"><circle cx="205" cy="279" r="3.5"/><circle cx="232" cy="279" r="3.5"/><circle cx="470" cy="279" r="3.5"/></g></g>'+
tg(118,102,'Tu idea',118,66,.5,'1')+tg(300,306,'Medidas',300,334,.9,'2')+tg(220,222,'Aberturas',128,236,1.2,'2')+tg(370,158,'Terminaciones',372,118,1.5,'2')+
tg(340,190,'Estructura',360,128,.6,'3')+tg(205,258,'Revestimiento',140,322,1.4,'3')+tg(300,270,'Traslado',250,330,.5,'4')+tg(300,148,'Tu nuevo hogar',300,112,4.3,'4')+
'</svg>';}
var titles=[].map.call(ls.children,function(li){return li.querySelector('h3').textContent;});
root.innerHTML='<div class="sh"><span class="pk"></span><strong class="pt"></strong></div><div class="bar"><i></i></div>'+art()+
'<p class="pc" aria-live="polite"></p><ol class="pd">'+DOTS.map(function(n,i){return '<li><button type="button" data-k="'+(i+1)+'" aria-label="Ir a la etapa '+(i+1)+': '+titles[i]+'"><i>'+(i+1)+'</i><span>'+n+'</span></button></li>';}).join('')+'</ol>'+
'<div class="nv"><button type="button" data-n="-1">← Anterior</button><button type="button" data-n="1">Siguiente →</button></div>';
var svg=root.querySelector('svg'),pd=root.querySelector('.pd'),es=root.querySelectorAll('.e'),cur=0,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(k){
if(k===cur)return;cur=k;svg.setAttribute('data-k',k);
[].forEach.call(es,function(g){g.classList.toggle('on',g.getAttribute('data-s').split(' ').indexOf(''+k)>-1);});
[].forEach.call(ls.children,function(l){l.classList.toggle('on',+l.dataset.i===k);l.classList.toggle('done',+l.dataset.i<k);});
[].forEach.call(pd.querySelectorAll('button'),function(b,j){b.classList.toggle('on',j+1===k);b.classList.toggle('done',j+1<k);b.firstChild.textContent=j+1<k?'✓':j+1;});
pd.style.setProperty('--pg',(k-1)/3);
root.querySelector('.bar i').style.width=(k/4*100)+'%';
root.querySelector('.pk').textContent='Etapa '+k+' de 4';
root.querySelector('.pt').textContent=titles[k-1];
root.querySelector('.pc').textContent=CAP[k-1];
var nb=root.querySelectorAll('.nv button');nb[0].disabled=k===1;nb[1].disabled=k===4;}
function jump(k){ls.children[k-1].scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});}
pd.addEventListener('click',function(e){var b=e.target.closest('button');if(b)jump(+b.dataset.k);});
root.querySelector('.nv').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&!b.disabled)jump(Math.max(1,Math.min(4,cur+ +b.dataset.n)));});
go(1);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(r){r.forEach(function(e){if(e.isIntersecting)go(+e.target.dataset.i);});},{rootMargin:'-42% 0px -42% 0px'});
[].forEach.call(ls.children,function(l){io.observe(l);});}else go(4);
})();
