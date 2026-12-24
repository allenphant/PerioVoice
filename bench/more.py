"""Make extra digit clips for compare.mjs. Audio is written outside the repository.

python3 bench/more.py /tmp/clips   (needs ffmpeg, mbrola and mbrola-cn1)

piper: the committed Piper clips at other speeds, pitches, volumes, echo and noise.
voice: new random sequences from mbrola cn1, diphones recorded from two people.
"""
import json, random, subprocess, sys, pathlib
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).parent
OUT = pathlib.Path(sys.argv[1])
DIGITS = '零一二三四五六七八九'
SOUND = {'0': ('l', 'ing', 2), '1': ('y', 'i', 1), '2': (None, 'er', 4), '3': ('s', 'an', 1), '4': ('s', 'ii', 4),
         '5': ('w', 'u', 3), '6': ('l', 'iu', 4), '7': ('q', 'i', 1), '8': ('b', 'a', 1), '9': ('j', 'iu', 3)}
TONE = {1: [(0, 1.25), (100, 1.22)], 2: [(0, .9), (40, .95), (98, 1.25)],
        3: [(0, .85), (50, .68), (98, .8)], 4: [(0, 1.35), (98, .75)]}
ONSET = {'l': .25, 'y': .25, 's': .42, 'w': .25, 'q': .42, 'b': .12, 'j': .3}
VARIANTS = {'orig': 'anull', 'slow85': 'atempo=0.85', 'fast115': 'atempo=1.15', 'fast130': 'atempo=1.3',
            'low': 'asetrate=13600,aresample=16000', 'high': 'asetrate=18000,aresample=16000',
            'quiet': 'volume=0.1', 'echo': 'aecho=0.8:0.5:40|70:0.25|0.15'}


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *map(str, args)], check=True)


def noisy(source, path, level, seed, first='anull'):
    ffmpeg('-i', source, '-f', 'lavfi', '-i', f'anoisesrc=c=pink:r=16000:a={level}:s={seed}', '-filter_complex',
           f'[0]{first}[a];[a][1]amix=inputs=2:duration=first:normalize=0', '-ac', 1, '-ar', 16000, path)


def piper(folder):
    jobs = []
    for clip in json.loads((HERE / 'neural/result.json').read_text()):
        source, name = HERE / 'neural' / clip['file'], clip['file'][:-4]
        for key, filters in VARIANTS.items():
            path = folder / f'{name}-{key}.wav'
            jobs.append((clip['expected'], path, lambda s=source, p=path, f=filters: ffmpeg('-i', s, '-af', f, '-ar', 16000, p)))
        for level in (.01, .04):
            path = folder / f'{name}-noise{level}.wav'
            jobs.append((clip['expected'], path, lambda s=source, p=path, a=level: noisy(s, p, a, 3)))
    return jobs


def sequence(kind, rng):
    text = ''
    while len(text) < 36:
        if kind == 'random':
            text += str(rng.randrange(10))
        else:  # PD then AL, with equal pairs as common as one step apart
            pd = rng.choices(range(1, 10), [3, 14, 24, 22, 14, 9, 6, 4, 2])[0]
            text += str(pd) + str(min(9, pd + rng.choice([0, 0, 1, 1, 2])))
    return text


def speak(text, path, ms, seed, shift, noise, pause):
    rng, lines = random.Random(seed), ['_ 150']
    for i, digit in enumerate(text):
        onset, final, tone = SOUND[digit]
        last = i % 6 == 5
        if tone == 3 and i + 1 < len(text) and SOUND[text[i + 1]][2] == 3 and not last:
            tone = 2
        length = ms * shift * rng.uniform(.88, 1.12) * (1.15 if last else 1)
        start = length * ONSET.get(onset, 0)
        if onset:
            lines.append(f'{onset} {start:.0f}')
        pitch = 230 * rng.uniform(.95, 1.05)
        lines.append(f'{final} {length - start:.0f} ' + ' '.join(f'{at} {pitch * by:.0f}' for at, by in TONE[tone]))
        lines.append(f'_ {rng.uniform(60, 220) if last else pause:.0f}')
    raw = path.with_suffix('.raw.wav')
    run = subprocess.run(['mbrola', '-e', '/usr/share/mbrola/cn1/cn1', '-', '-.wav'],
                         input='\n'.join(lines + ['_ 300', '']).encode(), capture_output=True)
    raw.write_bytes(run.stdout)
    rate = int.from_bytes(run.stdout[24:28], 'little')
    filters = f'asetrate={rate * shift:.0f},aresample=16000,volume=0.8'
    if noise:
        noisy(raw, path, noise, seed, filters)
    else:
        ffmpeg('-i', raw, '-af', filters, '-ac', 1, '-ar', 16000, path)
    raw.unlink()


def voice(folder):
    jobs, seed = [], 9000
    for kind in ('pairs', 'random'):
        for ms, pause in ((200, 0), (250, 0), (300, 0), (350, 0), (300, 200)):
            for name, shift, noise in (('plain', 1, 0), ('low', .84, 0), ('noise', 1, .03)):
                for take in range(2):
                    seed += 1
                    text = sequence(kind, random.Random(seed))
                    path = folder / f'{kind}-{ms}{"paused" if pause else ""}-{name}-{take}.wav'
                    jobs.append((''.join(DIGITS[int(c)] for c in text), path,
                                 lambda a=(text, path, ms, seed, shift, noise, pause): speak(*a)))
    return jobs


for key, build in (('piper', piper), ('voice', voice)):
    folder = OUT / key
    folder.mkdir(parents=True, exist_ok=True)
    jobs = build(folder)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda job: job[2](), jobs))
    (folder / 'list.json').write_text(json.dumps([dict(file=path.name, expected=text) for text, path, _ in jobs], ensure_ascii=False))
    print(key, len(jobs), 'clips')
