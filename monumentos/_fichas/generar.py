#!/usr/bin/env python3
"""Hace las fichas de monumentos.
  python3 monumentos/_fichas/generar.py                    → monumentos/<sitio>/index.html
  python3 monumentos/_fichas/generar.py --vista CARPETA    → copia suelta para enseñarla en privado
  python3 monumentos/_fichas/generar.py --escenas CARPETA  → dibujos de portada en SVG (luego escenas.js)
PUBLICADO=False: las páginas llevan noindex y nadie las enlaza. Se cambia solo con el visto bueno de Jesús."""
import sys, re, shutil, html
from pathlib import Path
AQUI = Path(__file__).resolve().parent; sys.path.insert(0, str(AQUI))
import dibujos; from datos import FICHAS, MAPA
PUBLICADO = False
MON = AQUI.parent; IMG = '/monumentos/img/'
TORRE = dict(slug="torre-del-homenaje", nombre="Torre del Homenaje", corto="La Calahorra: lo único del castillo que sigue en pie.", hero="torre-portada.jpg", alt="La Torre del Homenaje al atardecer", grupo="pueblo", pos="50% 40%")
TODAS = [TORRE]+FICHAS; POR = {f["slug"]: f for f in TODAS}
liso = lambda t: re.sub(r'<[^>]+>', '', t)
def tam(n):
    from PIL import Image
    w, h = Image.open(MON/'img'/n).size; return f'width="{w}" height="{h}"'
def img(n, alt, extra='loading="lazy"'): return f'<img src="{IMG}{n}" {tam(n)} alt="{html.escape(alt)}" {extra}>'

def mini(n, alt):
    from PIL import Image
    d = MON/'img'/'mini'; d.mkdir(exist_ok=True)
    if not (d/n).exists():
        m = Image.open(MON/'img'/n).convert('RGB'); m.thumbnail((720, 960)); m.save(d/n, quality=76, optimize=True, progressive=True)
    return img('mini/'+n, alt)

def cabeza(titulo, desc, ruta, foto):
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>{titulo}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
{'' if PUBLICADO else '<meta name="robots" content="noindex">'}
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#194631">
<link rel="canonical" href="https://descubrealedo.es{ruta}">
<meta property="og:title" content="{titulo}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:image" content="https://descubrealedo.es{IMG}{foto}">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/assets/fuentes/fuentes.css">
<link rel="stylesheet" href="/monumentos/ficha.css">
</head>
<body>
<header class="barra"><a href="/"><b>Descubre Aledo</b></a><span><a href="/monumentos/">Monumentos</a><a href="/mapa/">Mapa</a></span></header>
<main>'''

def dl(filas): return '<dl class="datos">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in filas)+'</dl>'

def ficha(f):
    s = f["slug"]; secs = []; nav = []
    def sec(clase, id_, menu, cuerpo, estilo=''):
        if menu: nav.append((id_, menu))
        secs.append(f'<section class="b {clase}"{f" id={chr(34)}{id_}{chr(34)}" if id_ else ""}{estilo}>\n{cuerpo}\n</section>')
    # presentación
    it = f["intro"]; txt = f'<div id="texto"><p class="intro">{it[0]}</p>'+''.join(f'<p>{p}</p>' for p in it[1:])+'<button id="oir" type="button" hidden>Escuchar la historia</button></div>'
    if "svg" in f: lado = f'<figure class="corte">{getattr(dibujos, f["svg"])}<figcaption>{dibujos.PIE[f["svg"]]}</figcaption></figure>'
    elif "fig" in f: lado = f'<figure>{img(f["fig"][0], f["fig"][1])}<figcaption>{f["fig"][2]}</figcaption></figure>'
    else: lado = ''
    cif = '<dl class="cifras" style="margin-top:clamp(36px,5vw,64px)">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in f["cifras"])+'</dl>' if "cifras" in f else ''
    sec('', '', None, (f'<div class="dos">{txt}{lado}</div>' if lado else txt)+cif)
    if "hist" in f:
        t, li = f["hist"]; larga = ' larga' if max(len(a) for a, _ in li) > 7 else ''
        sec('verde', 'historia', 'Historia', f'<h2>{t}</h2><ol class="linea{larga}">'+''.join(f'<li><b>{a}</b><p>{b}</p></li>' for a, b in li)+'</ol>')
    if "extra" in f:
        t, d, li = f["extra"]; its = ''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in li)
        cuerpo = f'<div class="dos"><div class="corte">{getattr(dibujos, d)}</div><ol class="niveles">{its}</ol></div>' if d else f'<ul class="lista">{its}</ul>'
        sec('', 'detalle', f.get("menu", {"la-picota": ""}.get(s, "De cerca")), f'<h2>{t}</h2>{cuerpo}')
    if "mira" in f:
        t, li = f["mira"]; c = 'una' if len(li) == 1 else 'tres'
        sec('' if secs[-1].startswith('<section class="b verde') else 'verde', 'mira', 'Fíjate en esto' if t.startswith('Fíj') else 'El paseo', f'<h2>{t}</h2><div class="mira {c}">'+''.join(f'<figure>{img(a, b)}<figcaption><strong>{c_}</strong>{d_}</figcaption></figure>' for a, b, c_, d_ in li)+'</div>')
    if "mapa" in f:
        a, b, v = f["mapa"]; u = f'/mapa/#vista={v}'
        sec('', 'mapa', 'En el mapa', f'<h2>Desde el aire</h2><figure class="ancha"><a href="{u}">{img(a, b)}</a><figcaption>Mapa 3D de Descubre Aledo. <a href="{u}">Muévete por el mapa</a>. {MAPA}</figcaption></figure>')
    sec('tierra', 'ninos', 'Para peques', '<h2>Busca y encuentra</h2><ul class="juego">'+''.join(f'<li><h3>{a}</h3><details><summary>Ver la respuesta</summary><p>{b}</p></details></li>' for a, b in f["juego"])+'</ul>')
    if "cuento" in f: sec('', '', None, f'<h2>{f["cuento"][0]}</h2><p class="intro" style="max-width:46ch">{f["cuento"][1]}</p>')
    v = f["visita"]; m = (len(v)+1)//2
    sec('', 'visita', 'La visita', f'<h2>Antes de ir</h2><div class="dos">{dl(v[:m])}{dl(v[m:])}</div>', ' style="background:#ebe3cf"')
    sec('', 'cerca', 'Cerca', f'<h2>{"Y ya que estás aquí" if f["grupo"] == "pueblo" else "Otros sitios de Aledo"}</h2><div class="cerca">'+''.join(f'<div><a href="/monumentos/{c}/">{mini(POR[c]["hero"], POR[c]["alt"])}<h3>{POR[c]["nombre"]}</h3></a><p>{POR[c]["corto"]}</p></div>' for c in f["cerca"])
        +'</div><p style="margin-top:32px"><a href="/monumentos/">Todos los monumentos</a> · <a href="/gastronomia/">Dónde comer</a> · <a href="/fiestas/">Próximas fiestas</a></p>')
    sec('verde', 'english', 'English', f'<h2>In short, in English</h2><div class="dos"><p class="intro">{f["en"][0]}</p><p>{f["en"][1]}</p></div>')
    secs[-1] = secs[-1].replace('id="english"', 'id="english" lang="en"')
    usa_mapa = 'mapa-' in f["hero"]
    pie = f'<footer class="b pie" style="padding-block:44px"><h3>De dónde salen los datos</h3><ul>'+''.join(f'<li>{x}</li>' for x in f["fuentes"])+'</ul><p>'+(f.get("nota", "")+' Fotos y dibujos: Descubre Aledo, salvo donde se indica.'+(f' Vista del mapa: {MAPA}' if usa_mapa else '')).strip()+'</p></footer>'
    return (cabeza(f'{f["nombre"]} de Aledo' if 'Aledo' not in f["nombre"] else f["nombre"], f'{f["nombre"]}: {liso(f["sub"])} Historia, qué mirar y cómo llegar.', f'/monumentos/{s}/', f["hero"])
        + f'''
<section class="portada{' con-dibujo' if f["hero"].startswith('dib-') else ''}">
  {img(f["hero"], f["alt"], f'fetchpriority="high" style="object-position:{f["pos"]}"')}
  {f'<p class="heronota">{f["heronota"]}</p>' if "heronota" in f else ''}
  <div><h1>{f["nombre"]}</h1><p>{f["sub"]}</p></div>
</section>
{f'<div class="aviso"><p>{f["aviso"]}</p></div>' if "aviso" in f else ''}
<nav class="saltos" aria-label="En esta página">{''.join(f'<a href="#{a}">{b}</a>' for a, b in nav)}</nav>
'''+'\n'.join(secs)+f'\n</main>\n{pie}\n<script src="/monumentos/ficha.js"></script>\n</body>\n</html>\n')

def indice():
    g = lambda n: '<div class="indice">'+''.join(f'<div><a href="/monumentos/{f["slug"]}/">{mini(f["hero"], f["alt"])}<h3>{f["nombre"]}</h3></a><p>{f["corto"]}</p></div>' for f in TODAS if f["grupo"] == n)+'</div>'
    return cabeza("Monumentos de Aledo", "Los 19 monumentos y rincones de Aledo, cada uno con su historia, qué mirar y cómo llegar.", "/monumentos/", TORRE["hero"])+f'''
<section class="b verde" style="padding-bottom:44px"><h1>Monumentos de Aledo</h1><p style="font-size:20px;margin:16px 0 0">Diecinueve sitios con algo que contar. Unos están en la plaza; otros, al final de una rambla.</p></section>
<section class="b"><h2>En el pueblo</h2>{g("pueblo")}</section>
<section class="b" style="background:#ebe3cf"><h2>En los alrededores</h2>{g("alrededores")}</section>
</main>
<footer class="b pie" style="padding-block:44px"><p>Fotos y dibujos: Descubre Aledo, salvo donde se indica en cada ficha. Vistas del mapa: {MAPA}</p></footer>
</body>
</html>
'''

def paginas():
    yield '', indice(); yield 'torre-del-homenaje', (AQUI/'torre-del-homenaje.html').read_text()
    for f in FICHAS: yield f["slug"], ficha(f)

def main():
    a = sys.argv[1:]
    if a[:1] == ['--escenas']:
        d = Path(a[1]); d.mkdir(parents=True, exist_ok=True)
        for k, v in dibujos.ESCENAS.items(): (d/f'{k}.svg').write_text(v)
        return
    if a[:1] == ['--vista']:
        d = Path(a[1]); d.mkdir(parents=True, exist_ok=True)
        for s, h in paginas():
            h = re.sub(r'/monumentos/([a-z-]+)/(?=["#])', r'\1.html', h).replace('"/monumentos/"', '"index.html"')
            h = h.replace('"/monumentos/', '"').replace('/assets/fuentes/', 'fuentes/').replace('<link rel="icon" href="/favicon.ico">\n', '')
            h = re.sub(r'href="/(?!/)', 'href="https://descubrealedo.es/', h)
            t = re.search(r'<title>(.*?)</title>', h)[1]
            h = h.replace('</title>', f'</title>\n<meta name="claude:search" content="{t}. Página ilustrada en verde y tierra con historia, dibujos, preguntas para niños y datos para la visita. Prueba privada.">', 1)
            (d/(f'{s or "index"}.html')).write_text(h)
        for x in ('ficha.css', 'ficha.js'): shutil.copy(MON/x, d/x)
        shutil.copytree(MON/'img', d/'img', dirs_exist_ok=True)
        shutil.copytree(MON.parent/'assets/fuentes', d/'fuentes', dirs_exist_ok=True); return
    for s, h in paginas():
        d = MON/s; d.mkdir(exist_ok=True); (d/'index.html').write_text(h)
main()
