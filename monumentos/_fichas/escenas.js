// Pasa las escenas de dibujos.py a JPG: python3 generar.py --escenas <carpeta> && node escenas.js <carpeta> ../img
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const [de, a] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
  for (const f of fs.readdirSync(de).filter(f => f.endsWith('.svg'))) {
    await p.setContent('<style>body{margin:0}svg{display:block}</style>' + fs.readFileSync(path.join(de, f), 'utf8'));
    await p.screenshot({ path: path.join(a, 'dib-' + f.replace('.svg', '.jpg')), type: 'jpeg', quality: 82 });
  }
  await b.close();
})();
