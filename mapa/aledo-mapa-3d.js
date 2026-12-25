(function(global) {
  'use strict';
  const G=typeof module==='object'?require('./geometria.js'):global.ALEDO_GEO;
  const colores=typeof module==='object'?require('./datos/colores.js'):global.ALEDO_COLORES||{};
  const CERRO=typeof module==='object'?require('./castillo.js'):global.ALEDO_CASTILLO;
  // Detalle del cerro según el aparato. ALEDO_ALTA solo se usa para sacar las imágenes del vuelo.
  const FINURA=global.ALEDO_ALTA?{paso:.25,hojas:3.2,fino:1.75,matas:900,escala:26,sombra:6144,alta:1}:
    global.innerWidth<=720?{paso:1.25,hojas:.4,fino:.7,matas:110,escala:10,sombra:1536,alta:0}:{paso:2.5/3,hojas:.6,fino:.8,matas:230,escala:13,sombra:3072,alta:0};
  const {clamp,mix,aristas,dentro,pares,lerp2,caja,area,distancia}=G;
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const mul=(a,s)=>a.map(v=>v*s);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/(Math.hypot(...a)||1));
  const color=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
  const world=(p,y)=>[p[0],y,-p[1]];
  const saturar=x=>clamp(x,0,1);
  const suavizar=x=>{x=saturar(x);return x*x*(3-2*x);};
  const cajaAmpliada=(box,m)=>box.map((v,i)=>v+(i<2?-m:m));
  const paleta=['#ece4d6','#e4dac8','#e5c7ac','#d4c2aa','#eee9db','#c9ad93','#d6bd9e','#f2e9dc'].map(color);
  const teja=['#a66b50','#af775b','#995e48','#bb8363','#926351'].map(color);
  const tierra=color('#9c8d6a'), matorral=color('#898568'), peña=color('#b4a089');
  const piedra=color('#b7a38b'), vidrio=color('#514a42'), puerta=color('#705444');
  const recerco=['#f4efe4','#efe7d8','#d9c4a5','#f4efe4','#c9b093'].map(color), puertas=['#705444','#5d4030','#7a4f34','#6d6f70','#8b5a3a'].map(color);
  const letraPiedra=color('#ead7b4');

  // Identificador para suelos de obra: llevan la foto aérea encima y no son de ninguna finca.
  const ORTO=9999;
  // Posición, normal, color, material e identificador del edificio.
  const anchoVertice=11;
  function constructorMalla() {
    let v=new Float32Array(anchoVertice*8192), usados=0;
    function vertice(p,n,c,m,id=0) {
      if(usados+anchoVertice>v.length) {
        const nuevo=new Float32Array(v.length*2);
        nuevo.set(v); v=nuevo;
      }
      v.set(p,usados); v.set(n,usados+3); v.set(c,usados+6);
      v[usados+9]=m; v[usados+10]=id;
      usados+=anchoVertice;
    }
    function tri(a,b,c,tono,mat=0,id=0) {
      const n=unit(cross(sub(b,a),sub(c,a)));
      if(dot(n,n)<.01) return;
      for(const p of [a,b,c]) vertice(p,n,tono,mat,id);
    }
    function quad(a,b,c,d,tono,mat=0,id=0) {
      // Cristal: los decimales dicen si esa ventana entera se enciende de noche.
      if(mat===4) {const v=Math.sin(a[0]*12.99+a[2]*78.23+Math.round(a[1])*37.7)*43758.5453;mat=4+.94*(v-Math.floor(v));}
      tri(a,b,c,tono,mat,id); tri(a,c,d,tono,mat,id);
    }
    return {vertice,tri,quad,datos:()=>v.subarray(0,usados)};
  }

  function mallaTerreno({gruesa,detalle}) {
    const total=gruesa.nx*gruesa.nn+detalle.nx*detalle.nn;
    const vertices=new Float32Array(total*anchoVertice);
    const indices=new Uint32Array(6*(gruesa.nx*gruesa.nn+detalle.nx*detalle.nn));
    let offset=0, cursor=0;
    for(const r of [gruesa,detalle]) {
      const {x,n,nx,nn,paso,alturas}=r;
      for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) {
        const k=j*nx+i, px=x+i*paso,pn=n+j*paso,h=alturas[k];
        const e=alturas[j*nx+Math.min(i+1,nx-1)],o=alturas[j*nx+Math.max(i-1,0)];
        const no=alturas[Math.min(j+1,nn-1)*nx+i],s=alturas[Math.max(j-1,0)*nx+i];
        const normal=unit([o-e,2*paso,no-s]);
        const verde=.52+.28*Math.sin(px*.009+pn*.016)+.12*Math.sin(px*.032-pn*.027);
        const roca=saturar((.85-normal[1])*2.4);
        const tono=tierra.map((a,l)=>mix(mix(a,matorral[l],verde),peña[l],roca));
        vertices.set([px,h,-pn,...normal,...tono,1,0],(offset+k)*anchoVertice);
        if(i===nx-1 || j===nn-1 || (r===gruesa && dentro(detalle.box,px+paso/2,pn+paso/2)) || (r===detalle && CERRO?.dentroZona(px+paso/2,pn+paso/2))) continue;
        const a=offset+k,b=a+1,c=a+nx,d=c+1;
        indices.set([a,b,c,c,b,d],cursor); cursor+=6;
      }
      offset+=nx*nn;
    }
    return {v:vertices,i:indices.subarray(0,cursor)};
  }

  function prism(malla,ring,suelo,techo,tono,mat,id) {
    const bottom=typeof suelo==='function'?suelo:()=>suelo;
    const top=typeof techo==='function'?techo:()=>techo;
    const r=area(ring)>0?ring:ring.slice().reverse();
    for(const [a,b] of aristas(r)) {
      malla.quad(world(a,bottom(...a)),world(b,bottom(...b)),world(b,top(...b)),world(a,top(...a)),tono,mat,id);
    }
    for(const tri of G.triangular([r])) malla.tri(...tri.map(p=>world(p,top(...p))),tono,mat,id);
  }

  function pintarCubierta(malla,s,tono,id) {
    if(s.cubierta==='cuatro aguas') {
      const ring=area(s.poly[0])>0?s.poly[0]:s.poly[0].slice().reverse(), eje=s.marco.mundo(.5,.5);
      const fuera=p=>add(p,mul(unit(sub(p,eje)),.35));
      for(const [a,b] of aristas(ring)) malla.tri(world(fuera(a),s.alero-.12),world(fuera(b),s.alero-.12),world(eje,s.alero+s.cresta),tono,2,id);
      return;
    }
    let tris=s.tris;
    if(s.cubierta==='dos aguas') {
      // Cortar cada triángulo por el caballete evita puentes entre ambas aguas.
      tris=tris.flatMap(t=>[-1,1].flatMap(signo=>{
        const pol=[];
        for(const [a,b] of aristas(t)) {
          const u=(s.perfil(...a)-.5)*signo,v=(s.perfil(...b)-.5)*signo;
          if(u>=0) pol.push(a);
          if((u<0&&v>0)||(v<0&&u>0)) pol.push(lerp2(a,b,u/(u-v)));
        }
        return pol.slice(1,-1).map((b,i)=>[pol[0],b,pol[i+2]]);
      }));
    }
    const mat=s.cubierta==='azotea'?0:2;
    for(const tri of tris) malla.tri(...tri.map(p=>world(p,s.techo(...p))),tono,mat,id);
  }

  function recintos(modelo,datos,singulares) {
    const edificios=constructorMalla(), sueloUrbano=constructorMalla(), vial=constructorMalla(), refIds=new Map();
    const calles=datos.calles.map(([tipo,nombre,linea])=>({tipo,nombre,p:pares(linea)}));
    const red=calles.flatMap(c=>c.p.slice(1).map((b,i)=>[c.p[i],b]));
    const humos=[], campanas=[], farolas=[];
    const llanos=singulares.entorno?.plataformas||[];
    const piso=(x,n)=>llanos.reduce((y,q)=>dentro(caja(q.planta),x,n)&&G.enPlanta([q.planta],x,n)?Math.max(y,q.cota):y,CERRO?.trasera(x,n)??modelo.suelo(x,n));
    const lugares={};
    for(const [id,[nombre,coords]] of Object.entries(datos.lugares)) {
      const ps=pares(coords);
      if(ps.length>2 && distancia(ps[0],ps.at(-1))<.001) ps.pop();
      lugares[id]={nombre,ps,p:[0,1].map(i=>ps.reduce((s,p)=>s+p[i]/ps.length,0))};
    }
    for(const s of modelo.partes) {
      if(!refIds.has(s.ref)) refIds.set(s.ref,refIds.size+1);
      const suyo=s.propio?.color||s.especial?.color||colores[s.ref];
      const id=refIds.get(s.ref), tono=suyo?color(suyo):paleta[s.semilla%paleta.length];
      const propia=s.propio?.teja||s.especial?.teja, cubierta=propia?color(propia):s.cubierta==='azotea'?mul(tono,.83):teja[s.semilla%teja.length];
      const mat=s.especial?.modelo==='torre'?1.5:s.campanario?3:0;
      pintarCubierta(edificios,s,cubierta,id);
      for(const [r,ring] of s.poly.entries()) {
        const orientado=(area(ring)>0)===(r===0)?ring:ring.slice().reverse();
        for(const [a,b] of aristas(orientado)) {
          const l=distancia(a,b), pasos=Math.max(1,Math.ceil(l/(s.detalle?2.6:6)));
          if(l<.01) continue;
          const haciaFuera=[(b[1]-a[1])/l*.12,(a[0]-b[0])/l*.12];
          // Una medianera cubierta del todo por la casa vecina no se ve: no se dibuja.
          const tapado=(...ps)=>modelo.indice.cerca(...ps[0],1).some(o=>o!==s&&ps.every(p=>{const e=add(p,haciaFuera);return G.enPlanta(o.poly,...e)&&Math.min(o.alero,o.techo(...e))>=s.techo(...p)-.02;}));
          for(let j=0;j<pasos;j++) {
            const p=lerp2(a,b,j/pasos),q=lerp2(a,b,(j+1)/pasos), media=lerp2(p,q,.5);
            const base=s.base, piso=Math.min(s.alero,Math.max(modelo.suelo(...p),modelo.suelo(...q),modelo.suelo(...media))+.6);
            const cambio=s.cubierta==='dos aguas' && (s.perfil(...p)-.5)*(s.perfil(...q)-.5)<0;
            if(tapado(lerp2(p,q,.04),media,lerp2(p,q,.96))) continue;
            const puntos=cambio?[p,lerp2(p,q,(s.perfil(...p)-.5)/(s.perfil(...p)-s.perfil(...q))),q]:[p,q];
            for(let k=1;k<puntos.length;k++) {
              const u=puntos[k-1],v=puntos[k];
              edificios.quad(world(u,base),world(v,base),world(v,piso),world(u,piso),mul(tono,.82),3,id);
              edificios.quad(world(u,piso),world(v,piso),world(v,s.techo(...v)),world(u,s.techo(...u)),tono,mat,id);
            }
          }
          if(!s.detalle || r || l<2 || s.especial?.sinHuecos || s.especial?.modelo==='torre' || s.campanario) continue;
          if((s.especial?.fachadas||[]).some(f=>G.distancia(G.cerca(f.a,f.b,...lerp2(a,b,.5)),lerp2(a,b,.5))<.6)) continue;
          const normal=[(b[1]-a[1])/l,(a[0]-b[0])/l];
          const candidatos=l<3?1:Math.max(1,Math.floor(l/2.6));
          for(let j=0;j<candidatos;j++) {
            const t=(j+.5)/candidatos,p=lerp2(a,b,t), altura=modelo.suelo(...p);
            const exterior=(d)=>add(p,mul(normal,d));
            const otro=modelo.indice.cerca(...p,2);
            if([.2,.65,1.3].some(d=>otro.some(q=>q!==s && G.enPlanta(q.poly,...exterior(d))))) continue;
            const ante=exterior(1.7);
            const daACalle=red.some(([u,v])=>distancia(p,G.cerca(u,v,...p))<8);
            if(!daACalle && (otro.some(q=>q!==s && G.proximidad(q.poly,...ante)<1.9) || modelo.suelo(...ante)>altura+1)) continue;
            const pisos=Math.min(s.pisos,Math.floor((s.alero-altura-.3)/2.65));
            for(let k=0;k<pisos;k++) {
              const esPuerta=k===0 && j===0 && daACalle && l>2.7;
              const h=esPuerta?altura-.05:altura+1+2.85*k;
              if(h+1.2>s.alero) continue;
              const dx=(esPuerta ? .46 : .39)/l;
              const u=add(lerp2(a,b,t-dx),mul(normal,.028)),v=add(lerp2(a,b,t+dx),mul(normal,.028));
              const m=.10/l,U=add(lerp2(a,b,t-dx-m),mul(normal,.016)),V=add(lerp2(a,b,t+dx+m),mul(normal,.016)),H=h+(esPuerta?2.06:1.14);
              edificios.quad(world(U,h-(esPuerta?0:.12)),world(V,h-(esPuerta?0:.12)),world(V,H),world(U,H),recerco[s.semilla%recerco.length],0,id);
              edificios.quad(world(u,h),world(v,h),world(v,h+(esPuerta?1.95:1.04)),world(u,h+(esPuerta?1.95:1.04)),esPuerta?puertas[s.semilla%puertas.length]:vidrio,esPuerta?0:4,id);
            }
          }
        }
      }
      // Chimenea en una de cada tres casas con teja; algunas echan humo.
      if(s.detalle && !s.especial && /agua/.test(s.cubierta) && s.semilla%3===0 && Math.abs(area(s.poly[0]))>38) {
        const c=lerp2(s.centro,s.poly[0][s.semilla%s.poly[0].length],.3), y=s.techo(...c), q=d=>[[-d,-d],[d,-d],[d,d],[-d,d]].map(v=>add(c,v));
        prism(edificios,q(.28),y-.5,y+.95,mul(tono,.97),0,0);prism(edificios,q(.37),y+.95,y+1.05,teja[0],0,0);
        if(s.semilla%5===0 && humos.length<14) humos.push(world(c,y+1.1));
      }
      const marco=s.marco;
      const rect=(x,n,w,h)=>[marco.mundo(x,n),marco.mundo(x+w,n),marco.mundo(x+w,n+h),marco.mundo(x,n+h)];
      if(s.especial?.modelo==='torre') {
        // Cadencia y color de las almenas del modelo de Aledo en la montaña.
        for(const [a,b] of aristas(s.poly[0])) {
          const count=Math.max(1,Math.round(distancia(a,b)/1.35));
          for(let i=0;i<count;i++) {
            const p=lerp2(a,b,(i+.19)/count),q=lerp2(a,b,(i+.72)/count);
            const banda=[p,q,lerp2(q,s.centro,.065),lerp2(p,s.centro,.065)];
            prism(edificios,banda,s.alero-.02,s.alero+.95,mul(tono,.92),3,id);
          }
        }
        const ring=area(s.poly[0])>0?s.poly[0]:s.poly[0].slice().reverse();
        for(const [a,b] of aristas(ring)) {
          const l=distancia(a,b), normal=[(b[1]-a[1])/l,(a[0]-b[0])/l];
          const hueco=(t,ancho,y,alto,tono,arco=true,saca=.05)=>{
            const p=add(lerp2(a,b,t-ancho/2/l),mul(normal,saca)),q=add(lerp2(a,b,t+ancho/2/l),mul(normal,saca));
            edificios.quad(world(p,y),world(q,y),world(q,y+alto),world(p,y+alto),tono,0,id);
            if(arco) edificios.tri(world(p,y+alto),world(q,y+alto),world(lerp2(p,q,.5),y+alto+ancho*.42),tono,0,id);
          };
          if(normal[0]>.75) { // cara este: puerta roja y los dos huecos rotos
            const t=.64, y=Math.max(...[.3,1,2,3,4].map(d=>modelo.suelo(...add(lerp2(a,b,t),mul(normal,d)))))+(CERRO?.52:0); // tres escalones delante
            hueco(t,2.5,y-.1,3.5,color('#c79379'),false); hueco(t,1.9,y-.1,3.05,color('#8f3a30'),false,.16);
            hueco(t,1.7,y+5.6,2.4,vidrio); hueco(t-.02,1.3,y+12.4,1.5,vidrio);
          } else {hueco(.5,.8,s.alero-6.2,1.3,vidrio);hueco(.46,.6,s.alero-11.5,1,vidrio);}
        }
      }
      const piramide=(anillo,y,h,eje)=>{
        const ring=area(anillo)>0?anillo:anillo.slice().reverse();
        for(const [a,b] of aristas(ring)) edificios.tri(world(a,y),world(b,y),world(eje,y+h),teja[1],2,id);
      };
      if(s.cimborrio) {
        const eje=marco.mundo(.5,.5), och=q=>Array.from({length:8},(_,i)=>add(eje,[q*Math.cos((i+.5)*Math.PI/4),q*Math.sin((i+.5)*Math.PI/4)]));
        prism(edificios,och(4.5),s.alero-.5,s.alero+2,tono,0,id);
        prism(edificios,och(5),s.alero+1.9,s.alero+2.1,mul(teja[1],.9),2,id);
        piramide(och(5),s.alero+2.1,2.7,eje);
        prism(edificios,och(.55),s.alero+4.4,s.alero+5.4,color('#eceeec'),0,id);prism(edificios,och(.75),s.alero+5.4,s.alero+5.55,color('#dfe3e2'),0,id);prism(edificios,och(.3),s.alero+5.55,s.alero+6,color('#eceeec'),0,id);
      }
      if(s.campanario) {
        const y=s.alero, eje=marco.mundo(.5,.5), cuerpo=rect(0,0,1,1);
        prism(edificios,rect(-.07,-.07,1.14,1.14),y-.25,y+.12,mul(teja[1],.9),2,id);
        piramide(rect(-.07,-.07,1.14,1.14),y+.12,2.5,eje);
        prism(edificios,rect(.42,.42,.16,.16),y+1.9,y+3.1,letraPiedra,0,id);
        prism(edificios,rect(.49,.49,.02,.02),y+3.1,y+4.6,vidrio,0,id);
        prism(edificios,rect(.45,.49,.10,.02),y+3.9,y+4.05,vidrio,0,id);
        const ring=area(cuerpo)>0?cuerpo:cuerpo.slice().reverse();
        for(const [a,b] of aristas(ring)) {
          const l=distancia(a,b), normal=[(b[1]-a[1])/l,(a[0]-b[0])/l];
          const en=(t,d=.07)=>add(lerp2(a,b,t),mul(normal,d));
          for(const t of [.3,.7]) {
            const p=en(t-.75/l),q=en(t+.75/l);
            edificios.quad(world(p,y-4.3),world(q,y-4.3),world(q,y-1.9),world(p,y-1.9),vidrio,0,id);
            edificios.tri(world(p,y-1.9),world(q,y-1.9),world(en(t),y-1.25),vidrio,0,id);
            campanas.push({p:en(t,.26),y:y-1.95,h:Math.atan2(normal[0],normal[1])});
          }
          const u=en(0,.4),v=en(1,.4);
          edificios.quad(world(u,y-4.45),world(v,y-4.45),world(v,y-4.25),world(u,y-4.25),mul(vidrio,.6),0,id);
          edificios.quad(world(u,y-3.45),world(v,y-3.45),world(v,y-3.36),world(u,y-3.36),mul(vidrio,.6),0,id);
          const p=en(.5-.6/l),q=en(.5+.6/l);
          edificios.quad(world(p,y-11),world(q,y-11),world(q,y-9.4),world(p,y-9.4),vidrio,0,id);
        }
      }
    }
    // Fachadas a medida: cada pieza se mide en metros desde la esquina izquierda, vista desde la calle.
    for(const [ref,e] of Object.entries(singulares.edificios)) for(const f of e.fachadas||[]) {
      const id=refIds.get(ref)||0, l=distancia(f.a,f.b), t=mul(sub(f.b,f.a),1/l), normal=[t[1],-t[0]];
      const P=(m,d)=>add(add(f.a,mul(t,m)),mul(normal,d));
      const y0=f.cota ?? Math.max(...[.1,.5,.9].map(k=>modelo.suelo(...P(l*k,.6))));
      const M=edificios;
      const caja=(m,h,w,alto,d0,d1,tono,mat=0)=>{
        const y=y0+h,Y=y+alto,[A,B,C,D]=[P(m,d1),P(m+w,d1),P(m+w,d0),P(m,d0)];
        M.quad(world(A,y),world(B,y),world(B,Y),world(A,Y),tono,mat,id);
        M.quad(world(B,y),world(C,y),world(C,Y),world(B,Y),tono,mat,id);
        M.quad(world(D,y),world(A,y),world(A,Y),world(D,Y),tono,mat,id);
        M.quad(world(A,Y),world(B,Y),world(C,Y),world(D,Y),tono,mat,id);
        M.quad(world(D,y),world(C,y),world(B,y),world(A,y),mul(tono,.8),mat,id);
      };
      // Plano inclinado: pegado al muro arriba y volado abajo.
      const faldon=(m,h,w,caida,fondo,tono,mat)=>{
        const y=y0+h,[A,B,C,D]=[P(m,fondo),P(m+w,fondo),P(m+w,.02),P(m,.02)];
        M.quad(world(A,y-caida),world(B,y-caida),world(C,y),world(D,y),tono,mat,id);
        M.quad(world(D,y-.06),world(C,y-.06),world(B,y-caida-.06),world(A,y-caida-.06),mul(tono,.7),mat,id);
        M.quad(world(A,y-caida-.16),world(B,y-caida-.16),world(B,y-caida),world(A,y-caida),mul(tono,.9),mat,id);
      };
      const madera=color('#6e4630'), pieza={
        muro:q=>caja(q.m,q.h,q.w,q.alto,0,q.fondo??.035,color(q.color)),
        ventana:q=>{
          const marco=color(q.color||'#6e4630'), n=q.hojas||2;
          caja(q.m,q.h,q.w,q.alto,0,.06,marco);
          const ancho=(q.w-.07*(n+1))/n;
          // Las hojas de una ventana se encienden juntas; la iglesia queda a oscuras.
          const z=Math.sin((f.a[0]+q.m)*12.99+f.a[1]*78.23+q.h*37.7)*43758.5453, luz=e.modelo==='iglesia'?0:4.001+.93*(z-Math.floor(z));
          for(let i=0;i<n;i++) {const u=q.m+.07+i*(ancho+.07);
            M.quad(world(P(u,.075),y0+q.h+.07),world(P(u+ancho,.075),y0+q.h+.07),world(P(u+ancho,.075),y0+q.h+q.alto-.07),world(P(u,.075),y0+q.h+q.alto-.07),q.persiana?color(q.persiana):vidrio,q.persiana?0:luz,id);}
          caja(q.m-.08,q.h-.08,q.w+.16,.08,0,.14,color('#d8cbb8'));
        },
        puerta:q=>{caja(q.m,q.h||0,q.w,q.alto,0,.05,mul(color(q.color||'#6e4630'),.75));caja(q.m+.08,q.h||0,q.w-.16,q.alto-.08,.05,.07,color(q.color||'#6e4630'));},
        balcon:q=>{caja(q.m,q.h,q.w,.14,0,q.fondo||.7,color('#cbb79c'));caja(q.m,q.h+.14,q.w,q.alto||.95,(q.fondo||.7)-.08,q.fondo||.7,color(q.color));
          for(const m of [q.m,q.m+q.w-.08]) caja(m,q.h+.14,.08,q.alto||.95,0,q.fondo||.7,color(q.color));},
        reja:q=>{for(const h of [0,.9]) caja(q.m,q.h+h,q.w,.05,.05+(q.fondo||.0),.1+(q.fondo||.0),color('#3b332d'));
          for(let m=0;m<=q.w;m+=.28) caja(q.m+m,q.h,.035,.9,.05+(q.fondo||.0),.09+(q.fondo||.0),color('#3b332d'));},
        toldo:q=>faldon(q.m,q.h,q.w,q.caida||.5,q.fondo||.9,color(q.color),0),
        tejadillo:q=>faldon(q.m,q.h,q.w,q.caida||.3,q.fondo||.5,teja[1],2),
        caja:q=>caja(q.m,q.h,q.w,q.alto,q.desde||0,q.fondo,color(q.color),q.material||0),
        letras:q=>{ // rótulo con letras de 5 × 7 cuadros
          const k=q.alto/7, filas={A:'01110100011000111111100011000110001',L:'10000100001000010000100001000011111',M:'10001110111010110001100011000110001',U:'10001100011000110001100011000101110',R:'11110100011000111110101001001010001',B:'11110100011000111110100011000111110',E:'11111100001000011110100001000011111',S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100'};
          [...q.texto].forEach((letra,j)=>{const f=filas[letra];if(f) for(let y=0;y<7;y++) for(let x=0;x<5;x++) if(f[y*5+x]==='1'&&(!x||f[y*5+x-1]==='0')) {let w=1;while(x+w<5&&f[y*5+x+w]==='1') w++;
            const m=q.m+(j*6+x)*k,h=y0+q.h+(6-y)*k,D=q.fondo;M.quad(world(P(m,D),h),world(P(m+w*k,D),h),world(P(m+w*k,D),h+k),world(P(m,D),h+k),color(q.color),0,id);}});
        },
        ojo:q=>{const c=P(q.m,.06),n=16,pt=(i,r)=>world(add(c,mul(t,r*Math.cos(i*2*Math.PI/n))),y0+q.h+r*Math.sin(i*2*Math.PI/n));
          for(let i=0;i<n;i++) {M.tri(world(c,y0+q.h),pt(i,q.r),pt(i+1,q.r),vidrio,4,id);}},
        bandera:q=>{caja(q.m,q.h,.05,.05,0,1.5,color('#8a8178'));
          // El material 6,xx dice a qué distancia del mástil va cada punto.
          const tiras=8,alto=1.25/q.colores.length;
          q.colores.forEach((c,k)=>{const y=y0+q.h-alto*(k+1),tono=color(c);for(const cara of [1,-1]) for(let i=0;i<tiras;i++) {
            const u=i/tiras,v=(i+1)/tiras,A=P(q.m,.12+1.35*u),B=P(q.m,.12+1.35*v),nn=mul([t[0],0,-t[1]],cara);
            const pt=(p,w,e)=>M.vertice(world(p,y+e),nn,tono,6+w*.98,id);
            pt(A,u,0);pt(B,v,0);pt(B,v,alto);pt(A,u,0);pt(B,v,alto);pt(A,u,alto);
          }});}
      };
      if(f.color) caja(0,-.6,l,(f.alto||3)+.6,0,.03,color(f.color));
      for(const q of f.piezas||[]) pieza[q.t](q);
    }
    // Árboles, setos y muros colocados a mano según las fotos.
    const entorno=singulares.entorno||{};
    const copa=(p,y,r,alto,tono,lados=9,semilla=1)=>{
      const niveles=[[.0,.45],[.22,.95],[.5,1],[.78,.68],[1,.0]], pt=(k,i)=>{
        const [h,q]=niveles[k], v=1+.16*Math.sin(semilla*7+i*2.4+k*3.1);
        return world(add(p,[q*r*v*Math.cos(i*2*Math.PI/lados),q*r*v*Math.sin(i*2*Math.PI/lados)]),y+h*alto);};
      for(let k=0;k<niveles.length-1;k++) for(let i=0;i<lados;i++)
        sueloUrbano.quad(pt(k,i),pt(k,i+1),pt(k+1,i+1),pt(k+1,i),mul(tono,.78+.3*k/4),5);
    };
    for(const a of entorno.arboles||[]) {
      const y=piso(...a.en);
      if(a.tipo==='cipres') {copa(a.en,y+.1,.62,a.alto||4.4,color('#34452b'),8,a.en[0]);continue;}
      const tronco=[[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]].map(d=>add(a.en,d)), alto=a.alto||6;
      prism(sueloUrbano,tronco,y-.2,y+alto*.5,color('#6b5645'),0,0);
      for(const [i,[dx,dn,h,q]] of [[0,0,.36,1],[.55,.3,.3,.72],[-.5,.4,.4,.7],[.1,-.6,.33,.74]].entries())
        copa(add(a.en,mul([dx,dn],a.radio||2.4)),y+alto*h,(a.radio||2.4)*q,alto*(1-h)*(.75+.25*q),color(a.color||'#41532f'),9,i+a.en[0]);
    }
    for(const q of llanos) {
      const ring=area(q.planta)>0?q.planta:q.planta.slice().reverse(), tono=color(q.color||'#b99a7c');
      for(const tri of G.triangular([ring])) edificios.tri(...(area(tri)>0?tri:tri.slice().reverse()).map(p=>world(p,q.cota)),color(q.suelo||'#b98f7a'),0,ORTO);
      for(const [a,b] of aristas(ring)) {
        const k=Math.max(1,Math.ceil(distancia(a,b)/1.5));
        for(let i=0;i<k;i++) {const u=lerp2(a,b,i/k),v=lerp2(a,b,(i+1)/k),l=distancia(a,b),pie=d=>[(b[1]-a[1])/l*d,(a[0]-b[0])/l*d],y=Math.min(q.cota-.1,...[0,1.5,3].flatMap(d=>[u,v].map(p=>modelo.suelo(...add(p,pie(d))))))-.8;
          edificios.quad(world(u,y),world(v,y),world(v,q.cota),world(u,q.cota),tono,3,0);}
      }
    }
    // Suelos pintados: anillos que siguen el relieve.
    for(const q of entorno.anillos||[]) {
      const N=56,k=Math.max(1,Math.ceil((q.fuera-q.dentro)/1.2)),tono=color(q.color);
      const pt=(i,j)=>{const a=-i*2*Math.PI/N,d=q.dentro+(q.fuera-q.dentro)*j/k,p=add(q.en,[d*Math.sin(a),d*Math.cos(a)]);return world(p,piso(...p)+.07);};
      for(let i=0;i<N;i++) for(let j=0;j<k;j++) sueloUrbano.quad(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),tono,0,0);
    }
    const barra=(a,b,ya,yb,g,tono)=>{const l=distancia(a,b)||1,n=[(b[1]-a[1])/l*g/2,(a[0]-b[0])/l*g/2],A=add(a,n),B=add(b,n),C=sub(b,n),D=sub(a,n);
      sueloUrbano.quad(world(A,ya),world(B,yb),world(B,yb+g),world(A,ya+g),tono,0,0);sueloUrbano.quad(world(C,yb),world(D,ya),world(D,ya+g),world(C,yb+g),tono,0,0);sueloUrbano.quad(world(A,ya+g),world(B,yb+g),world(C,yb+g),world(D,ya+g),tono,0,0);};
    const cuadro=(p,d)=>[[-d,-d],[d,-d],[d,d],[-d,d]].map(v=>add(p,v));
    for(const m of entorno.barandillas||[]) for(let i=1;i<m.linea.length;i++) {
      const [a,b]=[m.linea[i-1],m.linea[i]],k=Math.max(1,Math.round(distancia(a,b)/1.4)),tono=color(m.color||'#41484a'),dy=m.sobre||0;
      for(let j=0;j<k;j++) {const u=lerp2(a,b,j/k),v=lerp2(a,b,(j+1)/k),yu=piso(...u)+dy,yv=piso(...v)+dy;if(CERRO) CERRO.verja(sueloUrbano,world,u,v,yu,yv,tono);else {prism(sueloUrbano,cuadro(u,.035),yu-.2,yu+1.05,tono,0,0);for(const h of [.2,.6,1]) barra(u,v,yu+h,yv+h,.045,tono);}}
    }
    // Farolas de forja: en la plaza, en su sitio; en las calles principales, repartidas.
    const farola=(p,alto=3.9)=>{
      const y=piso(...p),negro=color('#2f3434');
      prism(sueloUrbano,cuadro(p,.14),y-.3,y+.55,negro,0,0);prism(sueloUrbano,cuadro(p,.05),y+.55,y+alto,negro,0,0);
      prism(sueloUrbano,cuadro(p,.17),y+alto,y+alto+.42,color('#f6e6bd'),4.99,0);prism(sueloUrbano,cuadro(p,.23),y+alto+.42,y+alto+.52,negro,0,0);prism(sueloUrbano,cuadro(p,.09),y+alto+.52,y+alto+.68,negro,0,0);
      farolas.push(world(p,y+alto+.2));
    };
    for(const p of entorno.farolas||[]) farola(p);
    for(const c of calles) if(c.tipo<2&&(singulares.vida?.conFarolas||[]).includes(c.nombre)) {
      let resto=14,lado=1;
      for(let i=1;i<c.p.length;i++) {const [a,b]=[c.p[i-1],c.p[i]],l=distancia(a,b),d=[(b[1]-a[1])/l,(a[0]-b[0])/l];
        while(resto<l) {const p=lerp2(a,b,resto/l);resto+=27;lado=-lado;if(CERRO&&p[0]<-30&&CERRO.dentroZona(...p)) continue; // las de la bajada van en su sitio
          for(const m of [2.9*lado,-2.9*lado,2.1*lado,-2.1*lado]) {const q=add(p,mul(d,m));if(!modelo.indice.cerca(...q,2).some(s=>G.proximidad(s.poly,...q)<.35)) {farola(q);break;}}}
        resto-=l;}
    }
    for(const e of entorno.escaleras||[]) { // de abajo (a) hacia arriba (b)
      const l=distancia(e.a,e.b),d=mul(sub(e.b,e.a),1/l),n=mul([d[1],-d[0]],e.ancho/2);
      for(let i=0;i<e.peldaños;i++) {const u=add(e.a,mul(d,l*i/e.peldaños)),v=e.b,y=mix(e.desde,e.hasta,(i+1)/e.peldaños);prism(sueloUrbano,[sub(u,n),sub(v,n),add(v,n),add(u,n)].reverse(),y-(e.hasta-e.desde)/e.peldaños-(i?0:1.2),y,color('#bba78c'),0,0);}
    }
    for(const m of entorno.muros||[]) for(let i=1;i<m.linea.length;i++) {
      const [a,b]=[m.linea[i-1],m.linea[i]], l=distancia(a,b), pasos=Math.ceil(l/1.2), g=(m.grosor||.35)/2;
      const n=mul([(b[1]-a[1])/l,(a[0]-b[0])/l],g), tono=color(m.color), mat=m.piedra?3.5:m.seto?5:0;
      for(let k=0;k<pasos;k++) {
        const p=lerp2(a,b,k/pasos),q=lerp2(a,b,(k+1)/pasos),s=[p,q,lerp2(p,q,.5)].map(v=>modelo.suelo(...v));
        const base=Math.min(...s)-.6, techo=m.cota!==undefined?m.cota:Math.max(...s)+m.alto;
        prism(sueloUrbano,[add(p,n),add(q,n),sub(q,n),sub(p,n)],base,techo,tono,mat,0);
        if(m.almenas) {const u=lerp2(p,q,.2),v=lerp2(p,q,.75);prism(sueloUrbano,[add(u,n),add(v,n),sub(v,n),sub(u,n)],techo,techo+.5,tono,mat,0);}
      }
    }
    // Portada barroca de Santa María, entre los dos campanarios.
    const pareja=modelo.partes.filter(s=>s.campanario);
    if(pareja.length===2) {
      const c=pareja.map(s=>s.marco.mundo(.5,.5)), l=distancia(...c), t=mul(sub(c[1],c[0]),1/l);
      const nave=modelo.partes.filter(s=>s.ref===pareja[0].ref).reduce((m,s)=>Math.abs(area(s.poly[0]))>Math.abs(area(m.poly[0]))?s:m);
      const medio=lerp2(...c,.5);
      let normal=[t[1],-t[0]];
      if(normal[0]*(nave.centro[0]-medio[0])+normal[1]*(nave.centro[1]-medio[1])>0) normal=mul(normal,-1);
      const id=refIds.get(pareja[0].ref), y=modelo.suelo(...add(medio,mul(normal,5))), w=(l-5.6)/2;
      const punto=(u,d)=>add(add(medio,mul(t,u)),mul(normal,d));
      // El orden de los vértices depende de hacia dónde quede la derecha de la fachada.
      const signo=t[0]*normal[1]-t[1]*normal[0]>0?-1:1;
      const pano=(u0,u1,d,y0,h0,h1,tono)=>{const [a,b]=signo>0?[u0,u1]:[u1,u0],[p,q]=signo>0?[h0,h1]:[h1,h0];
        edificios.quad(world(punto(a,d),y+y0),world(punto(b,d),y+y0),world(punto(b,d),y+q),world(punto(a,d),y+p),tono,0,id);};
      const perfil=u=>{const k=Math.abs(u)/w;return k<.36?13.2-1.1*(k/.36)**2:mix(9.9,12.1,Math.pow(saturar((1-k)/.64),1.7));};
      const crema=color('#ead9b8'), cantera=color('#cda484'), n=24;
      // La portada va justo por delante del muro que el Catastro dibuja entre las torres.
      let frente=0;
      for(const q of modelo.partes) if(q.ref===pareja[0].ref&&!q.campanario) for(const [a,b] of aristas(q.poly[0])) for(let k=0;k<=12;k++) {
        const v=sub(lerp2(a,b,k/12),medio);
        if(Math.abs(v[0]*t[0]+v[1]*t[1])<w+.2) frente=Math.max(frente,v[0]*normal[0]+v[1]*normal[1]);
      }
      frente+=.22;
      for(let i=0;i<n;i++) {
        const a=-w+2*w*i/n,b=-w+2*w*(i+1)/n;
        pano(a,b,frente,-.4,perfil(a),perfil(b),crema);
        const [p,q]=[[a,perfil(a)],[b,perfil(b)]];
        const z=[world(punto(p[0],frente),y+p[1]),world(punto(q[0],frente),y+q[1]),world(punto(q[0],frente-.9),y+q[1]),world(punto(p[0],frente-.9),y+p[1])];
        edificios.quad(...(signo>0?z:[z[1],z[0],z[3],z[2]]),cantera,0,id);
        pano(b,a,frente-.9,4,perfil(b),perfil(a),crema);
      }
      pano(-1.75,1.75,frente+.10,-.4,8.2,8.2,cantera); pano(-.8,.8,frente+.11,8.6,11.6,11.6,cantera);
      pano(-1,1,frente+.16,-.3,4.1,4.1,color('#5c3b2c')); pano(-.5,.5,frente+.16,6.2,7.2,7.2,vidrio); pano(-.45,.45,frente+.16,9.1,11,11,color('#a98a72'));
    }

    const bandas=[color('#a9a298'),color('#bdb29f'), color('#b6a48c'),color('#93936e')];
    const sobre=p=>world(p,piso(...p)+.12);
    function tapiz(poly,tono,mat=0,malla=vial) {
      const box=caja(poly);
      if(area(poly)<0) poly=poly.slice().reverse();
      const {gruesa,detalle}=modelo.relieve;
      for(const r of [gruesa,detalle]) {
        const k=r.paso, [minX,minN,maxX,maxN]=r.box;
        const x0=Math.max(minX,minX+Math.floor((box[0]-minX)/k)*k);
        const n0=Math.max(minN,minN+Math.floor((box[1]-minN)/k)*k);
        for(let n=n0;n<Math.min(maxN,box[3]);n+=k) for(let x=x0;x<Math.min(maxX,box[2]);x+=k) {
          if(r===gruesa && dentro(detalle.box,x+k/2,n+k/2)) continue;
          const a=[x,n],b=[x+k,n],c=[x,n+k],d=[x+k,n+k];
          for(const suelo of [[a,b,c],[c,b,d]]) {
            let recorte=poly;
            for(const [u,v] of aristas(suelo)) {
              const nuevo=[];
              for(const [p,q] of aristas(recorte)) {
                const h=G.cruz2(u,v,p), j=G.cruz2(u,v,q);
                if(h>=0) nuevo.push(p);
                if((h<0&&j>0)||(j<0&&h>0)) nuevo.push(lerp2(p,q,h/(h-j)));
              }
              recorte=nuevo;
            }
            if(recorte.length>2) {
              const [p,...resto]=recorte.map(sobre);
              for(let i=1;i<resto.length;i++) malla.tri(p,resto[i-1],resto[i],tono,mat);
            }
          }
        }
      }
    }
    for(const c of calles) {
      if(c.tipo===3) {
        for(const tri of G.triangular([c.p.slice(0,-1)])) tapiz(tri,bandas[3]);
        continue;
      }
      const esPlaza=/plaza/i.test(c.nombre);
      const tono=c.nombre==='Plaza del Castillo'?color(singulares.espacios.plaza.color):bandas[c.tipo];
      const radio=esPlaza?2.45:[1.65,.78,.85][c.tipo];
      const laterales=c.p.map((p,i)=>{
        const a=c.p[Math.max(0,i-1)], b=c.p[Math.min(c.p.length-1,i+1)], d=distancia(a,b)||1;
        return [radio*(a[1]-b[1])/d,radio*(b[0]-a[0])/d];
      });
      for(let i=1;i<c.p.length;i++) {
        const a=c.p[i-1],b=c.p[i], d=distancia(a,b);
        const k=Math.max(1,Math.ceil(d/(c.tipo===2?.48:2.1)));
        for(let j=0;j<k;j++) {
          const esquinas=[];
          for(const f of [j/k,(j+1)/k]) {
            const p=lerp2(a,b,f),v=lerp2(laterales[i-1],laterales[i],f);
            esquinas.push(add(p,v),sub(p,v));
          }
          const [u,v,w,q]=esquinas;
          tapiz([u,v,q,w],c.tipo===2&&j%2?mul(tono,.82):tono,esPlaza?3:0);
        }
      }
    }
    for(const q of entorno.suelos||[]) for(const t of G.triangular([q.planta])) tapiz(t,color(q.color),0,sueloUrbano);
    const plaza=singulares.espacios.plaza;
    if(plaza.patio) {
      const tono=color(plaza.color);
      for(const tri of G.triangular([plaza.patio])) tapiz(tri,tono);
      for(const [a,b] of plaza.pretil||[]) {
        const l=distancia(a,b), k=Math.max(1,Math.ceil(l/1.5));
        const delta=[(b[1]-a[1])*.24/l,(a[0]-b[0])*.24/l];
        for(let i=0;i<k;i++) {
          const p=lerp2(a,b,i/k),q=lerp2(a,b,(i+1)/k);
          const anillo=[p,q,add(q,delta),add(p,delta)];
          prism(sueloUrbano,anillo,(x,n)=>modelo.suelo(x,n)-.35,(x,n)=>modelo.suelo(x,n)+.64,piedra,3,0);
        }
      }
    }
    if(CERRO) CERRO.obra({malla:sueloUrbano,world,color,piso,prism},FINURA);
    // Dónde no se deforma la peña: obra, calles y pie de las casas.
    const obras=[...llanos,...(entorno.rebajes||[]),...(entorno.suelos||[])].map(q=>({box:caja(q.planta),p:q.planta}));
    const viales=calles.filter(c=>c.tipo<2).flatMap(c=>c.p.slice(1).map((b,i)=>({a:c.p[i],b,r:c.tipo?1.2:2.4}))).filter(q=>CERRO&&dentro(CERRO.ZONA,...q.a,30)&&!(q.a[0]<-33&&q.a[1]>20&&CERRO.dentroZona(...q.a))); // las de la bajada las lleva castillo.js
    const ocupado=(x,n)=>{
      if(CERRO?.enObra(x,n)) return 0;
      for(const q of obras) if(dentro(q.box,x,n)&&G.contiene(q.p,x,n)) return 0;
      let d=1;for(const s of modelo.indice.cerca(x,n,2)) if(dentro(s.box,x,n,1.6)) d=Math.min(d,(G.proximidad(s.poly,x,n)-.3)/1.3);
      for(const q of viales) d=Math.min(d,(distancia(G.cerca(q.a,q.b,x,n),[x,n])-q.r)/1.5);
      return Math.max(0,d);
    };
    const picota=lugares[singulares.espacios.picota.osm]?.p;
    if(picota) {
      const y=modelo.suelo(...picota), tono=color(singulares.espacios.picota.color);
      const anillo=r=>Array.from({length:20},(_,i)=>add(picota,[r*Math.cos(i*Math.PI/10),r*Math.sin(i*Math.PI/10)]));
      const ocho=r=>Array.from({length:8},(_,i)=>add(picota,[r*Math.cos((i+.5)*Math.PI/4),r*Math.sin((i+.5)*Math.PI/4)]));
      prism(sueloUrbano,anillo(1.05),y-.6,y+3.9,tono,3,0);
      prism(sueloUrbano,ocho(.80),y+3.9,y+4.35,mul(tono,.96),3,0);
    }
    return {edificios:edificios.datos(),urbano:sueloUrbano.datos(),vial:vial.datos(),refIds,calles,lugares,piso,ocupado,humos,campanas,farolas};
  }

  function vista(ojo,centro) {
    const z=unit(sub(ojo,centro)), x=unit(cross([0,1,0],z)), y=cross(z,x);
    return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,ojo),-dot(y,ojo),-dot(z,ojo),1];
  }
  function producto(a,b) {
    return Array.from({length:16},(_,i)=>{
      const r=i%4,c=i-r;
      return a[r]*b[c]+a[r+4]*b[c+1]+a[r+8]*b[c+2]+a[r+12]*b[c+3];
    });
  }
  const aplicar=(m,p)=>[0,1,2,3].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]);
  const focal=1/Math.tan(44*Math.PI/360);
  function perspectiva(aspecto) {
    const n=1.2,f=13000;
    return [focal/aspecto,0,0,0,0,focal,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0];
  }
  function orto(ancho,alto,n,f) {
    return [1/ancho,0,0,0,0,1/alto,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1];
  }

  const encabezado='#version 300 es\nprecision highp float;\n';
  // Las nubes se calculan por vértice: el relieve es fino de sobra y así no pesan al girar.
  const nubes=`
    out float nube;
    float azarN(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float bultoN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azarN(i),azarN(i+vec2(1,0)),f.x),mix(azarN(i+vec2(0,1)),azarN(i+vec2(1,1)),f.x),f.y);}
    float nublado(vec3 p,float t){vec2 q=p.xz*.0030-vec2(t*.016,t*.006);return smoothstep(.52,.74,.68*bultoN(q)+.32*bultoN(q*2.7+9.));}
  `;
  const vertice=encabezado+nubes+`
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 n;
    layout(location=2) in vec3 c;
    layout(location=3) in vec2 datos;
    uniform mat4 vp, luz;
    uniform float tiempo;
    out vec3 pos, normal, tono;
    out vec4 sombra;
    flat out vec2 material;
    void main(){
      vec3 q=p;
      if(datos.x==5.) { // copas y setos con la brisa
        float racha=.6+.4*sin(tiempo*.37+p.x*.02);
        q.x+=racha*.13*sin(tiempo*1.35+p.x*.31+p.z*.17+p.y*.5);q.z+=racha*.09*sin(tiempo*1.1+p.z*.29+p.y*.4);
      } else if(datos.x>=6.) { // banderas
        float u=fract(datos.x);vec3 e=n*(n.x+n.z*.37>0.?1.:-1.);
        q+=e*u*.30*sin(u*7.5-tiempo*5.2+p.x);q.y-=.16*u*u*(1.+.35*sin(tiempo*1.7));
      }
      pos=q;normal=n;tono=c;material=datos;sombra=luz*vec4(q,1.);nube=nublado(q,tiempo);gl_Position=vp*vec4(q,1.);}
  `;
  const fragmento=encabezado+`
    in vec3 pos,normal,tono;
    in vec4 sombra;
    flat in vec2 material;
    uniform vec3 sol, niebla, ojo;
    uniform float dia, marcado, conFoto;
    in float nube;
    uniform sampler2D fotoPueblo, fotoLejos, fotoCerca;
    uniform vec3 cajaCerca;
    uniform sampler2D fotoCastillo, fotoOeste;
    uniform vec4 zonaCastillo, zonaOeste;
    uniform float conCastillo;
    uniform highp sampler2DShadow mapaSombra, mapaSombra2;
    uniform mat4 luz2;
    uniform vec2 texel;
    out vec4 rgba;
    float grano(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    ${FINURA.alta?'':'uniform highp sampler3D ruido;'}
    float bulto(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);${FINURA.alta?'':'return texture(ruido,vec3((i+f+.5)/32.,.5/32.)).r;'}
      return mix(mix(grano(i),grano(i+vec2(1,0)),f.x),mix(grano(i+vec2(0,1)),grano(i+vec2(1,1)),f.x),f.y);}
    float azar3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
    ${FINURA.alta?'':`float bulto3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(ruido,(i+f+.5)/32.).r;}`}
    ${FINURA.alta?`float bulto3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(mix(azar3(i),azar3(i+vec3(1,0,0)),f.x),mix(azar3(i+vec3(0,1,0)),azar3(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(azar3(i+vec3(0,0,1)),azar3(i+vec3(1,0,1)),f.x),mix(azar3(i+vec3(0,1,1)),azar3(i+vec3(1,1,1)),f.x),f.y),f.z);}`:''}
    // Inclina la luz según una altura h, sin geometría de más.
    vec3 realce(vec3 n,float h){vec3 a=dFdx(pos),b=dFdy(pos),r1=cross(b,n),r2=cross(n,a);float k=dot(a,r1);
      return normalize(abs(k)*n-sign(k)*(dFdx(h)*r1+dFdy(h)*r2)+n*1e-9);}
    // Mampostería: x,y distancia a la piedra y a la junta; z, número de piedra.
    vec3 piedras(vec2 p){vec2 i=floor(p),f=p-i;float a=9.,b=9.,s=0.;
      for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=.18+.64*vec2(grano(i+g),grano(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;s=grano(i+g+7.3);}else if(d<b)b=d;}
      return vec3(a,b-a,s);}
    // Ortofoto PNOA: cajas en metros locales, iguales que las rejillas del relieve.
    // Dónde manda la foto de poniente: la ladera de la Cruz y el barranco de la calle Cruz.
    float pesoOeste(vec2 q){
      float viejo=smoothstep(-110.,-104.,q.x)*(1.-smoothstep(-20.,-14.,q.x))*smoothstep(-60.,-50.,q.y)*(1.-smoothstep(205.,215.,q.y));
      float n=q.y,xe=n<262.?-57.:n<300.?mix(-57.,-75.,(n-262.)/38.):n<335.?mix(-75.,-100.,(n-300.)/35.):n<372.?mix(-100.,-128.,(n-335.)/37.):mix(-128.,-135.,clamp((n-372.)/33.,0.,1.));
      float barranco=smoothstep(-215.,-209.,q.x)*(1.-smoothstep(xe-4.,xe,q.x))*smoothstep(203.,211.,n)*(1.-smoothstep(400.,408.,n));
      return max(viejo,barranco);
    }
    vec3 aerea(vec2 p){
      vec2 a=vec2((p.x+2890.)/5480.,(3050.+p.y)/5360.), b=vec2((p.x+370.)/720.,(890.+p.y)/1200.);
      vec3 lejos=texture(fotoLejos,a).rgb, pueblo=texture(fotoPueblo,b).rgb;
      vec2 borde=min(b,1.-b);
      vec3 c=mix(lejos,pueblo,smoothstep(0.,.03,min(borde.x,borde.y)));
      vec2 q=vec2(p.x-cajaCerca.x,p.y+cajaCerca.y)/max(cajaCerca.z,1.)+.5, orilla=min(q,1.-q);
      vec3 cerca=texture(fotoCerca,q).rgb;
      if(cajaCerca.z>0.){
        c=mix(c,cerca,smoothstep(0.,.08,min(orilla.x,orilla.y)));
      }
      if(conCastillo>.5){
        vec2 w=vec2(p.x-zonaOeste.x,-p.y-zonaOeste.y)/(zonaOeste.zw-zonaOeste.xy),b=min(w,1.-w);
        if(min(b.x,b.y)>0.)c=mix(c,texture(fotoOeste,vec2(w.x,1.-w.y)).rgb,pesoOeste(vec2(p.x,-p.y)));
        vec2 z=vec2(p.x-zonaCastillo.x,-p.y-zonaCastillo.y)/(zonaCastillo.zw-zonaCastillo.xy),o=min(z,1.-z);
        float poniente=smoothstep(25.,26.5,-p.y)*(1.-smoothstep(-21.,-18.,p.x));poniente=max(poniente,smoothstep(20.3,21.,-p.y)*(1.-smoothstep(-34.,-33.,p.x)));
        if(min(o.x,o.y)>0.)c=mix(c,texture(fotoCastillo,vec2(z.x,1.-z.y)).rgb,smoothstep(0.,.03,min(o.x,o.y))*(1.-poniente));
      }
      float l=dot(c,vec3(.3,.59,.11));
      c=mix(vec3(l),c,1.22);
      return clamp(pow(max(c,0.),vec3(.80))*vec3(1.10,1.07,.98),0.,1.);
    }
    void main(){
      vec3 n=normalize(normal), c=tono;
      float m=material.x, d=length(ojo-pos);
      float detalle=1.-smoothstep(170.,720.,d);
      float f=grano(floor(pos.xz*1.7+pos.y));
      if(m==1.25){ // peña del castillo: tono trae hueco, roca y terreno suelto
        if(tono.z<.004&&n.y>.85)c=conFoto>.5?aerea(pos.xz):vec3(.62,.55,.44); // suelo de obra
        else{
        float ao=tono.x, roc=tono.y, lejos=smoothstep(60.,420.,d);
        vec3 q=pos+.6*bulto3(pos*.7);
        float g1=bulto3(q*vec3(1.1,1.5,1.1)), g2=bulto3(q*vec3(2.9,3.6,2.9)+5.), g3=bulto3(q*8.+9.), g4=bulto3(q*21.);
        float grieta=(1.-smoothstep(0.,.07,abs(bulto3(q*vec3(.55,.95,.55)+17.)-.5)))*smoothstep(.35,.7,g2);
        float capa=bulto3(vec3(pos.x*.10,pos.y*.95,pos.z*.10));
        float h=.42*g1+.24*g2+.10*g3+.035*g4-.16*grieta;
        vec3 real=vec3(.62,.55,.44);
        if(conFoto>.5)real=aerea(pos.xz);
        vec3 ocre=mix(vec3(.80,.66,.49),vec3(.90,.82,.69),smoothstep(.30,.72,capa*.6+g1*.4));
        ocre=mix(ocre,vec3(.70,.50,.38),.55*smoothstep(.52,.80,bulto3(pos*.16+3.)));
        ocre=mix(ocre,vec3(.60,.53,.45),.45*smoothstep(.55,.85,bulto3(pos*vec3(.5,.16,.5)+21.)));
        ocre*=.90+.22*g2+.32*(g3-.5)+.24*(g4-.5);
        ocre*=1.-.28*grieta;
        // En los rellanos, tierra y hierba seca.
        float rellano=smoothstep(.62,.88,n.y)*(1.-roc*.35);
        vec3 tierra=mix(vec3(.70,.60,.45),vec3(.50,.48,.30),smoothstep(.42,.68,bulto3(pos*.55+8.)))*(.82+.36*g3);
        vec3 suelto=mix(real,tierra,tono.z*.55);
        float piedra=max(smoothstep(.15,.55,roc),smoothstep(.16,.42,1.-n.y));
        c=mix(suelto,mix(ocre,tierra,rellano*.6),piedra);
        // Ladera baja de poniente: caliza y marga casi blancas.
        float pal=smoothstep(-55.,-61.,pos.x)*smoothstep(-15.,-19.,pos.y)*smoothstep(-124.,-112.,pos.z)*step(.01,tono.z);
        if(pal>0.){vec3 marga=mix(vec3(.80,.72,.58),vec3(.95,.89,.77),smoothstep(.3,.7,capa*.6+g2*.4))*(.86+.16*g3+.12*g4);
          float hierba=smoothstep(.50,.72,bulto3(pos*.12+11.))*.55;c=mix(c,mix(marga,c,hierba),.62*pal);}
        c*=mix(1.,ao,.9);
        n=realce(n,h*mix(.10,.72,piedra)*(1.-.6*lejos));}
      }else if(m==1.){
        vec3 cara=normalize(cross(dFdx(pos),dFdy(pos)));
        float pendiente=smoothstep(.17,.79,1.-mix(n.y,abs(cara.y),.46));
        float estrato=sin(pos.y*.64+pos.x*.042+pos.z*.062+sin(pos.z*.09)*.8);
        c*=.98+.085*(f-.5)+pendiente*(.13*estrato+.065*sin(pos.y*2.7));
        c=mix(c,vec3(.70,.61,.51)*(.92+.16*estrato),pendiente*.62);
        if(conFoto>.5){
          vec3 real=aerea(pos.xz);
          float corte=smoothstep(.30,.62,1.-n.y);
          vec3 roca=mix(real,vec3(.76,.67,.56)*(.94+.06*estrato+.12*(f-.5)),.48);
          float cerca=1.-smoothstep(150.,620.,d);
          if(cerca>0.){ // de cerca, la foto estirada se cambia por piedra y tierra con grano
            corte=mix(corte,smoothstep(.12,.40,1.-n.y),cerca);
            float a=bulto3(pos*vec3(.9,1.3,.9)),b=bulto3(pos*3.3+4.),e=bulto3(pos*9.+2.);
            float alza=clamp(.52/max(dot(real,vec3(.3,.59,.11)),.12),.7,2.1),sombraFoto=smoothstep(1.15,1.9,alza); // sombras ya puestas en la foto
            vec3 monte=mix(vec3(.66,.56,.42),vec3(.50,.47,.31),smoothstep(.4,.66,bulto3(pos*.16+2.)))*(.80+.30*b);
            real=mix(real,mix(real*alza,monte,.85*sombraFoto),.75*cerca*smoothstep(.02,.10,1.-n.y));
            vec3 viva=mix(vec3(.78,.65,.49),vec3(.88,.79,.66),smoothstep(.3,.7,a))*(.72+.34*b+.22*e);
            viva=mix(viva,vec3(.50,.48,.31)*(.7+.5*b),.75*smoothstep(.5,.68,bulto3(pos*.35+6.))*smoothstep(.35,.7,n.y));
            roca=mix(roca,viva,cerca*.85);
            float ladera=smoothstep(.02,.13,1.-n.y); // calles y plazas llanas se quedan limpias
            real*=mix(1.,.80+.26*b+.22*e,cerca*ladera);
            n=realce(n,(.35*a+.22*b+.06*e)*.45*cerca*ladera);
          }
          c=mix(real,roca,corte);
        }
      }else if(m==2.){
        float ondas=sin((pos.x+pos.z*.23)*14.);
        float hilera=sin((pos.z-pos.x*.14)*9.);
        float tejas=1.-smoothstep(120.,300.,d);
        if(tejas>0.&&n.y<.995){ // teja árabe: canales a favor de la pendiente e hiladas
          vec2 baja=normalize(n.xz),de=vec2(-baja.y,baja.x);float u=dot(pos.xz,de)/.23,w=dot(pos.xz,baja)/.36;
          float canal=abs(fract(u)-.5)*2.,solape=fract(w+.5*step(.5,fract(u*.5))),pieza=grano(vec2(floor(u),floor(w+.5*step(.5,fract(u*.5)))));
          vec3 barro=mix(c,vec3(.74,.52,.38),.35)*(.74+.42*pieza)*(.70+.34*smoothstep(0.,.9,canal))*(.80+.20*smoothstep(0.,.22,solape));
          barro=mix(barro,vec3(.62,.56,.46),.35*smoothstep(.5,.8,bulto(pos.xz*.6)));
          c=mix(c*(1.+detalle*(.085*ondas+.046*hilera+.14*(f-.5))),barro,tejas);
        }else c*=1.+detalle*(.085*ondas+.046*hilera+.14*(f-.5));
      }else if(m==1.5){ // tapial: tongadas horizontales y manchas
        float y=pos.y/.84, lado=abs(n.x)>.6?pos.z:pos.x;
        float junta=smoothstep(.0,.07,fract(y));
        c*=.90+.10*junta+.20*(bulto(vec2(lado*.55,pos.y*1.3))-.5)+.16*(bulto(vec2(lado*.16+7.,floor(y)*.9))-.5)+detalle*.05*(f-.5);
        c=mix(c,vec3(.86,.74,.64),.30*smoothstep(.55,.8,bulto(vec2(lado*.22,pos.y*.17)+3.)));
        float cerca=1.-smoothstep(130.,380.,d);
        if(cerca>0.){ // costra de cal en vetas, mechinales y desconchones
          float veta=bulto(vec2(lado*.34,pos.y*3.1))*.62+bulto(vec2(lado*1.1+5.,pos.y*8.))*.38,fino=bulto3(pos*6.),capa=bulto(vec2(lado*.12+2.,floor(y)*.7));
          vec3 t=mix(vec3(.69,.51,.41),vec3(.80,.64,.52),fino*.35+veta*.65);
          t=mix(t,vec3(.87,.77,.66),.60*smoothstep(.50,.74,veta)*smoothstep(.25,.6,capa));
          t=mix(t,vec3(.62,.45,.37),.45*smoothstep(.55,.78,bulto(vec2(lado*.5+9.,pos.y*1.7))));
          t*=.86+.14*smoothstep(0.,.10,fract(y));
          vec2 h=vec2(fract(lado/3.4+.5*mod(floor(y/3.),2.)),fract(y/3.));
          t*=1.-.65*(1.-smoothstep(.018,.03,abs(h.x-.5)))*(1.-smoothstep(.03,.05,abs(h.y-.12)));
          c=mix(c,t,.85*cerca);n=realce(n,(.030*fino+.018*veta)*cerca);
        }
      }else if(m==3.5){ // mampostería de piedra del lugar
        vec2 t=normalize(vec2(-n.z,n.x)+1e-5);
        vec2 u=n.y>.7?pos.xz*2.6:vec2(dot(pos.xz,t)*2.5,pos.y*3.5);
        vec3 w=piedras(u);float junta=smoothstep(.03,.17,w.y),cerca=1.-smoothstep(110.,330.,d);
        vec3 pieza=mix(vec3(.66,.52,.38),vec3(.83,.71,.55),w.z);pieza=mix(pieza,vec3(.60,.44,.35),.6*step(.78,fract(w.z*7.1)));
        float g=bulto3(pos*9.);
        c=mix(mix(tono,vec3(.70,.60,.48),.5),mix(vec3(.60,.52,.42),pieza*(.82+.34*g),junta),cerca);
        c*=.86+.22*bulto(vec2(dot(pos.xz,t)*.35,pos.y*.5));
        n=realce(n,(.10*junta+.05*(1.-w.x)+.02*g)*cerca);
      }else if(m==3.){
        float y=pos.y*3.35;
        float x=(abs(n.x)>.6?pos.z:pos.x)*1.75+mod(floor(y),2.)*.5;
        float junta=smoothstep(.0,.11,fract(y))*smoothstep(.0,.10,fract(x));
        c*=1.+detalle*(junta-.75)*.22;
      }
      else if(m==5.){ // follaje
        c*=1.05+.55*bulto3(pos*3.1);
      }else if(m==0. && n.y<.5 && d<420.){ // enlucido: manchas, chorretones y zócalo
        float lado=abs(n.x)>.6?pos.z:pos.x;
        c*=1.+detalle*(.10*(bulto(vec2(lado*.5,pos.y*.22))-.5)+.07*(bulto(vec2(lado*3.1,pos.y*.5))-.5)+.05*(bulto3(pos*7.)-.5));
      }
      if(conFoto>.5 && material.y>0. && (m==0.||m==2.) && n.y>.55){
        vec3 real=aerea(pos.xz);
        float brillo=dot(real,vec3(.3,.59,.11));
        real*=clamp(.50/max(brillo,.12),1.,1.7);
        c=mix(c,real*(1.+(m==2.?detalle*.10*sin((pos.x+pos.z*.23)*14.):0.)),m==2.?.72-.5*(1.-smoothstep(120.,300.,d)):.85);
      }
      vec3 sp=sombra.xyz*.5+.5;
      float lambert=max(0.,dot(n,sol));
      float vis=1.;
      if(dia>.15 && lambert>0. && all(greaterThan(sp,vec3(.003))) && all(lessThan(sp,vec3(.997)))){
        float z=sp.z-(.00035+.0013*(1.-lambert));
        vis=0.;
        for(int i=0;i<4;i++){vec2 off=vec2(float(i%2)-.5,float(i/2)-.5);
          vis+=texture(mapaSombra,vec3(sp.xy+off*texel,z))*.25;}
        // Alrededor del castillo, un segundo mapa de sombra mucho más fino.
        vec3 s2=(luz2*vec4(pos+n*.05,1.)).xyz*.5+.5;vec2 orilla=min(s2.xy,1.-s2.xy);
        if(conCastillo>.5&&min(orilla.x,orilla.y)>.004&&s2.z<.999){
          float v=0.,y=s2.z-(.0004+.0012*(1.-lambert));
          float paso=1.1/float(textureSize(mapaSombra2,0).x);
          ${FINURA.alta?'for(int i=0;i<9;i++)v+=texture(mapaSombra2,vec3(s2.xy+vec2(float(i%3)-1.,float(i/3)-1.)*paso,y))/9.;':'for(int i=0;i<4;i++)v+=texture(mapaSombra2,vec3(s2.xy+vec2(float(i%2)-.5,float(i/2)-.5)*paso,y))*.25;'}
          vis=mix(vis,v,smoothstep(.004,.05,min(orilla.x,orilla.y)));
        }
      }
      // Sombra de las nubes que pasan sobre el valle.
      vis*=1.-.62*nube*smoothstep(.2,.7,dia);
      vec3 noche=vec3(.33,.42,.68), calida=vec3(1.,.94,.83);
      vec3 luminancia=mix(noche,calida,dia)*(.62+.50*lambert*mix(.22,1.,vis));
      if(conCastillo>.5){ // de cerca, sol más franco y sombra con el azul del cielo
        float k=dia*(1.-smoothstep(160.,620.,d));
        vec3 franca=vec3(1.04,.96,.83)*(.80*lambert*vis)+mix(vec3(.44,.41,.37),vec3(.45,.49,.55),.5+.5*n.y);
        luminancia=mix(luminancia,franca,k);
      }
      c*=luminancia;
      if(m>4.42 && m<5.)c=mix(vec3(.96,.62,.25)*(.55+.45*fract(m*7.3)),c,smoothstep(.02,.85,dia));
      if(marcado>0. && material.y==marcado)c=mix(c*1.14,vec3(1.,.70,.34),.27);
      float bruma=1.-exp(-max(0.,d-250.)*(.00015+.00016*(1.-dia)));
      rgba=vec4(mix(c,niebla,bruma*.93),1.);
    }
  `;
  const vCielo=encabezado+`
    out vec2 uv;
    void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
      uv=p;gl_Position=vec4(p*2.-1.,0.99999,1.);}
  `;
  const fCielo=encabezado+`
    in vec2 uv;
    uniform vec3 cielo, niebla, frente, derecha, arriba, sol;
    uniform float aspecto, dia, tiempo;
    out vec4 rgba;
    float azar(vec2 p){return fract(sin(dot(p,vec2(42.76,73.74)))*41957.15);}
    void main(){
      vec3 r=normalize(frente+(uv.x*2.-1.)*aspecto*.404* derecha+(uv.y*2.-1.)*.404*arriba);
      vec3 c=mix(niebla,cielo,smoothstep(-.06,.53,r.y));
      float s=max(0.,dot(r,sol));
      c+=vec3(.29,.19,.10)*pow(s,28.)*dia;
      vec2 p=vec2(atan(r.z,r.x),r.y)*470.;
      float estrella=step(.997,azar(floor(p)))*(1.-smoothstep(.09,.27,length(fract(p)-.5)));
      if(r.y>.015){ // nubes altas
        vec2 q=r.xz/(r.y+.12)*1.3+vec2(tiempo*.010,tiempo*.004);float s=0.,k=.5;
        for(int i=0;i<4;i++){vec2 a=floor(q),f=fract(q);f=f*f*(3.-2.*f);s+=k*mix(mix(azar(a),azar(a+vec2(1,0)),f.x),mix(azar(a+vec2(0,1)),azar(a+vec2(1,1)),f.x),f.y);q=q*2.1+3.;k*=.5;}
        c=mix(c,mix(vec3(.13,.16,.25),vec3(1.,.985,.96),dia),smoothstep(.47,.75,s)*smoothstep(.015,.16,r.y)*.8);
      }
      c+=estrella*(1.-dia)*step(.02,r.y)*.45;
      rgba=vec4(c,1.);
    }
  `;

  // Gente, coches, pájaros y campanas: una pieza repetida con su sitio, giro y color.
  const vActor=encabezado+nubes+`
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 n;
    layout(location=2) in vec3 c;
    layout(location=3) in vec2 datos;
    layout(location=4) in vec4 sitio;
    layout(location=5) in vec4 pinta;
    layout(location=6) in vec4 extra;
    uniform mat4 vp, luz;
    uniform float tiempo;
    out vec3 pos, normal, tono;
    out vec4 sombra;
    flat out vec2 material;
    void main(){
      vec3 q=p,m=n; float a=0.,y=0.;
      if(datos.x==1.){a=.52*sin(pinta.w);y=.86;} else if(datos.x==2.){a=-.52*sin(pinta.w);y=.86;}
      else if(datos.x==6.){a=-.42*sin(pinta.w);y=1.36;} else if(datos.x==7.){a=.42*sin(pinta.w);y=1.36;}
      if(y>0.){float s=sin(a),k=cos(a);q.y-=y;q.yz=vec2(k*q.y-s*q.z,s*q.y+k*q.z);q.y+=y;}
      if(datos.x==3.) q.y+=abs(q.x)*.85*sin(pinta.w);
      if(datos.x==5.){float s=sin(extra.y),k=cos(extra.y);q.xy=vec2(k*q.x-s*q.y,s*q.x+k*q.y);}
      q*=extra.x;
      q.y+=q.z*extra.z+q.x*extra.w; // cuesta a lo largo y de lado
      vec3 d=vec3(cos(sitio.w),0.,sin(sitio.w)),f=vec3(sin(sitio.w),0.,-cos(sitio.w));
      pos=sitio.xyz+d*q.x+vec3(0.,q.y,0.)+f*q.z;normal=d*m.x+vec3(0.,m.y,0.)+f*m.z;
      tono=datos.y>.5?c*pinta.rgb:c;material=vec2(0.);sombra=luz*vec4(pos,1.);nube=nublado(pos,tiempo);gl_Position=vp*vec4(pos,1.);
    }
  `;
  const vHalo=encabezado+`
    layout(location=0) in vec3 p;
    layout(location=1) in vec4 c;
    layout(location=2) in float q;
    uniform mat4 vp;
    uniform float alto;
    out vec4 tinte;
    void main(){gl_Position=vp*vec4(p,1.);tinte=c;gl_PointSize=min(180.,q*alto/(.808*max(gl_Position.w,.1)));}
  `;
  const fHalo=encabezado+`
    in vec4 tinte;
    out vec4 rgba;
    void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);rgba=tinte*a*a*1.4;}
  `;

  function programa(gl,v,f,nombres) {
    const p=gl.createProgram();
    const shaders=[];
    for(const [tipo,fuente] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]) {
      const s=gl.createShader(tipo);
      gl.shaderSource(s,fuente); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(p,s); shaders.push(s);
    }
    gl.linkProgram(p);
    for(const s of shaders) gl.deleteShader(s);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u=Object.fromEntries(nombres.map(n=>[n,gl.getUniformLocation(p,n)]));
    return {p,u,usar:()=>gl.useProgram(p)};
  }

  const VIDA=typeof module==='object'?require('./vida.js'):global.ALEDO_VIDA;
  function renderizador(gl,modelo,escena) {
    const pincel=programa(gl,vertice,fragmento,['vp','luz','sol','niebla','ojo','dia','marcado','mapaSombra','texel','fotoPueblo','fotoLejos','conFoto','fotoCerca','cajaCerca','tiempo','fotoCastillo','zonaCastillo','fotoOeste','zonaOeste','conCastillo','mapaSombra2','luz2','ruido']);
    // Personas y coches no usan materiales: su sombreador se queda en lo justo.
    const actor=programa(gl,vActor,fragmento.replace('flat in vec2 material;','const vec2 material=vec2(0.);'),['vp','luz','sol','niebla','ojo','dia','marcado','mapaSombra','texel','fotoPueblo','fotoLejos','conFoto','fotoCerca','cajaCerca','tiempo','fotoCastillo','zonaCastillo','fotoOeste','zonaOeste','conCastillo','mapaSombra2','luz2','ruido']);
    const halo=programa(gl,vHalo,fHalo,['vp','alto']);
    const profundidad=programa(gl,vertice,encabezado+'void main(){}',['vp']);
    const cielo=programa(gl,vCielo,fCielo,['cielo','niebla','frente','derecha','arriba','sol','aspecto','dia','tiempo']);
    function subir(v,indices) {
      const vao=gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buffer=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
      for(const [i,n,despl] of [[0,3,0],[1,3,3],[2,3,6],[3,2,9]]) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,n,gl.FLOAT,false,anchoVertice*4,despl*4);
      }
      if(indices) {
        const b=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
      }
      const numIndices=indices?.length||0, numVertices=v.length/anchoVertice;
      const dibujar=()=>{
        gl.bindVertexArray(vao);
        if(numIndices) gl.drawElements(gl.TRIANGLES,numIndices,gl.UNSIGNED_INT,0);
        else gl.drawArrays(gl.TRIANGLES,0,numVertices);
      };
      dibujar.enlazar=()=>gl.bindVertexArray(vao);
      return dibujar;
    }
    // Casas y árboles, también por parcelas: de cerca no se dibuja el pueblo entero.
    const sueltos=(v,lado)=>parcelas(v,Uint32Array.from({length:v.length/anchoVertice},(_,i)=>i),lado);
    const terreno=mallaTerreno(modelo.relieve);
    // El relieve va por parcelas y solo se dibujan las que caen dentro de la vista.
    function parcelas(v,indices,lado=420) {
      const grupos=new Map();
      for(let i=0;i<indices.length;i+=3) {
        const k=indices[i]*anchoVertice, clave=Math.floor(v[k]/lado)+','+Math.floor(v[k+2]/lado);
        let g=grupos.get(clave);if(!g) grupos.set(clave,g={i:[],min:[1e9,1e9,1e9],max:[-1e9,-1e9,-1e9]});
        for(let j=0;j<3;j++) {const q=indices[i+j];g.i.push(q);for(let e=0;e<3;e++) {const x=v[q*anchoVertice+e];if(x<g.min[e]) g.min[e]=x;if(x>g.max[e]) g.max[e]=x;}}
      }
      const orden=new Uint32Array(indices.length), tramos=[];let n=0;
      for(const g of grupos.values()) {orden.set(g.i,n);tramos.push({desde:n,largo:g.i.length,min:g.min,max:g.max});n+=g.i.length;}
      const todo=subir(v,orden);
      return vp=>{
        if(!vp) {todo();return;}
        todo.enlazar();
        let desde=0,largo=0;
        for(const t of tramos) {
          const fuera=[0,0,0,0,0];
          for(let e=0;e<8;e++) {
            const x=e&1?t.max[0]:t.min[0],y=e&2?t.max[1]:t.min[1],z=e&4?t.max[2]:t.min[2];
            const X=vp[0]*x+vp[4]*y+vp[8]*z+vp[12],Y=vp[1]*x+vp[5]*y+vp[9]*z+vp[13],Wc=vp[3]*x+vp[7]*y+vp[11]*z+vp[15];
            if(X<-Wc) fuera[0]++;if(X>Wc) fuera[1]++;if(Y<-Wc) fuera[2]++;if(Y>Wc) fuera[3]++;if(Wc<0) fuera[4]++;
          }
          if(fuera.includes(8)) continue;
          if(desde+largo===t.desde&&largo) largo+=t.largo;
          else {if(largo) gl.drawElements(gl.TRIANGLES,largo,gl.UNSIGNED_INT,desde*4);desde=t.desde;largo=t.largo;}
        }
        if(largo) gl.drawElements(gl.TRIANGLES,largo,gl.UNSIGNED_INT,desde*4);
      };
    }
    let peña=null, matas=null;
    if(CERRO) {
      const t=CERRO.terreno(modelo.suelo,FINURA.paso,escena.ocupado), m=constructorMalla();
      CERRO.matorral(m,t.roca,FINURA,escena.ocupado);
      // Segunda parcela fina: la calle Cruz hasta la explanada de la petanca.
      const t2=CERRO.terreno(modelo.suelo,FINURA.paso,escena.ocupado,CERRO.ZONA2,1),o=t.v.length/11,V=new Float32Array(t.v.length+t2.v.length),I=new Uint32Array(t.i.length+t2.i.length);
      V.set(t.v);V.set(t2.v,t.v.length);I.set(t.i);for(let k=0;k<t2.i.length;k++) I[t.i.length+k]=t2.i[k]+o;
      peña=parcelas(V,I,26);matas=sueltos(m.datos(),50);
    }
    const plano=parcelas(terreno.v,terreno.i), edificios=sueltos(escena.edificios,90), urbano=sueltos(escena.urbano,45), vial=subir(escena.vial);
    let arboles=null, conFoto=false, texCerca=null, cajaCerca=[0,0,0];
    const vacio=gl.createVertexArray();
    // Cada pieza se sube una vez; por fotograma solo viajan los sitios.
    const elenco=VIDA?Object.entries(VIDA.piezas()).map(([tipo,v])=>{
      const vao=gl.createVertexArray(), sitios=gl.createBuffer();gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
      for(const [i,n,d] of [[0,3,0],[1,3,3],[2,3,6],[3,2,9]]) {gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,d*4);}
      gl.bindBuffer(gl.ARRAY_BUFFER,sitios);
      for(const i of [4,5,6]) {gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,(i-4)*16);gl.vertexAttribDivisor(i,1);}
      return {tipo,vao,sitios,n:v.length/11};
    }):[];
    const vaoHalo=gl.createVertexArray(), bufferHalo=gl.createBuffer();
    gl.bindVertexArray(vaoHalo);gl.bindBuffer(gl.ARRAY_BUFFER,bufferHalo);
    for(const [i,n,d] of [[0,3,0],[1,4,3],[2,1,7]]) {gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,d*4);}
    const resolucion=Math.min(global.innerWidth<700?1024:2048,gl.getParameter(gl.MAX_TEXTURE_SIZE));
    const mapa=gl.createTexture(), bufferSombra=gl.createFramebuffer();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,mapa);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,resolucion,resolucion,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    for(const [p,v] of [[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],
      [gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,p,v);
    gl.bindFramebuffer(gl.FRAMEBUFFER,bufferSombra);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,mapa,0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('Búfer de sombras incompleto');
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    const lado2=FINURA.sombra, mapa2=gl.createTexture(), buffer2=gl.createFramebuffer();
    gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,mapa2);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,lado2,lado2,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    for(const [p,v] of [[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],
      [gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,p,v);
    gl.bindFramebuffer(gl.FRAMEBUFFER,buffer2);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,mapa2,0);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);
    let conCastillo=false;
    if(!FINURA.alta) { // ruido ya calculado: en el mapa en vivo, leerlo cuesta mucho menos
      const r=new Uint8Array(32768);for(let i=0;i<r.length;i++) {const v=Math.sin(i*12.9898+(i%97)*78.233)*43758.5453;r[i]=255*(v-Math.floor(v));}
      gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_3D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,32,32,32,0,gl.RED,gl.UNSIGNED_BYTE,r);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D,p,gl.LINEAR);
      for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D,p,gl.REPEAT);
      gl.activeTexture(gl.TEXTURE0);
    }
    let hilo, anterior;
    // Posición real del sol en Aledo (37,79° N, 1,57° O) para el día de hoy y la hora del reloj de España.
    // En el mapa: x es el este y −z el norte.
    const enAledo=zona=>new Date(new Date().toLocaleString('en-US',{timeZone:zona}));
    const hoy=enAledo('Europe/Madrid'), huso=Math.round((hoy-enAledo('UTC'))/36e5);
    const g=2*Math.PI/365*Math.floor((hoy-new Date(hoy.getFullYear(),0,1))/864e5);
    const ecuacion=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)); // minutos
    const decl=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
    const latitud=37.794*Math.PI/180, mediodia=12+huso+1.573/15-ecuacion/60;
    const medioDia=Math.acos((Math.sin(-.0145)-Math.sin(latitud)*Math.sin(decl))/(Math.cos(latitud)*Math.cos(decl)))*12/Math.PI;
    const amanece=mediodia-medioDia, anochece=mediodia+medioDia;
    function astro(hora) {
      const H=(hora-mediodia)*Math.PI/12;
      const este=-Math.cos(decl)*Math.sin(H);
      const norte=Math.cos(latitud)*Math.sin(decl)-Math.sin(latitud)*Math.cos(decl)*Math.cos(H);
      const alto=Math.sin(latitud)*Math.sin(decl)+Math.cos(latitud)*Math.cos(decl)*Math.cos(H);
      return unit([este,Math.max(.13,alto),-norte]); // con el sol muy bajo las sombras no se hacen infinitas
    }
    // Los colores del cielo están pensados para amanecer a las 7 y anochecer a las 20: se estiran al día de hoy
    function horaCielo(h) {
      const p=[[0,0],[amanece,7],[mediodia,13.5],[anochece,20],[24,24]], i=Math.max(1,p.findIndex(q=>q[0]>h));
      const a=p[i-1],b=p[i]; return Math.min(23.99,a[1]+(h-a[0])/(b[0]-a[0])*(b[1]-a[1]));
    }
    function iluminar(hora) {
      const tonos=[
        [0,'#192941','#353850',.04],
        [6,'#46597a','#a0817d',.25],
        [9,'#6fb0dc','#d3e0e4',.91],
        [13,'#5fa8dc','#d6e3e8',1],
        [17,'#74a9d6','#e0ddd0',.91],
        [20,'#534867','#ce987e',.28],
        [22,'#192941','#353850',.04],
        [24,'#192941','#353850',.04]
      ];
      const cuando=horaCielo(hora), i=tonos.findIndex(a=>a[0]>cuando),a=tonos[i-1],b=tonos[i],t=suavizar((cuando-a[0])/(b[0]-a[0]));
      const tono=j=>color(a[j]).map((v,k)=>mix(v,color(b[j])[k],t));
      const dia=mix(a[3],b[3],t);
      const sol=dia<.18?unit([-.31,.57,.76]):astro(hora);
      const foco=[-30,0,-200], luz=producto(orto(510,570,15,1700),vista(add(foco,mul(sol,810)),foco));
      const centro2=[-16,-6,-46], luz2=producto(orto(118,118,40,620),vista(add(centro2,mul(sol,320)),centro2));
      if(dia>.15) {
        gl.bindFramebuffer(gl.FRAMEBUFFER,bufferSombra);
        gl.viewport(0,0,resolucion,resolucion);
        gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.1,2);
        gl.clear(gl.DEPTH_BUFFER_BIT); profundidad.usar();
        gl.uniformMatrix4fv(profundidad.u.vp,false,luz);
        plano(); if(peña) peña(); edificios(); if(arboles) arboles();
        if(peña) {
          gl.bindFramebuffer(gl.FRAMEBUFFER,buffer2);gl.viewport(0,0,lado2,lado2);gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.uniformMatrix4fv(profundidad.u.vp,false,luz2);
          peña();matas();edificios();urbano();if(arboles) arboles();
        }
        gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      }
      return {cielo:tono(1),niebla:tono(2),dia,sol,luz,luz2};
    }
    function pintar(camara,hora,marcado,w,h,vida) {
      if(hora!==anterior) {hilo=iluminar(hora);anterior=hora;}
      const {sol,dia,luz,niebla}=hilo;
      gl.viewport(0,0,w,h);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); cielo.usar(); gl.bindVertexArray(vacio);
      gl.uniform3fv(cielo.u.cielo,hilo.cielo);
      gl.uniform3fv(cielo.u.niebla,niebla);
      gl.uniform3fv(cielo.u.sol,sol);
      gl.uniform3fv(cielo.u.frente,camara.frente);
      gl.uniform3fv(cielo.u.derecha,camara.derecha);
      gl.uniform3fv(cielo.u.arriba,camara.arriba);
      gl.uniform1f(cielo.u.tiempo,vida?.tiempo||0);gl.uniform1f(cielo.u.aspecto,w/h);gl.uniform1f(cielo.u.dia,dia);
      gl.drawArrays(gl.TRIANGLES,0,3);
      gl.enable(gl.DEPTH_TEST);
      const preparar=({usar,u})=>{
      usar();gl.uniform1f(u.tiempo,vida?.tiempo||0);
      gl.uniformMatrix4fv(u.vp,false,camara.vp); gl.uniformMatrix4fv(u.luz,false,luz);
      gl.uniform3fv(u.ojo,camara.ojo); gl.uniform3fv(u.sol,sol); gl.uniform3fv(u.niebla,niebla);
      gl.uniform1f(u.dia,dia); gl.uniform1f(u.marcado,marcado||0);
      gl.uniform1i(u.mapaSombra,0);gl.uniform2f(u.texel,1/resolucion,1/resolucion);
      gl.uniform1i(u.fotoPueblo,1);gl.uniform1i(u.fotoLejos,2);gl.uniform1f(u.conFoto,conFoto?1:0);
      gl.uniform1i(u.mapaSombra2,5);gl.uniform1i(u.ruido,6);gl.uniformMatrix4fv(u.luz2,false,hilo.luz2);gl.uniform1i(u.fotoCastillo,4);
      gl.uniform1f(u.conCastillo,conCastillo?1:0);if(CERRO) {gl.uniform4fv(u.zonaCastillo,CERRO.CASTILLO);gl.uniform4fv(u.zonaOeste,CERRO.OESTE);gl.uniform1i(u.fotoOeste,7);}
      gl.uniform1i(u.fotoCerca,3);gl.uniform3fv(u.cajaCerca,cajaCerca);
      };
      preparar(pincel);
      // Primero lo de delante: así no se calcula el suelo que queda tapado.
      edificios(camara.vp); urbano(camara.vp); if(arboles) arboles(camara.vp); if(matas&&Math.hypot(camara.ojo[0],camara.ojo[1],camara.ojo[2])<480) matas(camara.vp); if(!conFoto) vial(); if(peña) peña(camara.vp); plano(camara.vp);
      if(!vida) return;
      preparar(actor);
      for(const {tipo,vao,sitios,n} of elenco) {
        const k=vida.cuentas[tipo];if(!k) continue;
        gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,sitios);gl.bufferData(gl.ARRAY_BUFFER,vida.lotes[tipo],gl.DYNAMIC_DRAW,0,k*12);
        gl.drawArraysInstanced(gl.TRIANGLES,0,n,k);
      }
      if(vida.nPuntos) {
        halo.usar();gl.uniformMatrix4fv(halo.u.vp,false,camara.vp);gl.uniform1f(halo.u.alto,h);
        gl.bindVertexArray(vaoHalo);gl.bindBuffer(gl.ARRAY_BUFFER,bufferHalo);gl.bufferData(gl.ARRAY_BUFFER,vida.puntos,gl.DYNAMIC_DRAW,0,vida.nPuntos*8);
        gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
        gl.drawArrays(gl.POINTS,0,vida.nPuntos);
        gl.depthMask(true);gl.disable(gl.BLEND);
      }
    };
    pintar.dia=hora=>{if(hora!==anterior) {hilo=iluminar(hora);anterior=hora;}return hilo.dia;};
    pintar.fotos=imagenes=>{
      const ani=gl.getExtension('EXT_texture_filter_anisotropic');
      imagenes.forEach((img,i)=>{
        gl.activeTexture(gl.TEXTURE1+i); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
        for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
        if(ani) gl.texParameterf(gl.TEXTURE_2D,ani.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(ani.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      });
      gl.activeTexture(gl.TEXTURE0); conFoto=true;
    };
    pintar.castillo=lienzos=>{
      for(const [i,lienzo] of lienzos.entries()) {
      gl.activeTexture(i?gl.TEXTURE7:gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,lienzo);gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
      const ani=gl.getExtension('EXT_texture_filter_anisotropic');if(ani) gl.texParameterf(gl.TEXTURE_2D,ani.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(FINURA.alta?16:8,gl.getParameter(ani.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      }
      gl.activeTexture(gl.TEXTURE0);conCastillo=true;anterior=undefined;
    };
    // Recorte nítido alrededor del negocio abierto: se guarda solo el último.
    pintar.cerca=(img,r)=>{
      gl.activeTexture(gl.TEXTURE3);
      if(texCerca) gl.deleteTexture(texCerca);
      gl.bindTexture(gl.TEXTURE_2D,texCerca=gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
      gl.activeTexture(gl.TEXTURE0); cajaCerca=[r.x,r.n,r.lado];
    };
    pintar.arboles=v=>{arboles=sueltos(v,160);anterior=undefined;};
    return pintar;
  }
const sectores={
    'Bares y restaurantes':'#b4532a', 'Alojamientos':'#4f6238', 'Tiendas':'#946519',
    'Servicios':'#3f6578', 'Campo y empresas':'#6b7d2a'
  };
  const idFicha=n=>'../index.html#'+G.clave(n.nombre);
  const comoLlegar=n=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(
    Number.isFinite(n.lat)&&Number.isFinite(n.lng)?n.lat+','+n.lng:n.direccion||n.nombre+' Aledo');

  function interfaz(modelo,datos,singulares) {
    const $=id=>document.getElementById(id);
    const canvas=$('lienzo'), mapa=$('mapa'), pines=$('pines'), rotulos=$('rotulos');
    const buscador=$('buscar'), filtro=$('sector'), lista=$('negocios'), ficha=$('ficha');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)'), movil=matchMedia('(max-width: 720px)');
    const enlaces=(url,texto)=> {
      const a=document.createElement('a');a.href=url;a.textContent=texto;
      if(url.startsWith('http')) {a.target='_blank';a.rel='noopener';}
      return a;
    };
    function el(tipo,clase,texto) {
      const e=document.createElement(tipo);
      if(clase) e.className=clase;
      if(texto) e.textContent=texto;
      return e;
    }
    const lugares={};
    for(const [id,[nombre,coords]] of Object.entries(datos.lugares)) {
      const ps=pares(coords), cerrado=ps.length>2 && distancia(ps[0],ps.at(-1))<.001;
      if(cerrado) ps.pop();
      lugares[id]={nombre,p:[0,1].map(i=>ps.reduce((s,p)=>s+p[i]/ps.length,0))};
    }
    const puntoLocal=({lat,lng})=>G.utm(lat,lng).map((u,i)=>u-datos.centro[i]);
    const monumentos=(global.MONUMENTOS||[]).map(negocio=>{
      const lugar=lugares[singulares.monumentos[G.clave(negocio.nombre)]];
      const tieneCoordenadas=Number.isFinite(negocio.lat)&&Number.isFinite(negocio.lng);
      const p=lugar?.p||(tieneCoordenadas?puntoLocal(negocio):undefined);
      const edificio=p&&modelo.asociar(p,4).parte;
      const y=p?(edificio?.cima??modelo.suelo(...p)+4.5):0;
      return {negocio,p,edificio,monumento:true,ancla:p&&world(p,y)};
    });
    for(const negocio of global.LUGARES_PUBLICOS||[]) {
      const p=puntoLocal(negocio);
      const edificio=modelo.asociar(p,4).parte;
      monumentos.push({negocio,p,edificio,monumento:true,publico:negocio.sector!=='Monumento',ancla:world(p,edificio?.cima??modelo.suelo(...p)+4.5)});
    }
    const dibujo=n=>'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.icono+'</svg>';
    let mostrarMonumentos=true, elegido=null, regreso=null, pintar=null, escena, gl;
    let disponible=false, visibles=[], idFrame=0, viaje=null, hora=16;
    // Nitidez aparte para la cámara en marcha (0) y quieta (1): parada hay el doble de tiempo por fotograma.
    const nitidez=[{escala:1,lento:0,rapido:0},{escala:1,lento:0,rapido:0}];
    let ultimoGesto=0;
    let asentado=Infinity, posCamara, streetNames=[];
    let poblacion=null, vivo=false, enPantalla=true, pedido=false, ultimo=0, reloj=20, relojAntes=0;
    const general=()=>movil.matches?{x:15,n:215,d:760,a:-.16,b:.55}:{x:-5,n:105,d:400,a:-.62,b:.42};
    let estado=general();
    // Vista directa para revisar o compartir: #vista=x,n,distancia,giro,inclinación
    const directa=/^#vista=([-\d.,]+)$/.exec(global.location.hash)?.[1].split(',').map(Number);

    function patron(p) {
      return (p.monumento?'◆':p.i+1)+'. '+p.negocio.nombre;
    }
    const km=d=>d>=1000?(d/1000).toLocaleString('es-ES',{maximumFractionDigits:1})+' km':Math.round(d)+' m';
    function rumbo([x,n]) {
      const i=Math.round(Math.atan2(x,n)/(Math.PI/4)), orientaciones=['N','NE','E','SE','S','SO','O','NO'];
      return orientaciones[(i+8)%8];
    }
    for(const [s,c] of Object.entries(sectores)) {
      const o=el('option','',s);o.value=s;o.style.color=c;filtro.append(o);
    }
    for(const p of [...modelo.puntos,...monumentos]) {
      const boton=el('button','pin',p.monumento?'◆':String(p.i+1));
      boton.type='button';
      boton.style.setProperty('--pin',p.publico?'#2f5d62':sectores[p.negocio.sector]||'#5e4d76');if(p.publico) boton.innerHTML=dibujo(p.negocio);
      boton.title=p.negocio.nombre;boton.setAttribute('aria-label',patron(p));
      boton.setAttribute('aria-pressed','false');
      boton.hidden=true;
      const puesto=el('div','puesto'), palo=el('i','palo');
      palo.setAttribute('aria-hidden','true');
      puesto.append(palo,boton); pines.append(puesto);
      p.boton=boton;p.puesto=puesto;p.palo=palo;
      boton.addEventListener('click',()=>seleccionar(p,boton));
    }

    function listaDe(puntos,titulo) {
      if(!puntos.length) return;
      lista.append(el('h3','',titulo));
      const ul=el('ul');
      for(const p of puntos) {
        const {negocio:n}=p, li=el('li'), badge=el('span','numero',p.monumento?'◆':String(p.i+1));
        badge.style.setProperty('--pin',p.publico?'#2f5d62':sectores[n.sector]||'#5e4d76');if(p.publico) badge.innerHTML=dibujo(n);
        badge.setAttribute('aria-hidden','true');
        if(!disponible&&!p.monumento) {
          const a=enlaces(idFicha(n),n.nombre); a.className='resultado'; a.prepend(badge); li.append(a);
          const nav=el('div','enlaces-lista');
          if(n.telefono) nav.append(enlaces('tel:'+n.telefono,'Llamar'));
          nav.append(enlaces(comoLlegar(n),'Cómo llegar'));li.append(nav);
        } else {
          const b=el('button','resultado'), cuerpo=el('span','resultado-texto');
          b.type='button';
          const subtitulo=p.fuera&&p.p?rumbo(p.p)+' · '+km(Math.hypot(...p.p)):n.sector||'';
          cuerpo.append(el('strong','',n.nombre));
          if(subtitulo) cuerpo.append(el('small','',subtitulo));
          b.append(badge,cuerpo);
          b.addEventListener('click',()=>seleccionar(p,b));
          li.append(b);
        }
        ul.append(li);
      }
      lista.append(ul);
    }
    function aplicarFiltros() {
      const consulta=G.norm(buscador.value.trim()), s=filtro.value;
      const coincide=p=>G.norm([p.negocio.nombre,p.negocio.direccion,p.negocio.sector].join(' ')).includes(consulta);
      const negocios=modelo.puntos.filter(p=>(!s||p.negocio.sector===s)&&coincide(p));
      const cultura=monumentos.filter(p=>(mostrarMonumentos||p.publico)&&coincide(p));
      visibles=[...negocios,...cultura].filter(p=>p.p);
      if(elegido && ![...negocios,...cultura].includes(elegido)) cerrar(false);
      for(const p of [...modelo.puntos,...monumentos]) if(!visibles.includes(p)) {p.boton.hidden=true;p.palo.hidden=true;}
      lista.replaceChildren();
      listaDe(negocios.filter(p=>!p.fuera),'En el pueblo');
      listaDe(negocios.filter(p=>p.fuera),'Fuera del pueblo');
      listaDe(cultura.filter(p=>p.publico),'Servicios del pueblo');
      listaDe(cultura.filter(p=>!p.publico),'Monumentos');
      $('recuento').textContent=negocios.length+' '+(negocios.length===1?'negocio':'negocios');
      if(!negocios.length&&!cultura.length) lista.append(el('p','vacio','No hay resultados para esta búsqueda.'));
      solicitar();
    }

    // Deshace la proyección por aproximaciones: de metros locales a latitud y longitud.
    function aGps([x,n]) {
      let lat=37.7915,lng=-1.5734;
      for(let i=0;i<5;i++) {
        const u=G.utm(lat,lng);
        lng+=(x+datos.centro[0]-u[0])/88000; lat+=(n+datos.centro[1]-u[1])/111000;
      }
      return {lat:+lat.toFixed(6),lng:+lng.toFixed(6)};
    }
    function seleccionar(p,origen) {
      elegido=p; regreso=origen||canvas;
      $('saltar').hidden=true;
      const n=p.negocio;
      for(const item of [...modelo.puntos,...monumentos]) item.boton.setAttribute('aria-pressed',String(item===p));
      const contenido=$('detalle');
      contenido.replaceChildren();
      if(n.foto && !/^(?:\w+:|\/\/)/.test(n.foto)) {
        const foto=el('img','foto');foto.src='../'+(n.fotoMini||n.foto);
        foto.alt=''; if(n.encuadre) foto.style.objectPosition=n.encuadre;
        contenido.append(foto);
      }
      const cuerpo=el('div','ficha-cuerpo');
      cuerpo.append(el('p','sector-ficha',n.sector||'Monumento'));
      const h=el('h2','',n.nombre);h.id='nombre-ficha';cuerpo.append(h);
      if(n.direccion) cuerpo.append(el('p','direccion',n.direccion));
      if(p.monumento && n.descripcion) cuerpo.append(el('p','descripcion',n.descripcion));
      if(p.monumento && n.aviso) cuerpo.append(el('p','aviso-mapa','⚠ '+n.aviso));
      if(n.horario) cuerpo.append(el('p','horario',n.horario));
      if(n.horarioConfirmado===false) cuerpo.append(el('p','confirmacion','Horario sin confirmar'));
      if(p.fuera && p.p) cuerpo.append(el('p','distancia',km(Math.hypot(...p.p))+' desde la plaza del Castillo · '+rumbo(p.p)));
      if(p.remoto) cuerpo.append(el('p','confirmacion','Está fuera de este mapa. La flecha indica hacia dónde queda.'));
      if(!p.p) cuerpo.append(el('p','confirmacion','Todavía no está situado en el mapa.'));
      const acciones=el('div','acciones');
      if(n.telefono) acciones.append(enlaces('tel:'+n.telefono,'Llamar'));
      if(p.p||!p.monumento) {
        const punto=p.monumento?{...n,...aGps(p.p)}:n;
        acciones.append(enlaces(comoLlegar(punto),'Cómo llegar'));
      }
      if(!p.monumento) acciones.append(enlaces(idFicha(n),'Ver ficha'));
      cuerpo.append(acciones);contenido.append(cuerpo);
      ficha.hidden=false;
      if(movil.matches) {
        $('directorio').classList.remove('abierto');
        $('alternar').setAttribute('aria-expanded','false');
      }
      $('cerrar').focus({preventScroll:true});
      if(disponible && p.p && !p.remoto) {
        const [x,y,z]=p.ancla;
        const d=p.monumento&&n.distancia?n.distancia:p.edificio?Math.max(58,Math.min(120,(p.edificio.cima-p.edificio.base)*4.2)):95;
        const lejos=movil.matches?1.55:1.12;
        const inclinacion=p.edificio?.especial?.modelo==='torre' ? .36 : .71;
        // En las afueras se carga un recorte nítido; sin él, se mira desde más lejos.
        const recorte=(p.fuera||p.publico)&&recorteDe(x,-z);
        if(recorte) acercarFoto(recorte,p);
        if(p.fuera) volar({x,n:-z,d:recorte?(movil.matches?330:250):430,a:estado.a,b:.66,y},1200);
        else if(p.edificio?.especial?.vista) {
          const v=p.edificio.especial.vista;
          volar({x,n:-z,d:v.d*lejos,a:v.a,b:v.b,y:y-6},1200);
        } else volar({x,n:-z,d:d*lejos,a:n.giro??(p.monumento?-.62:estado.a),b:n.inclinacion??inclinacion,y},1050);
      } else if(disponible) volar(general(),900);
      else solicitar();
    }
    function cerrar(foco=true) {
      elegido=null; ficha.hidden=true;
      for(const p of [...modelo.puntos,...monumentos]) p.boton.setAttribute('aria-pressed','false');
      if(foco) {
        const anterior=regreso;
        if(anterior?.isConnected && !anterior.hidden && anterior.getClientRects().length) anterior.focus({preventScroll:true});
        else if(movil.matches && anterior?.closest('#directorio')) $('alternar').focus({preventScroll:true});
        else canvas.focus({preventScroll:true});
      }
      solicitar();
    }

    function construirCamara(w,h) {
      const base=modelo.suelo(estado.x,estado.n);
      const centro=[estado.x,estado.y??base+4,-estado.n];
      const r=estado.d, b=estado.b;
      const ojo=add(centro,mul([Math.sin(estado.a)*Math.cos(b),Math.sin(b),Math.cos(estado.a)*Math.cos(b)],r));
      const margen=Math.max(2.4,r*.007);
      function superficie(x,n) {
        let cota=modelo.suelo(x,n);
        for(const s of modelo.indice.cerca(x,n,margen)) {
          if(dentro(s.box,x,n,margen)&&G.proximidad(s.poly,x,n)<margen) cota=Math.max(cota,s.cima);
        }
        return cota+margen;
      }
      ojo[1]=Math.max(ojo[1],superficie(ojo[0],-ojo[2]));
      if(posCamara) {
        const desde=posCamara.ojo, salto=Math.hypot(ojo[0]-desde[0],ojo[2]-desde[2]);
        const pasos=Math.ceil(salto/2);
        // En desplazamientos rápidos, eleva el ojo por encima del tramo barrido.
        for(let i=1;i<pasos;i++) {
          const t=i/pasos;
          ojo[1]=Math.max(ojo[1],superficie(mix(desde[0],ojo[0],t),-mix(desde[2],ojo[2],t)));
        }
      }
      const frente=unit(sub(centro,ojo)), derecha=unit(cross(frente,[0,1,0])), arriba=cross(derecha,frente);
      const proy=perspectiva(w/h);
      // Mantener el tejado seleccionado por encima de la hoja de móvil.
      const despl=elegido && movil.matches && !ficha.hidden ? -.35 : 0;
      proy[9]=despl;
      return {w,h,ojo,frente,derecha,arriba,despl,vp:producto(proy,vista(ojo,centro))};
    }
    function proyectar(p,c) {
      const [x,y,z,w]=aplicar(c.vp,p);
      return [(x/(w||1)+1)*c.w*.5,(1-y/(w||1))*c.h*.5,w,z];
    }
    function rayo(x,y,c=posCamara) {
      return unit(add(c.frente,add(mul(c.derecha,(x/c.w*2-1)*c.w/c.h/focal),
        mul(c.arriba,(1-y/c.h*2+c.despl)/focal))));
    }
    function bloque(t,omitir) {
      const [x,y,z]=t, n=-z;
      if(y<modelo.suelo(x,n)+.09) return true;
      return modelo.indice.cerca(x,n).find(s=>s.ref!==omitir && y<=s.cima && y>=s.base &&
        dentro(s.box,x,n) && G.enPlanta(s.poly,x,n) &&
        (s.especial?y<=s.cima:y<=s.techo(x,n)));
    }
    function lanzar(ojo,dir,max,omitir,pin=false) {
      for(let d=2;d<max;) {
        const p=add(ojo,mul(dir,d)), h=modelo.suelo(p[0],-p[2]);
        const cercaDelSuelo=p[1]-h<37;
        const paso=cercaDelSuelo?(pin?1.7:.72):Math.max(3,Math.min(26,(p[1]-h)*.16));
        const hit=bloque(p,omitir);
        if(hit) return {hit,p};
        d+=paso;
      }
      return null;
    }
    function sobreMapa(evento) {
      const rect=canvas.getBoundingClientRect();
      return [evento.clientX-rect.left,evento.clientY-rect.top];
    }
    function ajustarZoom(factor,punto) {
      const d=clamp(estado.d*factor,25,4100);
      if(punto&&posCamara&&estado.d!==d) {
        const resultado=lanzar(posCamara.ojo,rayo(...punto),Math.min(7500,estado.d*5));
        if(resultado) {
          const t=1-d/estado.d;
          estado.x=mix(estado.x,resultado.p[0],t);
          estado.n=mix(estado.n,-resultado.p[2],t);
        }
      }
      estado.d=d;
    }
    function desplazar(x,y) {
      const k=2*estado.d/(focal*(posCamara?.h||1)), a=estado.a;
      estado.x+=k*(-x*Math.cos(a)-y*Math.sin(a));
      estado.n+=k*(-x*Math.sin(a)+y*Math.cos(a));
      // Vuelve poco a poco a la altura de la calle, sin saltos al agarrar el mapa.
      if(estado.y!==undefined) estado.y=mix(estado.y,modelo.suelo(estado.x,estado.n)+4,.07);
    }
    function mover() {
      viaje=null;
      $('saltar').hidden=true;
      solicitar();
    }
    function volar(destino,duracion,intro=false) {
      if(reduce.matches) {estado=destino;viaje=null;solicitar();return;}
      viaje={a:{...estado},b:destino,duracion,inicio:performance.now(),intro};
      solicitar();
    }
    function animar(t) {
      if(!viaje) return;
      const p=saturar((t-viaje.inicio)/viaje.duracion), f=suavizar(p);
      const {a,b}=viaje;
      const giro=Math.atan2(Math.sin(b.a-a.a),Math.cos(b.a-a.a));
      estado={x:mix(a.x,b.x,f),n:mix(a.n,b.n,f),a:a.a+giro*f,b:mix(a.b,b.b,f),
        d:Math.exp(mix(Math.log(a.d),Math.log(b.d),f)),y:mix(a.y??modelo.suelo(a.x,a.n)+4,b.y??modelo.suelo(b.x,b.n)+4,f)};
      if(p===1) {estado=b;viaje=null;$('saltar').hidden=true;}
    }
    function limites() {
      const b=modelo.relieve.gruesa.box;
      estado.x=clamp(estado.x,b[0],b[2]); estado.n=clamp(estado.n,b[1],b[3]);
      estado.b=clamp(estado.b,.16,1.52);
    }

    function colocar(c) {
      const puestos=[], margen=22, techo=movil.matches ? 50 : 34;
      const fondo=elegido&&movil.matches?Math.max(techo+40,c.h-ficha.offsetHeight-30):c.h-25;
      const orden=[...visibles].sort((a,b)=>a===elegido?-1:b===elegido?1:
        Number(a.fuera||a.monumento)-Number(b.fuera||b.monumento));
      for(const p of orden) {
        const [ax,ay,z]=proyectar(p.ancla,c), alto=18;
        let x=ax,y=ay-alto;
        const fuera=p.remoto || z<1 || x<margen || x>c.w-margen || y<techo || y>fondo;
        const borde=fuera && (p.remoto&&estado.d>260&&!movil.matches || p===elegido);
        if(fuera&&!borde) {
          if(document.activeElement!==p.boton) {p.boton.hidden=true;p.palo.hidden=true;}
          continue;
        }
        let d=0;
        if(borde) {
          const delta=[p.p[0]-estado.x,p.p[1]-estado.n];
          const ux=delta[0]*Math.cos(estado.a)+delta[1]*Math.sin(estado.a);
          const uy=delta[0]*Math.sin(estado.a)-delta[1]*Math.cos(estado.a);
          const t=Math.min((c.w/2-40)/Math.max(.01,Math.abs(ux)),(fondo-techo)*.5/Math.max(.01,Math.abs(uy)));
          x=c.w/2+ux*t; y=(techo+fondo)/2+uy*t; d=Math.atan2(uy,ux)*180/Math.PI;
        }
        let pos=null;
        const libres=borde?[[0,0],[0,36],[0,-36],[38,0],[-38,0],[0,72],[0,-72],[0,-108]]:
          [[0,0],[34,0],[-34,0],[0,-34],[34,-34],[-34,-34],[0,34],[68,0],[-68,0],[0,-68],[68,-34],[-68,-34]];
        for(const [dx,dy] of libres) {
          const lado=borde?38:margen, px=clamp(x+dx,lado,c.w-lado),py=clamp(y+dy,techo,fondo);
          const sobreControles=px>c.w-(movil.matches?112:132) && py<262;
          const sobreReloj=px<232 && py>c.h-84;
          if(!sobreControles && !sobreReloj && puestos.every(q=>Math.hypot(px-q[0],py-q[1])>=34)) {pos=[px,py];break;}
        }
        if(!pos) {
          if(document.activeElement!==p.boton) {p.boton.hidden=true;p.palo.hidden=true;}
          continue;
        }
        puestos.push(pos);
        const [px,py]=pos;
        const t=sub(p.ancla,c.ojo), largo=Math.hypot(...t);
        const tapado=!borde&&p!==elegido&&!!lanzar(c.ojo,unit(t),largo-1.6,p.edificio?.ref,true);
        p.puesto.style.transform='translate('+px+'px,'+py+'px)';
        p.boton.hidden=false;
        p.boton.classList.toggle('atenuado',tapado);
        p.boton.classList.toggle('flecha',borde);
        p.boton.style.setProperty('--rumbo',d+'deg');
        p.boton.dataset.etiqueta=p.negocio.nombre+(borde?' · '+rumbo(p.p)+' · '+km(Math.hypot(...p.p)):'');
        const anchoEtiqueta=Math.min(170,p.boton.dataset.etiqueta.length*6.4+19);
        const centroEtiqueta=clamp(px,anchoEtiqueta/2+4,c.w-anchoEtiqueta/2-4);
        p.boton.style.setProperty('--etiqueta',centroEtiqueta-px+'px');
        p.boton.title=p.boton.dataset.etiqueta;
        p.boton.setAttribute('aria-label',patron(p)+(borde?', '+rumbo(p.p)+', '+km(Math.hypot(...p.p)):''));
        const delta=[ax-px,ay-py];
        p.palo.hidden=borde;
        p.palo.style.width=Math.hypot(...delta)+'px';
        p.palo.style.transform='rotate('+Math.atan2(delta[1],delta[0])+'rad)';
      }
      const nombres=new Set(), cajas=[];
      for(const calle of streetNames) {
        const [x,y,z]=proyectar(calle.pos,c), activa=calle.principal?estado.d<670:estado.d<245;
        const ancho=calle.nombre.length*6+18;
        const visible=activa&&nombres.size<7&&z>0&&!(x+ancho/2>c.w-132&&y<262)&&!(x-ancho/2<232&&y>c.h-84)&&
          cajas.every(([u,v,a])=>Math.abs(x-u)>(ancho+a)/2+8||Math.abs(y-v)>26)&&x>ancho/2&&x<c.w-ancho/2&&y>techo&&y<fondo&&
          !nombres.has(calle.nombre)&&puestos.every(([px,py])=>Math.abs(x-px)>ancho/2+20||Math.abs(py-y)>23);
        calle.e.hidden=!visible;
        if(visible) {
          calle.e.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
          nombres.add(calle.nombre);cajas.push([x,y,ancho]);
        }
      }
      $('norte').style.setProperty('--giro',(estado.a*180/Math.PI)+'deg');
    }

    function solicitar() {
      pedido=true;
      if(disponible&&!idFrame) idFrame=requestAnimationFrame(fotograma);
    }
    const anda=()=>vivo&&disponible&&enPantalla&&!document.hidden;
    function movimiento(si) {
      vivo=si;$('movimiento').textContent=si?'Pausar':'Animar';$('movimiento').setAttribute('aria-label',si?'Pausar las animaciones':'Animar el mapa');
      relojAntes=0;solicitar();
    }
    function fotograma(t) {
      idFrame=0;
      // Con la cámara quieta, la animación va a unos 30 fotogramas por segundo para no gastar batería.
      const pleno=pedido||!!viaje;
      if(!pleno&&(!anda()||t-ultimo<30)) {if(anda()) idFrame=requestAnimationFrame(fotograma);return;}
      pedido=false;ultimo=t;
      if(pleno) ultimoGesto=t;
      const quieta=t-ultimoGesto>350?1:0, tacto=nitidez[quieta];
      if(anda()) {if(relojAntes) reloj+=Math.min(.1,(t-relojAntes)/1000);relojAntes=t;}
      animar(t);limites();
      const w=mapa.clientWidth,h=mapa.clientHeight;
      if(w<2||h<2) return;
      const dpr=Math.min(global.devicePixelRatio||1,1.8)*tacto.escala;
      const ancho=Math.round(w*dpr),alto=Math.round(h*dpr);
      if(canvas.width!==ancho||canvas.height!==alto) {canvas.width=ancho;canvas.height=alto;}
      const c=construirCamara(w,h);
      pintar(c,hora,elegido?.edificio&&!elegido.monumento?escena.refIds.get(elegido.edificio.ref):0,ancho,alto,poblacion?.mover(reloj,hora,pintar.dia(hora)));
      posCamara=c;
      if(pleno) colocar(c);
      // Se mide lo que tarda este fotograma, no la pausa hasta el siguiente gesto.
      // Los tirones de la carga no cuentan.
      if(t>asentado) requestAnimationFrame(fin=>{
        const coste=fin-t;
        if(coste<=0||coste>250) return;
        if(coste>(quieta?48:30)) {tacto.lento++;tacto.rapido=0;} else {tacto.rapido++;tacto.lento=Math.max(0,tacto.lento-1);}
        if(tacto.lento>14&&tacto.escala>.57) {tacto.escala*=.84;tacto.lento=0;}
        if(tacto.rapido>95&&tacto.escala<1) {tacto.escala=Math.min(1,tacto.escala*1.12);tacto.rapido=0;}
      });
      if(viaje) solicitar();
      else if(anda()&&!idFrame) idFrame=requestAnimationFrame(fotograma);
    }
const dedos=new Map();
    let arrastre=0;
    canvas.addEventListener('contextmenu',e=>e.preventDefault());
    canvas.addEventListener('pointerdown',e=>{
      if(!disponible || ![0,2].includes(e.button)) return;
      mover();
      if(!dedos.size) arrastre=0;
      else arrastre=10;
      dedos.set(e.pointerId,sobreMapa(e));
      canvas.setPointerCapture(e.pointerId);
      canvas.focus({preventScroll:true});
      canvas.classList.add('arrastrando');
    });
    canvas.addEventListener('pointermove',e=>{
      if(!dedos.has(e.pointerId)) return;
      const antes=[...dedos.values()],p=sobreMapa(e), q=dedos.get(e.pointerId);
      dedos.set(e.pointerId,p);
      const dx=p[0]-q[0],dy=p[1]-q[1];
      arrastre+=Math.hypot(dx,dy);
      if(dedos.size===2) {
        const despues=[...dedos.values()], a=sub(antes[1],antes[0]), b=sub(despues[1],despues[0]);
        const d=Math.hypot(...a),f=Math.hypot(...b);
        if(d>8&&f>8) {
          const centroAnterior=lerp2(...antes,.5),centro=lerp2(...despues,.5);
          const ang=Math.atan2(b[1],b[0])-Math.atan2(a[1],a[0]);
          estado.a-=Math.atan2(Math.sin(ang),Math.cos(ang));
          estado.b+=(centro[1]-centroAnterior[1])*.007;
          desplazar((centro[0]-centroAnterior[0])*.85,0);
          ajustarZoom(d/f,centro);
        }
      } else if(dedos.size===1) {
        if(e.buttons===2||e.ctrlKey) {estado.a-=dx*.009;estado.b+=dy*.007;}
        else desplazar(dx,dy);
      }
      solicitar();
    });
    function terminar(e) {
      const clic=dedos.has(e.pointerId)&&arrastre<6&&e.button===0&&e.type==='pointerup';
      dedos.delete(e.pointerId);
      if(!dedos.size) canvas.classList.remove('arrastrando');
      if(clic&&posCamara) {
        const [x,y]=sobreMapa(e), hit=lanzar(posCamara.ojo,rayo(x,y),Math.min(8000,estado.d*5))?.hit;
        if(hit?.ref) {
          const candidatos=visibles.filter(p=>p.edificio?.ref===hit.ref);
          const p=candidatos.find(p=>p.edificio===hit)||candidatos[0];
          if(p) seleccionar(p,canvas);
        }
      }
    }
    for(const tipo of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(tipo,terminar);
    canvas.addEventListener('wheel',e=>{
      if(!disponible) return;
      e.preventDefault();mover();
      const f=e.deltaMode===1?16:e.deltaMode===2?140:1;
      ajustarZoom(Math.exp(clamp(e.deltaY*f*.00145,-.58,.58)),sobreMapa(e));
      solicitar();
    },{passive:false});

    function norte() {volar({...estado,a:0},550);}
    function cambiarHora(nueva) {
      hora=nueva;$('hora').value=hora;$('horas').value=String(Math.floor(hora)).padStart(2,'0')+':'+(hora%1?'30':'00');
      $('luz').setAttribute('aria-pressed',String(hora<6||hora>=21));solicitar();
    }
    function diaNoche() {cambiarHora(hora<6||hora>=21?16:22.5);}
    canvas.addEventListener('keydown',e=>{
      if(!disponible) return;
      const tecla=e.key.toLowerCase();
      if(tecla==='home') volar(general(),800);
      else if(tecla==='n') norte();
      else if(tecla==='d') diaNoche();
      else if(['+','=','-','arrowup','arrowdown','arrowleft','arrowright'].includes(tecla)) {
        mover();
        const dx=(tecla==='arrowleft'?1:tecla==='arrowright'?-1:0),dy=(tecla==='arrowup'?1:tecla==='arrowdown'?-1:0);
        if(tecla==='+'||tecla==='=') ajustarZoom(.8);
        else if(tecla==='-') ajustarZoom(1.25);
        else if(e.ctrlKey||e.shiftKey) {estado.a+=dx*.13;estado.b+=dy*.1;}
        else desplazar(dx*38,dy*38);
      } else return;
      e.preventDefault();solicitar();
    });
    $('acercar').addEventListener('click',()=>{mover();ajustarZoom(.75);});
    $('alejar').addEventListener('click',()=>{mover();ajustarZoom(1.33);});
    $('norte').addEventListener('click',norte);
    $('general').addEventListener('click',()=>volar(general(),850));
    $('luz').addEventListener('click',diaNoche);
    $('movimiento').addEventListener('click',()=>movimiento(!vivo));
    document.addEventListener('visibilitychange',()=>{relojAntes=0;if(!document.hidden) solicitar();});
    new IntersectionObserver(([e])=>{enPantalla=e.isIntersecting;relojAntes=0;if(enPantalla) solicitar();}).observe(mapa);
    $('hora').addEventListener('input',e=>cambiarHora(Number(e.target.value)));
    $('saltar').addEventListener('click',()=>{
      estado=viaje?.intro?viaje.b:estado;mover();canvas.focus({preventScroll:true});
    });
    $('cerrar').addEventListener('click',()=>cerrar());
    $('monumentos').addEventListener('click',e=>{
      mostrarMonumentos=!mostrarMonumentos;
      e.currentTarget.setAttribute('aria-pressed',String(mostrarMonumentos));
      aplicarFiltros();
    });
    $('alternar').addEventListener('click',e=>{
      const directorio=$('directorio'), abrir=directorio.classList.toggle('abierto');
      e.currentTarget.setAttribute('aria-expanded',String(abrir));
      if(abrir) {if(elegido) cerrar(false);buscador.focus();}
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape') return;
      if(elegido) cerrar();
      else if(viaje?.intro) {estado=viaje.b;mover();}
      else if($('directorio').classList.contains('abierto')) {
        $('directorio').classList.remove('abierto');$('alternar').setAttribute('aria-expanded','false');
        $('alternar').focus();
      }
    });
    const rotularLista=()=>{$('alternar').textContent=$('directorio').classList.contains('abierto')?'Mapa':'Lista';};
    new MutationObserver(rotularLista).observe($('directorio'),{attributes:true,attributeFilter:['class']});
    buscador.addEventListener('keydown',e=>{if(e.key==='Enter') {e.preventDefault();lista.querySelector('.resultado')?.click();}});
    buscador.addEventListener('input',aplicarFiltros);
    filtro.addEventListener('change',aplicarFiltros);
    new ResizeObserver(solicitar).observe(mapa);
    reduce.addEventListener('change',()=>{
      movimiento(!reduce.matches);
      if(reduce.matches&&viaje) {estado=viaje.b;mover();}
    });
    // Los pinos y matas se levantan donde la ortofoto se ve verde y oscura.
    function arboleda(img) {
      const W=480,H=800,lienzo=document.createElement('canvas');lienzo.width=W;lienzo.height=H;
      const x=lienzo.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);
      const px=x.getImageData(0,0,W,H).data, malla=constructorMalla();
      const azar=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v);};
      for(let j=0;j+3<=H;j+=3) for(let i=0;i+3<=W;i+=3) {
        let hojas=0,r=0,g=0,b=0;
        for(let v=0;v<3;v++) for(let u=0;u<3;u++) {
          const k=4*((j+v)*W+i+u),R=px[k],V=px[k+1],A=px[k+2];
          if(V>R+3&&V>A-2&&V<98) {hojas++;r+=R;g+=V;b+=A;}
        }
        if(hojas<5) continue;
        const e=(i+1.5+azar(i,j)*1.6-.8)*1.5-370,n=890-(j+1.5+azar(j,i)*1.6-.8)*1.5;
        if(CERRO?.dentroZona(e,n)||CERRO?.enBarranco?.(e,n)) continue;
        const vecino=FINURA.alta&&CERRO&&e>-110&&e<130&&n>-130&&n<170;
        if(modelo.indice.cerca(e,n,2).some(s=>dentro(s.box,e,n,1.6)&&G.proximidad(s.poly,e,n)<1.6)) continue;
        const y=modelo.suelo(e,n),alto=1.7+2.6*azar(i+3,j)*(hojas/9)+(hojas===9?1.1:0),radio=1.25+.85*azar(i,j+7);
        const tono=[r/hojas/255*1.35+.03,g/hojas/255*1.5+.05,b/hojas/255*1.05];
        if(vecino) {CERRO.mata(malla,[e,y+alto*.5,-n],[radio*.95,alto*.55,radio*.95],Math.round(110*FINURA.hojas),.3/FINURA.fino,tono.map(v=>Math.min(.42,v*.95)),i+j*.7);continue;}
        const giro=azar(i,j)*6,anillo=(q,h)=>Array.from({length:6},(_,l)=>[e+q*radio*Math.cos(giro+l*Math.PI/3),y+h*alto,-n+q*radio*Math.sin(giro+l*Math.PI/3)]);
        const capas=[anillo(.55,-.05),anillo(1,.38),anillo(.66,.76)],punta=[e,y+alto,-n],eje=[e,y+alto*.4,-n];
        const cara=(...t)=>{for(const p of t) malla.vertice(p,unit(sub(p,eje)),tono,5,0);};
        for(let l=0;l<6;l++) {
          const m=(l+1)%6;
          for(let c=0;c<2;c++) {cara(capas[c][l],capas[c+1][l],capas[c][m]);cara(capas[c][m],capas[c+1][l],capas[c+1][m]);}
          cara(capas[2][l],punta,capas[2][m]);
        }
      }
      return malla.datos().slice();
    }
    let fotos=null, verde=null, cercana=null, patio=null;
    function recorteDe(x,n) {return [...(global.ALEDO_CERCANAS||[]),...(global.ALEDO_CERCANAS_WEB||[])].find(r=>Math.hypot(r.x-x,r.n-n)<60);}
    async function acercarFoto(r,p) {
      if(cercana?.r===r) return;
      try {
        const q=await fetch(r.ruta);if(!q.ok) throw Error(r.ruta+' '+q.status);
        const img=await createImageBitmap(await q.blob());
        if(elegido!==p) return;
        cercana={r,img};
        if(disponible) {pintar.cerca(img,r);solicitar();}
      } catch(error) {console.warn('Sin recorte de foto aérea:',error);}
    }
    function vestir() {if(fotos) {pintar.fotos(fotos);pintar.arboles(verde);if(patio) pintar.castillo(patio);if(cercana) pintar.cerca(cercana.img,cercana.r);asentado=performance.now()+2500;solicitar();}}
    async function cargarFotos() {
      try {
        const reducir=movil.matches?{resizeWidth:1200,resizeHeight:2000,resizeQuality:'high'}:undefined;
        const leer=async(ruta,o)=>{const q=await fetch(ruta);if(!q.ok) throw Error(ruta+' '+q.status);return createImageBitmap(await q.blob(),...(o?[o]:[]));};
        const cerro=CERRO?Promise.all(['castillo','oeste'].map(f=>leer('texturas/'+f+(FINURA.alta?'-foto.jpg':'.jpg')))).catch(e=>(console.warn('Sin foto del castillo:',e),null)):null;
        fotos=await Promise.all([leer('texturas/pueblo.jpg',reducir),leer('texturas/alrededores.jpg')]);
        const f=await cerro;if(f) patio=FINURA.alta?[CERRO.lienzo(f[0],CERRO.CASTILLO,FINURA.escala),CERRO.lienzoOeste(f[1],CERRO.OESTE,10)]:f; // castillo.jpg ya lleva pintadas las losas
        verde=arboleda(fotos[0]);
        if(disponible) vestir();
      } catch(error) {asentado=performance.now()+2500;console.warn('Sin foto aérea, se usan los colores dibujados:',error);}
    }
    function sinWebGL() {
      disponible=false; mapa.classList.add('sin-webgl');
      $('aviso').hidden=false;
      $('aviso').textContent='El 3D no está disponible en este navegador. Puedes buscar negocios y abrir sus enlaces en la lista.';
      $('controles').hidden=true;$('saltar').hidden=true;canvas.tabIndex=-1;
      document.body.classList.add('solo-lista');
      aplicarFiltros();
    }
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();sinWebGL();});
    canvas.addEventListener('webglcontextrestored',()=>{
      try {
        pintar=renderizador(gl,modelo,escena);disponible=true;vestir();
        mapa.classList.remove('sin-webgl');document.body.classList.remove('solo-lista');
        $('aviso').hidden=true;$('controles').hidden=false;canvas.tabIndex=0;
        aplicarFiltros();
      } catch(error) {console.error(error);sinWebGL();}
    });
    try {
      gl=canvas.getContext('webgl2',{alpha:false,antialias:global.devicePixelRatio<1.6,powerPreference:'high-performance'});
      if(!gl) {sinWebGL();return;}
      escena=recintos(modelo,datos,singulares);
      pintar=renderizador(gl,modelo,escena);
      poblacion=VIDA?.crear(modelo,escena,singulares)||null;
      disponible=true; cargarFotos();movimiento(!reduce.matches);
      for(const calle of escena.calles) {
        if(!calle.nombre || calle.p.length<2) continue;
        const principal=/plaza|jose antonio|emilio rubio|colon|covadonga|canadas/.test(G.norm(calle.nombre));
        const [a,b]=calle.p.slice(Math.floor((calle.p.length-2)/2),Math.floor((calle.p.length-2)/2)+2);
        const p=lerp2(a,b,.5), e=el('span','rotulo',calle.nombre);
        e.hidden=true;rotulos.append(e);
        streetNames.push({nombre:calle.nombre,principal,pos:world(p,modelo.suelo(...p)+1.4),e});
      }
      streetNames.sort((a,b)=>Number(b.principal)-Number(a.principal));
      aplicarFiltros();
      if(!reduce.matches) {
        estado={...general(),a:general().a-.24,d:general().d*1.16,b:.43};
        if(directa?.length===5&&directa.every(Number.isFinite)) {const [x,n,d,a,b]=directa;estado={x,n,d:Math.max(20,Math.min(3000,d)),a,b:Math.max(.15,Math.min(1.4,b))};solicitar();}
        else {$('saltar').hidden=false;volar(general(),1450,true);}
      }
    } catch(error) {
      console.error('Mapa 3D de Aledo:',error);
      sinWebGL();
    }
  }

  function verificar(datos,singulares,negocios,bytes) {
    const m=G.emplazar(datos,singulares,negocios);
    const fallos=[];
    let pruebas=0, flotan=0, enterrados=0, noFinitos=0, desviados=0;
    for(const s of m.partes) {
      const numericos=[s.alero,s.base,s.cima,...s.poly.flat(2),...s.tris.flat(2)];
      if(!numericos.every(Number.isFinite)) noFinitos++;
      const alturas=s.muestras.map(p=>m.suelo(...p));
      pruebas+=alturas.length;
      if(alturas.some(h=>s.base>=h)) flotan++;
      if(s.muestras.some(p=>s.techo(...p)<=m.suelo(...p))) enterrados++;
      const planta=Math.abs(area(s.poly[0]))-s.poly.slice(1).reduce((a,r)=>a+Math.abs(area(r)),0);
      if(Math.abs(s.tris.reduce((a,t)=>a+Math.abs(area(t)),0)-planta)>.04) desviados++;
    }
    const cero=m.grupos.flatMap(s=>s.partes).filter(s=>!s.pisos).length;
    console.log('Catastro: '+m.grupos.length+' referencias · '+datos.partes+' partes únicas · '+cero+' partes a 0 plantas · '+m.partes.length+' volúmenes levantados');
    console.log('Cimentación y cubierta ('+pruebas+' muestras): '+flotan+' flotantes · '+enterrados+' enterrados · '+noFinitos+' no finitos');
    console.log('Triangulación: '+desviados+' plantas con diferencia de superficie superior a 0,04 m²');
    if(flotan||enterrados||noFinitos||desviados||!m.partes.length) fallos.push('geometría');
    if([...m.relieve.gruesa.alturas,...m.relieve.detalle.alturas].some(n=>!Number.isFinite(n))) fallos.push('cotas no finitas');
    for(const tipo of ['torre','iglesia']) {
      const [ref,s]=Object.entries(singulares.edificios).find(([,e])=>e.modelo===tipo);
      const marcado=pares(datos.lugares[s.osm][1]).slice(0,-1);
      const puntos=[0,1].map(i=>marcado.reduce((a,p)=>a+p[i]/marcado.length,0));
      const d=Math.min(...m.partes.filter(p=>p.ref===ref).map(p=>G.proximidad(p.poly,...puntos)));
      console.log(s.nombre+': '+ref+' · centro OSM a '+d.toFixed(2)+' m de la planta');
      if(!Number.isFinite(d)||d>.2) fallos.push(s.nombre);
    }
    const casco=m.puntos.filter(p=>!p.fuera);
    console.log('Negocios del casco ('+casco.length+'):');
    for(const p of casco) {
      console.log('  '+p.negocio.nombre+' · '+(p.edificio?.ref||p.cercana?.ref||'sin referencia')+' · '+(Number.isFinite(p.dist)?p.dist.toFixed(2)+' m':'sin planta próxima'));
      if(!p.edificio||p.dist>=15||!p.ancla.every(Number.isFinite)) fallos.push(p.negocio.nombre);
    }
    const fuera=m.puntos.filter(p=>p.fuera);
    console.log('Fuera del casco: '+fuera.length+' · '+fuera.filter(p=>p.remoto).length+' fuera del relieve');
    console.log('Datos: '+bytes+' bytes / 400000 bytes');
    if(bytes>=400000) fallos.push('tamaño');
    if(fallos.length) throw Error('Verificación fallida: '+fallos.join(', '));
    console.log('verificar(): OK');
    return {referencias:m.grupos.length,volumenes:m.partes.length,casco:casco.length,bytes};
  }

  if(typeof module==='object') module.exports={verificar};
  else {
    const datos=global.ALEDO_DATOS,singulares=global.ALEDO_SINGULARES;
    interfaz(G.emplazar(datos,singulares,global.NEGOCIOS||[]),datos,singulares);
  }
})(globalThis);



