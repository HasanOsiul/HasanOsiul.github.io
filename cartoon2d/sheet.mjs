import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
import path from 'path'; import fs from 'fs';
const out = process.argv[2]; const frac = (process.argv[3] || '0.5').split(',').map(Number); const filter = process.argv[4] || '';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text()); });
await p.goto('file://' + path.resolve('src/index.html'));
await p.evaluate(async () => { await document.fonts.load('700 54px "Baloo Da 2"', 'অ'); await document.fonts.load('600 46px "Baloo Da 2"', 'অ'); await document.fonts.ready; });
const info = await p.evaluate(() => window.TL_INFO());
for (const s of info.shots) {
  if (filter && !filter.split(',').some(f => s.id.startsWith(f))) continue;
  for (const f of frac) { const t = s.t0 + s.dur * f; await p.evaluate(t => window.renderFrame(t), t); await p.screenshot({ path: `${out}/${s.id}_${f}.jpg`, type: 'jpeg', quality: 70 }); }
}
console.log('done', info.duration);
await b.close();
