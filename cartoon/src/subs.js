// ===== subtitles: word-by-word animated, generous timing =====
'use strict';
const SUB_FONT = '700 54px "Baloo Da 2", "Baloo Latin", "Noto Sans Bengali", sans-serif';
const CHIP_FONT = '700 30px "Baloo Da 2", "Noto Sans Bengali", sans-serif';
const SPK_COL = { dadi: '#2f7d4f', neela: '#23807f', babu: '#3b7fb8', sohel: '#4f6f8f', jamal: '#36528a', shiuli: '#9c3d34', mitu: '#c9526f', roni: '#2c3e66' };

function wordTimes(cue) {
  if (cue._wt) return cue._wt;
  const words = cue.text.split(/\s+/).filter(Boolean);
  const weights = words.map(w => w.replace(/[।,?!…—"“”]/g, '').length + 2 + (/[,…—।?!]$/.test(w) ? 5 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  const span = (cue.t1 - cue.t0) - 0.45;
  let acc = 0; const out = [];
  for (let i = 0; i < words.length; i++) { const s = cue.t0 + 0.1 + span * acc / total; acc += weights[i]; const e = cue.t0 + 0.1 + span * acc / total; out.push({ w: words[i], s, e, syl: Math.max(1, Math.round(words[i].length / 2.6)) }); }
  cue._wt = out; return out;
}

// mouth amount for a given actor at time t
function talkAmount(who, t) {
  for (const c of TL.cues) {
    if (c.who !== who || t < c.t0 || t > c.t1) continue;
    const wt = wordTimes(c);
    for (let i = 0; i < wt.length; i++) {
      const w = wt[i];
      if (t >= w.s && t < w.e) {
        const k = (t - w.s) / (w.e - w.s);
        const g = c.whisper ? 0.45 : 1;
        // pause at end of punctuated words
        const speakEnd = /[,…—।?!]$/.test(w.w) ? 0.62 : 0.92;
        if (k > speakEnd) return 0;
        return g * (0.12 + 0.5 * Math.abs(Math.sin((k / speakEnd) * Math.PI * w.syl)));
      }
    }
  }
  return 0;
}

let _measure = null;
function layoutCue(ctx, cue) {
  if (cue._lay) return cue._lay;
  ctx.save(); ctx.font = SUB_FONT;
  const wt = wordTimes(cue);
  const space = ctx.measureText(' ').width;
  const maxW = 1500;
  const lines = [[]]; let lw = 0;
  for (const w of wt) {
    const ww = ctx.measureText(w.w).width;
    if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; }
    lines[lines.length - 1].push({ ...w, width: ww });
    lw += ww + space;
  }
  // balance two lines
  if (lines.length === 2) {
    const all = lines[0].concat(lines[1]); const totalW = all.reduce((a, b) => a + b.width + space, 0);
    let acc = 0, cut = 0; for (let i = 0; i < all.length; i++) { acc += all[i].width + space; if (acc > totalW / 2) { cut = i + 1; break; } }
    if (cut > 0 && cut < all.length) { lines[0] = all.slice(0, cut); lines[1] = all.slice(cut); }
  }
  for (const L of lines) { L.width = L.reduce((a, b) => a + b.width, 0) + space * (L.length - 1); }
  ctx.restore();
  cue._lay = { lines, space };
  return cue._lay;
}

function drawSubtitles(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const cue of TL.cues) {
    if (t < cue.t0 - 0.3 || t > cue.t1 + 0.35) continue;
    const inK = clamp((t - (cue.t0 - 0.3)) / 0.3, 0, 1), outK = clamp((cue.t1 + 0.35 - t) / 0.35, 0, 1);
    const alpha = Math.min(EASE.out(inK), outK);
    const rise = (1 - EASE.out(inK)) * 18;
    const lay = layoutCue(ctx, cue);
    const lh = 72;
    const n = lay.lines.length;
    const baseY = H - 70 - (n - 1) * lh + rise;
    const narr = cue.who === 'narrator';
    ctx.save();
    ctx.globalAlpha = alpha;
    // soft band
    const bandTop = baseY - 70 - (cue.who !== 'narrator' ? 40 : 0);
    const bg = ctx.createLinearGradient(0, bandTop, 0, H);
    bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(0.45, 'rgba(10,6,4,0.38)'); bg.addColorStop(1, 'rgba(10,6,4,0.55)');
    ctx.fillStyle = bg; ctx.fillRect(0, bandTop, W, H - bandTop);
    // speaker chip
    if (!narr) {
      ctx.font = CHIP_FONT;
      const label = cue.speaker + (cue.offscreen ? ' (ভেতর থেকে)' : '') + (cue.whisper ? ' (ফিসফিস)' : '');
      const cw = ctx.measureText(label).width + 36;
      const cx = W / 2 - lay.lines[0].width / 2;
      const cy = baseY - 58 - 44;
      ctx.fillStyle = SPK_COL[cue.who] || '#555';
      ctx.beginPath(); ctx.roundRect(cx - 4, cy, cw, 42, 21); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(label, cx + 14, cy + 22);
    }
    ctx.font = SUB_FONT; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    for (let li = 0; li < n; li++) {
      const L = lay.lines[li];
      let x = W / 2 - L.width / 2; const y = baseY + li * lh;
      for (const w of L) {
        const spoken = t >= w.s, k = clamp((t - w.s) / 0.32, 0, 1);
        const pop = spoken ? 1 + 0.12 * Math.sin(k * Math.PI) : 1;
        const lift = spoken ? -6 * Math.sin(k * Math.PI) : 0;
        ctx.save();
        ctx.translate(x + w.width / 2, y + lift);
        ctx.scale(pop, pop);
        ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(20,10,6,0.85)';
        ctx.strokeText(w.w, -w.width / 2, 0);
        const base = narr ? [255, 240, 205] : [255, 255, 255];
        let col;
        if (!spoken) col = `rgba(${base[0]},${base[1]},${base[2]},0.42)`;
        else { const hk = 1 - clamp((t - w.s - 0.25) / 0.5, 0, 1); col = `rgb(${lerp(base[0], 255, hk) | 0},${lerp(base[1], 214, hk) | 0},${lerp(base[2], 92, hk) | 0})`; }
        ctx.fillStyle = col;
        ctx.fillText(w.w, -w.width / 2, 0);
        ctx.restore();
        x += w.width + lay.space;
      }
    }
    ctx.restore();
  }
}
