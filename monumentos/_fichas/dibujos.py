"""Dibujos explicativos (van dentro de la página) y escenas de portada (se pasan a JPG con escenas.js)."""
import random, math
def T(x, y, t, a="middle", c="#24301f", s=16): return f'<text x="{x}" y="{y}" text-anchor="{a}" fill="{c}" font-size="{s}">{t}</text>'
def svg(alto, etiqueta, cuerpo):
    return (f'<svg viewBox="0 0 420 {alto}" role="img" aria-label="{etiqueta}"><g font-family="Figtree,sans-serif" font-weight="700">{cuerpo}</g></svg>'
            '<p class="menuda">Dibujo orientativo, sin medidas exactas.</p>')
def ladr(x, y, w, h, c="#9c4a2a"):
    s = ''
    for i, yy in enumerate(range(int(y), int(y+h), 14)):
        s += f'M{x} {yy}h{w}'
        for xx in range(int(x)+(8 if i % 2 else 20), int(x+w), 26): s += f'M{xx} {yy}v{min(14,int(y+h)-yy)}'
    return f'<path d="{s}" stroke="{c}" stroke-width="1.5" fill="none" opacity=".6"/>'

picota = svg(400, "La Picota cortada por la mitad: un tronco de madera por dentro y ladrillo por fuera",
 '<path d="M0 340h420v60H0z" fill="#c9b48b"/><path d="M0 340h420v7H0z" fill="#8a7a4c"/>'
 '<path d="M140 340V80q0-14 14-14h112q14 0 14 14v260z" fill="#b4643f"/>'+ladr(140,80,140,260)+
 '<path d="M184 390V66h52v324q-26 8-52 0z" fill="#7d5a34"/><path d="M196 70v316M210 70v320M224 70v316" stroke="#5b3f22" stroke-width="2"/>'
 '<path d="M140 128h-26m0-6v12M280 128h26m0-6v12" stroke="#24301f" stroke-width="6" stroke-linecap="round"/><circle cx="106" cy="142" r="11" fill="none" stroke="#24301f" stroke-width="4"/>'
 +T(210,40,"Tronco de madera")+'<path d="M210 46v24" stroke="#24301f" stroke-width="2"/>'+T(410,232,"Ladrillo","end")+'<path d="M342 227h-66" stroke="#24301f" stroke-width="2"/>'+T(10,104,"Hierros","start")+'<path d="M66 108l28 24" stroke="#24301f" stroke-width="2"/>'+T(210,376,"Clavado en el suelo",c="#fff",s=14).replace('x="210"','x="318"').replace('#fff','#24301f'))

tapial = svg(400, "Cómo se hace un muro de tapial: un cajón de tablas donde se aprieta la tierra",
 '<path d="M0 350h420v50H0z" fill="#c9b48b"/>'
 '<path d="M70 350V250h280v100z" fill="#b4643f"/><path d="M70 250V170h280v80z" fill="#c27a50"/><path d="M70 250h280M70 300h280" stroke="#8d4527" stroke-width="3"/>'
 '<g fill="#3d2418"><circle cx="110" cy="250" r="7"/><circle cx="180" cy="250" r="7"/><circle cx="250" cy="250" r="7"/><circle cx="320" cy="250" r="7"/><circle cx="110" cy="300" r="6"/><circle cx="180" cy="300" r="6"/><circle cx="250" cy="300" r="6"/><circle cx="320" cy="300" r="6"/></g>'
 '<g fill="#d9b777" stroke="#8a6a35" stroke-width="2"><path d="M56 160h14v92H56zM350 160h14v92h-14z"/><path d="M90 160h12v92H90zM318 160h12v92h-12z"/></g>'
 '<path d="M70 170q70-14 140 0t140 0v14H70z" fill="#8d4527"/>'
 '<path d="M206 60h9v96h-9zM194 150h33v22h-33z" fill="#7d5a34"/><circle cx="180" cy="52" r="13" fill="#194631"/><path d="M168 68h26l16 26-8 6-10-14v44h-24z" fill="#194631"/><path d="M168 130h24v40h-9v-28h-5v28h-10z" fill="#10301f"/>'
 +T(290,80,"Se aprieta a golpes")+T(210,214,"Tierra y cal",c="#fff")+T(210,280,"Tanda de ayer",c="#fff",s=15)+T(210,382,"Los agujeros eran de los maderos",s=15))

fuente = svg(330, "Reparto del agua: un caño al abrevadero y otro al lavadero, y de ahí a la balsa",
 '<path d="M0 0h420v330H0z" fill="#e4d9bd"/><path d="M0 0h420v66q-60 18-120 4T180 78 60 70 0 84z" fill="#a98f5d"/>'
 '<path d="M150 80h120v90H150z" fill="#b4643f"/>'+ladr(150,80,120,90)+
 '<path d="M172 128v16h-40v26M248 128v16h40v26" fill="none" stroke="#5f9aa8" stroke-width="9" stroke-linecap="round"/><circle cx="172" cy="124" r="8" fill="#24301f"/><circle cx="248" cy="124" r="8" fill="#24301f"/>'
 '<path d="M50 172h120v34H50zM250 172h120v34H250z" fill="#8a7a5c"/><path d="M58 178h104v12H58zM258 178h104v12H258z" fill="#a9cbd1"/>'
 '<path d="M310 206v40" stroke="#5f9aa8" stroke-width="9"/><path d="M214 246h186v44H214z" fill="#5f9aa8"/><path d="M226 262q12-7 24 0t24 0 24 0 24 0 24 0 24 0" fill="none" stroke="#a9cbd1" stroke-width="3"/>'
 +T(210,34,"El agua brota de la ladera",c="#24301f")+T(110,228,"Abrevadero")+T(388,164,"Lavadero","end").replace('y="164"','y="160"')+T(307,312,"Balsa para regar"))

conduccion = svg(300, "El agua baja de la sierra, pasa por encima de un arco y llega al pueblo",
 '<path d="M0 0h420v300H0z" fill="#dbe5dd"/><path d="M0 60 60 24l44 40 60 40 256 70v126H0z" fill="#7f8f63"/><path d="M0 120l150 30 270 60v90H0z" fill="#c9b48b"/>'
 '<path d="M178 236v-76h84v76h-18v-24q0-24-24-24t-24 24v24z" fill="#b4643f"/>'
 '<path d="M66 88 178 156h84l98 32" fill="none" stroke="#5f9aa8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="66" cy="88" r="9" fill="#5f9aa8"/>'
 '<path d="M196 300q10-34 14-64h20q4 30 14 64z" fill="#e8dcc0"/>'
 '<g fill="#f8f5ec" stroke="#9c4a2a" stroke-width="2"><path d="M340 230v-36h26v36zM366 230v-50h22v50zM388 230v-28h22v28z"/></g><path d="M338 194h30l-15-12zM364 180h26l-13-12zM386 202h26l-13-10z" fill="#9c4a2a"/>'
 +T(84,78,"Olla Bermeja","start",s=15)+T(220,138,"El arco")+T(376,254,"Aledo")+T(220,286,"Paso",s=14))

pozo = svg(470, "Corte de la ladera: castillo arriba, escalones hasta la Torreta, escalera de caracol y galería con agua",
 '<path d="M0 0h420v470H0z" fill="#dbe5dd"/><path d="M0 92h150l60 50 60 78 80 26 70 14v210H0z" fill="#b99a66"/><path d="M0 92h150l60 50 60 78 80 26 70 14" fill="none" stroke="#7a6a3e" stroke-width="6"/>'
 '<path d="M40 92V26h62v66z" fill="#b4643f"/><path d="M40 28V16h10v12zM57 28V16h10v12zM75 28V16h10v12zM92 28V16h10v12z" fill="#b4643f"/>'
 '<path d="M150 92h16v14h16v14h16v14h14v16h16v18h14v18h14v18h14" fill="none" stroke="#fff" stroke-width="5"/>'
 '<path d="M274 232v-72h62v84z" fill="#9c4a2a"/><path d="M276 184h58M277 208h58" stroke="#7a351d" stroke-width="2"/><path d="M296 236v-28q9-12 18 0v32z" fill="#3d2418"/>'
 '<path d="M282 236h46v168h-46z" fill="#f8e8c6"/>'+''.join(f'<path d="M326 {y}q-21 12-42 16" stroke="#d3a27f" stroke-width="6" fill="none"/><path d="M284 {y+16}q21 14 42 16" stroke="#9c4a2a" stroke-width="8" fill="none"/>' for y in range(244,372,32))+'<path d="M305 238v132" stroke="#7a351d" stroke-width="5"/>'
 '<path d="M90 372h238v44H90q-12-22 0-44z" fill="#f8e8c6"/><path d="M84 398h244v18H90q-6-9-6-18z" fill="#5f9aa8"/><path d="M110 340v26M150 344v22M190 340v26M230 346v20" stroke="#5f9aa8" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>'
 +T(114,56,"Castillo","start")+T(226,132,"Escalones","start",s=15)+T(346,206,"Torreta","start")+T(272,300,"Escalera","end",s=15)+T(272,318,"de caracol","end",s=15)+T(200,444,"Galería con agua"))

molino = svg(400, "Molino de cubo: el agua llega por la canal, llena el cubo, sale con fuerza y mueve la rueda y la piedra",
 '<path d="M0 0h420v400H0z" fill="#e4d9bd"/><path d="M0 74h110v220h310v106H0z" fill="#b99a66"/>'
 '<path d="M0 62h118v14H0z" fill="#8a7a5c"/><path d="M0 54h122v12H0z" fill="#5f9aa8"/>'
 '<path d="M96 66h92l-14 262H112z" fill="#8a7a5c"/><path d="M112 66h60l-20 246h-22z" fill="#5f9aa8"/><path d="M130 296h84v16h-84z" fill="#5f9aa8"/>'
 '<path d="M212 152h190v142H212z" fill="#f8f5ec"/><path d="M200 156l107-54 107 54z" fill="#9c4a2a"/><path d="M212 294h190v66H212z" fill="#6f5c3a"/>'
 '<path d="M214 300l44 8-44 4z" fill="#a9cbd1"/><path d="M258 316h84" stroke="#d9b777" stroke-width="12" stroke-linecap="round"/><path d="M266 304v24M284 304v24M316 304v24M334 304v24" stroke="#d9b777" stroke-width="5"/><path d="M296 222h8v94h-8z" fill="#3d2418"/>'
 '<path d="M250 238h100v18H250z" fill="#8a7a5c"/><path d="M250 260h100v18H250z" fill="#6d6048"/><path d="M276 188h48l-16 32h-16z" fill="#d9b777"/>'
 '<path d="M212 346h208v14H212z" fill="#5f9aa8"/>'
 +T(10,42,"Canal","start")+T(142,190,"Cubo",c="#fff")+T(330,206,"Grano","start",s=15)+T(300,252,"Piedra que gira",c="#fff",s=12)+T(300,274,"Piedra quieta",c="#fff",s=12)+T(352,322,"Rueda","start",c="#fff",s=15)+T(300,386,"Salida del agua"))

horno = svg(390, "Horno moruno cortado por la mitad: leña abajo, suelo con agujeros y vasijas arriba",
 '<path d="M0 0h420v390H0z" fill="#e4d9bd"/><path d="M0 300h420v90H0z" fill="#b99a66"/>'
 '<path d="M80 344V120q0-46 60-46h140q60 0 60 46v224z" fill="#b4643f"/>'+ladr(80,120,260,180)+
 '<path d="M112 222V112h196v110z" fill="#f8e8c6"/><path d="M112 222h196v20H112z" fill="#8d4527"/><g fill="#f0a53a"><path d="M132 222h12v20h-12zM170 222h12v20h-12zM208 222h12v20h-12zM246 222h12v20h-12zM280 222h12v20h-12z"/></g>'
 '<path d="M112 344v-76q0-26 98-26t98 26v76z" fill="#4a2416"/><path d="M150 334q-8-34 14-52 2 18 14 24 2-26 24-42 0 24 16 34 8-12 6-26 26 24 14 62z" fill="#e8742c"/><path d="M176 334q-2-20 10-30 6 12 16 14 4-10 4-18 14 16 8 34z" fill="#f8d061"/><path d="M140 334h110v8H140z" fill="#7d5a34"/>'
 '<g fill="#c9683f" stroke="#8d4527" stroke-width="2"><path id="ti" d="M128 220q-18-34 4-60l-2-10h26l-2 10q22 26 4 60z"/><use href="#ti" x="58"/><use href="#ti" x="116"/><path d="M150 148q-10-14 2-24h18q12 10 2 24zM208 148q-10-14 2-24h18q12 10 2 24z"/></g>'
 '<path d="M180 72q-14-22 4-36t0-34M226 72q14-20-2-34" fill="none" stroke="#8a7a5c" stroke-width="6" stroke-linecap="round" opacity=".6"/>'
 +T(410,170,"Vasijas","end",s=15)+T(410,236,"Suelo con","end",s=15).replace('410','412')+T(412,254,"agujeros","end",s=15)+T(410,320,"Leña","end",s=15)+'<path d="M352 165h-46M340 232h-36" stroke="#24301f" stroke-width="2" opacity="0"/>')

fosiles = svg(330, "Pared de greda en capas, con conchas y un erizo fósil",
 '<path d="M0 0h420v330H0z" fill="#d8c08e"/><path d="M0 0h420v70q-70 18-140 4T140 84 0 70z" fill="#efe3c4"/><path d="M0 70q70 26 140 14t140-10 140-4v76q-80 20-170 6T0 160z" fill="#cbaa6c"/><path d="M0 230q100-20 200 0t220-6v106H0z" fill="#b48d52"/>'
 '<g fill="none" stroke="#fff8e6" stroke-width="4" stroke-linecap="round"><path d="M90 200q-34-10-30-44 36-16 66 6-2 32-36 38zM90 198l-22-42M90 198l-4-48M90 198l20-42"/><path d="M310 300q-30-8-28-38 32-14 58 6-2 26-30 32zM310 298l-18-36M310 298l-2-40M310 298l18-32"/><circle cx="246" cy="190" r="34"/><path d="M246 190v-30M246 190l28-10M246 190l18 26M246 190l-18 26M246 190l-28-10"/></g>'
 +T(210,44,"Lo más nuevo, arriba")+T(140,226,"Concha","end").replace('x="140"','x="120"')+T(246,248,"Erizo de mar")+T(24,308,"Lo más antiguo, abajo","start"))

estrecho = svg(400, "Corte del cañón: dos paredes de roca de diez a quince metros y una persona en el fondo",
 '<path d="M0 0h420v400H0z" fill="#dbe5dd"/>'
 '<path d="M0 52h150q26 40 6 90t16 100-22 110H0z" fill="#b4643f"/><path d="M420 40H250q-14 50 8 96t-20 96 20 120h162z" fill="#9c4a2a"/>'
 '<path d="M0 110q80-14 150 6M0 170q90-10 160 8M0 232q80 12 172 0M0 292q90-12 160 6M256 100q80-10 164 6M250 164q90 12 170 0M238 226q90-14 182 6M250 290q80 10 170-4" fill="none" stroke="#7a351d" stroke-width="3" opacity=".6"/>'
 '<path d="M0 350h420v50H0z" fill="#d8c08e"/><path d="M150 352q50-12 108 0v8H150z" fill="#a9cbd1"/>'
 '<circle cx="205" cy="312" r="6" fill="#194631"/><path d="M198 320h14v20h-3v14h-8v-14h-3z" fill="#194631"/>'
 '<path d="M208 56v244M200 66l8-10 8 10M200 290l8 10 8-10" fill="none" stroke="#24301f" stroke-width="2.5"/>'
 +'<rect x="150" y="160" width="116" height="30" rx="15" fill="#f8f5ec"/>'+T(208,181,"10 a 15 m")+T(210,386,"Fondo de la rambla"))

travertino = svg(360, "El agua cargada de cal cae y va formando capas de piedra que dejan un hueco detrás",
 '<path d="M0 0h420v360H0z" fill="#dbe5dd"/><path d="M0 60h190v240H0z" fill="#8a7a5c"/><path d="M0 48h200v16H0z" fill="#5f9aa8"/>'
 '<path d="M190 60q80 0 96 60t30 180h-60q0-120-66-150z" fill="#d9b777"/><path d="M190 88q58 6 74 56t24 156M190 116q44 8 56 52t22 132" fill="none" stroke="#a98548" stroke-width="4"/>'
 '<path d="M190 150q66 30 66 150h-66z" fill="#3d2f22"/><path d="M200 52q92 0 110 68t32 180" fill="none" stroke="#5f9aa8" stroke-width="8" stroke-linecap="round"/>'
 '<g stroke="#4d7a3f" stroke-width="4" stroke-linecap="round"><path d="M286 118l12-10M296 150l14-8M304 190l14-6M310 232l14-6"/></g><path d="M0 300h420v60H0z" fill="#b99a66"/><path d="M316 300h104v10H316z" fill="#5f9aa8"/>'
 +T(12,34,"Agua con cal","start")+T(404,108,"Musgo","end")+T(410,216,"Capas","end")+'<path d="M352 211H262" stroke="#24301f" stroke-width="2"/>'+T(222,268,"Hueco",c="#fff",s=14)+T(90,190,"Roca de antes",c="#fff"))

senales = svg(300, "Aviso con fuego: de Aledo a la torre de Chichar y de allí a Lorca",
 '<path d="M0 0h420v300H0z" fill="#10301f"/><g fill="#f8f5ec"><circle cx="60" cy="40" r="2"/><circle cx="130" cy="70" r="1.5"/><circle cx="250" cy="30" r="2"/><circle cx="330" cy="60" r="1.5"/><circle cx="390" cy="26" r="2"/></g>'
 '<path d="M0 196l60-26 60 40 90-92 100 90 60-26 50 22v96H0z" fill="#194631"/><path d="M0 240q200-30 420 0v60H0z" fill="#0b2216"/>'
 '<g fill="#b4643f"><path d="M46 178v-34h28v34zM200 128V96h20v32zM346 192v-34h28v34z"/></g>'
 '<g id="f"><path d="M210 94q-14-14 0-34 14 20 0 34z" fill="#f8b84a"/></g><path d="M60 142q-12-12 0-30 12 18 0 30zM360 156q-12-12 0-30 12 18 0 30z" fill="#f8b84a"/>'
 '<path d="M78 120q60-50 116-46M226 74q70 0 122 58" fill="none" stroke="#d9b777" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'
 +T(60,206,"Aledo",c="#fff")+T(210,156,"Chichar",c="#fff")+T(360,220,"Lorca",c="#fff")+T(210,280,"Quien ve el fuego enciende el suyo",c="#f8f5ec",s=15))

donante = svg(360, "Un grupo de personas con los brazos levantados sostiene una gota",
 '<path d="M0 0h420v360H0z" fill="#e4d9bd"/><path d="M0 312h420v48H0z" fill="#c9b48b"/><path d="M96 296h228v26H96z" fill="#8a7a5c"/>'
 '<path d="M210 28q52 66 0 92-52-26 0-92z" fill="#9c2f22"/><path d="M196 88q-4 14 8 20" stroke="#f0b8a8" stroke-width="4" fill="none" stroke-linecap="round"/>'
 +''.join(f'<g fill="{c}"><circle cx="{x}" cy="{y}" r="14"/><path d="M{x-17} {y+20}q17-8 34 0l8 {296-y-20}h-50z"/><path d="M{x-12} {y+28}L{a} {b}M{x+12} {y+28}L{e} {f}" stroke="{c}" stroke-width="10" stroke-linecap="round"/></g>' for x,y,a,b,e,f,c in ((142,178,172,112,190,122,"#6b4a2c"),(278,178,230,122,248,112,"#6b4a2c"),(186,190,190,126,206,130,"#8a6238"),(234,190,214,130,230,126,"#8a6238")))
 +T(210,344,"Entre todos la sostienen"))

PIE = dict(donante="Dibujo hecho a partir de la descripción del Ayuntamiento, no de la escultura.", picota="Así se cuenta que está hecha.", tapial="Tapial: tierra con cal, tanda sobre tanda.", fuente="Cada caño tenía su trabajo.", estrecho="Tú, abajo del todo.", pozo="El camino secreto del agua.", travertino="El agua hace piedra.", senales="Un aviso de monte en monte.", conduccion="", molino="", horno="", fosiles="")

# ---------- escenas de portada, 1600×1000 ----------
def monte(y, amp, sem, c, n=16, paso=0.5):
    r = random.Random(sem); p = [(i*1600/n, y+r.uniform(-amp, amp)) for i in range(n+1)]
    d = f'M0 1000V{p[0][1]:.0f}'
    for (a, b), (e, f) in zip(p, p[1:]): d += f'C{a+60:.0f} {b:.0f} {e-60:.0f} {f:.0f} {e:.0f} {f:.0f}'
    return f'<path d="{d}V1000z" fill="{c}"/>'
def matas(sem, y0, y1, n, cs, k=1):
    r = random.Random(sem); s = ''
    for y in sorted(r.uniform(y0, y1) for _ in range(n)):
        x = r.uniform(0, 1600); t = (6+26*(y-y0)/(y1-y0+1))*k; c = r.choice(cs)
        s += f'<g fill="{c}"><ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{t*1.5:.0f}" ry="{t*.7:.0f}"/><ellipse cx="{x-t*.6:.0f}" cy="{y-t*.4:.0f}" rx="{t*.8:.0f}" ry="{t*.6:.0f}"/></g>'
    return s
def estrellas(sem):
    r = random.Random(sem); return '<g fill="#fff">'+''.join(f'<circle cx="{r.uniform(0,1600):.0f}" cy="{r.uniform(0,480):.0f}" r="{r.uniform(.8,2.6):.1f}" opacity="{r.uniform(.3,.9):.1f}"/>' for _ in range(130))+'</g>'
def bloques(x, y, w, h, sem, cs=("#a8643f","#b4704a","#9b5836","#bd7d55"), f=30):
    r = random.Random(sem); s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#7e452a"/>'; yy = y
    while yy < y+h:
        al = min(r.uniform(f*.7, f), y+h-yy); xx = x
        while xx < x+w:
            an = min(r.uniform(f*1.1, f*2.2), x+w-xx); s += f'<rect x="{xx:.0f}" y="{yy:.0f}" width="{max(an-3,1):.0f}" height="{max(al-3,1):.0f}" rx="4" fill="{r.choice(cs)}"/>'; xx += an
        yy += al
    return s
def cielo(a, b, c): return f'<linearGradient id="ci" x2="0" y2="1"><stop stop-color="{a}"/><stop offset=".5" stop-color="{b}"/><stop offset=".8" stop-color="{c}"/></linearGradient><rect width="1600" height="1000" fill="url(#ci)"/>'
def esc(c): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">{c}</svg>'
def torre(x, y, w, h, c="#8f4f30"):
    n = 6; a = w/(2*n-1); s = f'<path d="M{x} {y}h{w}l{w*.03:.0f} {h}h-{w*1.06:.0f}z" fill="{c}"/>'
    s += ''.join(f'<path d="M{x+i*2*a:.1f} {y+2}v-{a*1.2:.1f}l{a/2:.1f}-{a*.6:.1f} {a/2:.1f} {a*.6:.1f}v{a*1.2:.1f}z" fill="{c}"/>' for i in range(n))
    s += f'<path d="'+''.join(f'M{x} {y+h*k/8:.0f}h{w}' for k in range(1, 8))+'" stroke="#000" opacity=".16" stroke-width="2"/>'
    return s+f'<path d="M{x+w*.45:.0f} {y+h*.3:.0f}h{w*.1:.0f}v{h*.1:.0f}h-{w*.1:.0f}z" fill="#26140c"/>'
def tinaja(x, y, k, c="#b9623c"):
    return (f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="2" rx="52" ry="9" opacity=".3"/><path d="M-26 0Q-74-70-28-138l-5-14h66l-5 14Q74-70 26 0z" fill="{c}"/><path d="M10 0Q52-70 14-138h14Q74-70 26 0z" opacity=".22"/><path d="M-36-152h72v-10h-72z" fill="#d98a5e"/><path d="M-46-96q46 14 92 0" stroke="#7a351d" stroke-width="4" fill="none" opacity=".6"/></g>')
def almendro(x, y, k, flor=True):
    r = random.Random(x); s = f'<g transform="translate({x} {y}) scale({k})"><path d="M-12 0Q-4-70-34-130l12-4Q0-96 4-80 14-120 50-150l10 8Q16-104 14 0z" fill="#4a3324"/>'
    for _ in range(90):
        a = r.uniform(0, 6.28); d = r.uniform(0, 1)**.6; s += f'<circle cx="{8+d*110*math.cos(a):.0f}" cy="{-190+d*74*math.sin(a):.0f}" r="{r.uniform(9,20):.0f}" fill="{r.choice(["#f6dfe0","#efc9cd","#fff4f0","#e5b3ba"] if flor else ["#5f7a45","#6f8a50","#4f6a3a"])}" opacity=".92"/>'
    return s+'</g>'

ESCENAS = {
 "canales": esc(cielo("#5b4a63","#d9845a","#f6c56f")+'<circle cx="1180" cy="520" r="70" fill="#ffe7a8"/>'+monte(560,40,3,"#8a5a56")+monte(620,30,8,"#6e4a40")+monte(700,16,5,"#8a5c3a")+matas(4,700,760,40,["#4d5a35","#5c6638"],.7)
   +'<g><path d="M560 860V520q0-110 240-110t240 110v340z" fill="#7e452a"/>'+f'<clipPath id="h"><path d="M560 860V520q0-110 240-110t240 110v340z"/></clipPath><g clip-path="url(#h)">{bloques(560,400,480,460,2,f=26)}<path d="M860 400h200v470H900z" opacity=".25"/></g>'
   +'<radialGradient id="lu"><stop stop-color="#ffd36b" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient><ellipse cx="780" cy="850" rx="420" ry="190" fill="url(#lu)"/>'
   '<path d="M700 862V740q0-76 80-76t80 76v122z" fill="#2a120a"/><path d="M722 862q-14-80 30-126 4 40 26 50 0-56 34-86 2 46 26 72 24 40 0 90z" fill="#f0702a"/><path d="M756 862q-4-44 20-68 10 22 22 24 6-16 6-30 26 34 14 74z" fill="#ffd561"/></g>'
   '<path d="M790 410q-60-70 10-130t-20-150q-20-50 20-100" fill="none" stroke="#fff" stroke-width="46" stroke-linecap="round" opacity=".16"/><path d="M820 410q50-60 0-120t30-150" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".14"/>'
   '<path d="M0 850q800-30 1600 0v150H0z" fill="#6f4427"/>'+tinaja(300,930,1.5)+tinaja(150,960,1.15,"#a65534")+tinaja(445,955,1.0,"#c9744b")+tinaja(1180,930,1.35)+tinaja(1330,960,1.6,"#a65534")+tinaja(1480,935,1.1,"#c9744b")),
 "arco": esc(cielo("#6f9fb3","#c5d6cc","#f4e4bd")+monte(400,60,21,"#7f97a0",10)+monte(500,40,22,"#6d8a78",12)+matas(23,520,640,160,["#4f6b48","#5d7a50","#456041"],.7)+monte(640,20,24,"#a98a58")+matas(25,650,740,70,["#5f7a45","#7b8a4e"],.8)
   +'<path d="M700 1000q60-160 70-260h90q20 100 110 260z" fill="#dcc79a"/>'
   +f'<clipPath id="a"><path d="M430 470h740v380H1040V730q0-170-240-170T560 730v120H430z"/></clipPath><g clip-path="url(#a)">{bloques(430,470,740,390,9,("#c49a6c","#b98b5c","#cfa97c","#a97c50"),34)}</g>'
   +'<path d="M560 850V730q0-170 240-170t240 170v120" fill="none" stroke="#8a5f3a" stroke-width="16"/><path d="M0 440h1600v40H0z" fill="#b08457"/><path d="M0 440h1600v13H0z" fill="#79b3bf"/><path d="M0 440h1600v4H0z" fill="#d6eef0"/>'
   '<path d="M0 480h430v60q-200 60-430 80zM1170 480h430v150q-230-30-430-90z" fill="#a07848"/>'+matas(27,850,980,60,["#5f7a45","#7b8a4e","#8c7a45"],1.4)),
 "agua": esc(cielo("#0b1c2b","#1f3a49","#40555a")+estrellas(5)+'<circle cx="1260" cy="190" r="62" fill="#f8efcf"/><circle cx="1284" cy="176" r="56" fill="#1a3140"/>'+monte(600,30,31,"#1a3038")
   +'<path d="M0 330q200-40 420-20l90 90 90 60 60 130 170 90 60 100 300 60 410 40v220H0z" fill="#3a3226"/><path d="M0 330q200-40 420-20l90 90 90 60 60 130 170 90 60 100 300 60" fill="none" stroke="#6b5c40" stroke-width="7"/>'
   '<path d="M460 350l-40 130 60 120-50 190M600 470l-30 160 80 160M200 330l-30 200 70 200" fill="none" stroke="#241e15" stroke-width="9" opacity=".7"/>'
   +torre(170,90,190,235,"#8a4c2f")+'<path d="M360 270h90v50h-90z" fill="#6f3d26"/>'+torre(880,500,130,260,"#a35c39")
   +'<radialGradient id="lz"><stop stop-color="#ffcf70" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient><circle cx="945" cy="730" r="130" fill="url(#lz)"/><path d="M922 772v-54q23-34 46 0v54z" fill="#ffd98a"/>'
   +matas(33,780,980,80,["#26351f","#1f2c1b","#33402a"],1.3)),
 "molino": esc(cielo("#83aebb","#d5e0cf","#f3e6c4")+monte(420,50,41,"#8ea38f")+monte(520,30,42,"#a99a68")+matas(43,530,640,110,["#5f7a45","#6d8850"],.7)+'<path d="M0 560h560v440H0z" fill="#a98a58"/><path d="M0 700q700-40 1600 40v260H0z" fill="#b79a66"/>'
   +'<path d="M0 372h640v40H0z" fill="#a27b50"/><path d="M0 366h640v14H0z" fill="#79b3bf"/><path d="M60 412h50v300H60zM250 412h50v300h-50zM430 412h50v300h-50z" fill="#94703f"/>'
   +f'<clipPath id="m"><path d="M600 340h200l44 470H556z"/></clipPath><g clip-path="url(#m)">{bloques(550,340,300,480,7,("#b5966a","#a8875a","#c2a67a","#98784c"),36)}<path d="M740 340h70v480h-50z" opacity=".18"/></g>'
   +f'{bloques(840,560,480,260,8,("#d9c8a2","#cfbc92","#e3d4b2","#c7b388"),32)}<path d="M810 566l270-130 270 130z" fill="#a4532f"/><path d="M850 546h460M890 526h380M930 506h300" stroke="#7a351d" stroke-width="4" opacity=".5"/><path d="M1010 820V680q50-54 100 0v140z" fill="#3d2418"/><path d="M1200 640h60v56h-60z" fill="#3d2418"/>'
   '<path d="M880 820h90v-40q-45-34-90 0z" fill="#2a1a10"/><path d="M900 820q-10 70-180 180h300q-20-100-60-180z" fill="#79b3bf"/><path d="M915 830q-10 80-110 170M945 830q10 80-20 170" stroke="#d6eef0" stroke-width="5" fill="none"/>'
   +almendro(1470,820,1.5,False)+matas(47,850,990,70,["#5f7a45","#4d6a3a","#7b8a4e"],1.5)),
 "mauta": esc(cielo("#a8c9c6","#dfe6c9","#f3e6c4")+monte(520,40,51,"#8ea37c")+monte(610,24,52,"#6f8a50")+matas(53,600,780,170,["#4f6b3c","#5f7f45","#7b954f"],1)+'<path d="M560 800q240-60 520 0l120 200H400z" fill="#c9b48b"/><path d="M700 800q90 60 40 120t60 80h120q-60-60-10-110t-90-90z" fill="#79b3bf"/>'
   +'<path fill-rule="evenodd" d="M0 0h1600v1000H0zM330 1000q-70-300 20-520 60-90 120-150 40 70 80-20 50 90 90-20 60 60 110-26 40 110 100 10 60 60 90 10 60 90 130 40 130 90 190 260 40 200-20 416z" fill="#6b4c33"/>'
   '<path fill-rule="evenodd" d="M0 0h1600v1000H0zM240 1000q-90-340 30-600 70-130 170-190 60 70 110-10 60 70 110-20 70 50 120-10 60 70 130 10 60 60 120 30 70 70 130 60 130 110 180 320 40 220-30 410z" fill="#8a6443"/>'
   '<path fill-rule="evenodd" d="M0 0h1600v1000H0zM130 1000Q40 620 180 340 270 180 420 110q80 50 140-10 80 50 140-20 90 50 160 0 80 50 170 20 90 50 170 80 150 130 210 380 40 220-20 440z" fill="#a98255"/>'
   '<g stroke="#d9b777" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"><path d="M60 1000Q-20 600 110 300 200 130 380 50M20 700Q40 420 160 220M1480 1000q90-300-20-560-60-190-200-290M1560 900q30-280-70-520M500 60q60 40 110-10M760 40q60 40 120 0"/></g>'
   '<g fill="#c9a36e"><path d="M452 206l16 120 16-126zM556 196l12 96 14-100zM668 176l16 130 18-124zM806 168l14 104 14-100zM940 196l16 118 16-112zM1070 236l12 90 16-84z"/></g>'),
 "allozos": esc(cielo("#8fb0c0","#e2d9c6","#f6d9a8")+monte(470,40,61,"#9aa5a0")+monte(560,26,62,"#a99a78")+monte(650,14,63,"#b99a66")+matas(64,650,730,60,["#6f7a4a","#8a8a55"],.7)
   +f'<clipPath id="e"><path d="M520 830V500l34-20 40-60 60-34 36-52 60-26 50 14 46 60 74 54 40 70 10 60v264z"/></clipPath><g clip-path="url(#e)">{bloques(500,300,500,540,6,("#e6dcc2","#dccfae","#efe7d2","#cfc09b"),34)}<path d="M860 300h140v540H900z" opacity=".12"/></g>'
   +'<path d="M680 830V640q65-90 130 0v190z" fill="#3a2a1e"/><circle cx="745" cy="480" r="34" fill="#8fa9b2"/><path d="M745 446v68M711 480h68" stroke="#6d5a42" stroke-width="5"/>'
   +f'<clipPath id="f"><path d="M970 830V560l60 20 40-20 70 50 60-10 40 70 70 10 30 60v90z"/></clipPath><g clip-path="url(#f)">{bloques(970,540,380,290,12,("#d9cba8","#cbbb94","#e2d6b8"),32)}</g><path d="M1090 740h56v-70h-56z" fill="#5a4632"/>'
   '<path d="M1010 560l150 60M1060 548l120 90" stroke="#5a3d26" stroke-width="12"/>'
   '<path d="M0 810q800-30 1600 10v180H0z" fill="#a98a58"/><g fill="#cbbb94"><path d="M480 850l40-30 44 10 20 30zM1180 860l50-36 60 20 10 26zM900 850l30-20 40 12 6 18zM600 880l24-16 34 8 4 16z"/></g>'
   +almendro(290,860,1.9)+almendro(1450,850,1.6)+almendro(90,900,1.4)+matas(67,880,990,70,["#8a8a4a","#6f7a3f","#a3964f"],1.1)),
 "chichar": esc(cielo("#0a1624","#1b2f44","#5a4a52")+estrellas(9)+monte(640,30,71,"#1d2b38")+'<radialGradient id="g1"><stop stop-color="#ffb84a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient><circle cx="250" cy="606" r="60" fill="url(#g1)"/><circle cx="250" cy="608" r="7" fill="#ffe3a0"/><circle cx="1440" cy="616" r="50" fill="url(#g1)"/><circle cx="1440" cy="618" r="6" fill="#ffe3a0"/>'
   +'<path d="M0 860q300-40 480-170t250-150q90-20 180 0 160 60 290 200t400 130v130H0z" fill="#241d18"/><path d="M480 690q80-60 250-150 90-20 180 0 160 60 290 200" fill="none" stroke="#5a4530" stroke-width="6"/>'
   +f'{bloques(730,290,190,270,14,("#8a5a3a","#7d4f32","#96653f","#6f452b"),30)}<path d="M850 290h70v270h-50z" opacity=".3"/><path d="M806 560v-70q22-28 44 0v70z" fill="#140b07"/>'
   '<circle cx="825" cy="240" r="260" fill="url(#g1)"/><path d="M730 292h190v-18H730z" fill="#4a2f1e"/><path d="M752 280q-24-90 30-130 2 44 28 54-6-80 34-120 0 60 32 94 40 50 8 102z" fill="#f0702a"/><path d="M790 280q-8-48 20-74 8 24 20 28 8-20 6-38 34 40 16 84z" fill="#ffd561"/>'
   '<path d="M840 90q60-50 10-90" stroke="#fff" stroke-width="30" opacity=".12" fill="none" stroke-linecap="round"/>'+matas(75,780,990,90,["#17150f","#1f1c13","#2a2618"],1.4)),
}
