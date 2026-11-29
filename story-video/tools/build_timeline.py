"""Turn script/voiceover_script.md into src/data/timeline.json.

Every scene is split into subtitle lines (sentences; long sentences split at a comma).
Timings are ESTIMATED from text length until the real voiceover exists; then
tools/align_voice.py overwrites them with measured timings and this file is not needed.
"""
import json
import os
import re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'script', 'voiceover_script.md')
OUT = os.path.join(ROOT, 'src', 'data', 'timeline.json')

CPS = 13.0  # narration speed, characters (code points) per second
MAX_LINE = 78  # longest subtitle line before splitting at a comma

# Who speaks each dialogue paragraph (lines starting with "—"), in order, per scene.
SPEAKERS = {
    1: ['hasanAdult'],
    3: ['rahim', 'amena', 'rahim'],
    4: ['hasanKid', 'hasanKid', 'amena'],
    5: ['hasanKid', 'amena', 'hasanKid'],
    7: ['hasanAdult', 'rahimOld'],
    9: ['hasanAdult', 'amenaOld', 'amenaOld'],
    10: ['rahimOld', 'rahimOld', 'amenaOld', 'amenaOld'],
    11: ['rahimOld', 'hasanAdult'],
    12: ['rahimOld', 'amenaOld'],
}


def split_sentences(par: str):
    parts = re.findall(r'[^।?!]+[।?!]?', par)
    out = []
    for p in (x.strip() for x in parts):
        if not p:
            continue
        if len(p) > MAX_LINE and ',' in p:
            # split at the comma closest to the middle
            commas = [m.start() for m in re.finditer(',', p)]
            mid = min(commas, key=lambda c: abs(c - len(p) / 2))
            out += [p[: mid + 1].strip(), p[mid + 1:].strip()]
        else:
            out.append(p)
    return out


def main():
    md = open(SRC, encoding='utf-8').read()
    blocks = re.split(r'\n## scene(\d\d)[^\n]*\n', md)
    scenes = []
    t_global = 0.0
    for i in range(1, len(blocks), 2):
        num = int(blocks[i])
        body = blocks[i + 1]
        head = md[md.index(f'## scene{blocks[i]}'):].split('\n', 1)[0]
        title = head.split(':', 1)[1].strip()
        text = body.split('**Text:**', 1)[1].split('\n---')[0].strip()
        paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
        speakers = list(SPEAKERS.get(num, []))
        lines = []
        t = 1.0  # establishing beat before the first words
        for pi, par in enumerate(paragraphs):
            dialogue = par.startswith('—')
            who = speakers.pop(0) if dialogue else 'narrator'
            sents = split_sentences(par)
            if dialogue:
                t += 0.25
            for si, s in enumerate(sents):
                n = len(s.replace('—', '').strip())
                dur = max(1.4, n / CPS)
                lines.append({'text': s, 'start': round(t, 2), 'end': round(t + dur, 2), 'who': who, 'par': pi})
                t += dur + (0.3 if si < len(sents) - 1 else 0.0)
            t += 0.75 if dialogue else 0.6
        assert not speakers, f'scene {num}: unused speakers {speakers}'
        duration = round(t + 0.8, 2)
        scenes.append({'id': num, 'title': title, 'start': round(t_global, 2), 'duration': duration, 'lines': lines})
        t_global += duration
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump({'fps': 30, 'estimated': True, 'scenes': scenes}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for s in scenes:
        print(f"scene{s['id']:02d} {s['duration']:6.1f}s  {len(s['lines']):3d} lines  {s['title']}")
    print(f'total {t_global / 60:.1f} min')


if __name__ == '__main__':
    main()
