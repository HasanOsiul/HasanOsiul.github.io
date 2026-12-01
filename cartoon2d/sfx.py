"""Procedural ambience + Foley for the cartoon, synced to the timeline exported by the renderer.
Usage: python3 sfx.py timeline.json out.wav"""
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)
tl = json.load(open(sys.argv[1]))
N = int((tl['duration'] + 0.5) * SR)
amb = np.zeros(N); fx = np.zeros(N)


def env_ad(n, a=0.005, d=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if d: e *= np.exp(-t / d)
    return e


def bandnoise(n, lo, hi):
    x = rng.standard_normal(n)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n)
    return y / (np.abs(y).max() + 1e-9)


def add(buf, t, sig, gain):
    i = int(t * SR)
    if i >= len(buf) or i + len(sig) <= 0: return
    j = min(len(buf), i + len(sig)); s0 = max(0, -i)
    buf[max(0, i):j] += sig[s0:s0 + j - max(0, i)] * gain


# ---------------- Foley ----------------
def mx(*a):
    n = max(len(x) for x in a); return sum(np.pad(x, (0, n - len(x))) for x in a)


def click(dur=0.03, lo=1500, hi=5000, d=0.008):
    n = int(dur * SR); return bandnoise(n, lo, hi) * env_ad(n, 0.0005, d)

def thump(dur=0.12, f=110, d=0.04):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * 0.8 + bandnoise(n, 60, 600) * 0.5) * env_ad(n, 0.002, d)

def roll(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    speed = np.exp(-t / (dur * 0.45))
    x = bandnoise(n, 150, 900) * 0.5 * speed
    rate = 6 + 18 * speed; ph = np.cumsum(rate) / SR
    ticks = (np.diff(np.floor(ph), prepend=0) > 0).nonzero()[0]
    for k in ticks:
        c = click(0.015, 2000, 6000, 0.004); x[k:k + len(c)] += c[:max(0, min(len(c), n - k))] * 0.35 * speed[k]
    return x

def kirkir(dur):
    n = int(dur * SR); x = np.zeros(n); t = 0.0
    while t < dur - 0.15:
        m = int(0.09 * SR); tt = np.arange(m) / SR
        f = 1700 + 500 * np.sin(np.pi * tt / 0.09) + rng.uniform(-150, 150)
        s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 + bandnoise(m, 1500, 4000) * 0.3
        s *= np.sin(np.pi * tt / 0.09) ** 2
        i = int(t * SR); x[i:i + m] += s[:n - i]
        t += rng.uniform(0.14, 0.26)
    return x

def scrape(dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    am = 0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t + rng.uniform(0, 3) * np.sin(2 * np.pi * 1.3 * t)))
    return bandnoise(n, 400, 2500) * am * np.sin(np.pi * t / dur) ** 0.5

def clink(f=3200, d=0.12):
    n = int(0.4 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.76 * t) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t)) * env_ad(n, 0.0005, d) * 0.5

def swish(dur=0.35, lo=2000, hi=7000):
    n = int(dur * SR); t = np.arange(n) / SR
    return bandnoise(n, lo, hi) * np.sin(np.pi * t / dur) ** 2

def sweeping(dur):
    n = int(dur * SR); x = np.zeros(n); t = 0.2
    while t < dur - 0.5:
        s = swish(rng.uniform(0.3, 0.45)); i = int(t * SR); x[i:i + len(s)] += s[:n - i] * rng.uniform(0.6, 1)
        t += rng.uniform(0.7, 1.1)
    return x

def pour(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    am = 0.6 + 0.4 * np.abs(bandnoise(n, 3, 25))
    return bandnoise(n, 500, 3500) * am * np.minimum(1, t / 0.1) * np.minimum(1, (dur - t) / 0.2)

def steps(dur, rate=2.0, soft=1.0):
    n = int(dur * SR); x = np.zeros(n); t = 0.05
    while t < dur - 0.1:
        s = mx(thump(0.1, rng.uniform(80, 120), 0.025) * 0.6, click(0.04, 300, 1500, 0.01) * 0.3)
        i = int(t * SR); x[i:i + len(s)] += s[:n - i] * soft
        t += 1 / rate * rng.uniform(0.9, 1.1)
    return x

def creak(dur=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 280 + 220 * t / dur + 30 * np.sin(2 * np.pi * 7 * t)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25
    return s * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 13 * t))) * np.sin(np.pi * t / dur)

def ratchet(dur, rate=14):
    n = int(dur * SR); x = np.zeros(n); t = 0.0
    while t < dur:
        c = click(0.02, 2500, 8000, 0.003); i = int(t * SR); x[i:i + len(c)] += c[:max(0, n - i)]
        t += 1 / rate * rng.uniform(0.7, 1.3)
    return x

def write_scratch(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return bandnoise(n, 2500, 9000) * (0.3 + 0.7 * np.abs(np.sin(2 * np.pi * 4 * t))) * 0.5

def lid_spin(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) / k for k, f in enumerate([1900, 2650, 3900], 1))
    return s * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 6 * t))) * np.exp(-t / dur) * 0.3


def make(ev):
    k, a = ev['type'], ev.get('arg')
    d = a if isinstance(a, (int, float)) and a else 1.0
    table = {
        'roll': (lambda: roll(d), 0.32), 'tok': (lambda: click(0.04, 800, 3000, 0.012), 0.5),
        'kirkir': (lambda: kirkir(d), 0.22), 'chairs': (lambda: scrape(1.3) * 0.8 + np.pad(click(0.06, 600, 2500, 0.02), (int(0.9 * SR), int(0.34 * SR)))[:int(1.3 * SR)], 0.35),
        'sip': (lambda: swish(0.25, 800, 4000), 0.12), 'tap': (lambda: thump(0.08, 160, 0.02), 0.35),
        'spoon': (lambda: clink(3500) + np.pad(clink(3700), (int(0.25 * SR), 0))[:int(0.4 * SR)], 0.25),
        'write': (lambda: write_scratch(d), 0.15), 'softpat': (lambda: thump(0.1, 120, 0.03), 0.3),
        'snore': (lambda: swish(0.9, 200, 900), 0.12), 'scoop': (lambda: scrape(0.4) * 0.5, 0.25),
        'lid': (lambda: clink(2200, 0.1), 0.3), 'pour': (lambda: pour(d), 0.22), 'chain': (lambda: ratchet(d), 0.18),
        'tin': (lambda: clink(1500, 0.15), 0.35), 'snap': (lambda: swish(0.08, 800, 6000) * 2, 0.4),
        'creak': (lambda: creak(0.9), 0.22), 'threadsnap': (lambda: click(0.02, 3000, 8000, 0.004), 0.35),
        'doorhit': (lambda: thump(0.25, 90, 0.06) + np.pad(click(0.06, 400, 1800, 0.02), (0, int(0.25 * SR) - int(0.06 * SR))), 0.6),
        'run': (lambda: steps(d, 4.5, 0.6), 0.35), 'strap': (lambda: click(0.03, 1000, 4000, 0.008), 0.2),
        'swallow': (lambda: np.zeros(10), 0), 'ladle': (lambda: mx(clink(2600, 0.08), scrape(0.4) * 0.3), 0.25),
        'bag': (lambda: thump(0.12, 90, 0.03), 0.4), 'flick': (lambda: swish(0.12, 1500, 6000), 0.2),
        'steps': (lambda: steps(d, 2.0), 0.35), 'pencil': (lambda: write_scratch(d) * 0.8, 0.15),
        'lid_spin': (lambda: lid_spin(d), 0.15), 'spin': (lambda: roll(0.9), 0.25), 'sweep': (lambda: sweeping(d), 0.16),
        'flipflop': (lambda: click(0.05, 400, 2000, 0.015), 0.4), 'barefoot': (lambda: steps(d, 5.0, 0.4), 0.35),
        'flipcar': (lambda: click(0.04, 1500, 5000, 0.01), 0.3), 'pat': (lambda: thump(0.09, 130, 0.025), 0.28),
        'voices': (lambda: np.zeros(10), 0),
    }
    if k not in table: print('unknown sfx', k); return None, 0
    f, g = table[k]; return f(), g


for ev in tl['sfx'] + tl.get('pats', []):
    s, g = make(ev)
    if s is not None and g: add(fx, ev['t'], s, g)

# ---------------- ambience per shot ----------------
def birds(dur, density=1.0):
    n = int(dur * SR); x = np.zeros(n); t = rng.uniform(0, 1)
    while t < dur:
        for _ in range(rng.integers(1, 5)):
            m = int(rng.uniform(0.04, 0.12) * SR); tt = np.arange(m) / SR
            f0 = rng.uniform(2500, 5000); f = f0 + rng.uniform(-1500, 1500) * tt / tt[-1]
            s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1])
            i = int(t * SR)
            if i + m < n: x[i:i + m] += s * rng.uniform(0.3, 1)
            t += rng.uniform(0.06, 0.15)
        t += rng.exponential(2.2 / density)
    return x

def crickets(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    car = np.sin(2 * np.pi * 4700 * t)
    pulse = (np.sin(2 * np.pi * 32 * t) > 0.3).astype(float)
    trains = (np.sin(2 * np.pi * 0.9 * t + np.sin(2 * np.pi * 0.13 * t) * 3) > 0).astype(float)
    return car * pulse * trains * 0.5 + np.sin(2 * np.pi * 5200 * t) * (np.sin(2 * np.pi * 27 * t + 1) > 0.5) * (np.sin(2 * np.pi * 0.6 * t) > 0.2) * 0.3

def room_tone(dur, lo=60, hi=400): return bandnoise(int(dur * SR), lo, hi)

def wind(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return bandnoise(n, 80, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t + 1))

def fan(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return bandnoise(n, 90, 600) * (0.8 + 0.2 * np.sin(2 * np.pi * 2.4 * t)) + np.sin(2 * np.pi * 100 * t) * 0.1

def rain(dur):
    n = int(dur * SR); x = bandnoise(n, 1200, 9000) * 0.5 + bandnoise(n, 200, 1200) * 0.4
    for _ in range(int(dur * 40)):
        c = click(0.02, 1500, 6000, 0.003); i = rng.integers(0, max(1, n - len(c))); x[i:i + len(c)] += c * rng.uniform(0.2, 0.8)
    return x

AMBS = {
    'afternoon': lambda d: wind(d) * 0.08 + birds(d, 0.8) * 0.05,
    'morning': lambda d: wind(d) * 0.06 + birds(d, 2.0) * 0.07,
    'morning_end': lambda d: wind(d) * 0.06 + birds(d, 2.0) * 0.07,
    'noon': lambda d: wind(d) * 0.07 + birds(d, 0.5) * 0.04,
    'noonroom': lambda d: fan(d) * 0.07 + room_tone(d) * 0.03,
    'room': lambda d: room_tone(d) * 0.03,
    'rain': lambda d: rain(d) * 0.08 + room_tone(d) * 0.03,
    'evening': lambda d: wind(d) * 0.05 + crickets(d) * 0.012 + birds(d, 0.4) * 0.03,
    'dusk': lambda d: crickets(d) * 0.018 + wind(d) * 0.04,
}
XF = 0.5
for s in tl['amb']:
    a = s['amb'] or 'afternoon'
    d = s['dur'] + XF * 2
    sig = AMBS[a](d)
    n = len(sig); e = np.ones(n); k = int(XF * SR)
    e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k)
    add(amb, max(0, s['t0'] - XF), sig * e, 1.0)

mix = amb + fx
# global fade in/out
fi = int(0.8 * SR); mix[:fi] *= np.linspace(0, 1, fi)
fo = int(3.2 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
peak = np.abs(mix).max(); print('peak', round(peak, 3))
if peak > 0.5: mix *= 0.5 / peak   # leave plenty of headroom for the voiceover
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
st = np.stack([pcm, pcm], 1)
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('wrote', sys.argv[2], round(N / SR, 1), 's')
