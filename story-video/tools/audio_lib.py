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
