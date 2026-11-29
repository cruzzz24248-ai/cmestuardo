/* Simulador de financiación: valores de ejemplo en config.js (financiacion) */
(function(){
var C=window.EST_CONFIG||{},F=C.financiacion,root=document.getElementById('simulador');if(!root||!F)return;
var nf=new Intl.NumberFormat('es-AR',{maximumFractionDigits:0}),$m=function(n){return F.moneda+' '+nf.format(Math.round(n));};
var nombres=Object.keys(F.precios),st={m:nombres[0],a:40,n:F.cuotas[1]||F.cuotas[0]},q=function(s){return root.querySelector(s);};
function calc(){var P=F.precios[st.m],ant=P*st.a/100,fin=P-ant,r=F.tasaMensual[st.n]||0,n=st.n,c=r?fin*r/(1-Math.pow(1+r,-n)):fin/n;return{P:P,ant:ant,c:c,tot:ant+c*n};}
function tbl(){var T=document.getElementById('fin-tabla');if(!T)return;var P=F.precios[st.m],ant=P*st.a/100,fin=P-ant,h='<table class="tbl"><thead><tr><th>Cuotas</th><th>Cuota mensual</th><th>Total a pagar</th><th>Costo financiero</th></tr></thead><tbody>';
F.cuotas.forEach(function(n){var r=F.tasaMensual[n]||0,c=r?fin*r/(1-Math.pow(1+r,-n)):fin/n,t=ant+c*n;h+='<tr'+(n===st.n?' class="on"':'')+'><td>'+n+'</td><td>'+$m(c)+'</td><td>'+$m(t)+'</td><td>'+(t-P>0.5?$m(t-P):'Sin interés')+'</td></tr>';});
T.innerHTML='<div class="bar2" aria-hidden="true"><i class="n" style="width:'+st.a+'%"></i><i class="g" style="width:'+(100-st.a)+'%"></i></div><p class="note" style="margin:8px 0 18px">Rojo: anticipo ('+st.a+'%) · Gris: monto financiado ('+(100-st.a)+'%)</p>'+h+'</tbody></table><p class="note">Precio de referencia '+$m(P)+' · anticipo '+st.a+'% ('+$m(ant)+'). Valores orientativos.</p>';estLabel(T);}
function upd(){tbl();var k=calc();q('#av').textContent=st.a+'%';q('#oc').textContent=$m(k.c);q('#oa').textContent=$m(k.ant);q('#ot').textContent=$m(k.tot);
[].forEach.call(root.querySelectorAll('[data-n]'),function(b){b.setAttribute('aria-pressed',+b.dataset.n===st.n);});}
root.innerHTML='<div class="fld"><label for="sm">Modelo</label><select id="sm">'+nombres.map(function(n){return '<option>'+n+'</option>';}).join('')+'</select></div>'+
'<div class="fld"><label for="sa">Anticipo: <b id="av"></b></label><input id="sa" type="range" min="'+F.anticipoMin+'" max="'+F.anticipoMax+'" step="5" value="'+st.a+'"></div>'+
'<div class="fld"><label>Cantidad de cuotas</label><div class="seg">'+F.cuotas.map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>';}).join('')+'</div></div>'+
'<div class="res2"><div class="big"><small>Cuota mensual estimada</small><b id="oc"></b></div><div><small>Anticipo</small><b id="oa"></b></div><div><small>Total a pagar</small><b id="ot"></b></div></div>'+
'<a class="btn" style="margin-top:20px" href="#" data-sim>Consultar esta financiación →</a><p class="note">Simulación orientativa con valores de ejemplo. Sujeta a aprobación y a las condiciones vigentes.</p>';
upd();
root.addEventListener('change',function(e){if(e.target.id==='sm'){st.m=e.target.value;upd();}});
root.addEventListener('input',function(e){if(e.target.id==='sa'){st.a=+e.target.value;upd();}});
root.addEventListener('click',function(e){var b=e.target.closest('[data-n]'),s=e.target.closest('[data-sim]');
if(b){st.n=+b.dataset.n;upd();}
if(s){e.preventDefault();var k=calc(),t='Hola Estuardo! Hice una simulación de financiación:\n\n• Modelo: '+st.m+'\n• Precio de referencia: '+$m(k.P)+'\n• Anticipo: '+st.a+'% ('+$m(k.ant)+')\n• Cuotas: '+st.n+' de '+$m(k.c)+'\n\nQuisiera más información.';
var u='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t),w=window.open(u,'_blank','noopener');if(!w)location.href=u;}});
})();
