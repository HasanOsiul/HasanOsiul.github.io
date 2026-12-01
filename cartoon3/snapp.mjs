import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
import path from 'path';
const times = process.argv.slice(3).map(Number); const out = process.argv[2];
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('console', m => { if (m.type()==='error') console.log('ERR', m.text()); }); p.on('pageerror', e => console.log('PAGEERR', e.message));
await p.goto('file://' + path.resolve('src/' + (process.env.PAGE || 'index.html') + ''));
await p.evaluate(() => document.fonts.ready);
await p.evaluate(async () => { await document.fonts.load('700 54px "Baloo Da 2"', 'অ'); await document.fonts.load('600 46px "Baloo Da 2"', 'অ'); });
for (const t of times) { await p.evaluate(t => window.renderFrame(t), t); await p.screenshot({ path: `${out}_${t}.jpg`, type: 'jpeg', quality: 80 }); }
console.log(JSON.stringify(await p.evaluate(() => { const i = window.TL_INFO(); return { duration: i.duration, shots: i.shots.length, cues: i.cues.length }; })));
await b.close();
