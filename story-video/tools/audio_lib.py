"""Small offline audio toolkit: real piano samples (Salamander Grand Piano), soft string pad,
reverb, and a few natural sound effects. Everything is rendered to 44.1 kHz stereo WAV."""
import glob
import os
import subprocess

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
SAMPLE_ROOT = os.path.abspath(os.path.join(HERE, '..', 'audio-src'))
CACHE = os.path.join(HERE, '.cache')
os.makedirs(CACHE, exist_ok=True)

NOTE_IDX = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}


def midi(name: str) -> int:
    """'A4' -> 69, 'D#3' -> 51"""
    n, o = (name[:2], name[2:]) if len(name) > 2 and name[1] == '#' else (name[:1], name[1:])
    return 12 * (int(o) + 1) + NOTE_IDX[n]


def _decode(path: str) -> np.ndarray:
    key = os.path.join(CACHE, os.path.basename(path).replace('#', 's') + '.npy')
    if os.path.exists(key):
        return np.load(key)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()
    np.save(key, a)
    return a


_samples = {}


def _load_layer(vel: int):
    if vel in _samples:
        return _samples[vel]
    out = {}
    for f in glob.glob(os.path.join(SAMPLE_ROOT, f'audio-samples-piano-mp3-velocity{vel}-*', 'package', 'audio', '*.mp3')):
        name = os.path.basename(f)[:-len(f'v{vel}.mp3')]
        out[midi(name)] = f
    _samples[vel] = out
    return out


def piano_note(note: str, dur: float, vel: int = 4, gain: float = 1.0) -> np.ndarray:
    """A real piano note, pitch-shifted from the nearest sample, released after `dur` seconds."""
    layer = _load_layer(vel)
    m = midi(note)
    base = min(layer, key=lambda k: abs(k - m))
    a = _decode(layer[base])
    ratio = 2 ** ((m - base) / 12)
    n_out = int(min(len(a) / ratio, SR * (dur + 2.5)))
    idx = np.arange(n_out) * ratio
    out = np.stack([np.interp(idx, np.arange(len(a)), a[:, c]) for c in range(2)], axis=1)
    # damper release
    rel_start = int(SR * dur)
    if rel_start < n_out:
        env = np.ones(n_out)
        rl = n_out - rel_start
        env[rel_start:] = np.exp(-np.arange(rl) / (SR * 0.35))
        out *= env[:, None]
    return out * gain


def place(buf: np.ndarray, clip: np.ndarray, t: float, gain: float = 1.0):
    i = int(t * SR)
    if i < 0:
        clip = clip[-i:]
        i = 0
    if i >= len(buf):
        return
    j = min(len(buf), i + len(clip))
    buf[i:j] += clip[: j - i] * gain


def lowpass(x, hz, order=4):
    return sosfilt(butter(order, hz, 'low', fs=SR, output='sos'), x, axis=0)


def highpass(x, hz, order=2):
    return sosfilt(butter(order, hz, 'high', fs=SR, output='sos'), x, axis=0)


def bandpass(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)


def reverb(x: np.ndarray, seconds=2.6, wet=0.28, seed=7) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    t = np.arange(n) / SR
    ir = rng.standard_normal((n, 2)) * np.exp(-t / (seconds / 6.5))[:, None]
    ir = lowpass(ir, 5200)
    ir[: int(0.012 * SR)] = 0  # small pre-delay
    ir /= np.sqrt((ir ** 2).sum(axis=0))
    w = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], axis=1)
    return x * (1 - wet) + w * wet * 2.2


def string_pad(notes, dur, attack=2.5, release=3.0, gain=0.05, seed=1):
    """Soft synthetic string ensemble (detuned saws, filtered), for gentle swells under the piano."""
    rng = np.random.default_rng(seed)
    n = int(SR * (dur + release))
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for nm in notes:
        f0 = 440 * 2 ** ((midi(nm) - 69) / 12)
        for k, det in enumerate([-0.11, 0.0, 0.09, 0.17]):
            f = f0 * 2 ** (det / 12)
            ph = rng.uniform(0, 1)
            vib = 0.0025 * np.sin(2 * np.pi * 5.1 * t + k)
            phase = np.cumsum(f * (1 + vib)) / SR + ph  # integrate frequency -> clean vibrato
            saw = 2 * (phase % 1.0) - 1
            pan = 0.3 + 0.4 * (k % 2)
            out[:, 0] += saw * (1 - pan)
            out[:, 1] += saw * pan
    out = lowpass(out, 1100, 4)
    env = np.minimum(1, t / attack)
    env = np.where(t > dur, env * np.exp(-(t - dur) / (release / 3)), env)
    out *= env[:, None]
    return out / (len(notes) * 4) * gain * 6


# ------------------------------------------------------------------ sound effects
def sfx_room_tone(seconds, gain=0.02, seed=3):
    """Quiet hospital room: soft air + low electrical hum of a tube light / fan."""
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    t = np.arange(n) / SR
    air = lowpass(rng.standard_normal((n, 2)), 900, 2) * 0.6
    air = highpass(air, 80)
    hum = (np.sin(2 * np.pi * 100 * t) * 0.12 + np.sin(2 * np.pi * 200 * t) * 0.04)[:, None] * np.ones((1, 2))
    swell = (1 + 0.15 * np.sin(2 * np.pi * 0.07 * t))[:, None]
    return (air * swell + hum * 0.4) * gain


def sfx_spoon_clink(seed=0, gain=0.25):
    """Steel spoon tapping a ceramic bowl."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.6)
    t = np.arange(n) / SR
    partials = [(2350, 1.0, 0.09), (3720, 0.6, 0.07), (5480, 0.4, 0.05), (8120, 0.25, 0.03), (1180, 0.35, 0.12)]
    x = np.zeros(n)
    for f, a, d in partials:
        f = f * (1 + rng.uniform(-0.02, 0.02))
        x += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / d)
    click = rng.standard_normal(n) * np.exp(-t / 0.002) * 0.6
    x = x + highpass(click[:, None], 2000)[:, 0]
    x *= gain / np.abs(x).max()
    return np.stack([x * 0.9, x], axis=1)


def sfx_footstep(seed=0, gain=0.22):
    """A sandal step on a tiled floor: soft heel thump + gritty scuff."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.35)
    t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (95 + 40 * np.exp(-t / 0.02)) * t) * np.exp(-t / 0.04)
    scuff = bandpass(rng.standard_normal((n, 1)), 900, 4500)[:, 0] * np.exp(-((t - 0.03) ** 2) / 0.0006) * 0.35
    slap = bandpass(rng.standard_normal((n, 1)), 1500, 6000)[:, 0] * np.exp(-t / 0.008) * 0.5
    x = thump * 0.8 + scuff + slap
    x *= gain / np.abs(x).max()
    return np.stack([x, x * 0.92], axis=1)


def write(path, x, peak_db=-3.0):
    peak = np.abs(x).max()
    if peak > 0:
        x = x / peak * (10 ** (peak_db / 20))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    wavfile.write(path, SR, (x * 32767).astype(np.int16))


def write_raw(path, x):
    """Write without normalising (keeps the relative level set by `gain`)."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))


# ------------------------------------------------------------------ more natural effects
def sfx_crickets(seconds, gain=0.02, seed=4):
    """Night crickets: several insects chirping at slightly different rates."""
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for k in range(4):
        f = rng.uniform(4200, 5200)
        rate = rng.uniform(2.2, 3.4)  # chirps per second
        pulse = rng.uniform(28, 40)  # wing pulses inside a chirp
        gate = (np.sin(2 * np.pi * rate * t + rng.uniform(0, 6)) > 0.55).astype(float)
        am = (0.5 + 0.5 * np.sin(2 * np.pi * pulse * t)) ** 2
        x = np.sin(2 * np.pi * f * t) * gate * am * rng.uniform(0.4, 1.0)
        pan = rng.uniform(0.2, 0.8)
        out[:, 0] += x * (1 - pan)
        out[:, 1] += x * pan
    return lowpass(out, 7000, 2) * gain


def sfx_birds(seconds, gain=0.03, seed=8, density=0.35):
    """Sparse soft bird chirps (quick upward/downward sine sweeps)."""
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    out = np.zeros((n, 2))
    t0 = rng.uniform(0.5, 2)
    while t0 < seconds - 1:
        calls = rng.integers(2, 5)
        f0 = rng.uniform(2600, 4200)
        pan = rng.uniform(0.15, 0.85)
        for c in range(calls):
            d = rng.uniform(0.05, 0.11)
            m = int(SR * d)
            tt = np.arange(m) / SR
            sweep = f0 * (1 + rng.choice([-0.35, 0.4]) * tt / d)
            ph = 2 * np.pi * np.cumsum(sweep) / SR
            env = np.sin(np.pi * tt / d) ** 2
            x = np.sin(ph) * env
            i = int(SR * (t0 + c * rng.uniform(0.12, 0.2)))
            if i + m < n:
                out[i:i + m, 0] += x * (1 - pan)
                out[i:i + m, 1] += x * pan
        t0 += rng.exponential(1 / density) + 0.8
    return out * gain


def sfx_air(seconds, gain=0.012, seed=9):
    """Soft outdoor air / distant village ambience bed."""
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    x = lowpass(rng.standard_normal((n, 2)), 600, 2)
    x = highpass(x, 60)
    t = np.arange(n) / SR
    return x * (1 + 0.25 * np.sin(2 * np.pi * 0.05 * t))[:, None] * gain


def sfx_fire(seconds, gain=0.03, seed=10):
    """Wood fire in a clay stove: soft roar + random crackles."""
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    roar = lowpass(rng.standard_normal((n, 2)), 400, 2) * 0.5
    cr = np.zeros(n)
    for _ in range(int(seconds * 6)):
        i = rng.integers(0, n - 2000)
        L = rng.integers(80, 600)
        cr[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(0.3, 1)
    cr = highpass(cr[:, None], 1500)[:, 0]
    return (roar + np.stack([cr, cr * 0.8], axis=1) * 0.6) * gain


def sfx_bell(gain=0.12, seed=0):
    """A bicycle bell: two quick metallic rings."""
    n = int(SR * 1.2)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for start in (0.0, 0.16):
        tt = np.clip(t - start, 0, None)
        on = (t >= start).astype(float)
        for f, a, d in [(3150, 1, 0.5), (4870, 0.5, 0.35), (6720, 0.3, 0.25), (2280, 0.3, 0.6)]:
            x += on * a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) * (1 + 0.3 * np.sin(2 * np.pi * 9 * tt))
    x *= gain / np.abs(x).max()
    return np.stack([x, x], axis=1)


def sfx_thud(gain=0.4, seed=0):
    """A body falling on packed earth: low thump + dusty rustle."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.8)
    t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (60 + 50 * np.exp(-t / 0.03)) * t) * np.exp(-t / 0.12)
    rustle = bandpass(rng.standard_normal((n, 1)), 300, 3000)[:, 0] * np.exp(-t / 0.15) * 0.35
    x = thump + rustle
    x *= gain / np.abs(x).max()
    return np.stack([x, x], axis=1)


def sfx_slap(gain=0.3, seed=0):
    """A muffled slap heard through the scene cut (kept soft, not graphic)."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.5)
    t = np.arange(n) / SR
    x = bandpass(rng.standard_normal((n, 1)), 500, 3500)[:, 0] * np.exp(-t / 0.018)
    x += np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.03) * 0.4
    x = lowpass(x[:, None], 2500, 2)[:, 0]
    x *= gain / np.abs(x).max()
    return np.stack([x, x], axis=1)


def sfx_coin(gain=0.15, seed=0):
    """A coin dropping into a clay bank: bright clink + hollow clay knock."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.7)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f, a, d in [(5200, 1, 0.08), (7900, 0.5, 0.05), (3300, 0.4, 0.1)]:
        x += a * np.sin(2 * np.pi * f * t) * np.exp(-t / d)
    knock = np.sin(2 * np.pi * 420 * t) * np.exp(-t / 0.05) * 0.6
    x = x + np.roll(knock, int(0.09 * SR))
    x *= gain / np.abs(x).max()
    return np.stack([x, x], axis=1)


def sfx_stick(gain=0.12, seed=0):
    """A wooden walking stick tapping packed earth."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.25)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 900 * t) * np.exp(-t / 0.012) + bandpass(rng.standard_normal((n, 1)), 800, 4000)[:, 0] * np.exp(-t / 0.01) * 0.4
    x *= gain / np.abs(x).max()
    return np.stack([x, x], axis=1)


def sfx_phone_ring(gain=0.08, seconds=2.2):
    """An old basic mobile phone ringing (simple two-tone)."""
    n = int(SR * seconds)
    t = np.arange(n) / SR
    tone = np.where((t % 0.25) < 0.125, np.sin(2 * np.pi * 1320 * t), np.sin(2 * np.pi * 990 * t))
    gate = ((t % 1.0) < 0.6).astype(float)
    x = tone * gate * gain
    return np.stack([x, x], axis=1)


def sfx_sandal(gain=0.2, seed=0):
    """Rubber sandal step: a soft slap of the sole against the heel."""
    rng = np.random.default_rng(seed)
    n = int(SR * 0.3)
    t = np.arange(n) / SR
    x = bandpass(rng.standard_normal((n, 1)), 400, 2500)[:, 0] * np.exp(-t / 0.02)
    x += np.roll(bandpass(rng.standard_normal((n, 1)), 600, 3000)[:, 0] * np.exp(-t / 0.012), int(0.07 * SR)) * 0.7
    x *= gain / np.abs(x).max()
    return np.stack([x, x * 0.9], axis=1)
