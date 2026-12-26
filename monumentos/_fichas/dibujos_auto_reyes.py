"""Dibujos propios del Auto de Reyes de Aledo: python3 dib.py CARPETA → SVG."""
import random,sys
O=sys.argv[1]
PIEL=['#e2ad84','#d79f75','#c98d63','#ebbd98']
def g(x,y,k,c,f=1): return f'<g transform="translate({x} {y}) scale({k*f} {k})">{c}</g>'
def sombra(rx): return f'<ellipse rx="{rx}" ry="{rx*.13}" fill="#3a2a1c" opacity=".25"/>'
def caballo(c,s,crin,jin='',banda='#6b2f1c'):
    patas=''.join(f'<path d="M{a*30}-250h{a*42}l{-a*10} 130 {a*2} 104h{-a*30}l{-a*2}-104z" fill="{s}"/><path d="M{a*66}-18h{-a*38}l{-a*3} 18h{a*44}z" fill="#2b2320"/>' for a in(-1,1))
    del_=''.join(f'<path d="M{a*20}-300 {a*92}-330q{a*4} 70 {-a*12} 140l{-a*4} 40 {-a*4} 128h{-a*34}l{-a*4}-128z" fill="{c}"/><path d="M{a*76}-24h{-a*40}l{-a*4} 24h{a*48}z" fill="#2b2320"/>' for a in(-1,1))
    cuerpo=f'<path d="M-104-340q0-110 104-110t104 110q0 110-104 122q-104-12-104-122z" fill="{c}"/><path d="M-60-262q60 48 120 0q-20 44-60 46t-60-46z" fill="{s}"/>'
    cab=(f'<path d="M-70-340q14-130 30-210h80q16 80 30 210q-70 50-140 0z" fill="{c}"/><path d="M-70-340q70 50 140 0l-5-40q-65 44-130 0z" fill="{banda}"/>'
     f'<path d="M-44-560-52-640-18-596zM44-560 52-640 18-596z" fill="{s}"/>'
     f'<path d="M-46-560q0-46 46-46t46 46q0 60-16 110q-4 50-30 52t-30-52q-16-50-16-110z" fill="{c}"/><path d="M-30-450q30 14 60 0q-2 52-30 54t-30-54z" fill="{s}"/>'
     f'<path d="M-24-608q24-16 48 0q6 50-24 92q-30-42-24-92z" fill="{crin}"/>'
     '<ellipse cx="-36" cy="-538" rx="6" ry="9" fill="#241a16"/><ellipse cx="36" cy="-538" rx="6" ry="9" fill="#241a16"/><path d="M-14-420v10M14-420v10" stroke="#241a16" stroke-width="6" stroke-linecap="round"/>'
     f'<path d="M-46-552q46 20 92 0M-33-462q33 14 66 0M-46-552l13 90M46-552l-13 90" fill="none" stroke="{banda}" stroke-width="6"/>')
    return sombra(170)+patas+cuerpo+del_+jin+cab
def jinete(tunica,capa,capa2,piel,pelo=None,barba=None,corona='corona',pierna='#cdb584',alas=False,guante='#f4ecdc'):
    o=''
    if alas: o+='<path d="M-60-650q-60-90-150-90q10 40 40 54q-30 4-50-4q20 50 70 56q-24 12-44 8q50 50 134 26zM60-650q60-90 150-90q-10 40-40 54q30 4 50-4q-20 50-70 56q24 12 44 8q-50 50-134 26z" fill="#fbf6ea"/>'
    if capa: o+=f'<path d="M-70-690q70-34 140 0q50 60 74 180 14 100 22 200h-332q8-100 22-200 24-120 74-180z" fill="{capa2}"/>'
    o+=''.join(f'<path d="M{a*24}-440q{a*92} 0 {a*108} 96l{-a*4} 100h{-a*44}l{-a*2}-84q{-a*20}-40 {-a*70}-46z" fill="{pierna}"/><path d="M{a*130}-262h{-a*48}v66q{a*20} 16 {a*62} 6z" fill="#3a2a22"/>' for a in(-1,1))
    o+=f'<path d="M-66-690q66-26 132 0l18 264q-84 40-168 0z" fill="{tunica}"/><path d="M-76-470q76 26 152 0l2 26q-78 28-156 0z" fill="#d9a441"/>'
    if capa: o+=f'<path d="M-14-694-70-690q-56 60-84 210l54 40q10-110 62-170zM14-694 70-690q56 60 84 210l-54 40q-10-110-62-170z" fill="{capa}"/><path d="M-70-690q70 46 140 0l-8-16q-62-24-124 0z" fill="#e3b45a"/>'
    o+=''.join(f'<path d="M{a*70}-660q{a*46} 70 {a*22} 134l{-a*56} 26-{0 if a>0 else 0}0 {0}-30 {a*22}-24q{a*8}-50 {-a*24}-90z" fill="{capa or tunica}"/><circle cx="{a*34}" cy="-512" r="16" fill="{guante}"/>' for a in(-1,1))
    o+=f'<path d="M-18-730h36v44h-36z" fill="{piel}"/>'
    if pelo: o+=f'<path d="M-52-770q0-58 52-58t52 58q8 60-6 92h-92q-14-32-6-92z" fill="{pelo}"/>'
    o+=f'<ellipse cy="-768" rx="38" ry="46" fill="{piel}"/>'
    if barba: o+=f'<path d="M-40-772q4 26 22 26 18-8 36 0 18 0 22-26 14 90-40 142-54-52-40-142z" fill="{barba}"/><path d="M-13-742q13 9 26 0" stroke="#7a4a35" stroke-width="5" fill="none" stroke-linecap="round"/>'
    if corona=='corona': o+='<path d="M-46-794l-8-58 28 24 26-40 26 40 28-24-8 58q-46-16-92 0z" fill="#e8b84a"/><path d="M-46-794q46-16 92 0v12q-46-16-92 0z" fill="#b9802c"/><circle cy="-818" r="6" fill="#a63a2a"/>'
    if corona=='turbante': o+='<path d="M-54-786q-6-62 54-64 60 2 54 64-54-22-108 0z" fill="#f6efdf"/><path d="M-50-800q50-34 98-6M-40-826q40-16 76 6" stroke="#d8c9a6" stroke-width="6" fill="none"/><path d="M0-840q-26-60 6-96 34 40 6 96z" fill="#fffaf0"/><circle cy="-838" r="10" fill="#e8b84a"/><path d="M44-790q30 60 20 130l-26-4q14-60-6-112z" fill="#f6efdf"/>'
    if corona=='cinta': o+='<path d="M-42-776q-6-54 42-56 48 2 42 56-18-28-42-28t-42 28z" fill="#5a3a26"/><path d="M-41-790q41-20 82 0v10q-41-20-82 0z" fill="#e8dcc0"/>'
    return o
R=random.Random(7)
def persona(c,c2,pelo,piel,pant='#2f3138',extra='',largo=0,buf=None,brazos=True,gorra=None):
    o=sombra(64)+f'<path d="M-36-210h32l-2 200h-26zM36-210h-32l2 200h26z" fill="{pant}"/><path d="M-36-12h32v12h-42zM36-12h-32v12h42z" fill="#231d1a"/>'
    if largo: o+=f'<path d="M-50-300h100l14 230q-64 20-128 0z" fill="{c}"/>'
    o+=f'<path d="M-16-420h32v40h-32z" fill="{piel}"/><path d="M-58-374q58-34 116 0l6 {214}q-64 16-128 0z" fill="{c}"/><path d="M0-386v220" stroke="{c2}" stroke-width="5"/>'
    if brazos: o+=''.join(f'<path d="M{a*56}-372q{a*26} 20 {a*28} 90l{-a*4} 74h{-a*24}l{-a*2}-130z" fill="{c2}"/><circle cx="{a*68}" cy="-202" r="13" fill="{piel}"/>' for a in(-1,1))
    if buf: o+=f'<path d="M-32-398q32 22 64 0l4 24q-36 22-72 0z" fill="{buf}"/>'
    o+=f'<ellipse cy="-444" rx="33" ry="40" fill="{piel}"/><path d="M-36-444q-4-46 36-46t36 46q-10-22-36-24t-36 24z" fill="{pelo}"/>'
    if gorra: o+=f'<path d="M-40-456q0-40 40-40t40 40q-40-14-80 0z" fill="{gorra}"/>'
    return o+extra
ABR=['#3b4a5c','#5b3a34','#6d6a3a','#2f3a34','#8a5a3a','#7a3040','#a88a5c','#46525a','#c08a4a']
PEL=['#2e221c','#5a3d28','#8a8378','#cfc8bb','#3b2a22','#a5763f']
def gente(x,y,k,sem):
    r=random.Random(sem);c=r.choice(ABR);return g(x,y,k,persona(c,osc(c),r.choice(PEL),r.choice(PIEL),r.choice(['#2f3138','#3a4350','#4a3b30']),largo=r.random()<.35,buf=r.choice([None,'#d8b26a','#a63a2a','#e6dcc4',None]),gorra=r.choice([None,None,None,'#4a4238'])))
def osc(c,f=.8): return '#'+''.join('%02x'%int(int(c[i:i+2],16)*f) for i in(1,3,5))
def ayudante():
    return persona('url(#ray)','#8a4a34','#3b2a22',PIEL[1],'#4a5a72',largo=1,extra='<path d="M-60-236q60 18 120 0v14q-60 18-120 0z" fill="#b98a4a"/>')
DEF='<defs><pattern id="ray" width="26" height="10" patternUnits="userSpaceOnUse"><path d="M0 0h26v10H0z" fill="#eadbb8"/><path d="M0 0h6v10H0z" fill="#8a3f2c"/><path d="M12 0h4v10h-4z" fill="#4c5a4a"/></pattern><linearGradient id="ci" x2="0" y2="1"><stop stop-color="A"/><stop offset=".55" stop-color="B"/><stop offset="1" stop-color="C"/></linearGradient></defs>'
def esc(h,a,b,c,cu): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 {h}" width="1600" height="{h}">{DEF.replace("A",a,1) if 0 else DEF.replace(chr(34)+"A"+chr(34),chr(34)+a+chr(34)).replace(chr(34)+"B"+chr(34),chr(34)+b+chr(34)).replace(chr(34)+"C"+chr(34),chr(34)+c+chr(34))}<path d="M0 0h1600v{h}H0z" fill="url(#ci)"/>{cu}</svg>'
def vent(x,y,w=70,h=110,bal=True):
    o=f'<path d="M{x-8} {y-8}h{w+16}v{h+16}h{-w-16}z" fill="#f3e8d0"/><path d="M{x} {y}h{w}v{h}h{-w}z" fill="#4a3a30"/><path d="M{x+w/2} {y}v{h}" stroke="#7a5a40" stroke-width="5"/>'
    if bal: o+=f'<path d="M{x-24} {y+h+8}h{w+48}v9h{-w-48}z" fill="#2b2622"/><path d="M{x-20} {y+h-46}h{w+40}'+''.join(f'M{x-20+i*(w+40)/8:.0f} {y+h-46}v54' for i in range(9))+'" stroke="#2b2622" stroke-width="4" fill="none"/>'
    return o
def casa(x,y,w,h,c,teja=True,v=()):
    o=f'<path d="M{x} {y}h{w}v{h}h{-w}z" fill="{c}"/><path d="M{x} {y+h-90}h{w}v90h{-w}z" fill="{osc(c,.82)}"/>'
    if teja: o+=f'<path d="M{x-16} {y}l22-44h{w-12}l22 44z" fill="#a5532f"/><path d="M{x-16} {y}h{w+32}v12h{-w-32}z" fill="#7d3c22"/><path d="'+''.join(f'M{x+10+i} {y-42}l-8 42' for i in range(0,int(w)-10,26))+'" stroke="#8a4427" stroke-width="5"/>'
    return o+''.join(vent(x+a,y+b,bal=bb) for a,b,bb in v)
REY1=dict(tunica='#a8442e',capa='#2f5a44',capa2='#23452f',piel=PIEL[0],pelo='#e9e2d2',barba='#f4eee0')
REY2=dict(tunica='#c9b48b',capa='#a3302a',capa2='#7d231f',piel=PIEL[3],pelo='#7a4a2c',barba='#8a5533')
REY3=dict(tunica='#efe3c6',capa='#2b4d86',capa2='#1f3964',piel='#7d5238',corona='turbante')
BL=('#f3ede0','#d6cbb8','#e6dcc8');GR=('#c9c6bd','#a29f97','#6d6963');NE=('#4a3a33','#33271f','#1e1713')
# 1 · Los tres Reyes (4:3)
f='<path d="M0 520q180-120 380-90t420-70 420 40 380-30v400H0z" fill="#8fa19a"/><path d="M0 600q260-90 520-60t560-40 520 40v300H0z" fill="#8d9468"/>'
f+=casa(-30,300,330,560,'#e9d3a8',v=[(80,90,1),(210,90,1)])+casa(290,430,200,420,'#c9805a',v=[(60,80,1)])+casa(1290,270,350,600,'#d99a5e',v=[(60,100,1),(200,100,1)])+casa(1120,440,185,400,'#f0e6d2',v=[(55,80,1)])
f+='<path d="M0 850h1600v350H0z" fill="#b9a68a"/><path d="M620 850h360l330 350H290z" fill="#c9b99e"/>'
f+=''.join(gente(520+i*62+R.randint(-8,8),880,.62,i+40) for i in range(10))
f+=''.join(gente(x,y,k,i) for i,(x,y,k) in enumerate([(40,960,.95),(150,930,.9),(250,915,.85),(1350,915,.85),(1450,935,.9),(1560,960,.95)]))
f+=g(400,1130,1.0,caballo(*BL,jin=jinete(**REY1)))+g(1200,1130,1.0,caballo(*NE,jin=jinete(**REY3),banda='#b98a4a'))+g(800,1150,1.06,caballo(*GR,jin=jinete(**REY2)))
f+=g(600,1160,1.02,ayudante())+g(1005,1160,1.02,ayudante())
f+=''.join(gente(x,y,k,s) for x,y,k,s in[(60,1220,1.25,71),(185,1235,1.2,84),(1425,1235,1.2,75),(1550,1220,1.25,93)])
open(O+'/reyes.svg','w').write(esc(1200,'#8fb3c4','#cfd9d2','#f0dfbf',f))
# 2 · La Cuadrilla
def guit(c='#c98a45'): return f'<g transform="translate(-6 -258) rotate(-24)"><path d="M40-12h140v18H40z" fill="#4a2f1e"/><path d="M176-18h34v28h-34z" fill="#3a2417"/><path d="M-72 0q0-46 44-46 22 0 34 12 12-8 28-8 32 0 32 40t-32 40q-16 0-28-8-12 14-34 14-44 0-44-44z" fill="{c}"/><circle cx="8" cy="0" r="15" fill="#3a2417"/><path d="M-46-14v28" stroke="#3a2417" stroke-width="7"/></g>'
def bra(c,p,m=((-10,-226),(108,-318))): return f'<path d="M-56-366q-40 60-24 116l{m[0][0]+80} {m[0][1]+262}" stroke="{c}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56-366q36 40 34 76l{m[1][0]-90} {m[1][1]+290}" stroke="{c}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="{m[0][0]}" cy="{m[0][1]}" r="15" fill="{p}"/><circle cx="{m[1][0]}" cy="{m[1][1]}" r="15" fill="{p}"/>'
def musico(i,ins,c,pelo,piel,buf=None,gorra=None):
    if ins=='g': e=guit(['#c98a45','#b9702f','#d9a55c'][i%3])+bra(osc(c),piel)
    if ins=='p': e='<circle cx="30" cy="-270" r="74" fill="#8a5a30"/><circle cx="30" cy="-270" r="62" fill="#f0e2c4"/>'+''.join(f'<circle cx="{30+a}" cy="{-270+b}" r="9" fill="#d9a441"/>' for a,b in[(68,0),(-68,0),(0,68),(0,-68),(48,48),(-48,48),(48,-48),(-48,-48)])+bra(osc(c),piel,((-34,-236),(36,-262)))
    if ins=='c': e=''.join(f'<path d="M{a*46-7}-340h14v44h-14z" fill="#5a3a22"/><path d="M{a*46}-300q22 4 24 40 2 20 14 34h-76q12-14 14-34 2-36 24-40z" fill="#d9a441"/><path d="M{a*46-38}-232h76v10h-76z" fill="#a8762c"/><circle cx="{a*46}" cy="-216" r="8" fill="#5a3a22"/>' for a in(-1,1))+bra(osc(c),piel,((-46,-322),(46,-322)))
    return persona(c,osc(c),pelo,piel,'#2b2d33',extra=e,buf=buf,brazos=False,gorra=gorra)
f='<path d="M420 420q200-90 400-60t400-10v300H420z" fill="#8fa19a"/>'
f+=casa(480,330,170,420,'#e3bd74',v=[(50,70,1)])+casa(960,330,170,420,'#f0e6d2',v=[(50,70,1)])+casa(240,220,270,600,'#d99a5e',v=[(50,90,1),(165,90,1)])+casa(1110,210,270,620,'#e9cf95',v=[(50,100,1),(160,100,1)])+casa(-60,90,330,800,'#efe4cd',v=[(80,110,1),(220,110,1)])+casa(1350,80,330,800,'#c9805a',v=[(50,120,1),(170,120,1)])
f+='<path d="M0 860 640 700h330l630 160v140H0z" fill="#b9a68a"/>'
f+=''.join(gente(560+i*48,745,.42,i+140) for i in range(11))
f+=g(660,775,.52,caballo(*BL,jin=jinete(**REY1)))+g(970,775,.52,caballo(*NE,jin=jinete(**REY3),banda='#b98a4a'))+g(815,785,.55,caballo(*GR,jin=jinete(**REY2)))
f+=''.join(gente(x,y,k,s) for x,y,k,s in[(330,850,.72,201),(430,830,.66,206),(520,820,.62,208),(1110,820,.62,203),(1200,830,.66,209),(1300,850,.72,212)])
for i,(x,y,k,ins,c,p,b,go) in enumerate([(470,930,.95,'g','#4a4f3a','#2e221c','#d8c9a6',None),(1130,930,.95,'g','#5b3a34','#5a3d28',None,'#4a4238'),(640,945,1.0,'g','#6b5a44','#3b2a22',None,None),(965,945,1.0,'g','#38485a','#8a8378','#a63a2a',None),(300,985,1.15,'g','#2f3a44','#cfc8bb',None,None),(1300,985,1.15,'p','#3a3432','#8a8378',None,None),(800,1010,1.02,'c','#27406b','#6a5a4c','#e6dcc4',None)]):
    f+=g(x,y,k,musico(i,ins,c,p,PIEL[i%4],b,go))
open(O+'/cuadrilla.svg','w').write(esc(1000,'#9fbccb','#dbe2d8','#f0dfbf',f))
# 3 · Herodes en el balcón
f='<path d="M0 0h1600v1000H0z" fill="#e8c4a0"/><path d="M0 0h1600v84H0z" fill="#a5532f"/><path d="'+''.join(f'M{i} 0q-10 40 0 84' for i in range(20,1600,44))+'" stroke="#8a4427" stroke-width="8" fill="none"/><path d="M0 84h1600v26H0z" fill="#fbf3e2"/><path d="M0 110h1600v14H0z" fill="#cfa27c"/>'
def templo(x,w): return f'<path d="M{x} 340h{w}v400h{-w}z" fill="#22335c"/><path d="M{x} 340h{w*.34}q-10 200-{w*.2} 400h-{w*.14}zM{x+w} 340h-{w*.34}q10 200 {w*.2} 400h{w*.14}z" fill="#e9dcc0"/>'+''.join(f'<path d="M{a} 330h54v410h-54z" fill="#e3b45a"/><path d="M{a+14} 352v380M{a+27} 352v380M{a+40} 352v380" stroke="#b9802c" stroke-width="5"/><path d="M{a-10} 318h74v26h-74z" fill="#f0cb7c"/>' for a in(x-30,x+w-24))+f'<path d="M{x-60} 318 {x+w/2} 186 {x+w+60} 318z" fill="#e3b45a"/><path d="M{x-8} 304 {x+w/2} 210 {x+w+8} 304z" fill="#f3d695"/>'
f+=templo(110,250)+templo(620,360)+templo(1240,250)
def soldado(capa,pl): return persona('#7a4a2c','#5b3520','#2e221c',PIEL[1],'#efe6d3',brazos=False,extra=f'<path d="M-62-376q-50 90-44 230h40q0-130 26-226zM62-376q50 90 44 230h-40q0-130-26-226z" fill="{capa}"/><path d="M-60-378q60 34 120 0l4 26q-64 36-128 0z" fill="{osc(capa,.9)}"/><path d="M-40-330h80v90h-80z" fill="#9a5f38"/><path d="M-40-300h80M-40-270h80" stroke="#d9a441" stroke-width="6"/><path d="M-42-440q-4-60 42-60t42 60q-8-14-20-16h-44q-12 2-20 16z" fill="#d9b04a"/><path d="M-42-440q-4 40 6 56l14-8q-8-24-4-52zM42-440q4 40-6 56l-14-8q8-24 4-52z" fill="#c1953a"/><path d="M-9-500h18v-20h-18z" fill="#c1953a"/><path d="M-26-516q-6-70 26-92 32 22 26 92z" fill="{pl}"/><path d="M-10-516q-4-60 10-92 14 32 10 92z" fill="#e8c04a"/><path d="M66-150V-560" stroke="#8a8a88" stroke-width="9"/><path d="M66-600l14 46h-28z" fill="#c9c9c4"/><path d="M58-366q30 40 12 100" stroke="#efe6d3" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="67" cy="-262" r="15" fill="{PIEL[1]}"/><path d="M-58-366q-34 50-20 130" stroke="#efe6d3" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="-78" cy="-232" r="14" fill="{PIEL[1]}"/>')
f+=g(235,860,1.0,soldado('#7f9a4a','#a63a2a'))+g(1365,860,1.0,soldado('#a63a2a','#2f5a44'))
f+=g(800,930,1.22,'<path d="M-64-384q64-26 128 0 60 120 66 300h-260q6-180 66-300z" fill="#8a231f"/><path d="M-50-388q50-20 100 0l16 240h-132z" fill="#3f6b4a"/><path d="M-8-394h16v250h-16z" fill="#d9a441"/><path d="M56-368q60 6 110-70" stroke="#a3302a" stroke-width="40" fill="none" stroke-linecap="round"/><circle cx="170" cy="-446" r="17" fill="#d79f75"/><path d="M-56-368q-40 50-22 130" stroke="#a3302a" stroke-width="40" fill="none" stroke-linecap="round"/><circle cx="-74" cy="-226" r="16" fill="#d79f75"/><path d="M-64-388q64 40 128 0l-6-18q-58-20-116 0z" fill="#f4ecdc"/><path d="M-54-450q0-56 54-56t54 56q8 60-10 84h-88q-18-24-10-84z" fill="#3b2a22"/><ellipse cy="-452" rx="36" ry="44" fill="#d79f75"/><path d="M-40-456q6 26 22 26 18-8 36 0 16 0 22-26 14 84-40 118-54-34-40-118z" fill="#3b2a22"/><path d="M-22-466l18 6M22-466l-18 6" stroke="#3b2a22" stroke-width="7" stroke-linecap="round"/><path d="M-12-424q12-6 24 0" stroke="#7a3a2a" stroke-width="5" fill="none"/><path d="M-46-480l-8-54 27 22 27-38 27 38 27-22-8 54q-46-16-92 0z" fill="#e8b84a"/><path d="M-46-480q46-16 92 0v12q-46-16-92 0z" fill="#b9802c"/>')
f+='<path d="M0 700h1600v300H0z" fill="#8a2620"/><path d="M0 690h1600v22H0z" fill="#d9a441"/>'+''.join(f'<path d="M{x} 712v288" stroke="#d9a441" stroke-width="12"/>' for x in(0,400,1200,1600))+''.join(f'<path d="M{x} 762h230v150H{x}z" fill="#d6b176"/><path d="M{x+14} 776h202v122h-202z" fill="none" stroke="#b98a4a" stroke-width="5"/>' for x in(85,1285,440,930))+'<path d="M700 740h200v180H700z" fill="#e3b45a"/><path d="M684 744 800 684l116 60z" fill="#f0cb7c"/><path d="M800 772l18 44 46 4-35 30 11 46-40-25-40 25 11-46-35-30 46-4z" fill="#8a2620"/>'
f+='<path d="'+''.join(f'M{x} 930q50 50 100 0' for x in range(0,1600,100))+'" fill="#d9a441"/>'
f+=''.join(g(x,1290+R.randint(-14,14),1.0,persona(ABR[i%9],osc(ABR[i%9]),PEL[(i*5)%6],PIEL[i%4])+'<path d="M-36-438q-6-54 36-54t36 54q0 32-36 36t-36-36z" fill="%s"/>'%PEL[(i*5)%6]) for i,x in enumerate(range(30,1600,128)))
open(O+'/herodes.svg','w').write(esc(1000,'#fff','#fff','#fff',f))
# 4 · El Ángel, al salir el sol
f='<circle cx="1130" cy="600" r="230" fill="#fbe2a6" opacity=".5"/><circle cx="1130" cy="600" r="120" fill="#fff0c4"/>'
f+='<path d="M0 620q220-120 460-60t460-20 680 30v430H0z" fill="#8d8a90"/><path d="M0 720q300-90 620-40t980-30v350H0z" fill="#8b7a58"/>'
# Aledo a lo lejos
f+='<g fill="#a5633f"><path d="M150 640v-120h76v120z"/>'+''.join(f'<path d="M{150+i*17} 522v-14h9v14z"/>' for i in range(5))+'</g>'+''.join(f'<path d="M{x} 700v-{h}h{w}v{h}z" fill="{c}"/><path d="M{x-6} {700-h}l{w/2+6}-18 {w/2+6} 18z" fill="#8a4427"/>' for x,h,w,c in[(60,60,60,'#e6d3ae'),(118,74,52,'#d9a873'),(236,96,54,'#efe0c0'),(288,72,60,'#d9b27c'),(346,56,56,'#ead7b0'),(170,52,62,'#f0e4c8')])
f+='<path d="M0 760q500-70 1600-30v270H0z" fill="#a98a58"/><path d="M560 1000q120-160 330-262h70q-60 110 10 262z" fill="#d2ba8a"/>'
r=random.Random(3)
f+=''.join(f'<ellipse cx="{r.randint(0,1600)}" cy="{r.randint(800,990)}" rx="{r.randint(24,54)}" ry="{r.randint(12,22)}" fill="{r.choice(["#6f7b42","#838a4c","#5b6a3a"])}"/>' for _ in range(34))
est='<path d="M40-470 150-900" stroke="#8a5a30" stroke-width="12" stroke-linecap="round"/>'
f+=g(760,985,.94,caballo(*BL,jin=est+jinete('#8fc0cf',None,None,PIEL[3],corona='cinta',alas=True)))
f+='<g transform="translate(908 60) scale(.9)"><circle cy="80" r="150" fill="#fff0c4" opacity=".28"/><circle cy="80" r="90" fill="#fff0c4" opacity=".4"/><path d="M0-20 17 54 74 20 40 77 110 80 40 91 74 140 17 106 0 180-17 106-74 140-40 91-110 80-40 77-74 20-17 54z" fill="#f0bd4a"/><circle cy="80" r="20" fill="#fff6dc"/></g>'
f+=g(560,985,.98,ayudante())
open(O+'/angel.svg','w').write(esc(1000,'#5d7396','#d9a08a','#f6d79a',f))
def brazo(a,x,y,c,p): return f'<path d="M{a*54}-362Q{a*96}-{330} {x} {y}" stroke="{c}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="{x}" cy="{y}" r="15" fill="{p}"/>'
def espalda(x,y,k,i): return g(x,y,k,persona(ABR[i%9],osc(ABR[i%9]),PEL[(i*5)%6],PIEL[i%4])+'<path d="M-36-438q-6-54 36-54t36 54q0 32-36 36t-36-36z" fill="%s"/>'%PEL[(i*5)%6])
q=random.Random(5)
# 5 · Las migas
f='<path d="M0 0h1600v1000H0z" fill="#e9cfa0"/><path d="M0 700h1600v300H0z" fill="#9b5836"/><path d="'+''.join(f'M0 {y}h1600' for y in(780,870))+''.join(f'M{x} 700v300' for x in range(100,1600,200))+'" stroke="#7d4428" stroke-width="6"/>'
f+='<path d="M120 130h380v330H120z" fill="#fbf3e2"/><path d="M145 155h330v280H145z" fill="#f0a878"/><path d="M145 300h330v135H145z" fill="#f6d79a"/><circle cx="330" cy="370" r="44" fill="#fff0c4"/><path d="M145 390q90-50 180-20t150-10v75H145z" fill="#8a7a6a"/><path d="M190 384v-58h34v60z" fill="#a5633f"/><path d="M310 155v280M145 295h330" stroke="#fbf3e2" stroke-width="12"/>'
f+='<path d="M1130 170h360v16h-360z" fill="#6b4226"/>'+''.join(f'<path d="M{x} 170v-{h}q0-12 {w/2}-12t{w/2} 12v{h}z" fill="{c}"/>' for x,h,w,c in[(1160,70,60,'#b9623c'),(1250,50,80,'#f4ecdc'),(1360,86,54,'#4f7a5a'),(1430,44,46,'#d9a441')])
f+=''.join(f'<g transform="translate({1180+i*62} 186)"><path d="M0 0v46" stroke="#6b4226" stroke-width="5"/><path d="M-18 44q18-14 36 0 10 60-18 104-28-44-18-104z" fill="{"#a63a2a" if i%2 else "#c0492f"}"/></g>' for i in range(5))
f+='<path d="M430 900 520 700M1170 900 1080 700M800 920V720" stroke="#2b2622" stroke-width="18"/>'+''.join(f'<path d="M{x} 900q-{70*k}-70 {6*k}-{150*k}q-4 40 {22*k} 56 {10*k}-16 {8*k}-36 {50*k} 70-{4*k} {130*k}z" fill="{c}"/>' for x,k,c in[(620,1,'#e07a35'),(720,1.3,'#d9602f'),(830,1.1,'#e88b3a'),(940,1.25,'#d9602f'),(700,.7,'#f6c65a'),(810,.7,'#f9d67a'),(920,.7,'#f6c65a')])+'<path d="M560 900h480l30 34H530z" fill="#5b3520"/>'
f+='<path d="M330 610q470 90 940 0-40 150-200 165H530q-160-15-200-165z" fill="#2d2826"/><ellipse cx="800" cy="610" rx="470" ry="104" fill="#46403c"/><ellipse cx="800" cy="612" rx="432" ry="84" fill="#d9a441"/><path d="M1250 590l300-60 14 40-300 70z" fill="#2d2826"/>'
for _ in range(330):
    import math
    a=q.random()*6.28;r_=q.random()**.5;f+=f'<ellipse cx="{800+410*r_*math.cos(a):.0f}" cy="{602+76*r_*math.sin(a)-26*(1-r_):.0f}" rx="{q.randint(9,17)}" ry="{q.randint(7,12)}" fill="{q.choice(["#e8bf6a","#f1d08a","#d99f45","#c98a3a","#f6dda0"])}"/>'
for x,y,c in[(560,600,'#a63a2a'),(700,560,'#6d7a34'),(860,640,'#a63a2a'),(1010,590,'#6d7a34'),(930,556,'#a63a2a'),(640,648,'#6d7a34')]: f+=f'<path d="M{x} {y}q34-24 74 0-34 22-74 0z" fill="{c}"/>'
for x,y in[(780,590),(620,566),(1080,620)]: f+=f'<path d="M{x} {y}q4-26 20-32 16 6 20 32-20 14-40 0z" fill="#fbf3e2"/>'
f+='<path d="M940 590 1230 300" stroke="#b98a4a" stroke-width="26" stroke-linecap="round"/><path d="M884 640q-10-50 56-74l24 22q-16 60-80 52z" fill="#a5763f"/>'+''.join(f'<path d="M{x} 470q-40-60 0-120t0-120" stroke="#fffaf0" stroke-width="20" fill="none" stroke-linecap="round" opacity=".5"/>' for x in(640,790,900))
open(O+'/migas.svg','w').write(esc(1000,'#fff','#fff','#fff',f))
# iglesia de fondo
def iglesia():
    o=''
    for x in(330,1010): o+=f'<path d="M{x} 150h260v750h-260z" fill="#c98a5c"/><path d="M{x+190} 150h70v750h-70z" fill="#b4764a"/><path d="M{x-14} 330h288v16h-288z" fill="#e6cfa4"/><path d="M{x+44} 300v-80q34-44 68 0v80zM{x+148} 300v-80q34-44 68 0v80z" fill="#4a3226"/><path d="M{x-20} 150 {x+130} 50 {x+280} 150z" fill="#a5532f"/><path d="M{x+130} 50V14M{x+116} 28h28" stroke="#2b2622" stroke-width="6"/><path d="M{x+92} 470h76v96h-76z" fill="#4a3226"/>'
    return o+'<path d="M590 380q90-20 130-90 80-60 160 0 40 70 130 90v520H590z" fill="#e3c08e"/><path d="M660 480h40v420h-40zM900 480h40v420h-40z" fill="#c99b68"/><path d="M640 460h320v24H640z" fill="#f0dcb4"/><path d="M764 340q36-40 72 0v84h-72z" fill="#b98a5a"/><path d="M720 900V620q80-90 160 0v280z" fill="#4f3020"/><path d="M800 590v310" stroke="#38211a" stroke-width="6"/>'
# 6 · Las bombas: Herodes, ya sin disfraz
f=iglesia()+'<path d="M0 860h1600v140H0z" fill="#b9a68a"/><path d="M560 850h480v34H560zM520 884h560v40H520z" fill="#d9c8a6"/>'
f+=''.join(gente(x,905,.8,s) for x,s in[(70,301),(180,304),(290,309),(1330,311),(1440,316),(1545,320)])
f+=g(800,895,1.35,persona('#3b4a5c','#2f3b4a','#3b2a22','#d79f75',brazos=False,buf='#e6dcc4',extra=brazo(-1,-30,-250,'#2f3b4a','#d79f75')+'<path d="M-50-300l84-14 12 92-84 14z" fill="#fbf6ea"/><path d="M-36-282l58-10M-34-266l58-10M-32-250l58-10M-29-234l40-7" stroke="#8a8378" stroke-width="4"/>'+brazo(1,150,-440,'#2f3b4a','#d79f75')+'<path d="M-14-424q14 14 28 0-14-8-28 0z" fill="#7a3a2a"/>'))
f+='<g transform="translate(1090 770) scale(1.15)"><path d="M-50 40h100v-60h-100z" fill="#7a4a2c"/><path d="M-60-20h120v14h-120z" fill="#8a5a3a"/><path d="M-46-22l-10-62 30 26 26-44 26 44 30-26-10 62z" fill="#e8b84a"/><path d="M-46-34h92v14h-92z" fill="#b9802c"/><path d="M44-10q40 50 20 90h-50q24-50 6-90z" fill="#a3302a"/></g>'
f+=''.join(espalda(x,1300+R.randint(-14,14),1.02,i+3) for i,x in enumerate(range(30,1600,140)))
open(O+'/bombas.svg','w').write(esc(1000,'#7fb0cc','#c4dbe0','#f0e6cf',f))
# 7 · Oro, incienso y mirra
f='<path d="M0 0h1600v1000H0z" fill="#22304e"/><path d="M250 1000V460Q800-180 1350 460v540z" fill="#2f4168"/><path d="M400 1000V520Q800 20 1200 520v480z" fill="#3b5180"/><circle cx="800" cy="480" r="330" fill="#f6d79a" opacity=".16"/><circle cx="800" cy="480" r="220" fill="#f6d79a" opacity=".25"/><path d="M0 830h1600v170H0z" fill="#7a5138"/><path d="M0 830h1600v14H0z" fill="#976a4a"/>'
f+='<path d="M800 90 822 176 906 200 822 224 800 330 778 224 694 200 778 176z" fill="#fbe2a6"/>'
f+='<path d="M600 700 520 850M1000 700l80 150M560 850l140-160M1040 850 900 690" stroke="#6b4226" stroke-width="26" stroke-linecap="round"/><path d="M540 560h520l-60 150H600z" fill="#8a5a34"/><path d="M556 604h488M572 650h456" stroke="#6b4226" stroke-width="7"/>'
for _ in range(90):
    x=q.randint(530,1050);f+=f'<path d="M{x} {q.randint(545,585)}l{q.randint(-46,46)}-{q.randint(20,60)}" stroke="{q.choice(["#e8c46a","#d9a441","#f1d68e"])}" stroke-width="8" stroke-linecap="round"/>'
f+='<path d="M640 556q60-90 190-76 110 14 130 76-160 34-320 0z" fill="#fbf6ea"/><path d="M700 552q60-60 140-50" stroke="#d6cbb8" stroke-width="6" fill="none"/><circle cx="668" cy="502" r="46" fill="#ebbd98"/><path d="M624 496q4-46 48-42 26 4 34 22-40-8-82 20z" fill="#8a5a3a"/><path d="M650 512q8 6 16 0M680 508q8 6 16 0" stroke="#7a4a35" stroke-width="4" fill="none"/>'
f+='<ellipse cx="300" cy="944" rx="180" ry="20" fill="#3a2418" opacity=".5"/><path d="M150 760h300v180H150z" fill="#a5532f"/><path d="M150 760q150-60 300 0z" fill="#e8b84a"/>'+''.join(f'<circle cx="{170+i*32}" cy="{744-abs(4-i)*-4-18}" r="20" fill="{"#f1d08a" if i%2 else "#e8b84a"}"/>' for i in range(9))+'<path d="M140 756h320v26H140z" fill="#e3b45a"/><path d="M190 782v158M410 782v158" stroke="#e3b45a" stroke-width="18"/><path d="M276 800h48v52h-48z" fill="#e3b45a"/><circle cx="300" cy="824" r="9" fill="#5b3520"/>'
f+='<ellipse cx="800" cy="970" rx="130" ry="16" fill="#3a2418" opacity=".5"/><path d="M700 880q100 34 200 0-10 60-70 70l10 20h-80l10-20q-60-10-70-70z" fill="#d9a441"/><path d="M712 872q88-96 176 0-88 30-176 0z" fill="#e8b84a"/><path d="M770 852h14M800 838h14M826 856h14" stroke="#7a5418" stroke-width="9" stroke-linecap="round"/><path d="M800 816q-40-40 0-80t-6-70" stroke="#fbf6ea" stroke-width="16" fill="none" stroke-linecap="round" opacity=".6"/>'
f+='<ellipse cx="1300" cy="944" rx="140" ry="20" fill="#3a2418" opacity=".5"/><path d="M1250 740h100v40q90 40 70 110-20 50-70 50h-100q-50 0-70-50-20-70 70-110z" fill="#4f8a86"/><path d="M1184 850q116 40 232 0" stroke="#e3b45a" stroke-width="14" fill="none"/><path d="M1236 724h128v26h-128z" fill="#e3b45a"/><path d="M1270 724q30-50 60 0z" fill="#3b6b68"/><circle cx="1300" cy="690" r="13" fill="#e3b45a"/>'
open(O+'/ofrenda.svg','w').write(esc(1000,'#fff','#fff','#fff',f))
# 8 · El aguilando
f=casa(-40,150,420,760,'#efe4cd',v=[(90,120,1),(260,120,1)])+casa(1200,130,440,780,'#d99a5e',v=[(70,130,1),(260,130,1)])+casa(380,290,300,560,'#c9805a',v=[(60,90,1),(180,90,1)])+casa(920,290,280,560,'#e3bd74',v=[(50,90,1),(170,90,1)])
f+='<path d="M0 860 640 790h330l630 70v140H0z" fill="#b9a68a"/>'+''.join(gente(700+i*52,845,.5,i+400) for i in range(5))
f+=g(380,950,1.15,musico(0,'g','#5b3a34','#8a8378',PIEL[0]))+g(620,975,1.35,musico(2,'g','#27406b','#3b2a22',PIEL[1],'#e6dcc4').replace('<g transform="translate(-6 -258)','<ellipse cy="-424" rx="11" ry="9" fill="#6a2a20"/><g transform="translate(-6 -258)',1))
f+='<path d="M720 130h420q40 0 40 40v170q0 40-40 40H830l-90 74 14-74h-34q-40 0-40-40V170q0-40 40-40z" fill="#fffaf0"/><path d="M730 196h330M730 240h390M730 284h300M730 328h360" stroke="#a5532f" stroke-width="13" stroke-linecap="round"/>'
f+=g(1040,975,1.3,persona('#a63a2a','#842d21','#5a3d28',PIEL[3],'#3a4350',brazos=False,buf='#f0dfbf',extra=brazo(1,40,-240,'#842d21',PIEL[3])+brazo(-1,-150,-286,'#842d21',PIEL[3])+'<circle cx="-158" cy="-310" r="19" fill="#e8b84a"/><circle cx="-158" cy="-310" r="12" fill="#f6d98a"/><path d="M-14-424q14 14 28 0z" fill="#fff"/>'))+gente(1240,960,1.12,412)+gente(1390,975,1.2,415)+gente(1540,960,1.15,418)
f+='<g transform="translate(850 900)"><path d="M-70-20h140l-14 60h-112z" fill="#6b4226"/><ellipse cy="-20" rx="70" ry="16" fill="#3a2418"/><circle cx="-20" cy="-26" r="15" fill="#e8b84a"/><circle cx="14" cy="-30" r="15" fill="#f1d08a"/><circle cx="36" cy="-22" r="13" fill="#d9a441"/></g>'
open(O+'/aguilando.svg','w').write(esc(1000,'#8fb8cc','#d2dfd9','#f0dfbf',f))
# 9 · El Baile de Pujas
def rey_pie(k): return '<path d="M-60-376q60-30 120 0 44 130 56 340h-232q12-210 56-340z" fill="%s"/>'%k['capa2']+persona(k['tunica'],osc('#c9b48b'),'#2e221c',k['piel'],largo=1)+f'<path d="M-62-380q-40 120-46 344h44q-2-200 50-350zM62-380q40 120 46 344h-44q2-200-50-350z" fill="{k["capa"]}"/>'+(f'<path d="M-36-452q6 26 20 26 16-8 32 0 14 0 20-26 12 74-36 108-48-34-36-108z" fill="{k["barba"]}"/>' if k.get('barba') else '')+('<path d="M-42-466l-8-52 26 22 24-38 24 38 26-22-8 52q-42-14-84 0z" fill="#e8b84a"/>' if not k.get('corona') else '<path d="M-48-456q-6-56 48-58 54 2 48 58-48-20-96 0z" fill="#f6efdf"/><path d="M0-508q-22-50 6-80 28 34 4 80z" fill="#fffaf0"/>')
def bailaora(c,p,pe,a): return sombra(80)+f'<path d="M-24-100l-6 88h26l8-88zM24-100l6 88H4l-8-88z" fill="{p}"/><path d="M-36-14h34v14h-40zM36-14H2v14h40z" fill="#231d1a"/><path d="M-36-250h72q70 90 92 190-128 44-256 0 22-100 92-190z" fill="{c}"/><path d="M-118-88q118 40 236 0l8 26q-126 44-252 0z" fill="{osc(c)}"/><path d="M-16-420h32v40h-32z" fill="{p}"/><path d="M-46-376q46-26 92 0l-8 134h-76z" fill="#f6efe0"/><path d="M-46-376 0-290 46-376l-14-10L0-330l-32-56z" fill="{osc(c)}"/>'+brazo(-1,-104,-500,'#f6efe0',p)+brazo(1,104,-500,'#f6efe0',p)+f'<ellipse cy="-444" rx="32" ry="39" fill="{p}"/><path d="M-36-438q-6-52 36-52t36 52q-12-26-36-28t-36 28z" fill="{pe}"/><circle cx="{a*20}" cy="-492" r="19" fill="{pe}"/><path d="M-12-424q12 12 24 0z" fill="#8a2f28"/>'
def bailaor(c,p,pe): return persona(c,osc(c),pe,p,brazos=False,extra=brazo(-1,-104,-500,osc(c),p)+brazo(1,104,-500,osc(c),p)+'<path d="M-52-186h104v26h-104z" fill="#a63a2a"/><path d="M-12-424q12 12 24 0z" fill="#fff"/>')
f=casa(-40,170,460,700,'#7a5148',v=[(80,120,1),(290,120,1)])+casa(1180,150,460,720,'#8a5a44',v=[(80,130,1),(290,130,1)])+casa(420,320,760,520,'#6d4a48',v=[(70,70,0),(330,70,0),(590,70,0)])
f=f.replace('fill="#4a3a30"','fill="#f3bf62"')+'<path d="M0 820h1600v180H0z" fill="#80604e"/><ellipse cx="800" cy="930" rx="760" ry="90" fill="#a07a5c"/>'
f+='<path d="M0 90q400 190 800 60t800-60" stroke="#2b2030" stroke-width="5" fill="none"/>'+''.join(f'<g transform="translate({x} {y})"><circle cy="16" r="40" fill="#ffd98a" opacity=".22"/><circle cy="16" r="15" fill="#ffe7a8"/></g>' for x,y in[(110,132),(240,168),(370,186),(500,190),(630,179),(760,158),(890,138),(1020,130),(1150,128),(1280,124),(1410,114),(1530,100)])
f+='<path d="M500 760h600v70H500z" fill="#5b3a34"/><path d="M490 748h620v18H490z" fill="#d9a441"/>'
f+=''.join(g(x,765,.98,rey_pie(k)) for x,k in((620,REY1),(800,REY2),(980,REY3)))
f+=g(130,900,1.05,musico(0,'g','#3a4454','#8a8378',PIEL[0]))+g(290,890,1.0,musico(1,'g','#5b3a34','#3b2a22',PIEL[2]))+g(1330,890,1.0,musico(2,'p','#4a4f3a','#5a3d28',PIEL[3]))+g(1480,900,1.05,musico(0,'g','#3a3432','#cfc8bb',PIEL[1]))
f+=g(470,975,1.12,bailaora('#c0492f',PIEL[3],'#3b2a22',1))+g(700,980,1.15,bailaor('#2f4a44',PIEL[1],'#2e221c'))+g(920,980,1.12,bailaora('#e0a53c',PIEL[0],'#5a3d28',-1))+g(1140,975,1.15,bailaor('#33476b',PIEL[2],'#2e221c'))
open(O+'/baile.svg','w').write(esc(1000,'#3b3560','#a8566a','#ee9f6a',f))
