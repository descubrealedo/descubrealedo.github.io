(function(global) {
  'use strict';
  const datos = {
    edificios: {
      '5738801XG2853H': { nombre:'Torre del Homenaje / La Calahorra', osm:1040063523, color:'#d3a283', plantas:3, altura:19.2, tejado:'azotea', modelo:'torre', vista:{a:1.15,b:.34,d:78}, notas:'Tapial rojizo y almenas. Puerta roja y dos huecos en la cara este, según las fotos.' },
      '5738401XG2853H': { nombre:'Iglesia de Santa María la Real', osm:183291009, color:'#d3ab8d', altura:8.3, tejado:'dos aguas', modelo:'iglesia', sinHuecos:true,
        partes:[{en:[27.1,21.8],altura:8.6,color:'#e2cdb6'},{en:[30.8,13.4],altura:5.2,tejado:'una agua',agua:{alero:[[22.2,7.1],[40.6,15.8]],pendiente:.28},color:'#ead9ca'},{en:[26.6,28.7],altura:6.2,color:'#e2cdb6'},
          {en:[39.1,27.8],altura:8.9,color:'#ead8c6'},{en:[36.5,33.3],altura:6.6,color:'#ead8c6'},{en:[41.7,22.6],altura:4.1,tejado:'cuatro aguas',color:'#efe6dc'},{en:[46.4,31.3],altura:9.4,tejado:'cuatro aguas',color:'#e6d3c6'}],
        fachadas:[
          { a:[22.2,7.1], b:[40.6,15.8], piezas:[ // nave baja, sobre el patio de la olivera
            ...[2,5.6,9.2,12.8,16.4].map(m=>({t:'ventana',m,h:3.9,w:.8,alto:.95,hojas:1})),...[4.6,7.8,11,14.2,17.2].map(m=>({t:'ventana',m,h:1,w:1,alto:1.5})),{t:'puerta',m:1.2,w:1.1,alto:2.2,color:'#5d4636'}]},
          // Las dos caras del muro almenado: arco a la plaza y puerta de madera al patio.
          { a:[22.05,7.1], b:[25.65,-2], piezas:[{t:'puerta',m:3.8,w:1.5,alto:2.3,color:'#5d4030'},{t:'ojo',m:4.55,h:2.28,r:.75}]},
          { a:[26.17,-1.8], b:[22.57,7.3], piezas:[{t:'puerta',m:6.9,w:1.3,alto:2.1,color:'#6a3a2c'}]},
          { a:[38.8,19.6], b:[46.1,23.1], piezas:[{t:'ventana',m:1.6,h:1,w:.8,alto:1.1,hojas:1},{t:'puerta',m:4.4,w:1.1,alto:2.2,color:'#4d6a86'}]},
          { a:[46.1,23.1], b:[44.8,25.8], piezas:[{t:'ventana',m:1,h:1.1,w:.8,alto:1.1,hojas:1}]},
          { a:[44.8,25.8], b:[51.8,29.1], piezas:[{t:'ventana',m:5.4,h:6.3,w:.75,alto:1.2,hojas:1},{t:'ventana',m:5.4,h:3.4,w:.75,alto:1.2,hojas:1}]},
          { a:[51.8,29.1], b:[48.1,36.8], piezas:[1.5,5.6].flatMap(m=>[1,4,7].flatMap(h=>[{t:'muro',m:m-.14,h:h-.14,w:1.48,alto:1.95,color:'#f5f1ea'},{t:'ventana',m,h,w:1.2,alto:1.65},{t:'reja',m:m-.1,h:h-.05,w:1.4,fondo:.12}]))}], vista:{a:-1.0,b:.36,d:82}, campanarios:[[17.3,22.4],[22.5,11.4]], cimborrio:[41,27.2], notas:'Campanarios en las dos piezas cuadradas de la plaza, con la portada entre ellos. Cimborrio en la cabecera. Según fotos.' },
      '5738802XG2853H': { nombre:'Terraza del castillo', omitirMayorDe:1, notas:'En el Catastro es una planta; en realidad es la terraza pintada junto a la torre. Se dibuja en entorno.plataformas.' },
      // Conjunto de la plaza del Castillo, según el vídeo de dron y las fotos desde la torre.
      '5739110XG2853H': { nombre:'Ayuntamiento de Aledo', osm:13566126593, color:'#ecd3a4',
        cuerpos:[{planta:[[.2,34.6],[6.7,34.7],[7.3,53.9],[-.7,55.3]],altura:5.7,tejado:'dos aguas'},
          {planta:[[.15,34.9],[-.45,48.3],[-7.6,48.6]],plantas:1,altura:1.9,tejado:'una agua',agua:{alero:[[.4,34.6],[-7.6,48.6]],pendiente:.22}}],
        fachadas:[
          { a:[-7.6,48.6], b:[.4,34.6], piezas:[ // patio trasero, a poniente
            {t:'ventana',m:5.2,h:1.4,w:.7,alto:.6,hojas:1},{t:'ventana',m:6.5,h:1.4,w:.7,alto:.6,hojas:1},{t:'ventana',m:7.8,h:1.4,w:.7,alto:.6,hojas:1},
            ]},
          { a:[-.7,55.3], b:[.2,34.6], cota:1.6, piezas:[{t:'ojo',m:14.5,h:6.2,r:.55}]},
          { a:[6.7,34.7], b:[7.3,53.9], alto:5.6, color:'#efe1cf', piezas:[ // fachada de la plaza
            {t:'puerta',m:8.9,w:1.6,alto:2.7},{t:'ventana',m:2,h:1,w:1.1,alto:1.5},{t:'ventana',m:5.4,h:1,w:1.1,alto:1.5},{t:'ventana',m:13,h:1,w:1.1,alto:1.5},{t:'ventana',m:16.4,h:1,w:1.1,alto:1.5},
            {t:'ventana',m:1.9,h:3.5,w:1.1,alto:1.8},{t:'ventana',m:5.4,h:3.5,w:1.1,alto:1.8},{t:'ventana',m:9.1,h:3.4,w:1.2,alto:2},{t:'ventana',m:13,h:3.5,w:1.1,alto:1.8},{t:'ventana',m:16.4,h:3.5,w:1.1,alto:1.8},
            {t:'balcon',m:4.6,h:3.1,w:10.2,fondo:.75,alto:.05,color:'#3b332d'},{t:'reja',m:4.6,h:3.2,w:10.2,fondo:.62},
            {t:'bandera',m:8.2,h:5.3,colores:['#c8102e','#f1bf00','#c8102e']},{t:'bandera',m:9.7,h:5.3,colores:['#9c1f3a']},{t:'bandera',m:11.2,h:5.3,colores:['#1f3f93']}]}],
        notas:'Crema, con ojo de buey y tres ventanitas a poniente, balcón corrido y banderas a la plaza. El número de ventanas de la plaza es aproximado.' },
      '5738301XG2853H': { color:'#efd9c8', partes:[{en:[2.85,28],tejado:'una agua'}], fachadas:[
          { a:[-5.6,27.1], b:[-5.4,24.4], alto:5.8, color:'#f0dccd', piezas:[{t:'ventana',m:1,h:1,w:.85,alto:1.05,color:'#4a4340'},{t:'ventana',m:1.35,h:3.9,w:.7,alto:.8}]},
          { a:[-1.3,29.4], b:[-5.6,27.1], alto:5.8, color:'#f0dccd', piezas:[{t:'ventana',m:2.6,h:3.7,w:.8,alto:1.1},{t:'ventana',m:1,h:3.7,w:.8,alto:1.1},{t:'ventana',m:2.6,h:1,w:.7,alto:.9}]},
          { a:[-1.1,29.5], b:[-1.2,24.5], cota:7.4, alto:3.4, color:'#cbbfae', piezas:[{t:'puerta',m:2.9,w:1,alto:2.1,color:'#7a4026'},{t:'caja',m:.5,h:2.7,w:4.2,alto:.18,fondo:.5,color:'#2f7f78'}]}],
        notas:'Esquina: terraza con puerta marrón y barra de toldo verde.' },
      '5738302XG2853H': { color:'#ecd2bd', partes:[{en:[-3.25,22.8],tejado:'azotea'},{en:[2.95,20.6],plantas:3}], fachadas:[
          { a:[-5.4,24.4], b:[-5.3,21.1], alto:5.9, color:'#e7c5a6', piezas:[{t:'puerta',m:.3,w:.9,alto:2.1,color:'#7a4026'},{t:'ventana',m:1.6,h:1,w:1.4,alto:1.1},
            {t:'balcon',m:.05,h:2.75,w:3.2,color:'#b98d5c',fondo:.6},{t:'toldo',m:.2,h:5,w:2.9,color:'#d8cfc4',caida:.6,fondo:.75},{t:'caja',m:0,h:5.75,w:3.3,alto:.85,fondo:.14,color:'#c08d56'}]},
          { a:[-1.2,24.5], b:[-1.1,21.7], cota:8, alto:2.9, color:'#f1ebe2', piezas:[{t:'puerta',m:.9,w:.95,alto:2.05,color:'#7a4026'},{t:'tejadillo',m:0,h:2.75,w:2.8,fondo:.9,caida:.35}]}],
        notas:'Balcón ocre con toldo y terraza con puerta marrón.' },
      '5738303XG2853H': { color:'#ebc3a6', partes:[{en:[-.2,18.85],tejado:'dos aguas',girar:true}], fachadas:[
          { a:[-5.3,21.1], b:[-5.1,15.8], alto:6, color:'#ecc3a8', piezas:[{t:'ventana',m:.7,h:1,w:1.4,alto:1.25},{t:'puerta',m:3.4,w:.95,alto:2.2,color:'#737a86'},
            {t:'ventana',m:.6,h:3.7,w:1.4,alto:1.1},{t:'caja',m:2.3,h:4.6,w:.75,alto:.6,fondo:.3,color:'#eeeeea'},{t:'ventana',m:3.3,h:3.4,w:1.4,alto:1.6,persiana:'#8a563c'},{t:'tejadillo',m:-.1,h:6.5,w:5.5,fondo:.7,caida:.5}]},
          { a:[-3.2,21.2], b:[-3,16], cota:8.5, alto:3.3, color:'#ecc3a8', piezas:[{t:'ventana',m:1.5,h:.8,w:2.7,alto:1.7,hojas:4,color:'#6f8f84'},{t:'caja',m:.2,h:1.8,w:.75,alto:.6,fondo:.3,color:'#eeeeea'}]}],
        notas:'Ventanal verde arriba, tejadillo de teja y puerta gris.' },
      '5739805XG2853H': { color:'#e9e6df', plantas:2, fachadas:[
          { a:[12,45], b:[32.9,43.6], alto:5.8, color:'#eceae4', piezas:[1,4.6,8.2,11.8,15.4,18.4].flatMap(m=>[{t:'ventana',m,h:3.6,w:1.5,alto:1.5,color:'#8d9499'},{t:'ventana',m:m-.2,h:.5,w:1.9,alto:2,color:'#8d9499'}])}],
        notas:'Arrabal Taberna y su edificio: blanco, carpintería gris y teja anaranjada. La planta baja está tapada en las fotos.' },
      // El solar con tapia junto al Ayuntamiento figura edificado en el Catastro; en el vídeo está vacío.
      '5639708XG2853H': { omitirMayorDe:1, notas:'Solar.' }, '5639709XG2853H': { omitirMayorDe:1, notas:'Solar.' },
      '5639503XG2853H': { color:'#f1ede4', tejado:'dos aguas', fachadas:[
          { a:[-38,17.8], b:[-35.2,6], piezas:[{t:'ventana',m:2.2,h:1.2,w:1.2,alto:1,hojas:3},{t:'ventana',m:5.2,h:1.2,w:.9,alto:1.1},{t:'ventana',m:7.4,h:1.2,w:.6,alto:.8,hojas:1},{t:'ventana',m:9.6,h:1.2,w:.8,alto:1.1}]}],
        notas:'Casa baja blanca al borde de la peña.' },
      '5639502XG2853H': { color:'#f0ebe0', notas:'Blanca, con terraza roja.' },
      '5639710XG2853H': { color:'#dc9b80', fachadas:[
          { a:[-31.1,54.9], b:[-23.9,38.5], piezas:[1,5.4,9.8,14].flatMap((m,i)=>i%2?[{t:'puerta',m,w:2.6,alto:2.2,color:'#5a3426'}]:[{t:'ventana',m,h:.7,w:1.1,alto:1.4},{t:'puerta',m:m+1.7,w:1,alto:2.1}])},
          { a:[-28.1,51.3], b:[-22.8,43.6], cota:2.3, piezas:[{t:'ventana',m:1,h:.1,w:1.3,alto:2},{t:'ventana',m:4,h:.1,w:1.3,alto:2},{t:'ventana',m:7,h:.1,w:1.3,alto:2}]}],
        notas:'Adosados color salmón con cocheras abajo.' },
      '5644718XG2854D': { color:'#f3f1ec', partes:[{en:[-36.45,508.35],altura:4.2}], fachadas:[
          { a:[-32.7,507.1], b:[-33.1,511.1], piezas:[{t:'ventana',m:.8,h:2.2,w:2.4,alto:1.3,hojas:3},{t:'reja',m:.8,h:2.25,w:2.4,fondo:.06}]},
          { a:[-33.7,505.7], b:[-32.7,507.1], piezas:[] }],
        notas:'Ala blanca junto a La Muralla, con ventanal de madera y reja.' },
      '5644719XG2854D': { nombre:'La Muralla', color:'#dcc6b2', vista:{a:.93,b:.3,d:38}, partes:[{en:[-40.45,503.9],altura:4.1,tejado:'una agua'},{en:[-38.2,506.6],altura:4.1,tejado:'azotea'}], fachadas:[
          { a:[-38.1,499.9], b:[-33.7,505.7], alto:4, color:'#dcc6b2', piezas:[
            {t:'caja',m:.3,h:0,w:2.5,alto:1.05,fondo:.3,color:'#cdb49f'},{t:'ventana',m:.45,h:1.15,w:2.1,alto:1.15,color:'#8d8880'},
            {t:'toldo',m:-.5,h:3,w:3.4,caida:.6,fondo:2,color:'#d5c3a8'},
            {t:'caja',m:.4,h:3.1,w:2.5,alto:.72,fondo:.1,color:'#efece8'},{t:'letras',m:.6,h:3.3,alto:.3,texto:'LA MURALLA',fondo:.125,color:'#4d1d18'},
            {t:'caja',m:3.4,h:3.2,w:2.8,alto:.5,fondo:.1,color:'#f2f3f5'},{t:'caja',m:3.4,h:3.64,w:2.8,alto:.1,fondo:.12,color:'#2f4fa3'},{t:'caja',m:6.35,h:3.1,w:.14,alto:.75,fondo:.5,color:'#2f4fa3'},
            {t:'caja',m:3,h:0,w:5.6,alto:1.1,fondo:2.3,color:'#97694a'},{t:'caja',m:3.1,h:1.1,w:5.4,alto:1.25,fondo:2.2,color:'#4a3d35',material:4},
            {t:'caja',m:3,h:1.1,w:.18,alto:1.3,desde:2.1,fondo:2.3,color:'#5a4028'},{t:'caja',m:5.8,h:1.1,w:.2,alto:1.3,desde:2.1,fondo:2.3,color:'#5a4028'},{t:'caja',m:8.4,h:1.1,w:.2,alto:1.3,desde:2.1,fondo:2.3,color:'#5a4028'},
            {t:'caja',m:2.9,h:2.35,w:5.8,alto:.6,fondo:2.4,color:'#3f2a1f'},{t:'caja',m:3.4,h:2.58,w:4.8,alto:.11,fondo:2.42,color:'#e6dccd'}]}],
        notas:'Según la foto de la fachada: toldo crema, barra a la calle, terraza acristalada marrón y letreros.' }
      ,'30006A00600272': { nombre:'Gasolinera', omitirMayorDe:1000, notas:'La explanada de 2.520 m² figura como una planta en el Catastro: no se levanta.' }
    },
    espacios: {
      plaza: {
        nombre:'Plaza del Castillo', osm:1314342043, color:'#bb8468', plantas:0,
        patio:[[-13,-11],[-8,-12],[-2,2],[6,9],[3,15],[-10,19],[-17,17],[-17,8]],
        pretil:[[[-17,17],[-17,8]],[[-17,8],[-13,-11]]],
        notas:'Pavimento y pretil dibujados a mano entre el camino de OSM y la Picota. Límite aproximado.'
      },
      picota: { nombre:'La Picota', osm:4401884173, color:'#c08d68', plantas:0, notas:'Cilindro grueso de ladrillo y piedra con remate más estrecho, según la foto.' }
    },
    // Ambiente en movimiento. Recorridos a pie y sitios de aparcar, sobre la foto aérea y el vídeo.
    vida: {
      paseos:[[[-8,-4],[0,4],[8,9],[16,6.5],[20,-3],[22,-14],[18,-21]],[[9.5,14],[11,24],[10,36],[10.5,52]],[[-14,-15],[-8,-5],[1,-6.5]]],
      grupos:[[34.5,-12.5,4],[12,26,3],[0,-14,2]],
      conCoches:['Avenida José Antonio','Calle Cruz','Avenida Europa','Avenida de Sierra Espuña'],
      conFarolas:['Avenida José Antonio','Calle Cruz','Calle Colón','Calle Marqués de Aledo','Calle Covadonga','Calle Emilio Rubio','Calle San Ramón'],
      aparcados:[[47.3,19.6,1.75,'#5d6a76'],[47.2,16.8,1.68,'#e9e9e6'],[47.2,14.4,1.62,'#a82b25'],[47.1,12.1,1.6,'#a82b25'],[51,-.2,1.05,'#e9e9e6'],[52.2,-2.2,1.2,'#e9e9e6'],[56.2,30.5,0,'#27292d'],[56.4,35.6,0,'#27292d'],[56.1,21,3.1,'#e9e9e6'],[-14.4,20.6,.8,'#e9e9e6'],[-19.4,17.2,.95,'#dfe3e6']]
    },
    entorno: {
      plataformas:[
        {planta:[[24.5,4],[46.3,3],[46.6,-15.9],[43.4,-25],[40.6,-21.4],[34.6,-18.6],[26.5,-19],[26.2,-11]],cota:5.35,color:'#bd9c7c',suelo:'#b5806f'},
        {planta:[[46.5,38],[58.4,38],[59.4,26],[60.4,12],[57.6,-7.4],[48.9,-11.4],[46.6,-4]],cota:-.45,color:'#c2a585',suelo:'#b5806f'},
        // Patio de la olivera, con su muro de piedra hacia el aparcamiento.
        {planta:[[25,5],[44.6,4.2],[43.4,15.2],[40.6,15.8],[23,7.7]],cota:3.2,color:'#bd9c7c',suelo:'#c9bda8'}],
      rebajes:[{planta:[[43.2,-9],[43.2,3.5],[41.6,8],[41.9,14.6],[46,18],[59,18],[59.8,12],[57.4,-7.4]],cota:-.7},{planta:[[43.2,-5],[43.2,-15],[41.5,-20],[42,-24],[44.2,-27],[49,-28],[54,-12],[52,-5]],cota:-.7}],
      suelos:[{planta:[[49.2,-10.9],[57.1,-7],[59.9,12],[58.9,26],[57.7,26],[57.6,13],[55.6,6],[52.6,-1]],color:'#a56f63'},{planta:[[-13.6,3],[-6,6.5],[-1.6,11.5],[-1.2,15.6],[-3.9,14.5],[-11.9,13.4],[-13.5,9.8]],color:'#a56f63'}],
      barandillas:[
        {linea:[[-14.4,2.4],[-13.9,9.9],[-12.2,13.7],[-3.9,14.8]],sobre:.8},
        {linea:[[45.6,2.6],[45.9,-5.8]]},{linea:[[46,-8.6],[46.2,-15.6],[43.2,-24.4],[40.8,-21],[32.2,-20.2],[18.2,-22.8]]},{linea:[[26.3,-11.4],[26.3,3]]},
        {linea:[[59.1,26],[60.1,12],[57.3,-7.1],[49.2,-11]],sobre:.05}],
      farolas:[[27.2,-12.6],[44.8,-2],[44.6,-14],[24,4.5],[49.5,6.5],[58.6,12.5],[56.6,-5.5],[-7.5,-2],[1.5,9.5],[13.3,9.6],[8.4,24],[9.2,50]],
      anillos:[{en:[36.7,-7.3],dentro:0,fuera:6,color:'#a96d60'},{en:[36.7,-7.3],dentro:6,fuera:8.1,color:'#d8b063'}],
      escaleras:[{a:[49.4,-7.2],b:[46.4,-7.2],ancho:2.4,desde:-.45,hasta:5.35,peldaños:12}],
      arboles:[
        {tipo:'cipres',en:[-10.9,10.8]},{tipo:'cipres',en:[-10.1,8.4]},{tipo:'cipres',en:[-9.4,6.2]},
        {en:[-19.9,-6.4],radio:3.1,alto:7},{en:[-18,-17.5],radio:2.7,alto:6},{en:[38.6,7.5],radio:2.8,alto:5.5,color:'#4d6236'}],
      muros:[
        // Restos excavados en medio de la terraza.
        {linea:[[34.3,3.4],[34.6,-6.4],[39.6,-7]],cota:6.1,grosor:.4,color:'#bb9270',piedra:true},{linea:[[35.6,2.6],[37.6,-4.6]],cota:5.95,grosor:.5,color:'#bb9270',piedra:true},{linea:[[38.9,3.4],[39.4,-6.6]],cota:6,grosor:.4,color:'#bb9270',piedra:true},
        {linea:[[-18.3,25.1],[-10,29.6],[-2.6,33.7]],alto:1.7,grosor:.25,color:'#b9b9b4'},
        {linea:[[-18.3,25.1],[-23.6,38]],alto:1.5,grosor:.25,color:'#b9b9b4'},
        {linea:[[44.5,4.4],[43.3,15]],cota:4.1,grosor:.45,color:'#bd9c7c',piedra:true},
        // Bancal de los cipreses, delante de las tres casas.
        {linea:[[-14.4,2.4],[-13.9,9.9],[-12.2,13.7],[-3.9,14.8]],alto:.85,grosor:.4,color:'#bf9f80',piedra:true},
        {linea:[[22.3,7.2],[25.9,-1.9]],alto:3.1,grosor:.5,color:'#c98f72',almenas:true},
        {linea:[[6.5,4.4],[12.5,5.6],[15.2,3.6],[16.9,-2.7]],alto:1.2,grosor:1.6,color:'#3f5a30',seto:true},
        {linea:[[12.6,2.6],[8.5,3.3],[4.6,2.9],[2.6,1.2],[2.3,-.8],[3.6,-2.8],[6.5,-3.8],[10,-3.8],[12.6,-2.9]],alto:.7,grosor:.4,color:'#bf9f80',piedra:true}],
      notas:'Colocados sobre la foto aérea. Alturas según el vídeo.'
    },
    monumentos: {
      'torre-del-homenaje':1040063523, 'iglesia-de-santa-maria-la-real':183291009,
      'plaza-del-castillo':1314342043, 'la-picota':4401884173,
      'la-muralla':1314342041, 'casco-historico':433067659
    }
  };
  if (typeof module==='object') module.exports=datos;
  else global.ALEDO_SINGULARES=datos;
})(globalThis);

