/* Calculadora de rentabilidad (alquiler turístico / negocio): valores de ejemplo en config.js (rentabilidad) */
(function(){
var C=window.EST_CONFIG||{},R=C.rentabilidad,F=C.financiacion,root=document.getElementById('rentabilidad-calc');if(!root||!R||!F)return;
var nf=new Intl.NumberFormat('es-AR',{maximumFractionDigits:0}),nd=new Intl.NumberFormat('es-AR',{maximumFractionDigits:1}),$m=function(n){return F.moneda+' '+nf.format(Math.round(n));};
var nombres=Object.keys(F.precios),st={m:nombres[0],u:R.unidades[0],t:R.tarifaNoche.def,o:R.ocupacion.def},q=function(s){return root.querySelector(s);};
function calc(){var inv=F.precios[st.m]*st.u,bruto=st.t*30*(st.o/100)*st.u,gas=bruto*R.gastosPct/100,neto=bruto-gas;return{inv:inv,bruto:bruto,gas:gas,neto:neto,meses:neto>0?inv/neto:0,ren:inv?neto*12/inv*100:0};}
function chart(inv,n){var C=document.getElementById('rent-chart');if(!C)return;var W=640,H=240,p=36,M=60,top=Math.max(inv*1.15,n*M*1.05,1),x=function(m){return p+m/M*(W-p-12)},y=function(v){return H-24-v/top*(H-44)};
var pts=[0,12,24,36,48,60].map(function(m){return x(m)+','+y(n*m)}).join(' '),g='';
[0,12,24,36,48,60].forEach(function(m){g+='<text x="'+x(m)+'" y="'+(H-6)+'" text-anchor="middle" font-size="17" fill="#6b625a">'+(m/12)+(m?' años':'')+'</text>';});
var cr=n>0&&inv/n<=M?x(inv/n):null;
C.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Ganancia acumulada contra inversión"><line x1="'+p+'" x2="'+(W-12)+'" y1="'+y(inv)+'" y2="'+y(inv)+'" stroke="#b8895a" stroke-dasharray="5 4"/><text x="'+(p+4)+'" y="'+(y(inv)-6)+'" font-size="17" fill="#b8895a">Inversión '+$m(inv)+'</text><polyline points="'+pts+'" fill="none" stroke="#7a1f2b" stroke-width="3" stroke-linecap="round"/>'+(cr?'<circle cx="'+cr+'" cy="'+y(inv)+'" r="6" fill="#7a1f2b"/>':'')+g+'</svg><p class="note">Ganancia neta acumulada (escenario base) frente a la inversión. El punto marca cuándo se recupera.</p>';}
function esc(){var T=document.getElementById('rent-extra');if(!T)return;var inv=F.precios[st.m]*st.u,h='<table class="tbl"><thead><tr><th>Escenario</th><th>Tarifa / ocupación</th><th>Neto mensual</th><th>Neto anual</th><th>Recupero</th></tr></thead><tbody>';
[['Prudente',.8,.8],['Base',1,1],['Optimista',1.2,1.2]].forEach(function(s){var t=Math.round(st.t*s[1]),o=Math.min(95,Math.round(st.o*s[2])),n=t*30*o/100*st.u*(1-R.gastosPct/100);
h+='<tr'+(s[0]==='Base'?' class="on"':'')+'><td>'+s[0]+'</td><td>'+$m(t)+' · '+o+'%</td><td>'+$m(n)+'</td><td>'+$m(n*12)+'</td><td>'+(n>0?nd.format(inv/n/12)+' años':'—')+'</td></tr>';});
var need=inv/60/(st.t*30*st.u*(1-R.gastosPct/100))*100;
chart(inv,st.t*30*st.o/100*st.u*(1-R.gastosPct/100));T.innerHTML=h+'</tbody></table><div class="kpis"><div><small>Inversión de referencia</small><b>'+$m(inv)+'</b></div><div><small>Ocupación necesaria para recuperar en 5 años</small><b>'+(need<=100?nd.format(need)+'%':'No alcanza')+'</b></div></div><p class="note">Estimaciones orientativas; no garantizan resultados.</p>';estLabel(T);}
function upd(){esc();var k=calc(),ok=k.neto>0;
q('#tv').textContent=$m(st.t);q('#ov').textContent=st.o+'%';
q('#rn').textContent=$m(k.neto);q('#rb').textContent=$m(k.bruto);q('#rg').textContent=$m(k.gas);
q('#rr').textContent=ok?nd.format(k.meses)+' meses':'—';q('#ra').textContent=ok?nd.format(k.ren)+'%':'—';
q('#bg').style.width=R.gastosPct+'%';q('#bn').style.width=(100-R.gastosPct)+'%';
[].forEach.call(root.querySelectorAll('[data-u]'),function(b){b.setAttribute('aria-pressed',+b.dataset.u===st.u);});}
root.innerHTML='<div class="fld"><label for="rm">Modelo</label><select id="rm">'+nombres.map(function(n){return '<option>'+n+'</option>';}).join('')+'</select></div>'+
'<div class="fld"><label>Cantidad de unidades</label><div class="seg">'+R.unidades.map(function(n){return '<button type="button" data-u="'+n+'">'+n+'</button>';}).join('')+'</div></div>'+
'<div class="fld"><label for="rt">Tarifa por noche: <b id="tv"></b></label><input id="rt" type="range" min="'+R.tarifaNoche.min+'" max="'+R.tarifaNoche.max+'" step="5" value="'+st.t+'"></div>'+
'<div class="fld"><label for="ro">Ocupación promedio: <b id="ov"></b></label><input id="ro" type="range" min="'+R.ocupacion.min+'" max="'+R.ocupacion.max+'" step="5" value="'+st.o+'"></div>'+
'<div class="res2"><div class="big"><small>Ganancia neta mensual estimada</small><b id="rn"></b></div><div><small>Ingresos por mes</small><b id="rb"></b></div><div><small>Gastos estimados ('+R.gastosPct+'%)</small><b id="rg"></b></div><div><small>Recuperás la inversión en</small><b id="rr"></b></div><div><small>Rentabilidad anual</small><b id="ra"></b></div></div>'+
'<div class="bar2" aria-hidden="true"><i class="g" id="bg"></i><i class="n" id="bn"></i></div><p class="note">Gris: gastos · Rojo: ganancia neta.</p>'+
'<a class="btn" style="margin-top:14px" href="#" data-sim>Quiero evaluar mi proyecto →</a><p class="note">Estimación orientativa con valores de ejemplo; no garantiza resultados. Los números reales dependen de la ubicación, la temporada y la gestión.</p>';
upd();
root.addEventListener('change',function(e){if(e.target.id==='rm'){st.m=e.target.value;upd();}});
root.addEventListener('input',function(e){if(e.target.id==='rt'){st.t=+e.target.value;upd();}if(e.target.id==='ro'){st.o=+e.target.value;upd();}});
root.addEventListener('click',function(e){var b=e.target.closest('[data-u]'),s=e.target.closest('[data-sim]');
if(b){st.u=+b.dataset.u;upd();}
if(s){e.preventDefault();var k=calc(),t='Hola Estuardo! Hice una estimación de rentabilidad:\n\n• Modelo: '+st.m+' x '+st.u+'\n• Inversión de referencia: '+$m(k.inv)+'\n• Tarifa por noche: '+$m(st.t)+'\n• Ocupación: '+st.o+'%\n• Ganancia neta mensual estimada: '+$m(k.neto)+'\n\nQuisiera evaluar mi proyecto con ustedes.';
var u='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t),w=window.open(u,'_blank','noopener');if(!w)location.href=u;}});
})();
