(function(global) {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const mix = (a,b,t) => a+(b-a)*t;
  const cruz2 = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const area = ring => ring.reduce((s,p,i) => {
    const q = ring[(i+1)%ring.length];
    return s+p[0]*q[1]-q[0]*p[1];
  },0)/2;
  const lerp2 = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const pares = v => Array.from({length:v.length/2}, (_,i) => [v[i*2]/10,v[i*2+1]/10]);
  const aristas = ring => ring.map((a,i) => [a,ring[(i+1)%ring.length]]);
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const clave = s => norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  const distancia = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
  const dentro = (box,x,n,m=0) => x>=box[0]-m && n>=box[1]-m && x<=box[2]+m && n<=box[3]+m;

  // WGS84 → UTM zona 30 norte. La diferencia WGS84 / ETRS89 es menor que la del MDT.
  function utm(lat,lon) {
    const a=6378137, e2=.00669437999014, ep=e2/(1-e2), k=.9996;
    const phi=lat*Math.PI/180, sin=Math.sin(phi), cos=Math.cos(phi);
    const t=Math.tan(phi)**2, c=ep*cos*cos, l=(lon+3)*Math.PI/180*cos;
    const nu=a/Math.sqrt(1-e2*sin*sin);
    const m=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*phi
      -(3*e2/8+3*e2**2/32+45*e2**3/1024)*Math.sin(2*phi)
      +(15*e2**2/256+45*e2**3/1024)*Math.sin(4*phi)-35*e2**3/3072*Math.sin(6*phi));
    return [500000+k*nu*(l+(1-t+c)*l**3/6+(5-18*t+t*t+72*c-58*ep)*l**5/120),
      k*(m+nu*Math.tan(phi)*(l*l/2+(5-t+9*c+4*c*c)*l**4/24+(61-58*t+t*t+600*c-330*ep)*l**6/720))];
  }

  function caja(puntos) {
    const box=[Infinity,Infinity,-Infinity,-Infinity];
    for (const [x,n] of puntos) {
      box[0]=Math.min(box[0],x); box[1]=Math.min(box[1],n);
      box[2]=Math.max(box[2],x); box[3]=Math.max(box[3],n);
    }
    return box;
  }
  function cerca(a,b,x,n) {
    const dx=b[0]-a[0], dn=b[1]-a[1];
    const t=clamp(((x-a[0])*dx+(n-a[1])*dn)/(dx*dx+dn*dn || 1),0,1);
    return lerp2(a,b,t);
  }
  function contiene(ring,x,n) {
    let hit=false;
    for (let i=0,j=ring.length-1;i<ring.length;j=i++) {
      const [u,v]=ring[i], [a,b]=ring[j];
      if ((v>n)!==(b>n) && x<(a-u)*(n-v)/(b-v)+u) hit=!hit;
    }
    return hit;
  }
  const enPlanta = (poly,x,n) => contiene(poly[0],x,n) && !poly.slice(1).some(r => contiene(r,x,n));
  function proximidad(poly,x,n) {
    if (enPlanta(poly,x,n)) return 0;
    let d=Infinity;
    for (const ring of poly) for (const [a,b] of aristas(ring)) {
      d=Math.min(d,distancia(cerca(a,b,x,n),[x,n]));
    }
    return d;
  }

  // Descompone la planta en trapecios mediante un barrido. Paridad de aristas
  // para conservar los patios y las entrantes, incluso bajo tejados inclinados.
  function triangular(poly) {
    const lados=poly.flatMap(aristas).filter(([a,b])=>a[1]!==b[1]);
    const filas=[...new Set(poly.flat().map(p=>p[1]))].sort((a,b)=>a-b);
    const tris=[];
    const xEn=([a,b],n)=>mix(a[0],b[0],(n-a[1])/(b[1]-a[1]));
    for (let j=1;j<filas.length;j++) {
      const a=filas[j-1], b=filas[j], m=(a+b)/2;
      const activas=lados.filter(([p,q])=>(p[1]>m)!==(q[1]>m)).sort((p,q)=>xEn(p,m)-xEn(q,m));
      for(let i=0;i+1<activas.length;i+=2) {
        const [p,q]=activas.slice(i,i+2);
        const u=[xEn(p,a),a],v=[xEn(q,a),a],w=[xEn(q,b),b],s=[xEn(p,b),b];
        if(Math.abs(cruz2(u,v,w))>1e-8) tris.push([u,v,w]);
        if(Math.abs(cruz2(u,w,s))>1e-8) tris.push([u,w,s]);
      }
    }
    return tris;
  }

  function binario(s) {
    return Uint8Array.from(atob(s), c=>c.charCodeAt(0));
  }
  function desempaquetar(datos) {
    const bytes=binario(datos.plantas);
    let cursor=0;
    function entero() {
      let n=0, factor=1, b;
      do {
        if (cursor>=bytes.length) throw Error('Datos de plantas incompletos');
        b=bytes[cursor++];
        n+=(b%128)*factor;
        factor*=128;
      } while (b>=128);
      return n;
    }
    const punto=()=>{ const n=entero(); return (n%2 ? -(n+1)/2 : n/2); };
    const grupos=datos.refs.map(ref => {
      const partes=Array.from({length:entero()}, () => {
        const pisos=entero();
        const polys=Array.from({length:entero()}, () => Array.from({length:entero()}, () => {
          let x=0,n=0;
          return Array.from({length:entero()}, () => {
            x+=punto(); n+=punto();
            return [x/10,n/10];
          });
        }));
        return {pisos,polys};
      });
      return {ref,partes};
    });
    if(cursor!==bytes.length) throw Error('Sobran datos de plantas');
    return grupos;
  }

  function cuadricula() {
    const tam=20, celdas=new Map();
    function recorrer(box, fn) {
      for(let n=Math.floor(box[1]/tam);n<=Math.floor(box[3]/tam);n++)
        for(let x=Math.floor(box[0]/tam);x<=Math.floor(box[2]/tam);x++) fn(x+','+n);
    }
    return {
      añadir(box, obj) {
        recorrer(box, key=>{
          if (!celdas.has(key)) celdas.set(key,[]);
          celdas.get(key).push(obj);
        });
      },
      cerca(x,n,r=0) {
        const box=[x-r,n-r,x+r,n+r];
        if (!r) return celdas.get(Math.floor(x/tam)+','+Math.floor(n/tam)) || [];
        const conjunto=new Set();
        recorrer(box,key=>{for(const obj of celdas.get(key)||[]) conjunto.add(obj);});
        return [...conjunto];
      }
    };
  }

  function terreno(datos,rebajes=[]) {
    const [gruesa,fina]=datos.rejillas.map(([x,n,nx,nn,paso,cadena])=>{
      const bytes=binario(cadena), vista=new DataView(bytes.buffer);
      return {x,n,paso,nx,nn,box:[x,n,x+(nx-1)*paso,n+(nn-1)*paso],
        alturas:Float32Array.from({length:nx*nn}, (_,i)=>vista.getInt16(i*2,true)/10)};
    });
    function leer(r,x,n,triangular=false) {
      const u=clamp((x-r.x)/r.paso,0,r.nx-1), v=clamp((n-r.n)/r.paso,0,r.nn-1);
      const i=Math.min(r.nx-2,Math.floor(u)), j=Math.min(r.nn-2,Math.floor(v)), k=j*r.nx+i;
      const a=u-i,b=v-j,h=r.alturas;
      if (triangular) return a+b<=1 ? h[k]+a*(h[k+1]-h[k])+b*(h[k+r.nx]-h[k]) :
        h[k+r.nx+1]+(1-a)*(h[k+r.nx]-h[k+r.nx+1])+(1-b)*(h[k+1]-h[k+r.nx+1]);
      return mix(mix(h[k],h[k+1],a),mix(h[k+r.nx],h[k+r.nx+1],a),b);
    }
    const cortados=cuadricula();
    for(const linea of datos.cortados.map(pares)) for(let i=1;i<linea.length;i++) {
      const a=linea[i-1],b=linea[i],l=distancia(a,b);
      if(l<.2) continue;
      const normal=[(a[1]-b[1])/l,(b[0]-a[0])/l];
      const box=caja([a,b]);
      cortados.añadir(box.map((v,j)=>v+(j<2?-17:17)),{a,b,normal});
    }
    const paso=2.5;
    const detalle={...fina,paso,nx:1+(fina.box[2]-fina.x)/paso,nn:1+(fina.box[3]-fina.n)/paso};
    function roca(x,n) {
      // Cerca de la línea levantada por OSM, comprime el resalto del MDT.
      // El signo del desnivel sale del MDT, ya que las líneas tienen ambos sentidos.
      let mejor, d=Infinity;
      for(const borde of cortados.cerca(x,n)) {
        const p=cerca(borde.a,borde.b,x,n), dist=distancia(p,[x,n]);
        if(dist<d) { d=dist; mejor={p,normal:borde.normal}; }
      }
      if(d<15) {
        const {p,normal}=mejor, s=(x-p[0])*normal[0]+(n-p[1])*normal[1];
        const a=leer(fina,p[0]-8*normal[0],p[1]-8*normal[1]);
        const b=leer(fina,p[0]+8*normal[0],p[1]+8*normal[1]);
        const f=clamp((Math.abs(b-a)-4)/13,0,1)*(1-d/15)**2;
        const salto=clamp(s*2,-1,1)*8*f;
        return leer(fina,x+salto*normal[0],n+salto*normal[1]);
      }
      return leer(fina,x,n);
    }
    detalle.alturas=Float32Array.from({length:detalle.nx*detalle.nn},(_,i)=>{
      const x=detalle.x+(i%detalle.nx)*paso, n=detalle.n+Math.floor(i/detalle.nx)*paso;
      const distanciaBorde=Math.min(x-fina.box[0],n-fina.box[1],fina.box[2]-x,fina.box[3]-n);
      const h=mix(leer(gruesa,x,n,true),roca(x,n),clamp(distanciaBorde/40,0,1));
      // Al pie de los muros de obra el relieve suavizado asoma: ahí se rebaja.
      return rebajes.reduce((y,q)=>enPlanta([q.planta],x,n)?Math.min(y,q.cota):y,h);
    });
    // El cerro del castillo lleva su propio relieve fino (castillo.js).
    const cerro=typeof module==='object'?require('./castillo.js'):global.ALEDO_CASTILLO;
    const exacto=(x,n)=>{
      const h=dentro(fina.box,x,n) ? leer(detalle,x,n,true) : leer(gruesa,x,n,true);
      if(!cerro?.dentroZona(x,n)) return h;
      if(x<-36) return cerro.suelo(x,n,h); // en la ladera de poniente no hay rebajes
      return rebajes.reduce((y,q)=>enPlanta([q.planta],x,n)?Math.min(y,q.cota):y,cerro.suelo(x,n,h));
    };
    // La cámara y los rótulos preguntan miles de veces por imagen: en el cerro se responde con cotas ya calculadas cada medio metro.
    const Z=cerro?.ZONA, NX=Z?2*(Z[2]-Z[0])+1:0, guardadas=Z&&!global.ALEDO_ALTA?new Float32Array(NX*(2*(Z[3]-Z[1])+1)).fill(NaN):null;
    const cota=(i,j)=>{const k=j*NX+i,h=guardadas[k];return h===h?h:guardadas[k]=exacto(Z[0]+i/2,Z[1]+j/2);};
    const suelo=(x,n)=>{
      if(!guardadas||!cerro.dentroZona(x,n)||n>=Z[3]) return exacto(x,n);
      const u=2*(x-Z[0]),v=2*(n-Z[1]),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;
      return mix(mix(cota(i,j),a?cota(i+1,j):0,a),b?mix(cota(i,j+1),a?cota(i+1,j+1):0,a):0,b);
    };
    return {gruesa,detalle,suelo};
  }

  function huella(ring) {
    let marco;
    for(const [a,b] of aristas(ring)) {
      const d=distancia(a,b);
      if(d<.1) continue;
      const u=[(b[0]-a[0])/d,(b[1]-a[1])/d],v=[-u[1],u[0]];
      const proyeccion=ring.map(p=>[p[0]*u[0]+p[1]*u[1],p[0]*v[0]+p[1]*v[1]]);
      const box=caja(proyeccion), largo=box[2]-box[0], ancho=box[3]-box[1];
      if(!marco || largo*ancho<marco.area) {
        const mundo=(i,j)=>[u[0]*mix(box[0],box[2],i)+v[0]*mix(box[1],box[3],j),
          u[1]*mix(box[0],box[2],i)+v[1]*mix(box[1],box[3],j)];
        marco={mundo,u,v,largo,ancho,area:largo*ancho,local:(x,n)=>[(x*u[0]+n*u[1]-box[0])/largo,(x*v[0]+n*v[1]-box[1])/ancho]};
      }
    }
    return marco;
  }

  function emplazar(datos,singulares,negocios) {
    const {suelo,...relieve}=terreno(datos,singulares.entorno?.rebajes);
    const grupos=desempaquetar(datos);
    const indice=cuadricula();
    const partes=[];
    for(const grupo of grupos) {
      const especial=singulares.edificios[grupo.ref];
      // Los cuerpos dibujados a mano sustituyen a los del Catastro cuando este los junta en uno.
      const piezas=especial?.cuerpos?.map(q=>({pisos:q.plantas||2,polys:[[q.planta]],propio:q}))||grupo.partes;
      for(const parte of piezas) {
        if(parte.pisos===0) continue;
        for(const poly of parte.polys) {
          const ring=poly[0], box=caja(ring), marco=huella(ring), tris=triangular(poly);
          if(!marco || !tris.length) continue;
          if(especial?.omitirMayorDe && Math.abs(area(ring))>especial.omitirMayorDe) continue;
          const detalle=dentro(datos.casco,(box[0]+box[2])/2,(box[1]+box[3])/2,30);
          const muestras=poly.flatMap(r=>aristas(r).flatMap(([a,b])=>{
            const pasos=Math.max(1,Math.ceil(distancia(a,b)/1.5));
            return Array.from({length:pasos},(_,i)=>lerp2(a,b,i/pasos));
          }));
          // Añade los vértices del MDT bajo la cubierta, incluidos los cambios de cota interiores.
          const paso=relieve.detalle.paso;
          for(let n=Math.ceil(box[1]/paso)*paso;n<box[3];n+=paso)
            for(let x=Math.ceil(box[0]/paso)*paso;x<box[2];x+=paso)
              if(enPlanta(poly,x,n)) muestras.push([x,n]);
          for(const [a,b] of poly.flatMap(aristas)) {
            for(let eje=0;eje<3;eje++) {
              const proyectar=p=>eje===2 ? p[0]+p[1] : p[eje];
              const pa=proyectar(a), pb=proyectar(b), max=Math.max(pa,pb);
              for(let c=Math.ceil(Math.min(pa,pb)/paso)*paso;c<max;c+=paso)
                muestras.push(lerp2(a,b,(c-pa)/(pb-pa)));
            }
          }
          const alturas=muestras.map(([x,n])=>suelo(x,n));
          const min=Math.min(...alturas), max=Math.max(...alturas);
          const semilla=[...grupo.ref].reduce((s,c)=>(s*31+c.charCodeAt(0))>>>0,7);
          const regular=ring.length<=8 && Math.abs(area(ring))/marco.area>.84 && !poly[1];
          const medio=[(box[0]+box[2])/2,(box[1]+box[3])/2];
          // Ajustes de una sola pieza de la casa, localizada por el centro de su caja.
          const propio=parte.propio||(especial?.partes||[]).find(q=>distancia(q.en,medio)<1.2);
          const pisos=propio?.plantas ?? especial?.plantas ?? parte.pisos;
          const esPieza=p=>!!p && distancia(p,medio)<3;
          const campanario=(especial?.campanarios||[]).some(esPieza), cimborrio=esPieza(especial?.cimborrio);
          const alero=max+(campanario?15.4:propio?.altura ?? (cimborrio?10.6:null) ?? especial?.altura ?? pisos*(2.85+(semilla%31)/100));
          
          const cubierta=campanario||cimborrio?'azotea':propio?.tejado ?? especial?.tejado ?? (detalle && regular && marco.area>13 ? (semilla%4===0?'una agua':'dos aguas') : 'azotea');
          // Faldón único que sube desde el alero marcado por dos puntos.
          const agua=propio?.agua, lejos=(x,n)=>{const [[ax,an],[bx,bn]]=agua.alero;return Math.abs((bx-ax)*(n-an)-(bn-an)*(x-ax))/Math.hypot(bx-ax,bn-an);};
          const cresta=agua?Math.max(...ring.map(p=>lejos(...p)))*agua.pendiente:cubierta==='azotea'?0:clamp(Math.min(marco.largo,marco.ancho)*.20,.45,3.8);
          const perfil=(x,n)=>{
            const uv=marco.local(x,n);
            return uv[(marco.largo>=marco.ancho)!==!!propio?.girar?1:0];
          };
          const techo=(x,n)=>agua?alero+agua.pendiente*lejos(x,n):cubierta==='cuatro aguas'?alero:alero+cresta*(cubierta==='una agua'?clamp(perfil(x,n),0,1):clamp(1-2*Math.abs(perfil(x,n)-.5),0,1));
          const mayor=tris.reduce((a,b)=>Math.abs(area(a))>Math.abs(area(b))?a:b);
          const centro=[0,1].map(i=>mayor.reduce((s,p)=>s+p[i]/3,0));
          const ampliacion=campanario ? 4.6 : cimborrio ? 2.9 : especial?.modelo==='torre' ? .95 : 0;
          const solido={ref:grupo.ref,poly,box,tris,marco,detalle,pisos,semilla,muestras,cubierta,
            alero,cresta,techo,perfil,base:min-.42,min,max,cima:alero+cresta+ampliacion,centro,especial,propio,campanario,cimborrio};
          partes.push(solido);
          indice.añadir(box,solido);
        }
      }
    }
    function desdeGps(lat,lon) {
      if(!Number.isFinite(lat)||!Number.isFinite(lon)) return null;
      const [x,n]=utm(lat,lon);
      return [x-datos.centro[0],n-datos.centro[1]];
    }
    function asociar(p,radio=15) {
      if(!p) return {};
      const [x,n]=p;
      let dist=Infinity, parte;
      for(const s of indice.cerca(x,n,radio)) {
        if(!dentro(s.box,x,n,radio)) continue;
        const d=proximidad(s.poly,x,n);
        if(d<dist-1e-5 || (Math.abs(d-dist)<1e-5 && s.alero>parte?.alero)) {dist=d;parte=s;}
      }
      return {parte:dist<radio?parte:undefined,cercana:parte,dist};
    }
    const puntos=negocios.map((negocio,i)=>{
      const p=desdeGps(negocio.lat,negocio.lng);
      const {parte,dist,cercana}=asociar(p,35);
      const portal=clave(negocio.nombre)==='arrabal-taberna' && datos.ajusteArrabal && pares(datos.ajusteArrabal)[0];
      const desdePortal=portal && asociar(portal,4).parte;
      const portalDist=desdePortal && p ? proximidad(desdePortal.poly,...p) : Infinity;
      const edificio=portalDist<15?desdePortal:dist<15?parte:null;
      const fuera=!p || !dentro(datos.casco,...p);
      const [x,n]=edificio?.centro||p||[0,0];
      return {negocio,i,p,edificio,dist:portalDist<15?portalDist:dist,cercana,fuera,remoto:p&&!dentro(relieve.gruesa.box,...p),ancla:[x,edificio?edificio.cima:suelo(x,n),-n]};
    });
    return {suelo,relieve,grupos,partes,indice,puntos,desdeGps,asociar};
  }

  const geo={clamp,mix,cruz2,area,lerp2,pares,aristas,norm,clave,distancia,dentro,utm,caja,cerca,contiene,enPlanta,proximidad,triangular,emplazar};
  if(typeof module==='object') module.exports=geo;
  else global.ALEDO_GEO=geo;
})(globalThis);

