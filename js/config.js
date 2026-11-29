/* DATOS DEL CLIENTE: completar con la información real de Estuardo */
window.EST_CONFIG={
 /* VIDEO DE LA FÁBRICA (fabrica.html): pegá UNA de las dos opciones. Si ambas están vacías se muestra "Próximamente". */
 video:{youtube:'' /* ej: 'dQw4w9WgXcQ' (el código que va después de v= en el link) */, archivo:'' /* ej: 'video/fabrica.mp4' */, poster:'' /* ej: 'img/video-poster.webp' */},
 instagram:'https://www.instagram.com/casas.modulares.estuardo',
 whatsapp:'5492945697227',
 mensaje:'Hola Estuardo! Quiero hacer una consulta.',
 visitas:'Lunes a viernes, de 9 a 17 h (horario a confirmar)', /* A COMPLETAR */
 direccion:'Dirección de la fábrica: a completar' /* A COMPLETAR */
 ,financiacion:{ /* A COMPLETAR: todos los valores son de EJEMPLO */
  moneda:'USD',
  precios:{'MAITEN · 20 m²':25000,'COHIUE · 30 m²':37500}, /* EJEMPLO */
  cuotas:[6,12,18,24],
  tasaMensual:{6:0,12:0.012,18:0.014,24:0.016},
  anticipoMin:30,anticipoMax:80
 }
 ,rentabilidad:{ /* A COMPLETAR: valores de EJEMPLO. La inversión por unidad sale de financiacion.precios */
  tarifaNoche:{min:30,max:200,def:80},
  ocupacion:{min:20,max:90,def:55},
  gastosPct:30,
  unidades:[1,2,3,4]
 }
};
