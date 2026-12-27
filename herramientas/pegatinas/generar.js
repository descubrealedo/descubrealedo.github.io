// Pegatinas de «Déjanos tu reseña» para las tablillas QR/NFC.
// Uso: NODE_PATH=<carpeta con qrcode, jsqr, pngjs, playwright> node generar.js SALIDA.pdf [diámetro en mm] [nombre, nombre…]
// Cada QR abre descubrealedo.es/r/#negocio, que lleva a «Escribir una reseña» en Google.
const fs = require('fs'), path = require('path'), QR = require('qrcode'), jsQR = require('jsqr'), { PNG } = require('pngjs'), { chromium } = require('playwright');
const raiz = path.join(__dirname, '../..');
global.window = {}; require(path.join(raiz, 'negocios.js'));
const [salida, mm = '130', solo] = process.argv.slice(2), D = +mm;
// Las siete primeras ya se fabricaron en diciembre de 2026.
const HECHAS = ['Bar Las Mamis', 'Autoservicio Miguel', 'Panadería Isabel Cánovas', 'Frutería Plaza de la Fuente', 'Origen Taberna', "D'Tapeo Bar", 'Farmacia Martín Rodríguez'];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const lista = window.NEGOCIOS.filter((n) => solo ? solo.split(',').map((x) => x.trim()).includes(n.nombre) : !HECHAS.includes(n.nombre))
  .map((n) => ({ nombre: n.nombre, url: 'https://descubrealedo.es/r/#' + slug(n.nombre), directo: /writereview/.test(window.enlaceResena(n)) }));
const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(raiz, f)).toString('base64');
const fuentes = fs.readFileSync(path.join(raiz, 'assets/fuentes/fuentes.css'), 'utf8').replace(/url\(["']?([^"')]+)["']?\)/g, (_, u) => `url(${b64(path.join('assets/fuentes', path.basename(u.split('?')[0])), 'font/woff2')})`);
const icono = b64('herramientas/pegatinas/logo.png', 'image/png');
const movil = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#38450f"/><rect x="25" y="22" width="30" height="52" rx="6" fill="none" stroke="#fffaf0" stroke-width="4.5"/><path d="M36 67h8M64 38q8 10 0 20M72 31q14 17 0 34" fill="none" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round"/></svg>';
(async () => {
  for (const n of lista) n.qr = await QR.toString(n.url, { type: 'svg', errorCorrectionLevel: 'M', margin: 0, color: { dark: '#1c2408', light: '#ffffff' } });
  const peg = (n) => `<div class="p"><img src="${icono}"><h1>Déjanos tu reseña</h1><div class="dos"><div class="m">${movil}<b>Acerca el móvil</b></div><div class="q"><i>${n.qr}</i><b>o escanea el QR</b></div></div><h2>${n.nombre}</h2><span>descubrealedo.es</span></div>`;
  const cols = Math.floor(190 / (D + 6)) || 1, grande = cols === 1, filas = grande ? Math.floor(290 / (D + 8)) || 1 : Math.floor(262 / (D + 6)) || 1, por = cols * filas, hojas = [];
  for (let i = 0; i < lista.length; i += por) hojas.push(`<section${grande ? ' class="g"' : ''}><header>Imprime al 100 %, sin «Ajustar a la página». Esta línea mide 5 cm: <hr></header><main>${lista.slice(i, i + por).map(peg).join('')}</main></section>`);
  hojas.push(`<section class="t"><h3>Enlaces para grabar el chip NFC</h3><p>El mismo que lleva el QR de cada pegatina. El chip va debajo del círculo verde del móvil.</p><table>${lista.map((n) => `<tr><td>${n.nombre}${n.directo ? '' : '<br><small>No la entregues aún: falta su enlace de Google.</small>'}</td><td>${n.url}</td></tr>`).join('')}</table></section>`);
  const u = D / 80;
  const html = `<!doctype html><meta charset="utf-8"><style>${fuentes}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}body{font-family:Figtree,sans-serif;color:#26301a;-webkit-print-color-adjust:exact}
section{width:210mm;height:296.5mm;padding:9mm 10mm;break-after:page;overflow:hidden}header{font-size:3.2mm;display:flex;align-items:center;gap:2mm;height:7mm}hr{width:50mm;border:0;border-top:.4mm solid #000}
main{display:grid;grid-template-columns:repeat(${cols},${D}mm);gap:6mm;justify-content:center;padding-top:3mm}
.p{width:${D}mm;height:${D}mm;border-radius:50%;background:#fffaf0;border:${.9 * u}mm solid #38450f;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:${4.2 * u}mm}
.p>img{height:${11 * u}mm}.p h1{font:600 ${6.2 * u}mm/1 Literata,serif;letter-spacing:-.02em;margin:${1.2 * u}mm 0 ${2.8 * u}mm}
.dos{display:flex;gap:${5 * u}mm}.dos b{display:block;font-size:${3.3 * u}mm;margin-top:${1.4 * u}mm}.m svg,.q i{display:block;width:${26 * u}mm;height:${26 * u}mm}.q i{background:#fff;padding:${1.6 * u}mm}.q svg{display:block;width:100%;height:100%}
.p h2{font:700 ${4 * u}mm/1.12 Figtree;color:#8f2f22;margin-top:${2.6 * u}mm;width:${50 * u}mm;height:${9 * u}mm;display:flex;align-items:center;justify-content:center;text-wrap:balance}.p span{font-size:${2.7 * u}mm;margin-top:${.8 * u}mm}
.g{position:relative;padding:14mm 10mm}.g main{display:grid;gap:8mm;justify-content:start;padding:0}.g header{position:absolute;right:6mm;top:50%;transform:translateY(-50%);width:50mm;height:auto;display:block;line-height:1.35}.g hr{margin-top:2mm}
.t{padding:16mm}h3{font:600 9mm/1.1 Literata,serif}.t p{font-size:4.2mm;margin:4mm 0 6mm}table{border-collapse:collapse;width:100%;font-size:3.9mm}td:last-child{white-space:nowrap;font-size:3.6mm}td{border-top:.2mm solid #999;padding:2.3mm 2mm 2.3mm 0;vertical-align:top}td:first-child{font-weight:700}small{color:#8f2f22}</style>${hojas.join('')}`;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 794, height: 1122 }, deviceScaleFactor: 3 });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  // Comprobación: se lee cada QR de la pegatina ya dibujada y se mira que nada se salga del círculo.
  let mal = 0;
  for (const [i, el] of (await p.locator('.p').all()).entries()) {
    const g = PNG.sync.read(await el.locator('.q i').screenshot()), r = jsQR(new Uint8ClampedArray(g.data), g.width, g.height);
    const fuera = await el.evaluate((e) => { const R = e.getBoundingClientRect(), r = R.width / 2, cx = R.x + r, cy = R.y + r, o = []; for (const k of e.querySelectorAll('h1,h2,span,b,i,img')) { const g = document.createRange(); g.selectNodeContents(k); for (const c of (k.textContent.trim() && k.tagName !== 'I' ? [...g.getClientRects()] : [k.getBoundingClientRect()])) for (const x of [c.left, c.right]) for (const y of [c.top, c.bottom]) if (Math.hypot(x - cx, y - cy) > r * .96) o.push(k.textContent.slice(0, 20) || k.tagName); } return o; });
    const ok = r && r.data === lista[i].url && !fuera.length; if (!ok) mal++;
    console.log(ok ? 'bien' : 'MAL', lista[i].nombre, r && r.data, fuera.join('|'), lista[i].directo ? '' : 'SIN ENLACE DE GOOGLE');
  }
  await p.pdf({ path: salida, preferCSSPageSize: true, printBackground: true }); await b.close();
  console.log(lista.length, 'pegatinas,', mal, 'mal'); process.exit(mal ? 1 : 0);
})();
