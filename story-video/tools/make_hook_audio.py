"""Background score + sound effects for the hook scene (≈50 s).

Score: slow, sad piano in A minor (60 bpm, one bar = 4 s), soft strings swell under
Rahim's tear, resolving on the title. Original composition, so it is free to monetize.
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from audio_lib import highpass, SR, piano_note, place, reverb, string_pad, write, write_raw, sfx_room_tone, sfx_spoon_clink, sfx_footstep  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'audio')
LEN = 50.0

# ---------------------------------------------------------------- score
bars = [
    # (chord arpeggio, pad notes or None)
    (['A2', 'E3', 'A3', 'C4', 'E4', 'C4', 'A3', 'E3'], None),  # 0  Am  hospital
    (['F2', 'C3', 'F3', 'A3', 'C4', 'A3', 'F3', 'C3'], None),  # 4  F
    (['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'], None),  # 8  C   Hasan arrives
    (['G2', 'D3', 'G3', 'B3', 'D4', 'B3', 'G3', 'D3'], None),  # 12 G   Hasan speaks
    (['A2', 'E3', 'A3', 'C4', 'E4', 'C4', 'A3', 'E3'], None),  # 16 Am
    (['F2', 'C3', 'F3', 'A3', 'C4', 'A3', 'F3', 'C3'], None),  # 20 F
    (['D2', 'A2', 'D3', 'F3', 'A3', 'F3', 'D3', 'A2'], ['D3', 'F3', 'A3']),  # 24 Dm  mother silent
    (['E2', 'B2', 'E3', 'G#3', 'B3', 'G#3', 'E3', 'B2'], ['E3', 'G#3', 'B3']),  # 28 E  the answer...
    (['A2', 'E3', 'A3', 'C4', 'E4', 'C4', 'A3', 'E3'], ['A3', 'C4', 'E4']),  # 32 Am  Rahim's tear
    (['F2', 'C3', 'F3', 'A3', 'C4', 'A3', 'F3', 'C3'], ['F3', 'A3', 'C4']),  # 36 F
    (['G2', 'D3', 'G3', 'B3', 'D4', 'B3', 'G3', 'D3'], ['G3', 'B3', 'D4']),  # 40 G   questions
]
melody = [
    # (time s, note, dur s)
    (8.0, 'E5', 2.0), (10.0, 'D5', 1.0), (11.0, 'C5', 1.0),
    (12.0, 'B4', 3.0), (15.0, 'D5', 1.0),
    (16.0, 'C5', 2.0), (18.0, 'B4', 1.0), (19.0, 'A4', 1.0),
    (20.0, 'A4', 4.0),
    (24.0, 'F5', 2.0), (26.0, 'E5', 1.0), (27.0, 'D5', 1.0),
    (28.0, 'E5', 2.0), (30.0, 'D5', 1.0), (31.0, 'B4', 1.0),
    (32.0, 'C5', 1.5), (33.5, 'B4', 0.5), (34.0, 'A4', 2.0),
    (36.0, 'A4', 1.0), (37.0, 'C5', 1.0), (38.0, 'F5', 2.0),
    (40.0, 'E5', 2.0), (42.0, 'D5', 2.0),
]

n = int(SR * (LEN + 3))
piano = np.zeros((n, 2))
pad = np.zeros((n, 2))
rng = np.random.default_rng(11)

for b, (arp, pad_notes) in enumerate(bars):
    t0 = b * 4.0
    for k, nt in enumerate(arp):
        jitter = rng.uniform(-0.012, 0.012)
        accent = 1.0 if k in (0, 4) else 0.78
        place(piano, piano_note(nt, 1.6 if k == 0 else 0.9, vel=4, gain=0.55 * accent), t0 + k * 0.5 + jitter)
    if pad_notes:
        place(pad, string_pad(pad_notes, 4.2, attack=2.2, release=2.5, gain=0.08 if b != 8 else 0.11, seed=b), t0)

for t, nt, d in melody:
    place(piano, piano_note(nt, d, vel=8, gain=0.42), t + rng.uniform(-0.008, 0.008))

# Final chord under the title (44 s): low A + Am voicing, long ring
for nt, g in [('A1', 0.5), ('A2', 0.45), ('E3', 0.35), ('A3', 0.35), ('C4', 0.32), ('E4', 0.3), ('A4', 0.28)]:
    place(piano, piano_note(nt, 5.5, vel=4, gain=g), 44.2 + rng.uniform(0, 0.03))
place(pad, string_pad(['A3', 'C4', 'E4'], 4.5, attack=1.5, release=3.0, gain=0.07, seed=99), 44.0)

mix = piano + pad
mix = highpass(reverb(mix, seconds=2.8, wet=0.3), 45)
mix = mix[: int(SR * LEN)]
fade = np.ones(len(mix))
fade[: int(SR * 1.5)] = np.linspace(0, 1, int(SR * 1.5)) ** 2
fade[-int(SR * 2.0):] = np.linspace(1, 0, int(SR * 2.0)) ** 1.5
write(os.path.join(OUT, 'hook_bgm.wav'), mix * fade[:, None], peak_db=-4)

# ---------------------------------------------------------------- sound effects (positioned on the timeline)
sfx = sfx_room_tone(LEN, gain=0.02)
# spoon tapping the bowl each time Amena scoops (feeding cycle: t = 0.3 + 3.2 n, before she stops at 9.4 s)
for i, t in enumerate([3.5, 6.7]):
    place(sfx, sfx_spoon_clink(seed=i, gain=0.16), t + 0.05)
# Hasan's footsteps into the doorway (8.6–10.2 s)
for i, t in enumerate([8.75, 9.3, 9.85]):
    place(sfx, sfx_footstep(seed=i, gain=0.2 - i * 0.03), t)
sfx = reverb(sfx, seconds=0.9, wet=0.18, seed=5)
write_raw(os.path.join(OUT, 'hook_sfx.wav'), sfx)
print('ok')
