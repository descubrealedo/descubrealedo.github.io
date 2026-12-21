// El cerro del castillo, de cerca: peña con relieve, explanada de losa, muros, barandillas y pinos.
// Medido sobre la ortofoto del PNOA (IGN). La forma de la roca, las hojas y las losas son dibujo.
(function(global) {
  'use strict';
  const G=typeof module==='object'?require('./geometria.js'):global.ALEDO_GEO;
  const {clamp,mix,contiene,cerca,distancia,lerp2,caja,area}=G;
  // Caja con relieve fino. La esquina del casco (PUEBLO) queda fuera: la zona tiene forma de L.
  const ZONA=[-110,-65,70,215], PUEBLO=[-30,45], CASTILLO=[-60,-65,70,45], OESTE=[-215,-60,-14,410];
  const EXPLANADA=[[-27,.3],[-25.2,-6],[-24,-14],[-20.2,-22],[-15,-25.2],[-6,-26.3],[.4,-26.6],[1,-22.4],[16,-22.4],[26,-19],[26,-1],[22,7.2],[18,15],[13,16.6],[-.4,16.4],[-1,10.5],[-5.5,5],[-8.5,2],[-13,.5]];
  // Borde con muro: punto y altura del muro de contención en ese punto.
  const BORDE=[[-13.2,.45,2.6],[-20,.35,4.6],[-27,.3,5.4],[-25.2,-6,5],[-24,-14,4.2],[-20.2,-22,2.7],[-15,-25.2,1.5],[-6,-26.3,1.1],[.4,-26.6,1]];
  const RAMPA=[[-33.6,1.1],[-13.4,1.1],[-14.4,2.4],[-14.1,9.9],[-12.4,13.7],[-11.6,20.6],[-17,16.6],[-27,7.4],[-35,5.4]];
  const CASA=[[-38,17.8],[-29.5,17.8],[-27,8],[-35.2,6]];
  // Entre la plaza de arriba y la de la iglesia: la cuesta, la terraza con muro y la escalinata.
  const ALTO=5.28, BAJO=3.05;
  const MURO_TERRAZA=[[3.4,-2.76],[2.5,-1.8],[2.05,-.6],[2,.75],[2.35,1.75],[3.05,2.6],[4.2,3.2],[6.5,3.45],[12.2,3.45],[13.15,2.7],[13.7,1.3],[13.9,0],[13.2,-1.9]];
  const TERRAZA=[...MURO_TERRAZA,[13.4,-3.7],[3.6,-3.7]];
  const SETO=[[5.4,4.5],[11.6,5.6],[14.1,5.5],[15.2,3],[17.3,-2.6]];
  const ACERA=[[2,-3.6],[1.1,-2.2],[.7,-.5],[.95,2.1],[2,4.05],[6,6],[10.9,7.8],[13.5,7.4],[11.6,5.6],[5.4,4.5],[4.2,3.2],[3.05,2.6],[2.35,1.75],[2,.75],[2.05,-.6],[2.5,-1.8],[3.4,-2.76]];
  // Escalinata: origen al pie junto al seto, s sube hacia la plaza y w cruza hasta el muro almenado.
  const ESC={o:[14.4,7.4],d:[.417,-.909],s0:1.5,s1:12,ancho:6.5,peldaños:15};
  const subida=(x,n)=>(x-ESC.o[0])*ESC.d[0]+(n-ESC.o[1])*ESC.d[1];
  const enEsc=(s,w)=>[ESC.o[0]+s*ESC.d[0]-w*ESC.d[1],ESC.o[1]+s*ESC.d[1]+w*ESC.d[0]];
  const cota=(x,n)=>4.4+.032*(x+25);
  const cotaCuesta=(x,n)=>{const t=clamp(((x+6)*.6+n*.8-1)/14,0,1);return mix(cota(x,n),BAJO,t*t*(3-2*t)*.5+t*.5);};
  function plazas(x,n,h) {
    const arriba=x<4||n<-19?cota(x,n):mix(cota(x,n),h,clamp((x-4)/6,0,1));
    let z;
    if(contiene(TERRAZA,x,n)&&alTramo(MURO_TERRAZA,x,n)>1.2) return ALTO-.08; // la losa la dibuja obra()
    if(x>13.35&&n<9) {z=mix(BAJO,5.35,clamp((subida(x,n)-ESC.s0)/(ESC.s1-ESC.s0),0,1))-.1;}
    else z=cotaCuesta(x,n);
    z=mix(z,h,clamp((n-12)/4,0,1));
    return mix(z,arriba,clamp((-2.6-n)/1.2,0,1));
  }
  const cotaRampa=(x,n)=>-2.9+.21*(x+33)+.03*Math.max(0,n-5);
  const dentroZona=(x,n)=>x>ZONA[0]&&x<ZONA[2]&&n>ZONA[1]&&n<ZONA[3]&&!(x>PUEBLO[0]&&n>PUEBLO[1])||n>=ZONA[3]&&n<ZONA2[3]&&x>ZONA2[0]&&x<ZONA2[2]&&contiene(NORTE,x,n);
  const borde=(x,n)=>{
    let d=Infinity,m=0;
    for(let i=1;i<BORDE.length;i++) {const a=BORDE[i-1],b=BORDE[i],p=cerca(a,b,x,n),e=Math.hypot(p[0]-x,p[1]-n);
      if(e<d) {d=e;m=mix(a[2],b[2],distancia(a,p)/(distancia(a,b)||1));}}
    return {d,m};
  };
  const alTramo=(r,x,n)=>{let d=Infinity;for(let i=1;i<r.length;i++) {const p=cerca(r[i-1],r[i],x,n);d=Math.min(d,Math.hypot(p[0]-x,p[1]-n));}return d;};
  const alAnillo=(r,x,n)=>{let d=Infinity;for(let i=0;i<r.length;i++) {const p=cerca(r[i],r[(i+1)%r.length],x,n);d=Math.min(d,Math.hypot(p[0]-x,p[1]-n));}return d;};
  // Detrás de la torre. La losa clara llega hasta la barandilla curva; el suelo rojo es la misma plaza con otro
  // color; una terraza más baja al este; y la bajada a los coches, unos escalones y una rampa pegada al muro.
  const CENTRO=[37.2,-11.8], R0=6.45, R1=8.45, ROJA=5.4, MEDIA=4.5, PIE=2.5, COCHES=-.45;
  const CLARA=[[16.3,-2],[26.05,-2],[26.05,-18.3],[32.8,-18.3],[33.7,-20.2],[35.3,-21.4],[39.6,-21.9],[40.2,-23],[40.2,-28.6],[31.8,-25],[24.5,-26.4],[16.3,-27.2]];
  const BARANDA=[[26.05,-11],[26.05,-18.3],[32.8,-18.3],[33.7,-20.2],[35.3,-21.4],[39.6,-21.9],[40.2,-23],[40.2,-28.6]];
  const FOSO=[[33.7,-1.6],[33.7,-11.3],[39.8,-11.3],[39.8,-1.6]];
  const PUNTA=[[33.7,-19.2],[45.4,-19.2],[44.9,-25],[44.3,-28.6],[43.4,-29.7],[41.1,-29.8],[40.2,-28.6],[40.2,-23],[39.6,-21.9],[35.3,-21.4],[33.7,-20.2]];
  const TRASERA=[[26.05,-1.6],[39.8,-1.6],[39.8,-4.4],[46.4,-4.4],[46.4,1.9],[48.4,1.9],[48.4,-19.2],[45.4,-19.2],[44.9,-25],[44.3,-28.6],[43.4,-29.7],[41.1,-29.8],[40.2,-28.6],[40.2,-23],[39.6,-21.9],[35.3,-21.4],[33.7,-20.2],[32.8,-18.3],[26.05,-18.3]];
  const FILO=[[[16.3,-27.2],1.6],[[24.5,-26.4],1.6],[[31.8,-25],1.8],[[40.2,-28.6],2],[[41.1,-29.8],2.4],[[43.4,-29.7],2.6],[[44.3,-28.6],2.8],[[44.9,-25],3],[[45.4,-19.4],3.4],[[48.4,-19.4],2.2]];
  const cotaClara=n=>n>-4?5.1+.13*(-1-n):5.49+.068*Math.min(14.3,-4-n);
  const cotaRampa2=n=>mix(PIE,COCHES,clamp((n+15.6)/17.4,0,1));
  // Cota de lo construido en la parte de atrás, o null si el punto no es obra.
  function trasera(x,n) {
    if(x<-33&&n>20) return firme(x,n);
    if(x<26||x>48.5||n>2||n<-30||!contiene(TRASERA,x,n)) return null;
    if(contiene(FOSO,x,n)) return 4.2;
    if(x>=46.4) return cotaRampa2(n);
    if(n<-19.2) return ROJA;
    if(x>=39.8&&n>-15.9) return MEDIA;
    if(x>=42.7) return mix(MEDIA,PIE,(x-42.7)/3.7);
    if(n<-17&&x>35) return mix(ROJA,MEDIA,clamp((x-35)/4.8,0,1));
    if(x>=39.8) return MEDIA;
    return mix(n>-11?cotaClara(n):mix(cotaClara(-11),ROJA,clamp((-11-n)/5,0,1)),ROJA,clamp((x-26.05)/4,0,1));
  }
  function sueloTrasero(x,n,h) {
    const y=trasera(x,n);if(y!==null) return y-.75;
    if(contiene(CLARA,x,n)) return (n<-11?alTramo(BARANDA,x,n):26.05-x)<1.3?ROJA-.75:mix(h,cotaClara(n),clamp((x-19)/4+(n<-9.5?1:0),0,1));
    // Peña entre el patio y la terraza, y entre la rampa y la placeta de los coches.
    if(x>=39.8&&x<46.4&&n>-4.4&&n<=.2) return Math.min(h,mix(3.2,cotaRampa2(n)-.5,clamp((x-40)/6,0,1)));
    if(x>=48.4&&x<52.5&&n>-19.4&&n<1.9) return Math.min(h,mix(cotaRampa2(n)-.35,-.7,clamp((x-48.4)/2.2,0,1)));
    if(x>14&&n<-18) {
      let d=Infinity,z=0;for(let i=1;i<FILO.length;i++) {const a=FILO[i-1],b=FILO[i],p=cerca(a[0],b[0],x,n),e=Math.hypot(p[0]-x,p[1]-n);
        if(e<d) {d=e;z=(p[0]>45.4?PIE:p[0]>40.3?ROJA:cotaClara(p[1]))-mix(a[1],b[1],distancia(a[0],p)/(distancia(a[0],b[0])||1));}}
      if(d<6) h=mix(Math.min(Math.max(h,z-.3-1.3*d),z+.2*d),h,clamp((d-3.5)/2.5,0,1));
    }
    return h;
  }
  // Final de la calle Cruz: explanada del club de petanca, con sus casetas. Medido sobre la ortofoto del PNOA.
  const EXPLANADA_N=[[-173.5,417],[-147,398.5],[-139.5,396],[-133,433],[-137,455],[-150,456],[-166,444],[-175,428]], COTA_EXPL=-34.6;
  // Segunda parcela fina del relieve: la calle Cruz desde la Cruz hasta la explanada, con su ladera de fuera.
  const ZONA2=[-182,215,-50,472];
  const NORTE=[[-59.4,212.7],[-56.1,223],[-55.5,237.8],[-57.1,245.5],[-61.4,256.7],[-69.3,269.5],[-76.9,284.7],[-87.9,302.8],[-97.1,318],[-108.6,333.7],[-120.8,340.1],[-132.3,347.2],[-139,359],[-141.5,372.8],[-141.3,382.6],[-139.7,394.2],[-131,398],[-128,434],[-133,460],[-150,463],[-171,453],[-181,430],[-179,410],[-165,400],[-159.4,397],[-161.2,384.3],[-161.3,370.8],[-157.6,352],[-146.8,333.5],[-130.6,322.8],[-122.2,319.2],[-113.7,307],[-104.9,292.5],[-94.3,275],[-86.7,259.8],[-79,247.6],[-76,239.5],[-75.4,237],[-75.7,226.1],[-78.3,218.9],[-80,212]];
  // ---- Ladera de poniente: la bajada de la calle Cruz, las Cuestas y la Cruz ----
  // Borde de fuera de cada camino (o eje) con su cota: [x,n,y]. Medido sobre la ortofoto; las cotas, del MDT suavizado.
  const suaviza=(L,veces=2)=>{for(let k=0;k<veces;k++) {const r=[L[0]];for(let i=1;i<L.length;i++) {const a=L[i-1],b=L[i];r.push(a.map((v,e)=>mix(v,b[e],.25)),a.map((v,e)=>mix(v,b[e],.75)));}r.push(L[L.length-1]);L=r;}return L;};
  const CALLE=suaviza([[-37.5,20.4,-4.3],[-38.2,24,-4.45],[-40.2,31,-4.9],[-42.9,40,-5.35],[-46.6,50.5,-6],[-49.3,60,-7],[-51.6,70,-8.7],[-54.1,80,-10.4],[-57.3,90,-11.9],[-59.9,100,-13.5],[-63,110,-15.2],[-65.4,118,-16.5],[-67.2,124,-17.1],[-69.2,131,-17.3],[-71.6,140,-17.3],[-73.2,150,-17.3],[-74.1,160,-17.4],[-74.9,170,-17.6],[-75.2,182,-18],[-72.4,196,-19.6],[-67.8,207,-21.2],[-65,214.5,-22.4],[-61.9,223.9,-22.9],[-61.4,237.6,-23],[-62.7,243.7,-22.85],[-66.6,254,-22.65],[-74.5,266.6,-22.8],[-82.1,281.8,-23.6],[-92.9,299.7,-25.4],[-102,314.7,-27.4],[-112.6,329.4,-29.2],[-123.7,335,-30],[-136.6,343.1,-31.2],[-144.5,356.9,-32.4],[-147.4,372.2,-33.3],[-147.2,383.1,-33.9],[-145.5,395,-34.5]],1);
  const ALTA=suaviza([[-45.5,58.6,-6.95],[-46.5,64,-6.3],[-46.9,72,-5.3],[-46.9,85,-4.4],[-46.7,94,-3.7],[-46.1,102,-2.9],[-45.6,111,-1.9],[-45,118.8,-.9]],1);
  const ZIGZAG=suaviza([[-65.6,118.2,-16.65],[-65.4,111.5,-17.9],[-65.9,100,-20.7],[-67.1,90.5,-23.6],[-69.3,87.4,-24.75],[-71.6,90.2,-25],[-72.6,98.4,-25.7],[-75.2,107.3,-26.7],[-80,117.5,-28.6],[-83.6,124.4,-30],[-86.9,129.3,-31],[-88.6,127,-31.6],[-89.1,114.8,-34],[-90,104,-36.3],[-90.1,94,-38],[-90.4,88.4,-38.8],[-92.6,88.4,-39.4],[-95,94,-40.7],[-98,100.5,-42.6],[-100.6,104,-43.8]],2);
  const PISTA=[[-103.4,-15],[-103.2,13],[-105.3,20],[-107.3,33],[-107,42],[-105.4,54],[-103.4,66],[-101.8,80],[-101.6,96],[-103.2,106],[-106.4,118],[-109,128]];
  const RELLANO=[[-73.7,90.2],[-71.4,91.6],[-68.9,91],[-66.6,87.1],[-67.9,83.9]], COTA_RELLANO=-24.9;
  const CRUZ=[-67.5,119.2];
  const ANCHO=3.9, ANCHO_ALTA=4.1, MEDIO=1.2;
  // Punto más próximo de una línea: distancia con signo (positivo a la izquierda, hacia el pueblo), cota y avance.
  const junto=(L,x,n,tope=1e9)=>{
    let d=tope,r=null;
    for(let i=1;i<L.length;i++) {const a=L[i-1],b=L[i];if((n<a[1]-d&&n<b[1]-d)||(n>a[1]+d&&n>b[1]+d)) continue;const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(n-a[1])*v)/(u*u+v*v||1),0,1),X=a[0]+u*t-x,N=a[1]+v*t-n,e=Math.hypot(X,N);
      if(e<d) {d=e;const fin=(i===1&&t===0)||(i===L.length-1&&t===1);r={d,s:(u*-N-v*-X)>0?d:-d,y:(a[2]||0)+((b[2]||0)-(a[2]||0))*t,fin,n:a[1]+v*t};}}
    return r;
  };
  // El tramo va de sur a norte, así que el pueblo (este) queda a la derecha: s negativo.
  const tabla=(T,n)=>{if(n<=T[0][0]) return T[0][1];for(let i=1;i<T.length;i++) if(n<T[i][0]) return mix(T[i-1][1],T[i][1],(n-T[i-1][0])/(T[i][0]-T[i-1][0]));return T[T.length-1][1];};
  const PARED=[[44,0],[50,2.4],[60,2.6],[72,3.2],[85,5.4],[100,7.4],[115,6.5],[135,5],[150,5.5],[180,4.5],[205,2],[214,1],[222,0]];
  const PIE_PENA=[[20,-15.5],[30,-16.6],[45,-17.6],[60,-17.8],[75,-19.2],[90,-21.2],[100,-22.2],[108,-21.5],[114,-19.5],[118,-17.4]];
  // Cota del firme, o null fuera de los caminos. holgura ensancha la franja.
  function firme(x,n,holgura=0) {
    if(x>-33||x<-180||n<20.5||n>472) return null;
    if(n>395&&contiene(EXPLANADA_N,x,n)) return COTA_EXPL;
    if(x<-102&&n<214.5||n>396.5) return null;
    let q=junto(CALLE,x,n,9);
    if(q&&!q.fin&&-q.s>-holgura&&-q.s<ANCHO+holgura) return q.y;
    if(n>56&&n<120) {q=junto(ALTA,x,n,9);if(q&&!(q.fin&&q.d>holgura)&&-q.s>-holgura&&-q.s<ANCHO_ALTA+holgura) return q.y;}
    if(x<-63&&n>82&&n<132) {
      q=junto(ZIGZAG,x,n,5);if(q&&q.d<MEDIO+holgura) return q.y;
      if(contiene(RELLANO,x,n)||holgura&&alAnillo(RELLANO,x,n)<holgura) return COTA_RELLANO;
    }
    return null;
  }
  function sueloOeste(x,n,h) {
    if(x>-33||n<20) return h;
    const peso=clamp((n-20)/3,0,1)*clamp((472-n)/6,0,1),h0=h;
    let q=junto(CALLE,x,n,22);
    if(q) {
      const d=-q.s-ANCHO,z=q.y;
      if(d>0&&q.n>214) h=mix(z+.12,h,clamp(d/1.5,0,1));
      else if(d>0) { // pared de roca por dentro
        const alto=tabla(PARED,q.n);
        h=Math.min(Math.max(h,z+Math.min(3.1*d,alto+.28*d)*clamp((20-d)/6,0,1)-60*clamp((d-14)/6,0,1)),z+(q.n<46?.12:.2)+4.2*d);
      } else if(q.s<0) h=z;
      else if(q.n<118.5) { // cortado bajo el pretil, con entrantes y salientes
        q.d=Math.max(Math.min(q.d,.8),q.d+2.6*(ruido(x*.21+4,2,n*.21)-.5)+1.1*(ruido(x*.6,5,n*.6)-.5));
        h=Math.min(Math.max(h,z-.35-3.4*Math.max(0,q.d-1)),Math.max(z-.3-.35*q.d-3.6*Math.max(0,q.d-1.2),tabla(PIE_PENA,q.n)-.12*q.d));
      } else h=mix(Math.min(Math.max(h,z-.25-.75*q.d),z-.12-.1*q.d),h,clamp((q.d-5)/6,0,1));
    }
    if(n>55&&n<122) {
      q=junto(ALTA,x,n,9);
      if(q&&!q.fin) {const d=-q.s-ANCHO_ALTA;
        if(q.s<0&&d<=0) h=q.y;
        else if(d>0) h=Math.min(Math.max(h,q.y-.1),q.y+.1+1.5*d);
        else h=Math.min(h,q.y-.5-1.1*q.d);}
    }
    if(x<-60&&n>78&&n<136) {
      q=junto(ZIGZAG,x,n,7);
      if(q) {const d=Math.max(0,q.d-MEDIO);h=mix(Math.min(Math.max(h,q.y-1.1*d),q.y+1.7*d),h,clamp((d-3.5)/2,0,1));}
      const r=contiene(RELLANO,x,n)?0:alAnillo(RELLANO,x,n);if(r<4) h=mix(Math.min(Math.max(h,COTA_RELLANO-1.6*r),COTA_RELLANO+1.4*r),h,clamp((r-2)/2,0,1));
    }
    if(n>380) {const r=contiene(EXPLANADA_N,x,n)?0:alAnillo(EXPLANADA_N,x,n);if(r<7) h=mix(COTA_EXPL-.02,h,clamp(r/7,0,1));}
    const f=firme(x,n,-.25);if(f!==null) h=f-.5;
    return mix(h0,h,peso);
  }
  // Salto en el suelo con hierba o piedra: bancos de caliza casi horizontales, como los de la ladera.
  const caliza=(x,n)=>clamp((-56-x)/5,0,1)*clamp((122-n)/10,0,1)*clamp((x+104)/6,0,1)*clamp((n+40)/20,0,1);


  // ---- Barranco bajo la calle Cruz, al norte de la Cruz: pinar espeso ----
  // Borde del barranco (la calle y las casas quedan fuera). Medido sobre la ortofoto del PNOA.
  const BARRANCO=[[-215,213],[-65,213],[-62.5,228],[-62.5,244],[-67,256],[-75,269],[-82.5,284],[-93,302],[-102,317],[-112,329.5],[-121,334],[-134,342],[-140,353],[-147.5,372],[-147,395],[-150,405],[-215,405]];
  // Por el oeste y el sur el pinar se funde con los árboles del resto del mapa: allí se reparten al azar.
  const fundido=(x,n)=>clamp(Math.min(x+215,n-213)/48,0,1);
  const sorteo=(x,n)=>{const v=Math.sin(x*91.7+n*47.3)*43758.5;return v-Math.floor(v);};
  const enBarranco=(x,n)=>n>213&&n<405&&x<-62&&contiene(BARRANCO,x,n)&&sorteo(x,n)<fundido(x,n);
  // Un pino por copa oscura de la ortofoto: x, n, radio de la copa.
  const PINOS_B=[-196.1,213.3,3.5,-126.6,213.8,3.5,-203.2,218,3.5,-195.9,217,3.5,-147.3,216.9,3.5,-154.7,221.5,3.5,-147.2,221.1,3.5,-122.3,227.8,3.5,-102.5,228,3.5,-126.3,232,3.5,-210.1,235.5,3.5,-137.1,234.5,3.5,-199.8,242.3,3.5,-144.4,242,3.5,-207.3,249.6,3.5,-151.4,248.5,3.5,-146.9,249.3,3.5,-209.8,252.3,3.5,-150.5,253,3.5,-73.5,253,3.5,-158.3,256.5,3.5,-147.5,255.3,3.5,-171.9,263.2,3.5,-186.1,266,3.5,-185.5,269.4,3.5,-213.4,273,3.5,-203,273.4,3.5,-199.4,273.8,3.5,-189.1,273.2,3.5,-161.6,272.8,3.5,-157.4,274.2,3.5,-207.2,276.6,3.5,-164.7,277.2,3.5,-207.6,280.3,3.5,-190.1,280.5,3.5,-203.6,284.6,3.5,-193.2,284.3,3.5,-197.2,287.4,3.5,-192.9,287.8,3.5,-120.2,288.2,3.5,-213.4,290.5,3.5,-206.5,294.1,3.5,-190,294.8,3.5,-139.9,294.8,3.5,-211.1,298.4,3.5,-203.6,297.5,3.5,-199.9,298.2,3.5,-108.7,297.7,3.5,-207.3,302,3.5,-193.6,301.9,3.5,-112.7,300.9,3.5,-192.5,305.7,3.5,-151.6,304.7,3.5,-144.5,304.5,3.5,-123.6,304.8,3.5,-207.6,308.2,3.5,-203.9,307.8,3.5,-182.4,308.1,3.5,-160.8,308.9,3.5,-154.7,308,3.5,-151.6,309.2,3.5,-126.8,308.6,3.5,-210.4,312.7,3.5,-206.5,311.5,3.5,-193.3,311.5,3.5,-158.1,312.3,3.5,-154.2,311.9,3.5,-147.3,311.9,3.5,-126.5,312.5,3.5,-203.2,315.4,3.5,-150.4,315,3.5,-147.1,316,3.5,-134.1,315,3.5,-140.4,318.8,3.5,-204.1,322.8,3.5,-147.1,322.4,3.5,-130.5,321.9,3.5,-164.8,325.6,3.5,-161.4,325.4,3.5,-147.6,325.9,3.5,-203.9,329.8,3.5,-161.9,329.6,3.5,-147.2,329.4,3.5,-211.2,333,3.5,-207.1,333.4,3.5,-207.3,336.7,3.5,-182.5,343.8,3.5,-196.9,350.6,3.5,-181.9,350.9,3.5,-193.2,353.8,3.5,-189,353.8,3.5,-179,354.1,3.5,-190,357.4,3.5,-196.3,360.6,3.5,-192.7,361.6,3.5,-186.2,382,3.5,-182.7,382.7,3.5,-186,386.2,3.5,-179.6,385,3.5,-181.9,388.7,3.5,-178.5,389.1,3.5,-206.4,214.6,3.4,-202.9,214.5,3.4,-190,214.3,3.4,-165.1,214.1,3.4,-140.8,214,3.4,-136.6,213.3,3.4,-154.9,218,3.4,-151.5,217.6,3.4,-129.7,217.7,3.4,-108.7,217.3,3.4,-119.9,220.6,3.4,-116.4,220.7,3.4,-116.2,224.8,3.4,-112.8,225.1,3.4,-91.6,224.5,3.4,-210.6,227.7,3.4,-80.5,228.6,3.4,-92,231.8,3.4,-148.1,241.4,3.4,-164.4,248.8,3.4,-140,248.6,3.4,-199.6,252.7,3.4,-165.2,255.9,3.4,-91.1,255.7,3.4,-203.5,258.9,3.4,-162.1,258.9,3.4,-154,259.7,3.4,-168.5,266.9,3.4,-175.7,270.2,3.4,-123.4,270,3.4,-200.6,277.7,3.4,-203.1,281.2,3.4,-196.3,280.6,3.4,-137,280.1,3.4,-120.2,280.1,3.4,-105.8,280.8,3.4,-176.1,284.1,3.4,-122.3,284,3.4,-196.4,291,3.4,-185.7,297.7,3.4,-143.5,298.1,3.4,-136.4,298.4,3.4,-126.6,298.1,3.4,-140.5,300.9,3.4,-119.3,302.1,3.4,-185.5,305.2,3.4,-147.9,304.6,3.4,-213.5,307.9,3.4,-144.1,308.1,3.4,-133.9,308.4,3.4,-182.8,311.5,3.4,-144,312,3.4,-140.5,312.3,3.4,-137,312.6,3.4,-130.7,311.7,3.4,-206.9,315.3,3.4,-210,319.5,3.4,-203.2,319.4,3.4,-116.6,318.9,3.4,-199.4,322.9,3.4,-150.5,322.1,3.4,-203.4,326.5,3.4,-158.1,326.2,3.4,-209.9,329.6,3.4,-203.9,336.7,3.4,-183.1,340.2,3.4,-199.5,353.9,3.4,-164.8,353.3,3.4,-153.9,391.9,3.4,-168.8,399.6,3.4,-186.2,403.6,3.4,-161.6,213.7,3.3,-154.5,214.7,3.3,-160.8,221.3,3.3,-95.3,220.7,3.3,-77.6,225.2,3.3,-66.8,228,3.3,-134.1,232,3.3,-84.7,231.3,3.3,-172.2,235.2,3.3,-95.1,234.6,3.3,-196.3,238.2,3.3,-140.3,239.1,3.3,-161.9,241.9,3.3,-204.1,245.2,3.3,-147.3,244.9,3.3,-204,252,3.3,-169.1,259.5,3.3,-95.4,260,3.3,-189.9,267.1,3.3,-206.6,272.9,3.3,-115.5,273.9,3.3,-196.4,276.7,3.3,-210.6,284.5,3.3,-174.9,287.9,3.3,-200.7,290.4,3.3,-171.3,290.6,3.3,-147.7,291.7,3.3,-144.1,291.2,3.3,-200.2,294.5,3.3,-176.1,293.8,3.3,-122.6,297.3,3.3,-158.2,304.6,3.3,-123.5,308.9,3.3,-105,311.9,3.3,-189.4,319.5,3.3,-136.7,319.1,3.3,-185.5,322.1,3.3,-190,332.4,3.3,-178.9,343.3,3.3,-203.6,347.5,3.3,-193.7,347.4,3.3,-176.2,350.6,3.3,-183,358.2,3.3,-186.2,378.2,3.3,-210.9,213.8,3.2,-122.7,213.9,3.2,-88.5,213.7,3.2,-126.1,221,3.2,-144,223.9,3.2,-84.9,227.6,3.2,-137.6,231.1,3.2,-120.1,231,3.2,-109.2,234.7,3.2,-207.1,238.6,3.2,-202.9,239.1,3.2,-143.6,238.6,3.2,-137.1,238,3.2,-193,241.8,3.2,-137.1,241.7,3.2,-116.5,249.2,3.2,-203.7,255.5,3.2,-150.6,256.5,3.2,-147.5,259.4,3.2,-210,262.6,3.2,-181.9,263.1,3.2,-157.8,263.7,3.2,-175,266.6,3.2,-164.6,266.6,3.2,-160.9,265.9,3.2,-123.5,266.6,3.2,-113,267,3.2,-210,270.1,3.2,-193.1,273.7,3.2,-136.7,274.1,3.2,-126,274,3.2,-206.9,284.4,3.2,-200,283.6,3.2,-183,284.1,3.2,-140.6,284.1,3.2,-206.9,290.5,3.2,-183,290.9,3.2,-140,290.6,3.2,-122.7,294,3.2,-200.2,305.5,3.2,-109.6,304.8,3.2,-98.3,304.3,3.2,-105.7,308.5,3.2,-161.6,314.8,3.2,-158.3,315.6,3.2,-123.6,319.1,3.2,-154.3,322.9,3.2,-116,323,3.2,-190.2,329,3.2,-204,340.2,3.2,-186.6,340.1,3.2,-206.6,342.8,3.2,-202.8,344.1,3.2,-157.4,347.2,3.2,-182.5,354.5,3.2,-162.1,393.3,3.2,-74.6,218.1,3.1,-206.5,220.9,3.1,-126.3,227.7,3.1,-92.1,228.2,3.1,-207,232.1,3.1,-171.7,231.1,3.1,-91.4,235.5,3.1,-84.1,235.7,3.1,-98,238.1,3.1,-98.2,242.2,3.1,-70.4,241.9,3.1,-112.5,246.1,3.1,-91.6,244.8,3.1,-189.8,256.1,3.1,-130.3,255.9,3.1,-94.7,255.9,3.1,-133,259.1,3.1,-185.8,262.6,3.1,-137.7,263.5,3.1,-92.3,265.9,3.1,-165.5,270.3,3.1,-158.5,270.3,3.1,-178.8,273.3,3.1,-95.1,273.4,3.1,-185.6,276.9,3.1,-112.3,279.9,3.1,-108.8,290.4,3.1,-150.9,301.3,3.1,-101.9,304.9,3.1,-130.2,315.1,3.1,-123.5,315.4,3.1,-210.8,325.9,3.1,-206.8,326.3,3.1,-151.4,326.3,3.1,-133.5,325.8,3.1,-200.3,329.9,3.1,-150.9,329.7,3.1,-203.1,333.2,3.1,-150.9,336.8,3.1,-175.1,343.9,3.1,-199.9,347.3,3.1,-186.7,357.7,3.1,-158,357,3.1,-164.4,364.8,3.1,-161.5,217.4,3,-209.9,220.4,3,-113.1,221.2,3,-84.7,221.7,3,-197.3,246,3,-179.4,245.5,3,-87.7,245.8,3,-74.2,246.1,3,-210.7,249,3,-192.7,248.4,3,-189.2,249.1,3,-105.6,249.5,3,-101.7,259.3,3,-196.4,265.9,3,-204.1,269.9,3,-112.7,270.7,3,-81.2,270.2,3,-172.2,273.6,3,-105.1,276.6,3,-171.8,279.8,3,-151.8,287.4,3,-178.4,291.2,3,-90.9,290.3,3,-183.1,295,3,-196.1,304.4,3,-116.6,308.5,3,-113,309,3,-192.6,314.9,3,-155,315.9,3,-137.5,325.2,3,-179.5,329.8,3,-161.9,333,3,-199.5,337.2,3,-175.6,337,3,-203.7,353.9,3,-200.4,357.3,3,-175.7,357.6,3,-164.5,357,3,-175.9,361.1,3,-151.4,378.9,3,-185.5,213.6,2.9,-116.4,214.4,2.9,-94.3,214.1,2.9,-123.6,217.7,2.9,-199.5,221.6,2.9,-130.1,221,2.9,-157.8,224,2.9,-133.2,224.6,2.9,-199.9,228.1,2.9,-189.6,227.5,2.9,-178.9,228.2,2.9,-203.2,231.6,2.9,-179.5,231.7,2.9,-105.9,232.1,2.9,-150.6,235.4,2.9,-129.8,234.5,2.9,-77.9,238.2,2.9,-74.3,238.9,2.9,-207.1,242.4,2.9,-88.1,241.6,2.9,-162,246.3,2.9,-70.4,245.8,2.9,-101.2,248.7,2.9,-76.8,249.8,2.9,-214.3,252.3,2.9,-144.5,252.3,2.9,-119.1,252.4,2.9,-172.2,256.5,2.9,-210.4,258.9,2.9,-91.2,260.2,2.9,-189.7,263.3,2.9,-112.8,263.3,2.9,-102,263.6,2.9,-210.2,266.4,2.9,-214.2,269.7,2.9,-192.6,270.4,2.9,-182.1,270.4,2.9,-106.2,269.8,2.9,-109.1,273.6,2.9,-143.8,276.4,2.9,-181.9,280.5,2.9,-136.6,283.6,2.9,-169,287.2,2.9,-105.4,287.3,2.9,-192.3,298.5,2.9,-129.9,305.5,2.9,-106.3,304.5,2.9,-195.8,308.3,2.9,-190,309.2,2.9,-189.5,322.8,2.9,-175.4,325.9,2.9,-119.4,326.2,2.9,-165.4,340.4,2.9,-189.5,346.5,2.9,-185.7,346.7,2.9,-179.5,347.4,2.9,-158.1,350.9,2.9,-168.6,363.9,2.9,-150.7,365,2.9,-157.6,371.5,2.9,-168.6,378.3,2.9,-153.9,381.5,2.9,-151,388.9,2.9,-171.3,392.1,2.9,-189.3,399.8,2.9,-164.8,399.7,2.9,-178.5,403.2,2.9,-168.6,214.5,2.8,-113.1,214.5,2.8,-67.4,213.8,2.8,-91.4,217.2,2.8,-193.8,220.1,2.8,-203.6,225.1,2.8,-122.3,224.3,2.8,-87.7,225,2.8,-80.9,225.3,2.8,-192.3,230.9,2.8,-74.2,232.1,2.8,-203.5,235.6,2.8,-199.7,235,2.8,-88,235.6,2.8,-192.6,252.3,2.8,-186.3,256.1,2.8,-154.1,256.2,2.8,-122.7,255.7,2.8,-105.8,255.3,2.8,-77.3,255.7,2.8,-78,260.1,2.8,-204,263,2.8,-196,262.4,2.8,-150.6,262.5,2.8,-172.1,270.1,2.8,-183.1,273.9,2.8,-178.5,277.3,2.8,-211.3,280,2.8,-129.4,279.9,2.8,-189.6,287.3,2.8,-178.4,287.5,2.8,-116.1,287.3,2.8,-189.4,290.6,2.8,-112,294.1,2.8,-179.4,297.5,2.8,-176.1,297.2,2.8,-119.1,298,2.8,-115.5,298.2,2.8,-119.9,309.1,2.8,-192.8,319.3,2.8,-165.4,319.5,2.8,-140.6,326.6,2.8,-126.9,325.3,2.8,-122.9,325.5,2.8,-123.1,329.4,2.8,-192.8,336.7,2.8,-181.9,336.8,2.8,-139.7,339.9,2.8,-157.6,343.5,2.8,-144.2,344.1,2.8,-165.3,346.5,2.8,-188.9,350,2.8,-189.8,378.2,2.8,-175.1,386.3,2.8,-172.1,388.2,2.8,-168.7,389.6,2.8,-165,395.2,2.8,-161.5,399.2,2.8,-186.5,217,2.7,-141.2,218.1,2.7,-70.8,221.3,2.7,-67.1,221.1,2.7,-210,224.4,2.7,-98.3,224,2.7,-175.5,228.3,2.7,-192.4,235.5,2.7,-77.4,234.8,2.7,-185.3,238.4,2.7,-175.7,237.9,2.7,-67.3,238.4,2.7,-182.5,242.5,2.7,-81.4,242.5,2.7,-157.6,245.6,2.7,-154.1,245.8,2.7,-98.9,246,2.7,-188.8,252.9,2.7,-92,252,2.7,-207.5,255.4,2.7,-195.9,256.6,2.7,-178.9,255.9,2.7,-207,259.6,2.7,-175.5,262.7,2.7,-119.4,263,2.7,-178.3,266.2,2.7,-84.6,265.9,2.7,-76.9,266.9,2.7,-154.5,270,2.7,-133.9,270.7,2.7,-168.9,277,2.7,-84.4,277.1,2.7,-112.6,284.5,2.7,-112.7,287.9,2.7,-214.5,294.3,2.7,-95.5,295,2.7,-200.5,311.7,2.7,-112.6,318.7,2.7,-140.9,322.1,2.7,-157.9,332.4,2.7,-154.3,332.8,2.7,-178.8,339.3,2.7,-157.6,340.2,2.7,-175,353.9,2.7,-147,354.4,2.7,-171.8,372,2.7,-158.3,375.4,2.7,-168,381.7,2.7,-161.6,385.7,2.7,-157.8,386.3,2.7,-105.6,214,2.6,-80.9,214.3,2.6,-175.9,217.5,2.6,-165,218,2.6,-81.7,218,2.6,-161.6,224.9,2.6,-66.9,224.7,2.6,-155,227.1,2.6,-150.6,239,2.6,-179,241.9,2.6,-137.4,245.7,2.6,-154.6,252.6,2.6,-126.7,260.1,2.6,-84.8,259.1,2.6,-123,263,2.6,-133.9,277.5,2.6,-186.3,281,2.6,-172.1,283.6,2.6,-115.9,291.6,2.6,-182.4,301.7,2.6,-130.1,301.6,2.6,-199.4,318.9,2.6,-144.5,319.5,2.6,-193.2,340.4,2.6,-161,339.8,2.6,-151.1,343.9,2.6,-210.9,354.6,2.6,-206.5,360.6,2.6,-165.5,371.8,2.6,-151.5,375.6,2.6,-157.8,396,2.6,-84.8,214.6,2.5,-171.7,217.4,2.5,-133.2,217.7,2.5,-87.9,218,2.5,-189.2,220.5,2.5,-78,220.6,2.5,-151.3,224.4,2.5,-129.6,227.6,2.5,-168.2,235.3,2.5,-133.8,242,2.5,-182.1,249.5,2.5,-178.4,249.4,2.5,-80.7,248.7,2.5,-144.1,256.6,2.5,-199.5,259.2,2.5,-164.5,263.2,2.5,-154,263.2,2.5,-151.3,266.7,2.5,-196.1,270,2.5,-102.4,297.7,2.5,-189,302.2,2.5,-116.3,305,2.5,-155,319.5,2.5,-109,319.5,2.5,-193.3,325.8,2.5,-185.6,328.8,2.5,-137.3,328.9,2.5,-175.1,333.5,2.5,-185.6,335.9,2.5,-154.7,349.7,2.5,-162.4,361.7,2.5,-151,361.6,2.5,-171.7,381.4,2.5,-192.7,395.8,2.5];
  // Copa barata para el pinar: bola algo deforme y unas hojas sueltas, sin ruido caro.
  function copa(malla,c,r,tono,s,hojas) {
    const L=6,K=4,a=(i,j)=>{const v=Math.sin(s*12.99+(i%L)*78.23+j*37.7)*43758.5;return v-Math.floor(v);};
    const P=(i,j)=>{const u=i*2*Math.PI/L+(j%2)*.5,f=j*Math.PI/K,e=[Math.cos(u)*Math.sin(f),Math.cos(f),Math.sin(u)*Math.sin(f)],b=j===0||j===K?.9:.78+.34*a(i,j);return [e,[c[0]+e[0]*r[0]*b,c[1]+e[1]*r[1]*b,c[2]+e[2]*r[2]*b]];};
    const v=(w)=>malla.vertice(w[1],w[0],tono.map(t=>t*(.52+.4*(w[0][1]+1)/2)),5,0);
    for(let j=0;j<K;j++) for(let i=0;i<L;i++) {const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);v(A);v(B);v(C);v(A);v(C);v(D);}
    for(let i=0;i<hojas;i++) {const u=a(i,7)*6.283,f=Math.acos(1-1.6*a(i,9)),e=[Math.cos(u)*Math.sin(f),Math.cos(f),Math.sin(u)*Math.sin(f)],p=[c[0]+e[0]*r[0]*.95,c[1]+e[1]*r[1]*.95,c[2]+e[2]*r[2]*.95],g=.55+.5*a(i,3),q=tono.map(t=>t*(.75+.5*a(i,5)));
      malla.vertice(p,e,q,5,0);malla.vertice([p[0]+g,p[1]+g*.3,p[2]],e,q,5,0);malla.vertice([p[0],p[1]-g*.4,p[2]+g],e,q,5,0);}
  }
  // Senda del barranco (OpenStreetMap): sale de la pista junto a las Cuestas, pasa por la Fuente de Allá Abajo y sube al camino de arriba.
  const SENDA=[[-102.4,104.4],[-104.6,111.1],[-107.7,124.2],[-108.4,150.7],[-107.6,186.8],[-102.8,202],[-98.7,212.4],[-99.2,218.4],[-105.7,226.1],[-114.6,232.6],[-122.2,239.6],[-134.5,255.3],[-148.1,273.8],[-159.2,299.2],[-168,314.8],[-168.8,321.6],[-166.5,333],[-168.2,340.8],[-168.3,348.5],[-170.4,359.4],[-171.1,362.9],[-176,369.4],[-181.8,370.6],[-190.1,368.3],[-199.6,361.6],[-206.4,348.4],[-214,336]];
  // Borde de fuera de la calle Cruz desde donde acaba la ladera de la Cruz hasta arriba: x, n y cota del MDT.
  const CALLE_N=[[-65,214.5,-22.4],[-61.9,223.9,-23.36],[-62,227,-23.98],[-61.4,237.6,-23.33],[-62.7,243.7,-22.87],[-66.6,254,-21.96],[-74.5,266.6,-22.85],[-82.1,281.8,-23.49],[-92.9,299.7,-25.34],[-102,314.7,-28.31],[-104.5,318.2,-28.6],[-112.6,329.4,-29.03],[-123.7,335,-30.29],[-136.6,343.1,-32.42],[-144.5,356.9,-32.58],[-147.4,372.2,-32.97],[-147.2,383.1,-33.34],[-145.5,395,-33.79]];
  // Fuente de Allá Abajo (1892): sitio tomado de la ortofoto del PNOA, junto a la senda.
  const FUENTE=[-171.5,303.5];
  // Cota final del suelo: h es la del MDT.
  function suelo(x,n,h) {
    if(!dentroZona(x,n)) return h;
    if(x<-46||n>25) return x<-33&&n>20?sueloOeste(x,n,h):h;
    if(x>16.3&&(x>26||n<-9.5)&&n<2) {if(x<53&&(n<1.9)) return sueloTrasero(x,n,h);}
    if(x>20&&x<=26&&n>=-9.5&&n<-3) return x>24.8&&n<-4?cotaClara(n)-.8:mix(plazas(x,n,h),cotaClara(n)-.03,clamp((x-20)/3,0,1)*clamp(-3-n,0,1));
    if(contiene(EXPLANADA,x,n)) return plazas(x,n,h);
    if(x<4&&n<9&&n>-34) {
      const {d,m}=borde(x,n);
      if(d<7) {const z=cota(x,n)-m;h=mix(Math.min(Math.max(h,z-.3-1.1*d),z+.25*d),h,clamp((d-4)/3,0,1));}
    }
    if(contiene(RAMPA,x,n)) return Math.min(h,cotaRampa(x,n));
    if(x<-26&&x>-46&&n>0&&n<25) {const e=contiene(CASA,x,n)?0:alAnillo(CASA,x,n);h=Math.max(h,-3.4-Math.max(0,e-1.2)*2.6);}
    return x<-33&&n>20?sueloOeste(x,n,h):h;
  }

  const azar=(x,y,z)=>{const v=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return v-Math.floor(v);};
  const s3=t=>t*t*(3-2*t);
  function ruido(x,y,z) {
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=s3(x-i),v=s3(y-j),w=s3(z-k);
    const f=c=>mix(mix(azar(i,j,k+c),azar(i+1,j,k+c),u),mix(azar(i,j+1,k+c),azar(i+1,j+1,k+c),u),v);
    return mix(f(0),f(1),w);
  }
  // Bolos: distancia al centro de celda más próximo. Da panzas redondeadas y huecos entre ellas.
  function bolos(x,y,z) {
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let a=9,b=9;
    for(let c=-1;c<2;c++) for(let e=-1;e<2;e++) for(let f=-1;f<2;f++) {
      const X=i+c,Y=j+e,Z=k+f,d=Math.hypot(X+azar(X,Y,Z)-x,Y+azar(Y,Z,X)-y,Z+azar(Z,X,Y)-z);
      if(d<a) {b=a;a=d;} else if(d<b) b=d;
    }
    return [a,b-a];
  }

  // Parcela fina del relieve. Devuelve vértices de 11 números como el resto del mapa.
  function terreno(sueloFinal,paso,ocupado,Z=ZONA,liso=0) {
    const [x0,n0,x1,n1]=Z,nx=Math.round((x1-x0)/paso)+1,nn=Math.round((n1-n0)/paso)+1,N=nx*nn;
    const H=new Float32Array(N),P=new Float32Array(N*3),v=new Float32Array(N*11),dat=new Float32Array(N*3);
    for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) H[j*nx+i]=sueloFinal(x0+i*paso,n0+j*paso);
    const R=Math.max(1,Math.round(1.5/paso)),h=(i,j)=>H[clamp(j,0,nn-1)*nx+clamp(i,0,nx-1)];
    for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) {
      const k=j*nx+i,x=x0+i*paso,n=n0+j*paso,y=H[k];
      const gx=(h(i-R,j)-h(i+R,j))/(2*R*paso),gn=(h(i,j-R)-h(i,j+R))/(2*R*paso),l=Math.hypot(gx,1,gn),pend=1-1/l;
      const orilla=clamp(Math.min(x-x0,n-n0,x1-x,n1-n,Math.hypot(Math.max(0,PUEBLO[0]-x),Math.max(0,PUEBLO[1]-n)))/6,0,1);
      let libre=liso?0:orilla*(x>-36&&n<20&&(contiene(EXPLANADA,x,n)||contiene(RAMPA,x,n)||contiene(CLARA,x,n)||contiene(TRASERA,x,n))?0:1);
      if(libre) libre*=clamp(ocupado(x,n),0,1);
      const roca=clamp((pend-.10)/.22,0,1), A=libre*(.10+1.5*roca);
      let d=0,hueco=0;
      if(A>.001&&(roca>.04||paso<.4)) {
        const t=1.1*ruido(x*.22,y*.2,n*.22);
        const [a,c]=bolos(x*.30+t,y*.42+t,n*.30),[a2,c2]=bolos(x*.85+3,y*1.05,n*.85+t),[a3,c3]=paso<.4?bolos(x*2.1+t,y*2.6,n*2.1+9):[.6,1];
        const g=ruido(x*.13+5,y*.16,n*.13)-.5,f=ruido(x*2.3,y*2.3,n*2.3)-.5;
        d=A*(1.5*g+1.1*(.62-a)+.44*(.6-a2)+.20*(.6-a3)+.16*f);
        // Cuevas: huecos hondos donde coincide el ruido ancho.
        const cueva=roca*s3(clamp((ruido(x*.19+31,y*.30+8,n*.19)-.60)/.16,0,1));
        d-=libre*1.9*cueva;
        hueco=clamp(roca*(.42*(1-clamp(c/.22,0,1))+.26*(1-clamp(c2/.18,0,1))+.20*(1-clamp(c3/.16,0,1))+.45*clamp(a-.55,0,1))+.38*cueva,0,1);
      }
      // Bancos de caliza de la ladera baja.
      const k2=libre*caliza(x,n);if(k2) {const b=y*.62+1.3*ruido(x*.07,3,n*.07),f2=b-Math.floor(b);d+=k2*(.75*(f2<.8?f2/.8:(1-f2)/.2)-.3)*(.5+ruido(x*.16,7,n*.05));}
      // Hacia fuera de la ladera; en llano, hacia arriba. No se mete por debajo del muro.
      P[k*3]=x+d*gx/l;P[k*3+1]=y+d*(1/l)*.8;P[k*3+2]=-(n+d*gn/l);
      dat[k*3]=1-.78*hueco;dat[k*3+1]=roca*libre;dat[k*3+2]=libre;
    }
    const q=(i,j,e)=>P[3*(clamp(j,0,nn-1)*nx+clamp(i,0,nx-1))+e];
    for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) {
      const k=j*nx+i,a=[0,1,2].map(e=>q(i+1,j,e)-q(i-1,j,e)),b=[0,1,2].map(e=>q(i,j+1,e)-q(i,j-1,e));
      const m=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...m)||1;
      v.set([P[k*3],P[k*3+1],P[k*3+2],m[0]/l,m[1]/l,m[2]/l,dat[k*3],dat[k*3+1],dat[k*3+2],1.25,0],k*11);
    }
    const idx=new Uint32Array(6*(nx-1)*(nn-1));let c=0;
    for(let j=0;j<nn-1;j++) for(let i=0;i<nx-1;i++) {if(x0+(i+.5)*paso>PUEBLO[0]&&n0+(j+.5)*paso>PUEBLO[1]||liso&&[[0,0],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6],[1.9,1.9],[-1.9,1.9],[1.9,-1.9],[-1.9,-1.9]].every(([a,b])=>!dentroZona(x0+(i+.5)*paso+a,n0+(j+.5)*paso+b))) continue;const a=j*nx+i,b=a+1,d=a+nx,e=d+1;idx.set([a,b,d,d,b,e],c);c+=6;}
    const roca=(x,n)=>{const k=clamp(Math.round((n-n0)/paso),0,nn-1)*nx+clamp(Math.round((x-x0)/paso),0,nx-1);return {p:[P[k*3],P[k*3+1],P[k*3+2]],pend:1-v[k*11+4],libre:dat[k*3+2],roca:dat[k*3+1]};};
    return {v,i:idx.subarray(0,c),roca};
  }

  // Follaje: hojas sueltas sobre una masa oscura. r = radios, n = número de hojas, t = tamaño.
  function mata(malla,c,r,cuantas,t,tono,semilla,bulto=.36) {
    const z=k=>azar(semilla*1.7+k,k*.37,semilla),cara=(p,n,q)=>malla.vertice(p,n,q,5,0);
    const punto=(u,f,q)=>{const s=Math.sin(f),e=[Math.cos(u)*s,Math.cos(f),Math.sin(u)*s],b=.98-bulto/2+bulto*ruido(e[0]*2.1+semilla,e[1]*2.1,e[2]*2.1+semilla);return [e,[c[0]+e[0]*r[0]*b*q,c[1]+e[1]*r[1]*b*q,c[2]+e[2]*r[2]*b*q]];};
    const L=cuantas>90?8:5,K=cuantas>90?5:3,osc=tono.map(a=>a*.45);
    for(let i=0;i<L;i++) for(let j=0;j<K;j++) {
      const w=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>punto(a*2*Math.PI/L,b*Math.PI/K,.80));
      for(const o of [[0,1,2],[0,2,3]]) for(const a of o) cara(w[a][1],w[a][0],osc);
    }
    for(let i=0;i<cuantas;i++) {
      const u=z(i)*2*Math.PI,f=Math.acos(1-2*z(i+.5)),[e,p]=punto(u,f,.80+.26*z(i+.25));
      const a=[z(i+.1)-.5,z(i+.2)-.5,z(i+.3)-.5],b=[z(i+.4)-.5,z(i+.6)-.5,z(i+.7)-.5],la=Math.hypot(...a)||1,lb=Math.hypot(...b)||1,g=t*(.6+.8*z(i+.8));
      const n=[e[0]+a[0]*.9,e[1]+.25+a[1]*.9,e[2]+a[2]*.9],ln=Math.hypot(...n),N=n.map(q=>q/ln);
      const luz=(.62+.55*z(i+.9))*(.72+.28*e[1]),q=[tono[0]*luz*(1+.25*z(i+.15)),tono[1]*luz,tono[2]*luz];
      cara(p,N,q);cara(p.map((v,j)=>v+a[j]/la*g),N,q);cara(p.map((v,j)=>v+b[j]/lb*g),N,q);
    }
  }
  const prisma=(malla,p,r0,r1,y0,y1,tono,lados=7,dx=0,dn=0)=>{
    const pt=(i,r,y,k)=>[p[0]+k*dx+r*Math.cos(i*2*Math.PI/lados),y,-(p[1]+k*dn)-r*Math.sin(i*2*Math.PI/lados)];
    for(let i=0;i<lados;i++) malla.quad(pt(i,r0,y0,0),pt(i+1,r0,y0,0),pt(i+1,r1,y1,1),pt(i,r1,y1,1),tono,0,0);
  };
  function pino(malla,p,y,o,q) {
    const {radio,alto,tono,semilla}=o,corteza=[.34,.25,.19],z=k=>azar(semilla,k,k*1.3);
    const y1=y+alto*.42;prisma(malla,p,.26*o.tronco,.17*o.tronco,y-.2,y1,corteza,8,.25,.15);
    const eje=[p[0]+.25,p[1]+.15];
    for(let i=0;i<o.masas;i++) {
      const w=i*2.4+z(i),f=Math.sqrt((i+.4)/o.masas),d=radio*.72*f,h=y+alto*(.50+.40*(1-f*f)*(.65+.35*z(i+9))+.06*z(i+3));
      const c=[eje[0]+d*Math.cos(w),eje[1]+d*Math.sin(w)],r=radio*(.34+.14*z(i+5));
      prisma(malla,eje,.11*o.tronco,.04,y1-.15,h-r*.2,corteza,5,c[0]-eje[0],c[1]-eje[1]);
      mata(malla,[c[0],h,-c[1]],[r,r*.66,r],Math.round(o.hojas*q.hojas/o.masas),o.hoja/q.fino,tono,semilla*9+i);
    }
  }

  // Todo lo construido y plantado del cerro. u = herramientas del mapa (malla, world, color, piso…).
  function obra(u,calidad) {
    const {malla,world,color,piso,prism}=u;
    const piedra=color('#b3906c'),coronacion=color('#c9b08e'),hierro=color('#33393b');
    const tramo=(a,b,g,y0,y1,tono,mat)=>{
      const l=distancia(a,b)||1,n=[(b[1]-a[1])/l*g/2,(a[0]-b[0])/l*g/2],s=(p,k)=>[p[0]+k*n[0],p[1]+k*n[1]];
      const f=typeof y0==='function'?y0:()=>y0,t=typeof y1==='function'?y1:()=>y1;
      prism(malla,[s(a,1),s(b,1),s(b,-1),s(a,-1)],f,t,tono,mat,0);
    };
    const barandal=(a,b,ya,yb)=>verja(malla,world,a,b,ya,yb,hierro);
    // Muro de contención, con pretil y barandilla a trozos como en la plaza.
    let s=0,fuera=1;
    for(let i=1;i<BORDE.length;i++) {
      const A=BORDE[i-1],B=BORDE[i],l=distancia(A,B),k=Math.ceil(l/1.25);
      for(let j=0;j<k;j++) {
        const a=lerp2(A,B,j/k),b=lerp2(A,B,(j+1)/k),za=cota(...a),zb=cota(...b),m=mix(A[2],B[2],(j+.5)/k);
        const o=[(b[1]-a[1])/distancia(a,b),(a[0]-b[0])/distancia(a,b)].map(v=>v*fuera);
        const y=(p,h)=>cota(...p)+h,centro=p=>p;
        tramo(a,b,.62,Math.min(za,zb)-m-2.6,(x,n)=>cota(x,n)+.06,piedra,3.5);
        const fase=(s+j*l/k)%12.5;
        if(i>1&&fase>7.6) {tramo(a,b,.42,(x,n)=>cota(x,n),(x,n)=>cota(x,n)+.82,piedra,3.5);tramo(a,b,.52,(x,n)=>cota(x,n)+.82,(x,n)=>cota(x,n)+.92,coronacion,0);}
        else {tramo(a,b,.70,(x,n)=>cota(x,n)+.06,(x,n)=>cota(x,n)+.16,coronacion,0);barandal(a,b,za+.16,zb+.16);}
      }
      s+=l;
    }
    // Pretil de la rampa roja y de la calle que sube junto a la peña.
    for(const [L,alto] of [[[[-33.8,6],[-33.9,1],[-27.2,.2]],.8],[[[-38.4,18.2],[-38.1,20.9]],.85]]) for(let i=1;i<L.length;i++) {
      const k=Math.ceil(distancia(L[i-1],L[i])/1.4);for(let j=0;j<k;j++) {const a=lerp2(L[i-1],L[i],j/k),b=lerp2(L[i-1],L[i],(j+1)/k),y=Math.max(...[.8,1.6,2.4].map(e=>piso(...((p)=>L[0][0]<-38?[p[0]+e,p[1]]:[p[0]+e*.5,p[1]+(i>1?e:0)])(lerp2(a,b,.5)))));
        tramo(a,b,.45,y-3.4,y+alto,piedra,3.5);tramo(a,b,.55,y+alto,y+alto+.1,coronacion,0);}
    }
    // Murete bajo entre la explanada y la torre.
    const M=[[1.2,-8.6],[.9,-17],[.7,-26.4]];
    for(let i=1;i<M.length;i++) {const k=Math.ceil(distancia(M[i-1],M[i])/1.4);for(let j=0;j<k;j++) {const a=lerp2(M[i-1],M[i],j/k),b=lerp2(M[i-1],M[i],(j+1)/k);
      tramo(a,b,.45,(x,n)=>piso(x,n)-.3,(x,n)=>piso(x,n)+.78,piedra,3.5);tramo(a,b,.54,(x,n)=>piso(x,n)+.78,(x,n)=>piso(x,n)+.87,coronacion,0);}}
    // ---- Detrás de la torre ----
    const rojo=color('#a8655b'),amarillo=color('#d6a94f'),gris=color('#b9b6ae'),clara=color('#dccab0');
    const losa=(p,t,c,g=.6)=>prism(malla,p,(x,n)=>(typeof t==='function'?t(x,n):t)-g,t,c,0,0);
    const muro=(L,top,base,o={})=>{for(let i=1;i<L.length;i++) {const k=Math.ceil(distancia(L[i-1],L[i])/1.4);for(let j=0;j<k;j++) {
      const a=lerp2(L[i-1],L[i],j/k),b=lerp2(L[i-1],L[i],(j+1)/k),T=typeof top==='function'?top:()=>top,B=typeof base==='function'?base:()=>base,g=o.grosor||.42;
      tramo(a,b,g,B,T,piedra,3.5);tramo(a,b,g+.1,T,(x,n)=>T(x,n)+.1,coronacion,0);if(o.baranda) barandal(a,b,T(...a)+.1,T(...b)+.1);}}};
    // Franja clara al borde de la barandilla curva, y suelo rojo a continuación.
    const dentro=BARANDA.map((p,i)=>{ // la misma línea, metida hacia la plaza
      const m=2.1,N=[[i-1,i],[i,i+1]].filter(([a,b])=>a>=0&&b<BARANDA.length).map(([a,b])=>{const A=BARANDA[a],B=BARANDA[b],l=distancia(A,B);return [(B[1]-A[1])/l,(A[0]-B[0])/l];});
      const s=N.length>1?[N[0][0]+N[1][0],N[0][1]+N[1][1]]:N[0],k=m/(s[0]*N[0][0]+s[1]*N[0][1]);return [p[0]+s[0]*k,p[1]+s[1]*k];});
    dentro[dentro.length-1]=[38.1,-27.7];
    for(let i=1;i<BARANDA.length;i++) prism(malla,[BARANDA[i-1],BARANDA[i],dentro[i],dentro[i-1]],(x,n)=>cotaClara(n)-1.2,(x,n)=>cotaClara(n)+.012,clara,0,9999);
    for(const [a,b] of [[-1.75,-4],[-4,-11.1]]) prism(malla,[[26.05,a],[23.95,a],[23.95,b],[26.05,b]],(x,n)=>cotaClara(n)-1.2,(x,n)=>cotaClara(n)+.012,clara,0,9999);
    for(let i=0;i<4;i++) {const N=[-1.6,-4,-6.5,-9,-11,-12.5,-14.5,-16,-18.3];for(let j=1;j<N.length;j++)
      losa([[26.05+i,N[j-1]],[26.05+i,N[j]],[27.05+i,N[j]],[27.05+i,N[j-1]]],(x,n)=>trasera(clamp(x,26.06,30),clamp(n,-18.2,-1.62)),rojo);}
    losa([[30.05,-1.6],[30.05,-18.3],[32.8,-18.3],[33.7,-20.2],[35,-21.2],[35,-17],[39.8,-17],[39.8,-11.3],[33.7,-11.3],[33.7,-1.6]],ROJA,rojo);
    losa([[35,-17],[35,-19.2],[39.8,-19.2],[39.8,-17]],(x)=>mix(ROJA,MEDIA,clamp((x-35)/4.8,0,1)),rojo);
    losa(PUNTA,ROJA,rojo);
    losa([[39.8,-19.2],[42.7,-19.2],[42.7,-15.9],[46.4,-15.9],[46.4,-4.4],[39.8,-4.4]],MEDIA,gris);
    losa([[40.6,-19.4],[45.3,-19.4],[44.95,-24.6]],ROJA+.025,gris,.05);
    // Círculo rojo y aro amarillo, siguiendo el suelo de cada nivel.
    const enAro=(x,n)=>x<46.2&&n>-19&&trasera(x,n)!==null&&!contiene(FOSO,x,n)&&!(x>43&&n<-15.9)&&(x>39.8?n<-4.6:true);
    const gajo=(r0,r1,k,N,c,sube,solo)=>{for(let i=0;i<N;i++) for(let j=0;j<k;j++) {
      const P=(u,v)=>{const w=u*2*Math.PI/N,r=r0+(r1-r0)*v/k;return [CENTRO[0]+r*Math.cos(w),CENTRO[1]+r*Math.sin(w)];},m=P(i+.5,j+.5);if(!enAro(...m)||(solo&&!solo(m))) continue;
      const q=[P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)].map(p=>p[1]<-15.9&&p[0]>42.7?[42.7,p[1]]:p),y=q.map(p=>(trasera(...p.map((v,e)=>mix(v,m[e],.03)))??trasera(...m))),ym=trasera(...m);
      malla.quad(...q.map((p,e)=>world(p,(Math.abs(y[e]-ym)>.35?ym:y[e])+sube)),c,0,0);}};
    gajo(R0,R1,4,132,amarillo,.035);gajo(0,R0,14,132,rojo,.03,m=>m[0]>39.8);
    // Barandilla curva, en el borde de la losa clara.
    muro(BARANDA,(x,n)=>cotaClara(n)+.12,ROJA-.5,{baranda:true,grosor:.34});
    // Excavación: foso con los restos de muros.
    losa(FOSO,4.2,color('#b79a7d'));
    muro([[33.9,-1.6],[33.9,-11.1],[39.6,-11.1]],ROJA+.22,3.8,{baranda:true});muro([[39.6,-11.1],[39.6,-1.6]],ROJA-.25,2.6,{grosor:.6});
    muro([[35.5,-1.7],[35.5,-9.6],[38.1,-9.6],[38.1,-1.7]],4.85,4,{grosor:.75});
    // Salto entre el suelo rojo de arriba y la terraza de en medio.
    muro([[39.8,-11.3],[39.8,-17],[37.2,-17]],ROJA+.1,MEDIA-.4,{baranda:true,grosor:.36});
    // Muros de la terraza hacia la rampa y la peña.
    muro([[39.8,-4.4],[46.4,-4.4]],MEDIA+.15,.4,{baranda:true});
    muro([[46.4,-4.4],[46.4,-15.9]],MEDIA+.15,(x,n)=>cotaRampa2(n)-.6,{baranda:true});
    muro([[46.4,-15.9],[42.7,-15.9]],MEDIA+.15,PIE-.5,{baranda:true,grosor:.32});
    muro([[36.6,-19.2],[45.4,-19.2],[46.4,-19.2]],(x)=>x>45.5?PIE+.9:ROJA+.12,PIE-2.6,{baranda:true,grosor:.34});
    // Escalones y rampa pegada al muro, hasta los coches.
    for(let i=0;i<11;i++) {const x0=42.7+i*3.7/11,y=MEDIA-(i+1)*(MEDIA-PIE)/12;prism(malla,[[x0,-19.05],[x0+.37,-19.05],[x0+.37,-16.05],[x0,-16.05]],y-.8,y,i%2?color('#c9c3b6'):color('#bab3a5'),0,0);}
    for(const [a,b] of [[-19.2,-15.6],[-15.6,-10],[-10,-4],[-4,1.9]]) losa([[46.4,a],[48.3,a],[48.3,b],[46.4,b]],(x,n)=>cotaRampa2(n),rojo,1);
    muro([[48.4,-19.2],[48.4,1.7]],(x,n)=>cotaRampa2(n)+.14,(x,n)=>cotaRampa2(n)-3,{baranda:true,grosor:.3});
    muro([[46.4,-19.3],[48.4,-19.3]],PIE+.14,PIE-3.4,{baranda:true,grosor:.3});
    // Muro y barandilla al borde de la peña.
    for(let i=1;i<FILO.length-1;i++) {const [a,ma]=FILO[i-1],[b,mb]=FILO[i],alto=i>3?()=>ROJA+.12:(x,n)=>cotaClara(n)+.1;muro([a,b],alto,(x,n)=>alto(x,n)-Math.max(ma,mb)-3,{baranda:true,grosor:.4});}
    // Murete blanco hacia el patio de la olivera.
    prism(malla,[[26.3,-1.7],[39.8,-1.7],[39.8,-1.4],[26.3,-1.4]],2.6,6.5,color('#ddd5c8'),0,0);
    // Banco corrido de la excavación y escalones de la puerta de la torre.
    for(let i=0;i<3;i++) {const y=cotaClara(-14)+.5-i*.17,d=.5+i*.42,w=1.35+i*.28;prism(malla,[[16.25,-14.2-w],[16.3+d,-14.2-w],[16.3+d,-14.2+w],[16.25,-14.2+w]],y-.9,y-.02,i%2?color('#c8b294'):color('#d6c3a6'),0,0);}
    for(const [x1,n0,n1,h] of [[17.3,-21.8,-15.6,.32],[18,-21,-15.9,.17]]) prism(malla,[[16.25,n0],[x1,n0],[x1,n1],[16.25,n1]],(x,n)=>cotaClara(n)-.5,(x,n)=>cotaClara(n)+h,color('#c9b596'),0,0);
    // Caseta bajo el pino grande.
    const k=[[-19.6,-2.9],[-14.4,-2.9],[-14.4,-.4],[-19.6,-.4]];
    prism(malla,k,(x,n)=>piso(x,n)-.2,piso(-17,-1.6)+2.35,color('#d8cfc0'),0,0);
    prism(malla,k.map(([x,n])=>[x+(x<-17?-.18:.18),n+(n<-1.6?-.18:.18)]),piso(-17,-1.6)+2.35,piso(-17,-1.6)+2.5,color('#a79c94'),0,0);
    // Bancos de forja.
    for(const [x,n,g] of [[-9,-25.1,.12],[-2.2,-12,1.57],[-2.2,-16,1.57]]) {
      const c=Math.cos(g),e=Math.sin(g),pt=(a,b)=>[x+a*c-b*e,n+a*e+b*c],y=piso(x,n),caja=(a0,a1,b0,b1,h0,h1,t)=>prism(malla,[pt(a0,b0),pt(a1,b0),pt(a1,b1),pt(a0,b1)],y+h0,y+h1,t,0,0);
      const madera=color('#6d4a30');for(const b of [-.2,-.04,.12]) caja(-.9,.9,b,b+.12,.42,.47,madera);for(const h of [.6,.76]) caja(-.9,.9,.26,.30,h,h+.11,madera);
      for(const a of [-.75,.72]) {caja(a,a+.05,-.2,.28,0,.42,hierro);caja(a,a+.05,.26,.31,.4,.9,hierro);}
    }
    // ---- Ladera de poniente ----
    poniente({...u,tramo,barandal,muro,piedra,coronacion,hierro},calidad);
    const q=calidad,verde=[.17,.25,.12];
    // Terraza a nivel de la plaza de arriba, sujeta por su muro curvo.
    prism(malla,TERRAZA.slice().reverse(),ALTO-.5,ALTO,color('#d3c3aa'),0,0);
    const disco=Array.from({length:20},(_,i)=>[7.9+1.5*Math.cos(i*Math.PI/10),-.2+1.1*Math.sin(i*Math.PI/10)]);prism(malla,disco,ALTO,ALTO+.02,color('#bfa992'),0,0);
    for(let i=1;i<MURO_TERRAZA.length;i++) {const A=MURO_TERRAZA[i-1],B=MURO_TERRAZA[i],k=Math.ceil(distancia(A,B)/1.4);for(let j=0;j<k;j++) {
      const a=lerp2(A,B,j/k),b=lerp2(A,B,(j+1)/k),pie=Math.min(cotaCuesta(...a),cotaCuesta(...b),5)-.6;
      tramo(a,b,.46,pie,ALTO+.24,piedra,3.5);tramo(a,b,.56,ALTO+.24,ALTO+.34,coronacion,0);}}
    // Acera roja por fuera del muro, con barandilla hacia la cuesta.
    const orilla=[[1.1,-2.2],[.7,-.5],[.95,2.1],[2,4.05],[6,6],[10.9,7.8]];
    for(let i=1;i<orilla.length;i++) {const k=Math.ceil(distancia(orilla[i-1],orilla[i])/1.6);for(let j=0;j<k;j++) {const a=lerp2(orilla[i-1],orilla[i],j/k),b=lerp2(orilla[i-1],orilla[i],(j+1)/k);
      tramo(a,b,.22,(x,n)=>piso(x,n)-.3,(x,n)=>piso(x,n)+.14,coronacion,0);barandal(a,b,piso(...a)+.12,piso(...b)+.12);}}
    // Bordillo del bancal de los cipreses, con barandilla en la parte alta.
    const bordillo=[[-13,.9],[-8.5,2.1],[-5.5,5],[-1,10.5],[-.6,15.4]];
    for(let i=1;i<bordillo.length;i++) {const k=Math.ceil(distancia(bordillo[i-1],bordillo[i])/1.4);for(let j=0;j<k;j++) {const a=lerp2(bordillo[i-1],bordillo[i],j/k),b=lerp2(bordillo[i-1],bordillo[i],(j+1)/k),alto=(x,n)=>mix(cotaCuesta(x,n),piso(x,n),clamp((n-11)/4,0,1));
      tramo(a,b,.34,(x,n)=>alto(x,n)-1.6,(x,n)=>alto(x,n)+.2,coronacion,0);if(i<4) barandal(a,b,alto(...a)+.18,alto(...b)+.18);}}
    // Escalinata ancha entre el seto y el muro almenado.
    const huella=(ESC.s1-ESC.s0)/ESC.peldaños,canto=(5.35-BAJO)/ESC.peldaños,peldaño=[color('#cdbba0'),color('#c3b095')];
    for(let i=0;i<ESC.peldaños;i++) {const s=ESC.s0+i*huella,y=BAJO+(i+1)*canto;prism(malla,[enEsc(s,0),enEsc(s+huella+.04,0),enEsc(s+huella+.04,ESC.ancho),enEsc(s,ESC.ancho)],y-canto-.5,y,peldaño[i%2],0,0);}
    // Seto recortado, por fuera de la terraza.
    for(let i=1;i<SETO.length;i++) {const k=Math.ceil(distancia(SETO[i-1],SETO[i])/.95);for(let j=0;j<k;j++) {const p=lerp2(SETO[i-1],SETO[i],(j+.5)/k),y0=piso(...p)-.1,y1=ALTO+.75,c=(y0+y1)/2,r=(y1-y0)/2;
      mata(malla,[p[0],c,-p[1]],[1.15,r*1.12,1.15],Math.round(230*q.hojas),.2/q.fino,verde,i*20+j,.22);}}
    for(const p of [[-10.9,10.8],[-10.1,8.4],[-9.4,6.2]]) mata(malla,[p[0],piso(...p)+2.5,-p[1]],[.74,2.5,.74],Math.round(420*q.hojas),.22/q.fino,[.15,.22,.12],p[0]);
    pino(malla,[-20.4,-6],piso(-20.4,-6),{radio:4.5,alto:8.2,masas:17,hojas:3400,hoja:.34,tronco:1.2,tono:[.205,.285,.125],semilla:3},q);
    pino(malla,[-18.6,-17.4],piso(-18.6,-17.4),{radio:3.6,alto:6.3,masas:13,hojas:2600,hoja:.32,tronco:1,tono:[.255,.335,.155],semilla:8},q);
    pino(malla,[-4.8,-21.6],piso(-4.8,-21.6),{radio:2.1,alto:4.4,masas:8,hojas:1300,hoja:.27,tronco:.65,tono:[.20,.335,.115],semilla:5},q);
  }
  // Firme, pretiles, barandillas, la Cruz y lo plantado en la bajada.
  function poniente(u,q) {
    const {malla,world,color,prism,tramo,barandal,piedra,coronacion,hierro}=u;
    const adobe=color('#c08d6c'),adobe2=color('#cd9d7b'),cruz=color('#d9cfba'),cruz2=color('#cbbfa8');
    const puesta=(L,d)=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=distancia(a,b)||1;return [p[0]+(b[1]-a[1])/l*d,p[1]-(b[0]-a[0])/l*d,p[2]];}); // d>0, hacia el pueblo
    const fina=(L,t=1.2)=>{ // puntos cada t metros a lo largo de la línea
      let total=0;for(let i=1;i<L.length;i++) total+=distancia(L[i-1],L[i]);
      const k=Math.max(1,Math.round(total/t)),r=[L[0]];let i=1,s=0;
      for(let j=1;j<k;j++) {const m=total*j/k;while(i<L.length-1&&s+distancia(L[i-1],L[i])<m) {s+=distancia(L[i-1],L[i]);i++;}r.push(L[i-1].map((v,e)=>mix(v,L[i][e],(m-s)/(distancia(L[i-1],L[i])||1))));}
      r.push(L[L.length-1]);return r;};
    const cinta=(L,d0,d1,tono,mat,id,y=0)=>{const A=puesta(L,d0),B=puesta(L,d1);for(let i=1;i<L.length;i++) malla.quad(world(A[i-1],A[i-1][2]+y),world(B[i-1],B[i-1][2]+y),world(B[i],B[i][2]+y),world(A[i],A[i][2]+y),tono,mat,id);};
    const hormigon=color('#a39b90');
    const C=fina(CALLE),A=fina(ALTA),Z=fina(ZIGZAG,.9);
    for(const [L,a,b] of [[C,-.1,ANCHO+.3],[A,-.1,ANCHO_ALTA+.25],[Z,-MEDIO,MEDIO]]) cinta(L,a,b,hormigon,0,9999,.05);
    prism(malla,RELLANO,COTA_RELLANO-2.2,COTA_RELLANO+.02,hormigon,0,9999);
    const corre=(L,f)=>{let s=0;for(let i=1;i<L.length;i++) {const l=distancia(L[i-1],L[i]);f(L[i-1],L[i],s,l);s+=l;}};
    // Arriba, pretil de obra almenado y calado; más abajo, bordillo con barandilla negra; pasada la Cruz, murete de piedra.
    const trozo=(L,n0,n1)=>fina(L,.5).filter(p=>p[1]>=n0&&p[1]<=n1);
    const muroBajo=(a,b,g,fondo,alto,tono,mat)=>tramo(a,b,g,Math.min(a[2],b[2])-fondo,(x,n)=>{const t=clamp(distancia(a,[x,n])/(distancia(a,b)||1),0,1);return mix(a[2],b[2],t)+alto;},tono,mat);
    const P1=fina(puesta(trozo(CALLE,0,61.5),-.28),.62);
    corre(P1,(a,b,s)=>{const i=Math.round(s/.62),m=i%4;
      muroBajo(a,b,.38,1.7,-.02,piedra,3.5);muroBajo(a,b,.34,.05,.46,adobe,0);
      if(m===3) {muroBajo(a,b,.30,-.62,.80,adobe2,0);} // hueco del calado debajo
      else muroBajo(a,b,.34,-.46,m===1?1.02:.90,adobe2,0);});
    const P2=fina(puesta(trozo(CALLE,61.3,115),-.26),1.5);
    corre(P2,(a,b)=>{muroBajo(a,b,.44,1.7,-.02,piedra,3.5);muroBajo(a,b,.4,.05,.30,adobe,0);muroBajo(a,b,.46,-.30,.36,coronacion,0);barandal(a,b,a[2]+.34,b[2]+.34);});
    const barra=(a,b,h,g)=>{const l=distancia(a,b)||1,v=[(b[1]-a[1])/l*g,(a[0]-b[0])/l*g],p=(k,e)=>world([k[0]+e*v[0],k[1]+e*v[1]],k[2]+h),o=(k,e)=>world([k[0]+e*v[0],k[1]+e*v[1]],k[2]+h+2*g);
      malla.quad(p(a,1),p(b,1),o(b,1),o(a,1),hierro,0,0);malla.quad(p(b,-1),p(a,-1),o(a,-1),o(b,-1),hierro,0,0);malla.quad(o(a,1),o(b,1),o(b,-1),o(a,-1),hierro,0,0);};
    const P3=fina([...puesta(trozo(CALLE,121.5,396),-.3),[-147.4,398.6,COTA_EXPL],[-173.2,416.6,COTA_EXPL]],1.8);
    corre(P3,(a,b)=>{muroBajo(a,b,.42,1.6,.34,piedra,3.5);muroBajo(a,b,.48,-.34,.42,coronacion,0);for(const h of [.62,.86,1.10]) barra(a,b,h,.018);barra(a,b,1.34,.028);
      prism(malla,[[-.03,-.03],[.03,-.03],[.03,.03],[-.03,.03]].map(v=>[a[0]+v[0],a[1]+v[1]]),a[2]+.4,a[2]+1.38,hierro,0,0);});
    // Explanada de la petanca, de hormigón, y sus casetas (formas y alturas aproximadas, sacadas de la ortofoto).
    prism(malla,EXPLANADA_N,COTA_EXPL-1.6,COTA_EXPL+.04,hormigon,0,9999);
    {const y=COTA_EXPL+.04,muro=color('#e2d9c7'),blanco=color('#efebe2'),azotea=color('#b3ada2'),teja=color('#c47a52');
     const caseta=(P,h,pared,techo)=>{prism(malla,P,y-.6,y+h,pared,0,0);prism(malla,P.map(([x,n])=>{const c=P.reduce((s,q)=>[s[0]+q[0]/P.length,s[1]+q[1]/P.length],[0,0]),l=Math.hypot(x-c[0],n-c[1])||1;return [x+(x-c[0])/l*.25,n+(n-c[1])/l*.25];}),y+h,y+h+.18,techo,0,0);};
     caseta([[-162.9,436.4],[-152.5,440],[-150,433.6],[-160.4,429.6]],3,muro,azotea);
     caseta([[-147.9,451.3],[-142.5,452.9],[-138.2,441.8],[-143.2,440.4]],3,muro,azotea);
     caseta([[-148.6,435.7],[-142.1,436.4],[-141.4,432.1],[-147.9,431.1]],2.6,blanco,blanco);
     const T=[[-152.1,440],[-141.4,444.6],[-138.2,437.9],[-148.6,434.3]],h=3.3;prism(malla,T,y-.6,y+h,muro,0,0);
     const c=T.reduce((s,q)=>[s[0]+q[0]/4,s[1]+q[1]/4],[0,0]),ala=T.map(([x,n])=>[x+(x-c[0])*.12,n+(n-c[1])*.12]),cima=world(c,y+h+1.5);
     for(let k=0;k<4;k++){const a=world(ala[k],y+h-.15),b=world(ala[(k+1)%4],y+h-.15);malla.quad(a,b,cima,cima,teja,0,0);malla.quad(b,a,cima,cima,teja,0,0);}}
    // Fuente de Allá Abajo: frente de piedra con dos caños, pila ancha, abrevadero, lavadero y balsa.
    // Se sabe que tiene esas partes; la forma y las medidas son aproximadas.
    {const o=FUENTE,e1=[-.6,.8],e2=[.8,.6],P=(a,b)=>[o[0]+e1[0]*a+e2[0]*b,o[1]+e1[1]*a+e2[1]*b],y=u.piso(...o);
     const caja=(a0,a1,b0,b1,y0,y1,c)=>prism(malla,[P(a0,b0),P(a1,b0),P(a1,b1),P(a0,b1)],y0,y1,c,0,0);
     const sillar=color('#c9b391'),enlucido=color('#ddd2bd'),agua=color('#58776f'),fondo=color('#7d8a7c');
     caja(-4.2,4.2,-3.6,-2.8,y-1.2,y+2.5,sillar);caja(-4.4,4.4,-3.75,-2.65,y+2.5,y+2.75,enlucido); // frente y remate
     caja(-1.6,1.6,-3.7,-3.2,y+2.75,y+3.4,sillar);caja(-1.75,1.75,-3.8,-3.1,y+3.4,y+3.55,enlucido); // copete
     for(const a of [-1.1,1.1]) caja(a-.06,a+.06,-2.8,-2.3,y+1.25,y+1.37,hierro); // dos caños
     caja(-2.8,2.8,-2.8,-1.1,y-.4,y+.7,enlucido);caja(-2.55,2.55,-2.6,-1.3,y+.5,y+.58,agua); // pila ancha
     caja(3.1,5.6,-2.7,-1.7,y-.4,y+.5,enlucido);caja(3.25,5.45,-2.55,-1.85,y+.36,y+.42,agua); // abrevadero
     caja(-7.6,-4.4,-2.8,-.6,y-.5,y+.62,enlucido);caja(-7.4,-4.6,-2.6,-.8,y+.44,y+.5,agua);caja(-7.6,-4.4,-.6,-.2,y-.5,y+.78,sillar); // lavadero con su losa
     // balsa al lado, con muro bajo y agua quieta
     const yb=u.piso(...P(9.5,-1))-.2;caja(6.6,13.4,-4.2,1.6,yb-1.2,yb+.15,fondo);
     for(const [a0,a1,b0,b1] of [[6.4,13.6,-4.4,-3.8],[6.4,13.6,1.2,1.8],[6.4,7,-4.4,1.8],[13,13.6,-4.4,1.8]]) caja(a0,a1,b0,b1,yb-1.2,yb+.75,sillar);
     caja(7,13,-3.8,1.2,yb+.25,yb+.32,agua);}
    // Calle de arriba: muro sobre la roca, con barandilla.
    const P4=fina(puesta(ALTA,-.2),1.5);
    corre(P4,(a,b)=>{muroBajo(a,b,.36,1.5,.16,piedra,3.5);muroBajo(a,b,.42,-.16,.22,coronacion,0);barandal(a,b,a[2]+.2,b[2]+.2);});
    // Las Cuestas: murete por el lado de la caída.
    const Zl=puesta(Z,-MEDIO+.12),Zr=puesta(Z,MEDIO-.12);
    const murete=(L,i0,i1)=>{for(let i=i0+1;i<=i1;i++) {muroBajo(L[i-1],L[i],.28,1.5,.40,adobe,0);muroBajo(L[i-1],L[i],.34,-.40,.46,coronacion,0);}};
    const hasta=f=>Z.findIndex(f),v1=hasta(p=>p[1]<91.5),v2=hasta((p,i)=>i>v1&&p[1]>91.8),v3=hasta((p,i)=>i>v2&&p[0]<-87.6),v4=hasta((p,i)=>i>v3&&p[1]<90);
    murete(Zr,3,v1);murete(Zl,v2,v3);murete(Zr,v3+2,v4);murete(Zl,v4+4,Z.length-2);
    for(let i=0;i<RELLANO.length;i++) {const a=[...RELLANO[i],COTA_RELLANO],b=[...RELLANO[(i+1)%RELLANO.length],COTA_RELLANO];if(i===1||i===2) continue;muroBajo(a,b,.3,2.4,.42,adobe,0);muroBajo(a,b,.36,-.42,.48,coronacion,0);}
    // La Cruz: pedestal en dos cuerpos, gradas y cruz latina de piedra clara.
    const g0=-.48,co=Math.cos(g0),se=Math.sin(g0),en=(a,b)=>[CRUZ[0]+a*co-b*se,CRUZ[1]+a*se+b*co],base=-16.72;
    const bloque=(w,f,y0,y1,t)=>prism(malla,[[-w,-f],[w,-f],[w,f],[-w,f]].map(p=>en(...p)),base+y0,base+y1,t,0,0);
    bloque(.95,.95,-1.6,.1,cruz2);
    bloque(.68,.68,.1,1.12,cruz);bloque(.74,.74,1.12,1.2,cruz2);
    bloque(.45,.45,1.2,1.62,cruz);bloque(.50,.50,1.62,1.69,cruz2);bloque(.33,.33,1.69,1.78,cruz);bloque(.23,.23,1.78,1.88,cruz);
    bloque(.075,.095,1.88,3.2,cruz);bloque(.075,.36,2.66,2.84,cruz);
    // Imagen blanca al fondo del jardín, bajo el arco de ciprés.
    const im=en(-2.5,1.9),caja=(r,y0,y1,t,lados=8,r1=r)=>{for(let i=0;i<lados;i++) {const w=k=>k*2*Math.PI/lados,p=(k,R,y)=>world([im[0]+R*Math.cos(w(k)),im[1]+R*Math.sin(w(k))],base+y);malla.quad(p(i,r,y0),p(i+1,r,y0),p(i+1,r1,y1),p(i,r1,y1),t,0,0);}};
    const blanco=color('#e2ddd1');caja(.26,-.6,.85,blanco);caja(.24,.85,1.5,blanco,8,.13);caja(.10,1.5,1.72,blanco,8,.07);
    // Jardín: cipreses recortados, adelfas y buganvillas.
    const cota=(x,n)=>u.piso(x,n),planta=(x,n,r,h,t,k,hoja=.22,cuantas=300)=>mata(malla,[x,cota(x,n)+h*.5,-n],[r,h*.56,r],Math.round(cuantas*q.hojas),hoja/q.fino,t,k*3.7+x,.3);
    const cip=[.17,.25,.11],adel=[.29,.38,.17],buga=[.50,.15,.28],rojiza=[.31,.16,.13];
    for(const [a,b,r,h] of [[-1.7,-1.5,.95,3.1],[-3,-1.9,1,3.2],[-2.2,1.05,.62,2.9],[-2.6,2.75,.62,2.9]]) planta(...en(a,b),r,h,cip,a+9,.2,420);
    {const p=en(-2.4,1.9);mata(malla,[p[0],base+2.75,-p[1]],[.75,.6,1],Math.round(260*q.hojas),.2/q.fino,cip,77,.3);}
    planta(-69.6,114,2.2,3.6,rojiza,3,.28,700);planta(-68.2,111.6,1.5,2.8,adel,4,.26,360);planta(-67.8,114.8,1.1,2.6,buga,5,.24,240);
    let i=0;corre(fina(puesta(trozo(CALLE,124.5,139),-1.7),1.5),(a)=>{const z=azar(i,3,8);planta(a[0],a[1],.95+.35*z,z>.6?3.4:2.6,z>.72?adel:cip,i+20,.22,330);if(z>.45) planta(a[0]+.5,a[1]+.7,.8,3.3+z,z>.8?[.60,.30,.38]:buga,i+60,.2,130);i++;});
    const pinar=[[-77.4,141.5,3.2,8.5],[-79,149,3.5,9.5],[-77.6,157,3.3,9],[-80,166,3.6,10],[-78.5,176,3.4,9],[-84,140,3.4,8],[-88,149,3.6,9],[-86.5,159,3.5,8.6],[-91,170,3.5,9],[-84.5,184,3.5,9],[-92,135,2.8,6.6],[-79.5,130,2.6,6.5],[-94,155,3.1,8],[-77,192,3.2,8.6],[-49.4,147,2.9,6.6],[-55.4,156.5,2.5,6],[-60.5,163,2.8,6.8],[-52.5,168,2.6,6],[-60,178,2.8,6.6],[-63.5,190,2.7,6.4],[-82,134.5,3.4,7],[-90.5,141,3.6,8],[-96,146,3.2,7.4],[-83.5,153.5,3.8,9],[-92,162,3.8,9],[-85.5,172,3.8,9.4],[-96,176,3.4,8],[-90,181,3.5,8.6],[-81,199,3.4,8.4],[-88,196,3.6,8.6],[-97.5,190,3.3,8],[-99.5,164,3.1,7.4],[-87,207,3.4,8],[-76.5,205.5,3,7.4]];
    pinar.forEach(([x,n,r,h],k)=>pino(malla,[x,n],cota(x,n),{radio:r,alto:h,masas:q.alta?13:8,hojas:1500,hoja:.36,tronco:.9,tono:k%3?[.20,.285,.13]:[.25,.31,.15],semilla:k+31},q));
    // Pinar del barranco: copas sacadas de la ortofoto; alturas aproximadas.
    for(let k=0;k<PINOS_B.length;k+=3) {const x=PINOS_B[k],n=PINOS_B[k+1],r=PINOS_B[k+2],z=azar(x,n,4);if(sorteo(x+.5,n+.5)>fundido(x,n)||sorteo(x*1.3+7,n*.7)>.56||alTramo(SENDA,x,n)<r+1.6||Math.hypot(x-FUENTE[0],n-FUENTE[1])<18) continue;
      // Pino carrasco visto de lejos: tronco corto y copa redonda, a veces con un segundo lóbulo.
      const y=cota(x,n),alto=4.2+r*1.3+2*z,tono=z>.6?[.24,.30,.14]:z>.3?[.21,.27,.12]:[.18,.24,.11],w=z*6.3;
      prisma(malla,[x,n],.22,.12,y-.3,y+alto*.5,[.34,.25,.19],5);
      copa(malla,[x,y+alto*.7,-n],[r,alto*.3,r],tono,k*1.3+x,Math.round(70*q.hojas));
      if(r>2.6) copa(malla,[x+Math.cos(w)*r*.55,y+alto*.6,-n-Math.sin(w)*r*.55],[r*.65,alto*.24,r*.65],tono,k*1.7+n,Math.round(30*q.hojas));}
    // Seto del patio de la casa de la esquina.
    for(const S of [[[-34.7,27.4],[-35,24.8],[-33.4,23.4],[-30.8,23]],[[-27.4,23.4],[-23.8,25],[-22.9,28.6]]]) corre(fina(S.map(p=>[...p,0]),1),(a,b)=>planta(...lerp2(a,b,.5),.72,1.45,[.25,.37,.13],a[0]*3,.18,170));
    // Olivos y arbustos sueltos junto a la pista.
    for(const [x,n,r] of [[-98,70,1.5],[-97.4,78,1.3],[-96.6,62,1.2],[-99.2,8,1.4],[-97,-4,1.5],[-97,118,1.6],[-100,126,1.4]]) planta(x,n,r,r*1.5,[.30,.36,.20],x+n,.25,260);
  }

  // Barandilla de forja: pies, dos largueros y barrotes finos.
  function verja(malla,world,a,b,ya,yb,tono) {
    const l=distancia(a,b);if(l<.05) return;
    const t=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[t[1],-t[0]],P=(u,d)=>[a[0]+t[0]*u+n[0]*d,a[1]+t[1]*u+n[1]*d],Y=u=>ya+(yb-ya)*u/l;
    const barra=(u0,u1,h0,h1,g)=>{const [A,B,C,D]=[P(u0,g),P(u1,g),P(u1,-g),P(u0,-g)],y=(u,h)=>Y(u)+h;
      malla.quad(world(A,y(u0,h0)),world(B,y(u1,h0)),world(B,y(u1,h1)),world(A,y(u0,h1)),tono,0,0);
      malla.quad(world(C,y(u1,h0)),world(D,y(u0,h0)),world(D,y(u0,h1)),world(C,y(u1,h1)),tono,0,0);
      malla.quad(world(A,y(u0,h1)),world(B,y(u1,h1)),world(C,y(u1,h1)),world(D,y(u0,h1)),tono,0,0);};
    barra(0,l,.95,1,.03);barra(0,l,.12,.155,.018);
    const pies=Math.max(1,Math.round(l/1.7));for(let i=0;i<=pies;i++) {const u=clamp(l*i/pies,.025,l-.025);barra(u-.025,u+.025,-.1,1.04,.025);}
    const k=Math.max(1,Math.round(l/.15));for(let i=1;i<k;i++) {const u=l*i/k;barra(u-.009,u+.009,.12,.95,.009);}
  }

  // Matorral repartido por la peña, en los rellanos.
  function matorral(malla,roca,calidad,ocupado) {
    let puestas=0;
    for(let i=0;i<9000&&puestas<calidad.matas;i++) {
      const x=mix(CASTILLO[0]+3,CASTILLO[2]-3,azar(i,1,7)),n=mix(CASTILLO[1]+3,CASTILLO[3]-3,azar(i,5,2)),q=roca(x,n);
      if(q.libre<.6||q.pend>.62||ocupado(x,n)<.9) continue;
      const denso=ruido(x*.11+2,0,n*.11);if(azar(i,9,9)>(denso-.28)*1.9*(n>0&&x>-38&&x<56?.25:1)) continue;
      const r=.28+.75*azar(i,3,3)**2+(denso>.62?.35*azar(i,4,4):0),seco=azar(i,6,6);
      mata(malla,[q.p[0],q.p[1]+r*.35,q.p[2]],[r,r*.72,r],Math.round((30+60*r)*calidad.hojas),.20/calidad.fino*(.7+r*.5),seco>.62?[.50,.46,.28]:seco>.3?[.35,.40,.21]:[.26,.35,.16],i,.95);puestas++;
    }
    // En la ladera de poniente, matas más ralas y secas; espesas al norte.
    puestas=0;
    for(let i=0;i<12000&&puestas<calidad.matas*(calidad.matas<200?1:1.8);i++) {
      const x=mix(-107,-37,azar(i,2,17)),n=mix(-60,212,azar(i,15,3));if(x>-62&&n<46) continue;
      const q=roca(x,n);if(q.libre<.6||q.pend>.6||ocupado(x,n)<.9) continue;
      const denso=ruido(x*.10+2,0,n*.06);if(azar(i,19,9)>(denso-.30)*(n>126?3.4:1.7)) continue;
      const r=.26+.7*azar(i,3,13)**2+(n>126?.55:0),seco=azar(i,6,16);
      mata(malla,[q.p[0],q.p[1]+r*.35,q.p[2]],[r,r*.7,r],Math.round((28+55*r)*calidad.hojas),.20/calidad.fino*(.7+r*.5),seco>.55?[.52,.47,.30]:seco>.25?[.37,.41,.23]:[.27,.35,.17],i+.5,.95);puestas++;
    }
  }

  // Suelo pintado a escala sobre la ortofoto: losas, ladrillo rojo y asfalto, sin sombras de la foto.
  // Suelo de la ladera de poniente: se aclaran las sombras de la foto y se pinta el firme.
  function lienzoOeste(foto,cajaFoto,escala) {
    const [x0,n0,x1,n1]=OESTE,W=Math.round((x1-x0)*escala),A=Math.round((n1-n0)*escala),nuevo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
    const k=nuevo(W,A),g=k.getContext('2d',{willReadFrequently:true}),e=foto.width/(cajaFoto[2]-cajaFoto[0]);
    g.imageSmoothingQuality='high';g.drawImage(foto,(x0-cajaFoto[0])*e,(cajaFoto[3]-n1)*e,(x1-x0)*e,(n1-n0)*e,0,0,W,A);
    // Luz media de cada par de metros, y con ella cuánto hay que aclarar.
    const w=Math.round((x1-x0)/1.6),a=Math.round((n1-n0)/1.6),m=nuevo(w,a),gm=m.getContext('2d',{willReadFrequently:true});gm.imageSmoothingQuality='high';gm.drawImage(k,0,0,w,a);
    const b=nuevo(W,A),gb=b.getContext('2d',{willReadFrequently:true});gb.imageSmoothingQuality='high';gb.filter='blur('+escala*.5+'px)';gb.drawImage(m,0,0,W,A);
    const D=g.getImageData(0,0,W,A),B=gb.getImageData(0,0,W,A).data,d=D.data;
    for(let i=0;i<d.length;i+=4) {
      const L=.3*B[i]+.59*B[i+1]+.11*B[i+2]+1,q=clamp(Math.pow(160/L,.92),.9,3.6),s=clamp((q-1)/1.6,0,1);
      const l=.3*d[i]+.59*d[i+1]+.11*d[i+2],mate=1-.45*s; // en la sombra el color es poco de fiar: se apaga y se entibia
      const c=[0,1,2].map(j=>(l+(d[i+j]-l)*mate)*q);
      d[i]=clamp(c[0]*(1+.07*s),0,255);d[i+1]=clamp(c[1]*(1-.01*s),0,255);d[i+2]=clamp(c[2]*(1-.14*s),0,255);
    }
    g.putImageData(D,0,0);
    g.setTransform(escala,0,0,-escala,-x0*escala,n1*escala);g.lineJoin=g.lineCap='round';
    const trazo=(L,d,ancho,c)=>{g.lineWidth=ancho;g.strokeStyle=c;g.beginPath();L.forEach((p,i)=>{const u=L[Math.max(0,i-1)],v=L[Math.min(L.length-1,i+1)],l=distancia(u,v)||1,x=p[0]+(v[1]-u[1])/l*d,n=p[1]-(v[0]-u[0])/l*d;i?g.lineTo(x,n):g.moveTo(x,n);});g.stroke();};
    // Pista de tierra clara.
    trazo(SENDA,0,3.4,'rgba(206,188,160,.55)');trazo(SENDA,0,2.5,'rgb(212,196,170)');trazo(PISTA,0,4.6,'rgba(206,188,160,.55)');trazo(PISTA,0,3.6,'rgb(214,198,172)');trazo(PISTA,0,.5,'rgba(190,172,142,.6)');for(const s of [-1,1]) trazo(PISTA,s,.45,'rgba(228,214,190,.7)');
    // Hormigón de las calles: paños, juntas, manchas y tapas.
    const calle=(L,ancho,c)=>{
      trazo(L,ancho/2,ancho+1.4,c);
      g.save();let s=0;
      for(let i=1;i<L.length;i++) {const p=L[i-1],v=L[i],l=distancia(p,v),t=[(v[0]-p[0])/l,(v[1]-p[1])/l],N=[t[1],-t[0]];
        for(let j=0;j<l;j+=.35) {const z=azar(i,j*7,2),o=z*ancho,r=.25+.9*azar(j,i,5),X=p[0]+t[0]*j+N[0]*o,Y=p[1]+t[1]*j+N[1]*o;g.fillStyle=z>.5?'rgba(96,88,80,.07)':'rgba(214,204,190,.08)';g.beginPath();g.arc(X,Y,r,0,7);g.fill();}
        while(s<l) {const X=p[0]+t[0]*s,Y=p[1]+t[1]*s;g.lineWidth=.07;g.strokeStyle='rgba(74,66,60,.5)';g.beginPath();g.moveTo(X,Y);g.lineTo(X+N[0]*ancho,Y+N[1]*ancho);g.stroke();
          if(azar(i,s*9,4)>.62) {g.fillStyle='rgba(84,78,72,.8)';g.beginPath();g.arc(X+N[0]*ancho*.5+t[0]*2,Y+N[1]*ancho*.5+t[1]*2,.36,0,7);g.fill();}s+=4.6;}
        s-=l;}
      g.restore();
      trazo(L,ancho-.1,.5,'rgba(150,118,94,.55)');trazo(L,.25,.35,'rgba(120,104,90,.35)');trazo(L,ancho*.36,.6,'rgba(122,114,106,.22)');trazo(L,ancho*.68,.6,'rgba(122,114,106,.22)');
    };
    const senda=(L,ancho)=>calle(L.map((p,i)=>{const u=L[Math.max(0,i-1)],v=L[Math.min(L.length-1,i+1)],l=distancia(u,v)||1;return [p[0]-(v[1]-u[1])/l*ancho/2,p[1]+(v[0]-u[0])/l*ancho/2];}),ancho,'rgb(188,170,146)');
    calle(CALLE,ANCHO,'rgb(158,149,139)');calle(ALTA,ANCHO_ALTA,'rgb(163,155,146)');senda(ZIGZAG,2*MEDIO);
    g.fillStyle='rgb(196,180,156)';g.beginPath();RELLANO.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();
    // Patio de la casa de la esquina.
    g.fillStyle='rgb(188,150,128)';g.beginPath();[[-33.6,28],[-34,25],[-31,23.6],[-27,23.8],[-24,25.6],[-23.6,30.4]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();
    trazo([[-35.6,20.4],[-30,20.6],[-24,21.6],[-20,23.4]],0,3.6,'rgb(140,133,126)');
    // Calle de la Cruz, a pie de las casas.
    trazo([[-21.8,25],[-27.4,42.2],[-31.2,50.5],[-38,63.6],[-40.2,77],[-39.8,87.5]],0,2.8,'rgb(168,160,150)');
    return k;
  }

  function lienzo(foto,cajaFoto,escala) {
    const [x0,n0,x1,n1]=CASTILLO,k=document.createElement('canvas');k.width=Math.round((x1-x0)*escala);k.height=Math.round((n1-n0)*escala);
    const g=k.getContext('2d'),e=(foto.width)/(cajaFoto[2]-cajaFoto[0]);
    g.imageSmoothingQuality='high';g.drawImage(foto,(x0-cajaFoto[0])*e,(cajaFoto[3]-n1)*e,(x1-x0)*e,(n1-n0)*e,0,0,k.width,k.height);
    g.setTransform(escala,0,0,-escala,-x0*escala,n1*escala);
    const ruta=r=>{g.beginPath();r.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();};
    const rgb=(c,f)=>'rgb('+c.map(v=>Math.round(clamp(v*f,0,255)))+')';
    const losas=(r,c,w,h,giro,junta,var_=.10)=>{
      g.save();ruta(r);g.clip();const b=caja(r),m=[(b[0]+b[2])/2,(b[1]+b[3])/2],R=Math.hypot(b[2]-b[0],b[3]-b[1])/2;
      g.fillStyle=junta;g.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);g.translate(...m);g.rotate(giro);
      const j=Math.max(.012,.5/escala);let f=0;
      for(let y=-R;y<R;y+=h,f++) for(let x=-R-(f%2)*w/2;x<R;x+=w) {
        const z=azar(x*3.1+m[0],y*2.3,f),man=ruido(x*.23+m[0],y*.23,3);
        g.fillStyle=rgb(c,1-var_/2+var_*z+.12*(man-.5));g.fillRect(x+j,y+j,w-2*j,h-2*j);
      }
      g.restore();
    };
    const CREMA=[196,180,160],ROJO=[146,102,90];
    // Plaza del Ayuntamiento y calle de la iglesia.
    losas([[7,17],[13,16.6],[18,15],[22,7.2],[26,-1],[26,-27],[46,-27],[46,4],[33,4],[21,8],[13.5,26],[18.8,28.6],[32,33.5],[42,38],[33,44],[8,45],[7,31]],CREMA,.9,.45,.12,'#8f8170');
    losas(EXPLANADA,CREMA,1.1,.55,-.06,'#8f8170');
    losas(CLARA,CREMA,1.1,.55,-.06,'#8f8170');
    // Dibujos del suelo delante de la puerta.
    g.strokeStyle='rgba(150,92,76,.75)';g.lineWidth=.1;
    for(const s of [1.35,1.1,.7]) g.strokeRect(21.7-s,-23.6-s,2*s,2*s);
    g.beginPath();g.arc(21.7,-23.6,.62,0,7);g.stroke();g.strokeRect(21.2,-4.7,1.5,1.8);
    g.strokeRect(20.4,-20.4,3,11.2);for(let i=1;i<14;i++) {g.globalAlpha=.55;g.strokeRect(20.4+(i%3)*.28,-20.4+i*.78,2.4-(i%2)*.4,.5);}g.globalAlpha=1;
    // Cenefas.
    g.lineWidth=.35;g.strokeStyle='rgba(150,96,82,.75)';g.beginPath();g.moveTo(-13,.9);for(const p of [[-8.5,2.2],[-5.5,5],[-1,10.5],[-.4,16.2]]) g.lineTo(...p);g.stroke();
    for(const p of [[-8.5,-4],[-8.5,-20]]) {g.lineWidth=.22;g.strokeStyle='rgba(138,118,98,.55)';g.beginPath();g.moveTo(p[0]-14,p[1]);g.lineTo(p[0]+9,p[1]);g.stroke();}
    g.beginPath();g.moveTo(-8.5,-25);g.lineTo(-8.5,1.5);g.stroke();
    // Rojo: rampa, bancal de los cipreses y miradores.
    losas(RAMPA,ROJO,.42,.21,-.2,'#6b463c',.16);
    losas([[-13.6,2],[-8.5,2],[-5.5,5],[-1,10.5],[-.6,16],[-4,16],[-11.6,16],[-12.4,13.7],[-13.9,9.9]],ROJO,.42,.21,.5,'#6b463c',.16);
    // Acera de la terraza y los cinco recuadros del suelo de la cuesta.
    losas(ACERA,ROJO,.42,.21,.5,'#6b463c',.16);
    g.save();g.translate(.35,5.35);g.rotate(Math.atan2(.72,.69));
    g.fillStyle='rgb(206,190,170)';g.fillRect(-2.7,-.95,5.4,1.9);g.lineWidth=.16;g.strokeStyle='rgb(138,92,78)';
    for(let i=0;i<5;i++) g.strokeRect(-2.7+i*1.08,-.95,1.08,1.9);
    g.restore();
    // Asfalto de la subida.
    const asfalto=[[-38,24.5],[-36.6,20],[-24,21],[-20.5,17.6],[-28.2,7],[-27.4,6.4],[-17,16.8],[-11.8,21],[-5.6,27.4],[-1.2,29.8],[6.6,32],[6.6,34.2],[.2,34.2],[-3,35],[-18,25.2],[-22,25.4],[-26.6,36],[-29,44],[-31,44],[-27,32],[-24.6,23.6]];
    ruta(asfalto);g.fillStyle='rgb(112,106,101)';g.fill();
    // Manchas, juntas sucias al pie de los muros y polvo.
    g.save();ruta(EXPLANADA);g.clip();
    for(let i=0;i<150;i++) {const x=mix(-28,24,azar(i,2,2)),n=mix(-27,17,azar(i,4,1)),r=.5+2.2*azar(i,7,7),s=g.createRadialGradient(x,n,0,x,n,r),o=azar(i,8,8)>.5;s.addColorStop(0,o?'rgba(120,100,82,.10)':'rgba(235,222,205,.10)');s.addColorStop(1,'rgba(160,140,120,0)');g.fillStyle=s;g.fillRect(x-r,n-r,2*r,2*r);}
    for(const [w,a] of [[2.4,.05],[1.4,.08],[.7,.12]]) {g.lineWidth=w;g.strokeStyle='rgba(84,66,50,'+a+')';g.beginPath();BORDE.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}
    g.restore();
    return k;
  }

  const api={trasera,enObra:(x,n)=>x>0&&n<5&&(contiene(CLARA,x,n)||contiene(TRASERA,x,n))||firme(x,n,.5)!==null||(x<-96&&alTramo(PISTA,x,n)<2.4),ZONA,EXPLANADA,suelo,terreno,obra,verja,mata,matorral,lienzo,lienzoOeste,dentroZona,enBarranco,ZONA2,CASTILLO,OESTE,CRUZ};
  if(typeof module==='object') module.exports=api;
  else global.ALEDO_CASTILLO=api;
})(globalThis);
