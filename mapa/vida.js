/* Lo que se mueve en el mapa: gente, coches, pájaros, humo, campanas y farolas.
   Todo es ambiente: ni las personas ni los coches corresponden a nadie real. */
(function(global) {
  'use strict';
  const G=typeof module==='object'?require('./geometria.js'):global.ALEDO_GEO;
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

  // Piezas: x a la derecha, y arriba, z hacia delante. parte: 1/2 piernas, 6/7 brazos, 3 alas, 5 campana. tinte=1 toma el color de cada uno.
  function malla() {
    const v=[];
    const cara=(q,n,c,parte,tinte)=>{for(const i of [0,1,2,0,2,3]) v.push(...q[i],...n,...c,parte,tinte);};
    // Caja que puede estrecharse arriba: [x0,x1,y0,y1,z0,z1], con z propios para la tapa.
    const caja=([x0,x1,y0,y1,z0,z1],c,parte=0,tinte=0,[e,a,b]=[0,z0,z1])=>{
      const A=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]], T=[[x0+e,y1,a],[x1-e,y1,a],[x1-e,y1,b],[x0+e,y1,b]];
      cara(T,[0,1,0],c,parte,tinte);cara(A,[0,-1,0],c,parte,tinte);
      for(const [i,n] of [[0,[0,0,-1]],[1,[1,0,0]],[2,[0,0,1]],[3,[-1,0,0]]]) {const j=(i+1)%4;cara([A[i],A[j],T[j],T[i]],n,c,parte,tinte);}
    };
    return {v,caja};
  }
  function piezas() {
    const piel=hex('#c99575'), pelo=hex('#3b2b22'), pantalon=hex('#3c4352'), blanco=[1,1,1];
    const persona=malla();
    persona.caja([-.17,-.02,0,.86,-.08,.09],pantalon,1);persona.caja([.02,.17,0,.86,-.08,.09],pantalon,2);
    persona.caja([-.21,.21,.82,1.43,-.12,.12],blanco,0,1,[.03,-.1,.1]);
    persona.caja([-.30,-.21,.80,1.40,-.06,.06],blanco,6,1);persona.caja([.21,.30,.80,1.40,-.06,.06],blanco,7,1);
    persona.caja([-.10,.10,1.45,1.68,-.10,.11],piel);persona.caja([-.11,.11,1.62,1.74,-.13,.09],pelo);
    const coche=malla(), goma=hex('#1d1f22'), cristal=hex('#33414c');
    coche.caja([-.86,.86,.28,.82,-2.05,2.05],blanco,0,1,[.05,-1.98,1.92]);
    coche.caja([-.78,.78,.82,1.40,-1.75,.95],cristal,0,0,[.14,-1.35,.25]);
    coche.caja([-.64,.64,1.39,1.45,-1.35,.25],blanco,0,1);
    for(const x of [-.88,.70]) for(const z of [-1.55,1.05]) {coche.caja([x,x+.18,.0,.60,z+.1,z+.5],goma);coche.caja([x,x+.18,.12,.48,z,z+.6],goma);}
    for(const x of [-.72,.42]) {coche.caja([x,x+.30,.58,.74,2.0,2.07],hex('#fff3cf'));coche.caja([x,x+.30,.60,.76,-2.07,-2.0],hex('#b3271e'));}
    const ave=malla(), negro=hex('#2c2a2e');
    ave.caja([-.05,.05,-.04,.05,-.22,.2],negro,0,0,[.03,-.16,.1]);
    ave.caja([-.55,-.04,0,.025,-.10,.10],negro,3);ave.caja([.04,.55,0,.025,-.10,.10],negro,3);
    const campana=malla(), bronce=hex('#8a6a3a');
    campana.caja([-.4,.4,-.12,.0,-.06,.06],hex('#4d3424'),5);campana.caja([-.34,.34,-.86,-.12,-.16,.16],bronce,5,0,[.14,-.11,.11]);campana.caja([-.4,.4,-.96,-.86,-.19,.19],bronce,5);
    return Object.fromEntries(Object.entries({persona,coche,ave,campana}).map(([k,m])=>[k,new Float32Array(m.v)]));
  }

  function crear(modelo,escena,singulares) {
    const conf=singulares.vida||{}, piso=escena.piso;
    const azar=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v);};
    const libre=(p,m)=>!modelo.indice.cerca(...p,m+1).some(s=>G.proximidad(s.poly,...p)<m);
    // Una calle se recorre de ida por la derecha y de vuelta por la otra acera, sin atravesar casas.
    function ruta(linea,lado,hueco,cerrar=false) {
      const eje=[];
      for(let i=1;i<linea.length;i++) {const a=linea[i-1],b=linea[i],l=G.distancia(a,b),k=Math.max(1,Math.ceil(l/1.5));for(let j=0;j<k;j++) eje.push(G.lerp2(a,b,j/k));}
      eje.push(linea.at(-1));
      if(eje.filter(p=>libre(p,hueco*.6)).length<eje.length*.94) return null;
      const orilla=s=>eje.map((p,i)=>{
        const a=eje[Math.max(0,i-1)],b=eje[Math.min(eje.length-1,i+1)],l=G.distancia(a,b)||1,d=[(b[1]-a[1])/l*s,(a[0]-b[0])/l*s];
        for(const k of [1,.6,.3]) {const q=[p[0]+d[0]*lado*k,p[1]+d[1]*lado*k];if(libre(q,hueco)) return q;}
        return p;
      });
      let vuelta=cerrar?eje:[...orilla(1),...orilla(-1).reverse()];
      if(!cerrar) vuelta=vuelta.map((p,i,v)=>{const a=v[(i+v.length-1)%v.length],b=v[(i+1)%v.length];return [(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4];});
      const largo=[0];for(let i=1;i<=vuelta.length;i++) largo.push(largo[i-1]+G.distancia(vuelta[i-1],vuelta[i%vuelta.length]));
      const total=largo.at(-1), alturas=vuelta.map(p=>piso(...p));
      const en=s=>{
        s=((s%total)+total)%total;let a=0,b=vuelta.length;
        while(b-a>1) {const m=(a+b)>>1;if(largo[m]<=s) a=m;else b=m;}
        const j=(a+1)%vuelta.length,t=(s-largo[a])/(largo[a+1]-largo[a]||1);
        return [...G.lerp2(vuelta[a],vuelta[j],t),alturas[a]+(alturas[j]-alturas[a])*t];
      };
      return {total,en};
    }
    const dentroCasco=c=>c.p.every(([x,n])=>x>-200&&x<190&&n>-40&&n<780);
    const largo=c=>c.p.slice(1).reduce((s,p,i)=>s+G.distancia(c.p[i],p),0);
    const ropa=['#b8453a','#2f5f8a','#e0d6c4','#5d7a4c','#d19a3a','#73507a','#2f3440','#c9c5be','#3f8584'].map(hex);
    const pintura=['#e9e9e6','#c9ccd0','#8f959b','#27292d','#a82b25','#2f5a8c','#e9e9e6'].map(hex);
    const gente=[], coches=[];
    for(const linea of conf.paseos||[]) {const r=ruta(linea,.9,.45);if(r) for(let i=0;i<2;i++) gente.push({r,s:r.total*(.15+.5*i+azar(gente.length)*.2)});}
    const calles=escena.calles.filter(c=>c.tipo<2&&c.nombre&&dentroCasco(c)&&largo(c)>38).sort((a,b)=>largo(b)-largo(a));
    for(const c of calles) {
      if(gente.length>=40) break;
      const r=ruta(c.p,1.15,.45);if(!r) continue;
      const k=Math.min(3,Math.max(1,Math.round(r.total/150)));
      for(let i=0;i<k;i++) gente.push({r,s:r.total*(i+azar(gente.length))/k});
    }
    for(const nombre of conf.conCoches||[]) for(const c of escena.calles.filter(c=>c.nombre===nombre&&largo(c)>90)) {
      const r=ruta(c.p,1.25,1.1);if(r) for(let i=0;i<Math.max(1,Math.floor(r.total/550));i++) coches.push({r,s:r.total*(i*.43+azar(coches.length+50))});
    }
    gente.forEach((g,i)=>{g.v=.85+.5*azar(i+9);g.c=ropa[i%ropa.length];g.k=.93+.12*azar(i+70);});
    coches.forEach((g,i)=>{g.v=4.2+1.6*azar(i+30);g.c=pintura[i%pintura.length];});
    const parados=(conf.grupos||[]).flatMap(([x,n,k],j)=>Array.from({length:k},(_,i)=>{const a=i*2*Math.PI/k;return {p:[x+.75*Math.sin(a),n+.75*Math.cos(a)],h:a+Math.PI,c:ropa[(i*2+j)%ropa.length],k:.94+.1*azar(i+j)};}));
    const aparcados=(conf.aparcados||[]).map(([x,n,h,c])=>({p:[x,n],h,c:hex(c)}));
    const bandadas=[{c:[10,-16],y:34,r:24,k:11,v:.17},{c:[24,20],y:27,r:17,k:8,v:-.21},{c:[40,300],y:24,r:46,k:9,v:.10}].map((b,j)=>({...b,y:b.y+modelo.suelo(...b.c),j}));

    const lotes={persona:new Float32Array(12*(gente.length+parados.length)),coche:new Float32Array(12*(coches.length+aparcados.length)),ave:new Float32Array(12*bandadas.reduce((s,b)=>s+b.k,0)),campana:new Float32Array(12*escena.campanas.length)};
    const cuentas={persona:0,coche:0,ave:0,campana:0}, HUMO=12;
    const puntos=new Float32Array(8*(escena.humos.length*HUMO+escena.farolas.length+coches.length*2));
    let nPuntos=0;
    const poner=(tipo,x,y,n,h,c,fase,k=1,giro=0,sube=0,ladea=0)=>lotes[tipo].set([x,y,-n,h,...c,fase,k,giro,sube,ladea],12*cuentas[tipo]++);
    // Cada coche se apoya en el terreno que tiene debajo.
    const tope=v=>Math.max(-.5,Math.min(.5,v));
    const apoyar=(x,n,h,c)=>{
      const s=Math.sin(h),k=Math.cos(h),en=(a,b)=>piso(x+s*a+k*b,n+k*a-s*b),A=en(1.5,0),B=en(-1.5,0),C=en(0,.75),D=en(0,-.75);
      poner('coche',x,(A+B+C+D)/4+.07,n,h,c,0,1,0,tope((A-B)/3),tope((C-D)/1.5));
    };
    const punto=(x,y,z,r,g,b,a,q)=>puntos.set([x,y,z,r,g,b,a,q],8*nPuntos++);
    const rumbo=(r,s)=>{const a=r.en(s-.7),b=r.en(s+.7);return Math.atan2(b[0]-a[0],b[1]-a[1]);};

    function mover(t,hora,dia) {
      for(const k in cuentas) cuentas[k]=0;nPuntos=0;
      // De madrugada casi no hay nadie por la calle.
      const noche=hora<7||hora>=23, quedan=noche?.18:hora>=21||hora<9?.55:1;
      gente.slice(0,Math.ceil(gente.length*quedan)).forEach(g=>{const s=g.s+t*g.v,[x,n,y]=g.r.en(s);poner('persona',x,y+.03,n,rumbo(g.r,s),g.c,s*4.3,g.k);});
      if(!noche) parados.forEach((g,i)=>poner('persona',g.p[0],piso(...g.p)+.03,g.p[1],g.h+.12*Math.sin(t*.6+i*2),g.c,0,g.k));
      aparcados.forEach(g=>apoyar(g.p[0],g.p[1],g.h,g.c));
      coches.slice(0,noche?2:coches.length).forEach(g=>{
        const s=g.s+t*g.v,[x,n,y]=g.r.en(s),h=rumbo(g.r,s);apoyar(x,n,h,g.c);
        if(dia<.6) for(const l of [-.55,.55]) punto(x+Math.sin(h)*2.2+Math.cos(h)*l,y+.75,-n-Math.cos(h)*2.2+Math.sin(h)*l,1,.9,.66,0,1.9);
      });
      if(dia>.2) for(const b of bandadas) for(let i=0;i<b.k;i++) {
        const q=b.r*(.7+.55*azar(i+b.j*31)),f=azar(i*3+b.j)*6.28,a=t*b.v*(1+.25*azar(i+5))+f,h=b.v>0?a+Math.PI/2:a-Math.PI/2;
        // Aletean a ratos y planean el resto.
        const aleteo=Math.sin(t*.7+f*3)>-.2?t*13+f*5:.35;
        poner('ave',b.c[0]+q*Math.sin(a)+4*Math.sin(t*.31+f),b.y+3*Math.sin(t*.4+f*2)+6*azar(i+90),b.c[1]+q*Math.cos(a),h,[0,0,0],aleteo,1.35);
      }
      const toque=t%48, fuerza=toque<14?Math.min(1,toque/2,(14-toque)/4):0;
      escena.campanas.forEach((c,i)=>poner('campana',c.p[0],c.y,c.p[1],c.h,[0,0,0],0,1,.75*fuerza*Math.sin(t*2.9+i*1.7)));
      escena.humos.forEach((h,j)=>{for(let i=0;i<HUMO;i++) {
        const v=((t*.085+i/HUMO+azar(j))%1+1)%1,q=.55+3.1*v,a=.30*Math.min(1,v*7)*(1-v)*(.35+.65*dia),g=.52+.36*dia;
        punto(h[0]+v*5.5+.5*Math.sin(v*8+j+i),h[1]+.2+v*7.5,h[2]+v*2.2+.4*Math.cos(v*7+i),g*a,g*a,g*a*1.03,a,q);
      }});
      if(dia<.55) {const k=1-dia/.55;for(const f of escena.farolas) {punto(f[0],f[1],f[2],.62*k,.42*k,.17*k,0,6.5);}}
      return {tiempo:t,lotes,cuentas,puntos,nPuntos};
    }
    return {mover,censo:{personas:gente.length+parados.length,coches:coches.length,aparcados:aparcados.length,pajaros:bandadas.reduce((s,b)=>s+b.k,0),campanas:escena.campanas.length,chimeneas:escena.humos.length,farolas:escena.farolas.length}};
  }
  const api={piezas,crear};
  if(typeof module==='object') module.exports=api; else global.ALEDO_VIDA=api;
})(globalThis);
