// El cerro del castillo, de cerca: peña con relieve, explanada de losa, muros, barandillas y pinos.
// Medido sobre la ortofoto del PNOA (IGN). La forma de la roca, las hojas y las losas son dibujo.
(function(global) {
  'use strict';
  const G=typeof module==='object'?require('./geometria.js'):global.ALEDO_GEO;
  const {clamp,mix,contiene,cerca,distancia,lerp2,caja,area}=G;
  const ZONA=[-60,-65,70,45];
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
  const dentroZona=(x,n)=>x>ZONA[0]&&x<ZONA[2]&&n>ZONA[1]&&n<ZONA[3];
  const borde=(x,n)=>{
    let d=Infinity,m=0;
    for(let i=1;i<BORDE.length;i++) {const a=BORDE[i-1],b=BORDE[i],p=cerca(a,b,x,n),e=Math.hypot(p[0]-x,p[1]-n);
      if(e<d) {d=e;m=mix(a[2],b[2],distancia(a,p)/(distancia(a,b)||1));}}
    return {d,m};
  };
  const alTramo=(r,x,n)=>{let d=Infinity;for(let i=1;i<r.length;i++) {const p=cerca(r[i-1],r[i],x,n);d=Math.min(d,Math.hypot(p[0]-x,p[1]-n));}return d;};
  const alAnillo=(r,x,n)=>{let d=Infinity;for(let i=0;i<r.length;i++) {const p=cerca(r[i],r[(i+1)%r.length],x,n);d=Math.min(d,Math.hypot(p[0]-x,p[1]-n));}return d;};
  // Cota final del suelo: h es la del MDT.
  function suelo(x,n,h) {
    if(!dentroZona(x,n)) return h;
    if(contiene(EXPLANADA,x,n)) return plazas(x,n,h);
    if(x<4&&n<9&&n>-34) {
      const {d,m}=borde(x,n);
      if(d<7) {const z=cota(x,n)-m;h=mix(Math.min(Math.max(h,z-.3-1.1*d),z+.25*d),h,clamp((d-4)/3,0,1));}
    }
    if(contiene(RAMPA,x,n)) return Math.min(h,cotaRampa(x,n));
    if(x<-26&&x>-46&&n>0&&n<25) {const e=contiene(CASA,x,n)?0:alAnillo(CASA,x,n);h=Math.max(h,-3.4-Math.max(0,e-1.2)*2.6);}
    return h;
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
  function terreno(sueloFinal,paso,ocupado) {
    const [x0,n0,x1,n1]=ZONA,nx=Math.round((x1-x0)/paso)+1,nn=Math.round((n1-n0)/paso)+1,N=nx*nn;
    const H=new Float32Array(N),P=new Float32Array(N*3),v=new Float32Array(N*11),dat=new Float32Array(N*3);
    for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) H[j*nx+i]=sueloFinal(x0+i*paso,n0+j*paso);
    const R=Math.max(1,Math.round(1.5/paso)),h=(i,j)=>H[clamp(j,0,nn-1)*nx+clamp(i,0,nx-1)];
    for(let j=0;j<nn;j++) for(let i=0;i<nx;i++) {
      const k=j*nx+i,x=x0+i*paso,n=n0+j*paso,y=H[k];
      const gx=(h(i-R,j)-h(i+R,j))/(2*R*paso),gn=(h(i,j-R)-h(i,j+R))/(2*R*paso),l=Math.hypot(gx,1,gn),pend=1-1/l;
      const orilla=clamp(Math.min(x-x0,n-n0,x1-x,n1-n)/6,0,1);
      let libre=orilla*(contiene(EXPLANADA,x,n)||contiene(RAMPA,x,n)?0:1);
      if(libre) libre*=clamp(ocupado(x,n),0,1);
      const roca=clamp((pend-.10)/.22,0,1), A=libre*(.10+1.5*roca);
      let d=0,hueco=0;
      if(A>.001) {
        const t=1.1*ruido(x*.22,y*.2,n*.22);
        const [a,c]=bolos(x*.30+t,y*.42+t,n*.30),[a2,c2]=bolos(x*.85+3,y*1.05,n*.85+t),[a3,c3]=paso<.4?bolos(x*2.1+t,y*2.6,n*2.1+9):[.6,1];
        const g=ruido(x*.13+5,y*.16,n*.13)-.5,f=ruido(x*2.3,y*2.3,n*2.3)-.5;
        d=A*(1.5*g+1.1*(.62-a)+.44*(.6-a2)+.20*(.6-a3)+.16*f);
        // Cuevas: huecos hondos donde coincide el ruido ancho.
        const cueva=roca*s3(clamp((ruido(x*.19+31,y*.30+8,n*.19)-.60)/.16,0,1));
        d-=libre*1.9*cueva;
        hueco=clamp(roca*(.42*(1-clamp(c/.22,0,1))+.26*(1-clamp(c2/.18,0,1))+.20*(1-clamp(c3/.16,0,1))+.45*clamp(a-.55,0,1))+.38*cueva,0,1);
      }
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
    for(let j=0;j<nn-1;j++) for(let i=0;i<nx-1;i++) {const a=j*nx+i,b=a+1,d=a+nx,e=d+1;idx.set([a,b,d,d,b,e],c);c+=6;}
    const roca=(x,n)=>{const k=clamp(Math.round((n-n0)/paso),0,nn-1)*nx+clamp(Math.round((x-x0)/paso),0,nx-1);return {p:[P[k*3],P[k*3+1],P[k*3+2]],pend:1-v[k*11+4],libre:dat[k*3+2],roca:dat[k*3+1]};};
    return {v,i:idx,roca};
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
    for(const [L,alto] of [[[[-33.8,6],[-33.9,1],[-27.2,.2]],.8],[[[-38.4,18.2],[-38.2,24],[-39.2,32],[-41.4,40],[-42.8,44.5]],.85]]) for(let i=1;i<L.length;i++) {
      const k=Math.ceil(distancia(L[i-1],L[i])/1.4);for(let j=0;j<k;j++) {const a=lerp2(L[i-1],L[i],j/k),b=lerp2(L[i-1],L[i],(j+1)/k),y=Math.max(...[.8,1.6,2.4].map(e=>piso(...((p)=>L[0][0]<-38?[p[0]+e,p[1]]:[p[0]+e*.5,p[1]+(i>1?e:0)])(lerp2(a,b,.5)))));
        tramo(a,b,.45,y-3.4,y+alto,piedra,3.5);tramo(a,b,.55,y+alto,y+alto+.1,coronacion,0);}
    }
    // Murete bajo entre la explanada y la torre.
    const M=[[1.2,-8.6],[.9,-17],[.7,-26.4]];
    for(let i=1;i<M.length;i++) {const k=Math.ceil(distancia(M[i-1],M[i])/1.4);for(let j=0;j<k;j++) {const a=lerp2(M[i-1],M[i],j/k),b=lerp2(M[i-1],M[i],(j+1)/k);
      tramo(a,b,.45,(x,n)=>piso(x,n)-.3,(x,n)=>piso(x,n)+.78,piedra,3.5);tramo(a,b,.54,(x,n)=>piso(x,n)+.78,(x,n)=>piso(x,n)+.87,coronacion,0);}}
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
    const huella=(ESC.s1-ESC.s0)/ESC.peldaños,canto=(5.35-BAJO)/ESC.peldaños,losa=[color('#cdbba0'),color('#c3b095')];
    for(let i=0;i<ESC.peldaños;i++) {const s=ESC.s0+i*huella,y=BAJO+(i+1)*canto;prism(malla,[enEsc(s,0),enEsc(s+huella+.04,0),enEsc(s+huella+.04,ESC.ancho),enEsc(s,ESC.ancho)],y-canto-.5,y,losa[i%2],0,0);}
    // Seto recortado, por fuera de la terraza.
    for(let i=1;i<SETO.length;i++) {const k=Math.ceil(distancia(SETO[i-1],SETO[i])/.95);for(let j=0;j<k;j++) {const p=lerp2(SETO[i-1],SETO[i],(j+.5)/k),y0=piso(...p)-.1,y1=ALTO+.75,c=(y0+y1)/2,r=(y1-y0)/2;
      mata(malla,[p[0],c,-p[1]],[1.15,r*1.12,1.15],Math.round(230*q.hojas),.2/q.fino,verde,i*20+j,.22);}}
    for(const p of [[-10.9,10.8],[-10.1,8.4],[-9.4,6.2]]) mata(malla,[p[0],piso(...p)+2.5,-p[1]],[.74,2.5,.74],Math.round(420*q.hojas),.22/q.fino,[.15,.22,.12],p[0]);
    pino(malla,[-20.4,-6],piso(-20.4,-6),{radio:4.5,alto:8.2,masas:17,hojas:3400,hoja:.34,tronco:1.2,tono:[.205,.285,.125],semilla:3},q);
    pino(malla,[-18.6,-17.4],piso(-18.6,-17.4),{radio:3.6,alto:6.3,masas:13,hojas:2600,hoja:.32,tronco:1,tono:[.255,.335,.155],semilla:8},q);
    pino(malla,[-4.8,-21.6],piso(-4.8,-21.6),{radio:2.1,alto:4.4,masas:8,hojas:1300,hoja:.27,tronco:.65,tono:[.20,.335,.115],semilla:5},q);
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
      const x=mix(ZONA[0]+3,ZONA[2]-3,azar(i,1,7)),n=mix(ZONA[1]+3,ZONA[3]-3,azar(i,5,2)),q=roca(x,n);
      if(q.libre<.6||q.pend>.62||ocupado(x,n)<.9) continue;
      const denso=ruido(x*.11+2,0,n*.11);if(azar(i,9,9)>(denso-.28)*1.9*(n>0&&x>-38&&x<56?.25:1)) continue;
      const r=.28+.75*azar(i,3,3)**2+(denso>.62?.35*azar(i,4,4):0),seco=azar(i,6,6);
      mata(malla,[q.p[0],q.p[1]+r*.35,q.p[2]],[r,r*.72,r],Math.round((30+60*r)*calidad.hojas),.20/calidad.fino*(.7+r*.5),seco>.62?[.50,.46,.28]:seco>.3?[.35,.40,.21]:[.26,.35,.16],i,.95);puestas++;
    }
  }

  // Suelo pintado a escala sobre la ortofoto: losas, ladrillo rojo y asfalto, sin sombras de la foto.
  function lienzo(foto,cajaFoto,escala) {
    const [x0,n0,x1,n1]=ZONA,k=document.createElement('canvas');k.width=Math.round((x1-x0)*escala);k.height=Math.round((n1-n0)*escala);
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
    // Cenefas.
    g.lineWidth=.35;g.strokeStyle='rgba(150,96,82,.75)';g.beginPath();g.moveTo(-13,.9);for(const p of [[-8.5,2.2],[-5.5,5],[-1,10.5],[-.4,16.2]]) g.lineTo(...p);g.stroke();
    for(const p of [[-8.5,-4],[-8.5,-20]]) {g.lineWidth=.22;g.strokeStyle='rgba(138,118,98,.55)';g.beginPath();g.moveTo(p[0]-14,p[1]);g.lineTo(p[0]+9,p[1]);g.stroke();}
    g.beginPath();g.moveTo(-8.5,-25);g.lineTo(-8.5,1.5);g.stroke();
    // Rojo: rampa, bancal de los cipreses y miradores.
    losas(RAMPA,ROJO,.42,.21,-.2,'#6b463c',.16);
    losas([[-13.6,2],[-8.5,2],[-5.5,5],[-1,10.5],[-.6,16],[-4,16],[-11.6,16],[-12.4,13.7],[-13.9,9.9]],ROJO,.42,.21,.5,'#6b463c',.16);
    losas([[26.2,-1],[46,-1],[46,-18.6],[26.2,-18.6]],ROJO,.42,.21,0,'#6b463c',.16);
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

  const api={ZONA,EXPLANADA,suelo,terreno,obra,verja,mata,matorral,lienzo,dentroZona};
  if(typeof module==='object') module.exports=api;
  else global.ALEDO_CASTILLO=api;
})(globalThis);
