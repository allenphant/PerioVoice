"""Make synthetic Mandarin clips of digits and spoken commands. Audio stays outside the repository.

python3 bench/commands/synth.py VOICES OUT SET   (needs ffmpeg, sherpa-onnx, numpy, soundfile)

VOICES holds the unpacked sherpa-onnx tts-models releases kokoro-multi-lang-v1_1,
vits-icefall-zh-aishell3 and matcha-icefall-zh-baker, plus vocos-22khz-univ.onnx.
SET is words (every candidate between digits), digits (digits only), teeth (six
digits then 下一顆, tooth after tooth), mixed (the recommended words together),
single (each command said alone), talk (sentences
to a patient or assistant with none of the commands) or session (all ten commands
where they belong).
"""
import json, multiprocessing, pathlib, random, subprocess, sys

HERE = pathlib.Path(__file__).parent
DIGITS = '零一二三四五六七八九'
PAUSE = {'none': '', 'short': '，', 'long': '。'}
KOKORO = range(3, 103)  # 100 Mandarin speakers, 24 kHz
AISHELL = range(174)  # 174 Mandarin speakers, 8 kHz (telephone band)


def pairs(n, rng):
    """PD then AL, with equal pairs as common as one step apart."""
    out = ''
    for _ in range(n):
        pd = rng.choices(range(1, 10), [3, 14, 24, 22, 14, 9, 6, 4, 2])[0]
        out += str(pd) + str(min(9, pd + rng.choice([0, 0, 1, 1, 2])))
    return out


def job(folder, name, voice, sid, speed, pause, parts):
    """parts mixes digit strings with command ids."""
    commands = {c['id']: c['spoken'] for c in json.loads((HERE / 'commands.json').read_text())['commands']}
    expected, said = [], ''
    for i, part in enumerate(parts):
        if part.isdigit():
            expected += [DIGITS[int(c)] for c in part]
            said += ''.join(DIGITS[int(c)] for c in part)
        else:
            expected.append(part)
            said += commands[part]
        said += PAUSE[pause] if i + 1 < len(parts) else '。'
    return dict(file=name + '.wav', voice=voice, sid=sid, speed=speed, pause=pause, said=said, expected=expected, folder=str(folder))


def words(folder):
    jobs, rng = [], random.Random(1)
    for n, c in enumerate(json.loads((HERE / 'commands.json').read_text())['commands']):
        kokoro, aishell = rng.sample(KOKORO, 5), rng.sample(AISHELL, 25)
        voices = [('kokoro', s) for s in kokoro] + [('aishell', s) for s in aishell] + [('matcha', 0)] * 3
        for i, (voice, sid) in enumerate(voices):
            parts = [pairs(2, rng)]
            for _ in range(3):
                parts += [c['id'], pairs(2, rng)]
            jobs.append(job(folder, f'{n:02}-{voice}-{i}', voice, sid, rng.choice([.9, 1, 1.15]), list(PAUSE)[i % 3], parts))
    return jobs


def digits(folder):
    jobs, rng = [], random.Random(2)
    for i, (voice, sid) in enumerate([('kokoro', s) for s in KOKORO][::4] + [('aishell', s) for s in AISHELL][::2] + [('matcha', 0)] * 9):
        parts = [pairs(3, rng) if i % 3 else ''.join(str(rng.randrange(10)) for _ in range(6)) for _ in range(6)]
        jobs.append(job(folder, f'{i:03}-{voice}', voice, sid, rng.choice([.9, 1, 1.15, 1.3]), rng.choice(['none', 'short']), parts))
    return jobs


def teeth(folder):
    jobs, rng = [], random.Random(3)
    for i, (voice, sid) in enumerate([('kokoro', s) for s in KOKORO][1::4] + [('aishell', s) for s in AISHELL][1::2] + [('matcha', 0)] * 9):
        parts = []
        for _ in range(7):
            parts += [pairs(3, rng), '下一顆']
        jobs.append(job(folder, f'{i:03}-{voice}', voice, sid, rng.choice([.9, 1, 1.15, 1.3]), list(PAUSE)[i % 3], parts))
    return jobs


def mixed(folder):
    jobs, rng = [], random.Random(4)
    voices = [('kokoro', s) for s in KOKORO][2::3] + [('aishell', s) for s in rng.sample(AISHELL, 60)] + [('matcha', 0)] * 6
    for i, (voice, sid) in enumerate(voices):
        parts = []
        for _ in range(4):
            for _ in range(3):
                parts.append(pairs(1, rng))
                bleed = rng.choice(['出血', '沒有出血', '', ''])
                if bleed:
                    parts.append(bleed)
            parts.append('下一顆')
            other = rng.choice(['返回', '前往', '跳過', '刪除', '重來'])
            parts.append(other)
            if other == '前往':  # a tooth number
                parts.append(str(rng.randint(1, 4)) + str(rng.randint(1, 8)))
        # Join neighbouring digit pairs, so pauses fall only around commands.
        joined = []
        for part in parts:
            if joined and part.isdigit() and joined[-1].isdigit():
                joined[-1] += part
            else:
                joined.append(part)
        jobs.append(job(folder, f'{i:03}-{voice}', voice, sid, rng.choice([.9, 1, 1.15, 1.3]), rng.choice(['none', 'short']), joined))
    return jobs


def single(folder):
    jobs, rng = [], random.Random(5)
    known = json.loads((HERE / 'commands.json').read_text())['commands']
    chosen = [c for c in known if c['group'] in ('暫停', '繼續', '確認', '取消') or c['id'] == '繼續']
    chosen += [c for c in known if c['id'] in ('下一顆', '出血', '返回', '前往', '跳過', '重來')]
    for n, c in enumerate(chosen):
        voices = [('kokoro', s) for s in rng.sample(KOKORO, 20)] + [('aishell', s) for s in rng.sample(AISHELL, 40)] + [('matcha', 0)] * 3
        for i, (voice, sid) in enumerate(voices):
            jobs.append(job(folder, f'{n:02}-{voice}-{i}', voice, sid, [.9, 1, 1.15][i % 3], 'none', [c['id']]))
    return jobs


def talk(folder):
    lines = (HERE / 'talk.txt').read_text().split()
    jobs, rng = [], random.Random(6)
    for i, line in enumerate(lines):
        for voice, sid in [('kokoro', s) for s in rng.sample(KOKORO, 2)] + [('aishell', s) for s in rng.sample(AISHELL, 4)] + [('matcha', 0)]:
            j = job(folder, f'{i:02}-{voice}-{sid}', voice, sid, rng.choice([1, 1.15, 1.3]), 'none', [])
            jobs.append({**j, 'said': line})
    return jobs


def session(folder):
    jobs, rng = [], random.Random(7)
    voices = [('kokoro', s) for s in KOKORO][::3] + [('aishell', s) for s in rng.sample(AISHELL, 60)] + [('matcha', 0)] * 6
    for i, (voice, sid) in enumerate(voices):
        parts = []
        for _ in range(3):
            parts += [pairs(3, rng)] + rng.choice([['出血'], []]) + ['下一顆']
            parts += rng.choice([['暫停', '繼續'], ['暫停', '繼續'], ['取消'], ['重來'], ['跳過'], ['返回']])
        parts += [pairs(3, rng), '確認']
        jobs.append(job(folder, f'{i:03}-{voice}', voice, sid, rng.choice([.9, 1, 1.15, 1.3]), rng.choice(['none', 'short']), parts))
    return jobs


engines = {}


def engine(voice):
    if voice not in engines:
        import sherpa_onnx as s
        root = pathlib.Path(sys.argv[1])
        at = lambda name: str(next(p for p in (root / name, root / name / name) if (p / 'tokens.txt').exists())) + '/'
        if voice == 'kokoro':
            d = at('kokoro-multi-lang-v1_1')
            m = dict(kokoro=s.OfflineTtsKokoroModelConfig(model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt',
                     data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict', lexicon=d + 'lexicon-us-en.txt,' + d + 'lexicon-zh.txt'))
        elif voice == 'aishell':
            d = at('vits-icefall-zh-aishell3')
            m = dict(vits=s.OfflineTtsVitsModelConfig(model=d + 'model.onnx', tokens=d + 'tokens.txt', lexicon=d + 'lexicon.txt'))
        else:
            d = at('matcha-icefall-zh-baker')
            m = dict(matcha=s.OfflineTtsMatchaModelConfig(acoustic_model=d + 'model-steps-3.onnx', vocoder=str(root / 'vocos.onnx'),
                     tokens=d + 'tokens.txt', lexicon=d + 'lexicon.txt', dict_dir=d + 'dict'))
        engines[voice] = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=1, **m)))
    return engines[voice]


def speak(j):
    import numpy as np
    path = pathlib.Path(j['folder']) / j['file']
    if path.exists():
        return
    a = engine(j['voice']).generate(j['said'], sid=j['sid'], speed=j['speed'])
    pcm = np.asarray(a.samples, dtype='<f4')
    pcm = np.concatenate([np.zeros(a.sample_rate // 5, '<f4'), pcm * (.7 / max(abs(pcm).max(), 1e-6)), np.zeros(a.sample_rate // 2, '<f4')])
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(a.sample_rate), '-i', '-', '-ar', '16000', '-ac', '1', str(path)],
                   input=pcm.astype('<f4').tobytes(), check=True)


if __name__ == '__main__':
    kind = sys.argv[3]
    folder = pathlib.Path(sys.argv[2]) / kind
    folder.mkdir(parents=True, exist_ok=True)
    jobs = dict(words=words, digits=digits, teeth=teeth, mixed=mixed, single=single, talk=talk, session=session)[kind](folder)
    # Slow voices first, so the four workers finish together.
    with multiprocessing.Pool(4) as pool:
        pool.map(speak, sorted(jobs, key=lambda j: j['voice'] != 'kokoro'), chunksize=1)
    for j in jobs:
        del j['folder']
    (folder / 'list.json').write_text(json.dumps(jobs, ensure_ascii=False, indent=0))
    print(kind, len(jobs), 'clips')
