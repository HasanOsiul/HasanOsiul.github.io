// Renders frames [start,end) via headless Chromium and pipes JPEGs to ffmpeg -> segment mp4
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
import path from 'path'; import { spawn } from 'child_process';
const [,, outFile, startS, endS] = process.argv; const start = +startS, end = +endS; const FPS = 30;
const b = await chromium.launch({ args: ['--disable-gpu-vsync', '--force-device-scale-factor=1'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
let errs = 0; p.on('pageerror', e => { errs++; console.error('PAGEERR', e.message); });
await p.goto('file://' + path.resolve('src/index.html'));
await p.evaluate(async () => { await document.fonts.load('700 54px "Baloo Da 2"', 'অ'); await document.fonts.load('600 46px "Baloo Da 2"', 'অ'); await document.fonts.load('700 30px "Baloo Da 2"', 'অ'); await document.fonts.ready; });
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let f = start; f < end; f++) {
  const b64 = await p.evaluate(t => { window.renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95).slice(23); }, f / FPS);
  const buf = Buffer.from(b64, 'base64');
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if ((f - start) % 300 === 0) console.log(`[${outFile}] ${f - start}/${end - start} ${((f - start) / ((Date.now() - t0) / 1000)).toFixed(1)} fps`);
}
ff.stdin.end(); await new Promise(r => ff.on('close', r));
await b.close();
console.log(`[${outFile}] done ${end - start} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s, page errors: ${errs}`);
