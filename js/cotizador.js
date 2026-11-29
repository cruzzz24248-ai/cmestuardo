/* Cotizador por WhatsApp (preguntas de a una, califica al cliente) + agendar visita a la fábrica */
(function(){
var C=window.EST_CONFIG||{},root=document.getElementById('cotizador');if(!root)return;
var S=[
{k:'Es para',q:'¿Para quién es el proyecto?',o:['Para mi hogar','Para mi negocio']},
{k:'Modelo',q:'¿Qué modelo te interesa?',o:['MAITEN · 20 m²','COHIUE · 30 m²','Todavía no sé']},
{k:'Terreno',q:'¿Ya tenés el terreno?',o:['Sí, ya lo tengo','Lo estoy buscando','Todavía no']},
{k:'Localidad',q:'¿En qué localidad sería?',t:'Localidad y provincia'},
{k:'Quiero empezar',q:'¿Cuándo te gustaría empezar?',o:['Lo antes posible','En 3 a 6 meses','Más adelante, estoy explorando']},
{k:'Forma de pago',q:'¿Cómo pensás pagarlo?',o:['Contado','Con financiación','Quiero que me asesoren']}];
var A={},i=0,tab='cot',b;
function wa(t){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t);}
function open(t){var w=window.open(wa(t),'_blank','noopener');if(!w)location.href=wa(t);}
function fld(id,l,type,ph,req){return '<div class="fld"><label for="'+id+'">'+l+'</label><input id="'+id+'" name="'+id+'" type="'+type+'"'+(ph?' placeholder="'+ph+'"':'')+(req?' required':'')+'></div>';}
function tabs(){return '<div class="tabs" role="tablist"><button role="tab" type="button" data-t="cot" aria-selected="'+(tab==='cot')+'">Cotizar mi proyecto</button><button role="tab" type="button" data-t="vis" aria-selected="'+(tab==='vis')+'">Visitar la fábrica</button></div><div id="qb"></div>';}
function done(msg){b.innerHTML='<div class="q"><h3>¡Casi listo!</h3><p class="note" style="font-size:15px;margin-bottom:18px">Se abrió WhatsApp con tu mensaje armado. Solo tenés que enviarlo y te respondemos a la brevedad.</p><a class="btn" href="'+wa(msg)+'" target="_blank" rel="noopener">Abrir WhatsApp otra vez →</a></div>';}
function quiz(){
var n=S.length+1,s=S[i],h='<div class="qbar"><i style="width:'+Math.round(i/n*100+8)+'%"></i></div><div class="qn">Paso '+(i+1)+' de '+n+'</div><div class="q">';
if(i<S.length){h+='<h3>'+s.q+'</h3>';
 if(s.o)h+='<div class="chips">'+s.o.map(function(o){return '<button type="button" data-v="'+o+'">'+o+'</button>';}).join('')+'</div>';
 else h+='<form data-f="step">'+fld('v',s.t,'text','',1)+'<div class="qnav"><span></span><button class="btn" type="submit">Siguiente →</button></div></form>';}
else h+='<h3>¿A quién le escribimos?</h3><form data-f="end">'+fld('nombre','Nombre','text','',1)+fld('tel','Teléfono','tel','',1)+'<div class="fld"><label for="com">Comentarios (opcional)</label><textarea id="com" name="com" rows="2"></textarea></div><div class="qnav"><span></span><button class="btn" type="submit">Enviar por WhatsApp →</button></div></form><p class="note">Se abre WhatsApp con tu consulta lista para enviar.</p>';
h+='</div>'+(i>0?'<div class="qnav"><button class="qback" type="button" data-back>← Volver</button><span></span></div>':'');
b.innerHTML=h;}
function visit(){
var t=new Date().toISOString().slice(0,10);
b.innerHTML='<div class="q"><h3>Conocé la fábrica en persona</h3><p class="note" style="font-size:14px;margin-bottom:16px">'+(C.visitas||'')+'<br>'+(C.direccion||'')+'</p><form data-f="vis">'+fld('nombre','Nombre','text','',1)+fld('tel','Teléfono','tel','',1)+
'<div class="row2"><div class="fld"><label for="dia">Día preferido</label><input id="dia" name="dia" type="date" min="'+t+'" required></div><div class="fld"><label for="hs">Horario</label><select id="hs" name="hs"><option>Mañana</option><option>Tarde</option></select></div></div>'+
'<div class="fld"><label for="pe">Personas</label><select id="pe" name="pe"><option>1</option><option>2</option><option>3</option><option>4 o más</option></select></div><div class="qnav"><span></span><button class="btn" type="submit">Pedir visita por WhatsApp →</button></div></form></div>';}
function draw(){tab==='cot'?quiz():visit();}
var vi=document.getElementById('visita-info');if(vi)vi.innerHTML='<div><h3>Cuándo</h3><p>'+(C.visitas||'')+'</p></div><div><h3>Dónde</h3><p>'+(C.direccion||'')+'</p></div><div><h3>Qué vas a ver</h3><p>El proceso de fabricación, los materiales y las terminaciones de nuestras viviendas.</p></div>';
root.innerHTML=tabs();b=root.querySelector('#qb');draw();
root.addEventListener('click',function(e){
var t=e.target.closest('[data-t]'),c=e.target.closest('[data-v]');
if(t){tab=t.dataset.t;[].forEach.call(root.querySelectorAll('[data-t]'),function(x){x.setAttribute('aria-selected',x===t);});i=0;A={};draw();}
else if(c){A[S[i].k]=c.dataset.v;i++;quiz();}
else if(e.target.closest('[data-back]')){i--;quiz();}});
root.addEventListener('submit',function(e){e.preventDefault();var f=e.target,k=f.dataset.f,v=function(n){return f.elements[n]?f.elements[n].value.trim():'';},m;
if(k==='step'){A[S[i].k]=v('v');i++;quiz();return;}
if(k==='end'){m='Hola Estuardo! Quiero cotizar un proyecto.\n\n'+S.map(function(s){return '• '+s.k+': '+A[s.k];}).join('\n')+'\n\nNombre: '+v('nombre')+'\nTeléfono: '+v('tel')+(v('com')?'\nComentarios: '+v('com'):'');}
else{var d=v('dia').split('-').reverse().join('/');m='Hola Estuardo! Quiero agendar una visita a la fábrica.\n\n• Día preferido: '+d+'\n• Horario: '+v('hs')+'\n• Personas: '+v('pe')+'\n\nNombre: '+v('nombre')+'\nTeléfono: '+v('tel');}
open(m);done(m);});
})();
