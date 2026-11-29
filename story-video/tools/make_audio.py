"""Full-length soundtrack: one continuous piano/strings score + ambience + sound effects,
aligned to src/data/timeline.json (scene 1 = the hand-timed hook).

Outputs public/audio/full_score.wav and public/audio/full_sfx.wav.
The score already dips under narration lines (so the voiceover will sit on top cleanly);
re-run this script after the real voiceover timings are written into timeline.json.
"""
import json
import math
import os
import re
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from audio_lib import (  # noqa: E402
    SR, piano_note, place, reverb, string_pad, write_raw, highpass, lowpass,
    sfx_room_tone, sfx_spoon_clink, sfx_footstep, sfx_crickets, sfx_birds, sfx_air, sfx_fire,
    sfx_bell, sfx_thud, sfx_slap, sfx_coin, sfx_stick, sfx_phone_ring, sfx_sandal,
)

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'audio')
TL = json.load(open(os.path.join(ROOT, 'src', 'data', 'timeline.json'), encoding='utf-8'))
HOOK_SECONDS = float(re.search(r'HOOK_SECONDS = (\d+(?:\.\d+)?)', open(os.path.join(ROOT, 'src', 'scenes', 'Hook.tsx')).read()).group(1))
HOOK_LINES = [(float(a), float(b)) for a, b in re.findall(r"start: ([\d.]+), end: ([\d.]+)", open(os.path.join(ROOT, 'src', 'scenes', 'Hook.tsx')).read())]

scenes = {s['id']: s for s in TL['scenes']}
starts, durs = {}, {}
t = 0.0
for sid in range(1, 14):
    d = HOOK_SECONDS if sid == 1 else scenes[sid]['duration']
    starts[sid], durs[sid] = t, d
    t += d
TOTAL = t
N = int(SR * (TOTAL + 4))


def at(sid, i, frac=0.0):
    """Global time of line i of scene sid (+ fraction of its length)."""
    if sid == 1:
        a, b = HOOK_LINES[i]
    else:
        L = scenes[sid]['lines'][i]
        a, b = L['start'], L['end']
    return starts[sid] + a + (b - a) * frac


# ------------------------------------------------------------------ harmony
VOICING = {
    'Am': ('A2', ['E3', 'A3', 'C4', 'E4']),
    'C': ('C3', ['G3', 'C4', 'E4', 'G4']),
    'F': ('F2', ['C3', 'F3', 'A3', 'C4']),
    'G': ('G2', ['D3', 'G3', 'B3', 'D4']),
    'Dm': ('D2', ['A2', 'D3', 'F3', 'A3']),
    'E': ('E2', ['B2', 'E3', 'G#3', 'B3']),
    'Em': ('E2', ['B2', 'E3', 'G3', 'B3']),
}
UP = {'A2': 'A3', 'E3': 'E4', 'A3': 'A4', 'C4': 'C5', 'E4': 'E5', 'G3': 'G4', 'G4': 'G5', 'C3': 'C4', 'F3': 'F4', 'D3': 'D4',
      'B3': 'B4', 'D4': 'D5', 'F2': 'F3', 'G2': 'G3', 'A2_': 'A3', 'B2': 'B3', 'G#3': 'G#4', 'D2': 'D3', 'E2': 'E3'}

# The main theme (from the hook), bar-relative over C G Am F Dm E Am F G
THEME_CHORDS = ['C', 'G', 'Am', 'F', 'Dm', 'E', 'Am', 'F', 'G']
THEME = [
    (0, 0.0, 'E5', 2.0), (0, 2.0, 'D5', 1.0), (0, 3.0, 'C5', 1.0),
    (1, 0.0, 'B4', 3.0), (1, 3.0, 'D5', 1.0),
    (2, 0.0, 'C5', 2.0), (2, 2.0, 'B4', 1.0), (2, 3.0, 'A4', 1.0),
    (3, 0.0, 'A4', 4.0),
    (4, 0.0, 'F5', 2.0), (4, 2.0, 'E5', 1.0), (4, 3.0, 'D5', 1.0),
    (5, 0.0, 'E5', 2.0), (5, 2.0, 'D5', 1.0), (5, 3.0, 'B4', 1.0),
    (6, 0.0, 'C5', 1.5), (6, 1.5, 'B4', 0.5), (6, 2.0, 'A4', 2.0),
    (7, 0.0, 'A4', 1.0), (7, 1.0, 'C5', 1.0), (7, 2.0, 'F5', 2.0),
    (8, 0.0, 'E5', 2.0), (8, 2.0, 'D5', 2.0),
]

rng = np.random.default_rng(5)
piano = np.zeros((N, 2))
pad = np.zeros((N, 2))


def bars_at(t0, t1, chords, style='arp', bar=4.0, vel=4, gain=0.5, pad_from=None, pad_gain=0.07, melody=None, mel_gain=0.4, theme=False):
    """Fill [t0, t1) with a progression in a given style."""
    nbars = max(1, int(math.floor((t1 - t0) / bar + 0.001)))
    for b in range(nbars):
        ch = (THEME_CHORDS if theme else chords)[b % len(THEME_CHORDS if theme else chords)]
        bass, tones = VOICING[ch]
        tb = t0 + b * bar
        if style == 'arp':
            seq = [bass] + tones + tones[-2::-1][:3]
            step = bar / 8
            for k, nt in enumerate(seq[:8]):
                place(piano, piano_note(nt, 1.5 if k == 0 else step * 1.8, vel=vel, gain=gain * (1 if k in (0, 4) else 0.75)), tb + k * step + rng.uniform(-0.01, 0.01))
        elif style == 'flow':
            seq = [bass] + tones + tones[::-1][1:3]
            step = bar / 8
            for k in range(8):
                nt = seq[k % len(seq)]
                place(piano, piano_note(nt, step * 1.6, vel=vel, gain=gain * (1 if k % 4 == 0 else 0.7)), tb + k * step + rng.uniform(-0.008, 0.008))
        elif style == 'soft':
            place(piano, piano_note(bass, bar * 0.9, vel=4, gain=gain), tb)
            for k, nt in enumerate(tones[1:]):
                place(piano, piano_note(nt, bar * 0.45, vel=4, gain=gain * 0.55), tb + 0.02 * k)
            for k, nt in enumerate(tones[1:3]):
                place(piano, piano_note(nt, bar * 0.4, vel=4, gain=gain * 0.45), tb + bar / 2 + 0.02 * k)
        elif style == 'sparse':
            # music-box like high single notes
            for k in range(2):
                nt = UP.get(tones[(b + k * 2) % len(tones)], tones[-1])
                nt = UP.get(nt, nt) if nt[-1] in '34' else nt
                place(piano, piano_note(nt, bar * 0.6, vel=4, gain=gain * 0.8), tb + k * bar / 2 + 0.25)
            place(piano, piano_note(bass, bar, vel=4, gain=gain * 0.5), tb)
        if pad_from is not None and tb >= pad_from - 0.01:
            place(pad, string_pad(tones[1:4], bar + 0.2, attack=min(2.0, bar * 0.5), release=2.5, gain=pad_gain, seed=int(tb * 10) % 997), tb)
    if theme or melody:
        mel = THEME if theme else melody
        for bi, beat, nt, d in mel:
            tt = t0 + bi * bar + beat * (bar / 4)
            if tt < t1 - 0.5:
                place(piano, piano_note(nt, d * bar / 4, vel=8, gain=mel_gain), tt + rng.uniform(-0.008, 0.008))
    return t0 + nbars * bar


def single(t0, notes, dur=5.0, gain=0.45, vel=4):
    for nt in notes:
        place(piano, piano_note(nt, dur, vel=vel, gain=gain), t0 + rng.uniform(0, 0.03))


S = starts
D = durs

# 1 — the hook (same score as the approved test)
bars_at(S[1], S[1] + 24, ['Am', 'F', 'C', 'G', 'Am', 'F'], 'arp', gain=0.55)
bars_at(S[1] + 8, S[1] + 44, [], 'arp', theme=True, gain=0.0, mel_gain=0.42)  # melody over the progression
bars_at(S[1] + 24, S[1] + 44, ['Dm', 'E', 'Am', 'F', 'G'], 'arp', gain=0.55, pad_from=S[1] + 24, pad_gain=0.08)
single(S[1] + 44.2, ['A1', 'A2', 'E3', 'A3', 'C4', 'E4', 'A4'], dur=5.5, gain=0.4)

# 2 — the village, gentle & nostalgic, turning minor on "বাস্তবতা ছিল সম্পূর্ণ ভিন্ন"
turn = at(2, 10) - 0.4
bars_at(S[2] + 0.3, turn, ['C', 'G', 'Am', 'F'], 'arp', gain=0.45,
        melody=[(1, 0, 'E5', 2), (1, 2, 'G5', 1), (1, 3, 'E5', 1), (2, 0, 'C5', 3), (3, 0, 'A4', 2), (3, 2, 'C5', 2),
                (5, 0, 'E5', 2), (5, 2, 'D5', 2), (6, 0, 'C5', 2), (6, 2, 'E5', 2), (7, 0, 'F5', 4)], mel_gain=0.32)
single(turn + 0.2, ['D2', 'A2', 'D3', 'F3'], dur=4.5, gain=0.4)
place(pad, string_pad(['D3', 'F3', 'A3'], 3.5, attack=1.5, release=2.0, gain=0.07, seed=21), turn + 0.2)

# 3 — tea stall lightness, then growing tension; the music stops dead at the cut
bars_at(S[3] + 0.3, at(3, 2) - 0.5, ['C', 'F', 'C', 'G'], 'soft', gain=0.4)
cut = at(3, 12, 0.78)
bars_at(at(3, 2) - 0.5, at(3, 5) - 0.3, ['Am', 'E', 'Am', 'Dm'], 'soft', gain=0.38)
bars_at(at(3, 5) - 0.3, cut - 0.05, ['Am', 'Am', 'F', 'E'], 'sparse', gain=0.32, pad_from=at(3, 10), pad_gain=0.06)
single(cut + 0.6, ['A1', 'E2'], dur=3.0, gain=0.35)

# 4 — the hiding children: fragile, sparse, high
bars_at(S[4] + 0.5, S[4] + D[4] - 1.5, ['Am', 'F', 'Dm', 'E'], 'sparse', gain=0.3, pad_from=S[4] + 0.5, pad_gain=0.05)

# 5 — years of fear (minor), the other fathers (a little warmth), the bicycle (sad)
bars_at(S[5] + 0.3, at(5, 2) - 0.3, ['Dm', 'Am'], 'soft', gain=0.4)
bars_at(at(5, 2) - 0.3, at(5, 4) - 0.3, ['C', 'F', 'C', 'G'], 'arp', gain=0.38)
bars_at(at(5, 4) - 0.3, S[5] + D[5] - 1.0, ['Am', 'F', 'Dm', 'E'], 'soft', gain=0.4, pad_from=at(5, 13), pad_gain=0.07)

# 6 — why she stayed: tender, ending hopeful
bars_at(S[6] + 0.3, S[6] + D[6] - 1.0, ['F', 'C', 'Dm', 'Am', 'F', 'C', 'G', 'C'], 'soft', gain=0.42, pad_from=at(6, 9) - 1, pad_gain=0.07,
        melody=[(4, 0, 'C5', 2), (4, 2, 'A4', 2), (5, 0, 'G4', 4), (6, 0, 'B4', 2), (6, 2, 'D5', 2), (7, 0, 'E5', 4)], mel_gain=0.3)

# 7 — time flows; then the distance; Eid; the complaint
bars_at(S[7] + 0.3, at(7, 6) - 0.3, ['C', 'G', 'Am', 'F'], 'flow', bar=3.0, gain=0.4)
bars_at(at(7, 6) - 0.3, at(7, 13) - 0.3, ['Am', 'F', 'C', 'G'], 'soft', gain=0.38)
bars_at(at(7, 13) - 0.3, at(7, 16) - 0.3, ['F', 'C', 'G', 'C'], 'arp', gain=0.36)
bars_at(at(7, 16) - 0.3, S[7] + D[7] - 1.0, ['Dm', 'E', 'Am', 'F', 'Dm', 'E'], 'soft', gain=0.4, pad_from=at(7, 19), pad_gain=0.07)

# 8 — an ordinary day… the stroke (silence + thud) … the hospital … the earrings (main theme)
fall = at(8, 2, 0.8)
bars_at(S[8] + 0.3, fall - 1.0, ['Am', 'F'], 'soft', gain=0.35)
bars_at(at(8, 6) - 0.5, at(8, 11) - 0.3, ['Dm', 'Am', 'F', 'E'], 'soft', gain=0.36, pad_from=at(8, 6), pad_gain=0.06)
bars_at(at(8, 11) - 0.3, S[8] + D[8] - 0.5, [], 'arp', theme=True, gain=0.42, mel_gain=0.36, pad_from=at(8, 15) - 2, pad_gain=0.08)

# 9 — confrontation: held breath under Hasan; Amena's answer carries the theme; strings at Rahim's tear
place(pad, string_pad(['A2', 'E3', 'A3'], at(9, 4) - S[9], attack=3.0, release=2.0, gain=0.05, seed=91), S[9] + 0.3)
bars_at(at(9, 5) - 0.5, S[9] + D[9] - 0.8, [], 'soft', theme=True, gain=0.36, mel_gain=0.3, pad_from=at(9, 15) - 1, pad_gain=0.09)

# 10 — night, regret: quiet, high, slow
bars_at(S[10] + 0.5, S[10] + D[10] - 1.0, ['Am', 'F', 'C', 'G'], 'sparse', gain=0.3, pad_from=at(10, 16) - 4, pad_gain=0.07)

# 11 — home again, play (major) … the memory that isn't there … goodbye
bars_at(S[11] + 0.3, at(11, 5) - 0.3, ['F', 'C', 'G', 'C'], 'arp', gain=0.38)
bars_at(at(11, 5) - 0.3, at(11, 8) - 0.3, ['Am', 'Dm'], 'sparse', gain=0.3)
bars_at(at(11, 8) - 0.3, S[11] + D[11] - 1.0, ['Am', 'F', 'Dm', 'E'], 'soft', gain=0.4, pad_from=at(11, 17), pad_gain=0.08)

# 12 — sunset tea: the warm theme, then the lost time
bars_at(S[12] + 0.3, at(12, 3) - 0.3, ['F', 'C', 'Dm', 'Am'], 'soft', gain=0.38)
bars_at(at(12, 3) - 0.3, at(12, 16) - 0.3, [], 'arp', theme=True, gain=0.38, mel_gain=0.33, pad_from=at(12, 13), pad_gain=0.07)
bars_at(at(12, 16) - 0.3, S[12] + D[12] - 0.5, ['Am', 'F', 'G', 'Am'], 'soft', gain=0.4, pad_from=at(12, 16), pad_gain=0.08)

# 13 — the closing message: the full theme, a last long chord
end13 = bars_at(S[13] + 0.3, S[13] + D[13] - 6, [], 'arp', theme=True, gain=0.42, mel_gain=0.36, pad_from=S[13] + 8, pad_gain=0.08)
single(min(end13, S[13] + D[13] - 6), ['A1', 'A2', 'E3', 'A3', 'C4', 'E4', 'A4'], dur=6.0, gain=0.4)

score = highpass(reverb(piano + pad, seconds=2.8, wet=0.3), 45)

# dip the music under narration (ready for the voiceover), rise a little in pauses
env = np.full(N, 0.85)
lines = [(S[1] + a, S[1] + b) for a, b in HOOK_LINES]
for sid in range(2, 14):
    lines += [(S[sid] + L['start'], S[sid] + L['end']) for L in scenes[sid]['lines']]
for a, b in lines:
    env[int(SR * max(0, a - 0.25)):int(SR * (b + 0.35))] = 0.55
k = int(SR * 0.4)
env = np.convolve(env, np.ones(k) / k, mode='same')
# silence right after the blow in scene 3 and at the moment Rahim falls
for c, d in [(cut, 1.2), (fall, 1.5)]:
    i0, i1 = int(SR * (c - 0.05)), int(SR * (c + d))
    env[i0:i1] *= np.linspace(0.05, 1, i1 - i0) ** 3
score *= env[:, None]
fade = np.ones(N)
fade[:int(SR * 1.5)] = np.linspace(0, 1, int(SR * 1.5)) ** 2
fe = int(SR * TOTAL)
fade[fe - int(SR * 3):fe] = np.linspace(1, 0, int(SR * 3)) ** 1.5
fade[fe:] = 0
score *= fade[:, None]
peak = np.abs(score).max()
score = score / peak * 0.85
write_raw(os.path.join(OUT, 'full_score.wav'), score[: int(SR * TOTAL)])

# ------------------------------------------------------------------ ambience + effects
sfx = np.zeros((N, 2))


def amb(sid, kind, a=None, b=None, gain=1.0):
    t0 = S[sid] + (0 if a is None else a)
    t1 = S[sid] + (D[sid] if b is None else b)
    sec = max(0.5, t1 - t0)
    if kind == 'day':
        x = sfx_air(sec, 0.012 * gain, seed=sid) + sfx_birds(sec, 0.022 * gain, seed=sid)
    elif kind == 'evening':
        x = sfx_air(sec, 0.012 * gain, seed=sid) + sfx_birds(sec, 0.012 * gain, seed=sid + 50, density=0.15) + sfx_crickets(sec, 0.006 * gain, seed=sid)
    elif kind == 'night':
        x = sfx_crickets(sec, 0.016 * gain, seed=sid) + sfx_air(sec, 0.006 * gain, seed=sid)
    elif kind == 'hospital':
        x = sfx_room_tone(sec, 0.02 * gain, seed=sid)
    elif kind == 'hospital_night':
        x = sfx_room_tone(sec, 0.016 * gain, seed=sid) + sfx_crickets(sec, 0.006 * gain, seed=sid)
    elif kind == 'office':
        x = sfx_room_tone(sec, 0.014 * gain, seed=sid)
    else:
        x = sfx_air(sec, 0.01 * gain, seed=sid)
    m = len(x)
    ramp = int(SR * 0.8)
    if m > 2 * ramp:
        x[:ramp] *= np.linspace(0, 1, ramp)[:, None]
        x[-ramp:] *= np.linspace(1, 0, ramp)[:, None]
    place(sfx, x, t0)


def ev(t, clip, g=1.0):
    place(sfx, clip, t, g)


rel = lambda sid, i, f=0.0: at(sid, i, f) - S[sid]  # noqa: E731

# 1 hook: ward tone, spoon taps, Hasan's footsteps (same as the approved test)
amb(1, 'hospital')
for i, tt in enumerate([3.5, 6.7]):
    ev(S[1] + tt + 0.05, sfx_spoon_clink(seed=i, gain=0.16))
for i, tt in enumerate([8.75, 9.3, 9.85]):
    ev(S[1] + tt, sfx_footstep(seed=i, gain=0.2 - i * 0.03))
# 2 village day / bazaar
amb(2, 'day', 0, rel(2, 10) - 0.3)
amb(2, 'evening', rel(2, 10) - 0.3)
# 3 tea stall, home quarrels, evening, the stove, the walk, the cut
amb(3, 'day', 0, rel(3, 5) - 0.4)
amb(3, 'evening', rel(3, 5) - 0.4, rel(3, 12, 0.78))
ev(at(3, 0) + 3.0, sfx_spoon_clink(seed=5, gain=0.08))
place(sfx, sfx_fire(at(3, 12, 0.78) - at(3, 8) + 0.2, gain=0.03), at(3, 8) - 0.2)
for i in range(5):
    ev(at(3, 5) + i * 0.48, sfx_sandal(seed=i, gain=0.14))
for i in range(4):
    ev(at(3, 11) - 0.2 + i * 0.5, sfx_sandal(seed=10 + i, gain=0.16))
ev(at(3, 12, 0.8), sfx_slap(gain=0.22))
# 4 night room
amb(4, 'night')
for i in range(4):
    ev(at(4, 4) + i * 0.55, sfx_footstep(seed=20 + i, gain=0.08))
# 5 time, road, sandals in the yard, the bicycle bell
amb(5, 'evening', 0, rel(5, 6) - 0.3)
amb(5, 'day', rel(5, 6) - 0.3)
for i in range(5):
    ev(at(5, 5, 0.35) + i * 0.45, sfx_sandal(seed=30 + i, gain=0.2))
ev(at(5, 13) + 0.6, sfx_bell(gain=0.08))
# 6 night thinking, coin into the clay bank, morning
amb(6, 'night', 0, rel(6, 7) - 0.2)
amb(6, 'day', rel(6, 7) - 0.2)
ev(at(6, 7, 0.3), sfx_coin(gain=0.12))
# 7 time passes … phone call … Eid … evening complaint
amb(7, 'day', 0, rel(7, 4) - 0.2)
amb(7, 'office', rel(7, 4) - 0.2, rel(7, 5) - 0.3)
amb(7, 'day', rel(7, 5) - 0.3, rel(7, 16) - 0.3)
amb(7, 'evening', rel(7, 16) - 0.3)
ev(at(7, 7) - 0.1, sfx_phone_ring(gain=0.05, seconds=1.3))
for i in range(4):
    ev(at(7, 13) - 0.3 + i * 0.45, sfx_footstep(seed=40 + i, gain=0.1))
# 8 bazaar, the fall, the hospital, nights, the gold shop
amb(8, 'day', 0, rel(8, 6) - 0.3)
amb(8, 'hospital', rel(8, 6) - 0.3, rel(8, 11) - 0.3)
amb(8, 'hospital_night', rel(8, 11) - 0.3, rel(8, 14) - 0.3)
amb(8, 'hospital', rel(8, 14) - 0.3, rel(8, 15) - 0.2)
amb(8, 'office', rel(8, 15) - 0.2)
ev(fall + 0.05, sfx_thud(gain=0.3))
for i in range(6):
    ev(at(8, 2, 0.85) + i * 0.3, sfx_footstep(seed=50 + i, gain=0.12))
for i in range(4):
    ev(at(8, 8) - 0.3 + i * 0.35, sfx_footstep(seed=60 + i, gain=0.12))
ev(at(8, 15, 0.68), sfx_coin(gain=0.06))
# 9 / 10 hospital day / night
amb(9, 'hospital')
for i, tt in enumerate([1.3, 1.85, 2.4]):
    ev(S[9] + tt, sfx_footstep(seed=70 + i, gain=0.14))
amb(10, 'hospital_night')
ev(at(10, 0, 0.3), sfx_spoon_clink(seed=8, gain=0.05))
# 11 home again (stick taps), play, evening goodbye
amb(11, 'day', 0, rel(11, 8) - 0.3)
amb(11, 'evening', rel(11, 8) - 0.3)
for i in range(7):
    ev(at(11, 0) + i * 0.9, sfx_stick(seed=i, gain=0.07))
for i in range(6):
    ev(at(11, 17) - 0.3 + i * 0.5, sfx_footstep(seed=80 + i, gain=0.1 - i * 0.012))
# 12 day, then the sunset veranda with tea cups
amb(12, 'day', 0, rel(12, 3) - 0.3)
amb(12, 'evening', rel(12, 3) - 0.3)
# 13 ending ambience
amb(13, 'day', 0, rel(13, 1) - 0.1)
amb(13, 'evening', rel(13, 1) - 0.1, rel(13, 2) - 0.2)
amb(13, 'night', rel(13, 2) - 0.2, rel(13, 3) - 0.2)
amb(13, 'evening', rel(13, 3) - 0.2)

sfx = reverb(sfx, seconds=0.8, wet=0.15, seed=5)
sfx[int(SR * TOTAL):] = 0
write_raw(os.path.join(OUT, 'full_sfx.wav'), sfx[: int(SR * TOTAL)])
print(f'total {TOTAL:.1f} s; scenes start at', {k: round(v, 1) for k, v in starts.items()})
