"""Ask a larger recognizer (SenseVoice small, not used by the app) what each clip says.

python3 bench/commands/clip_check.py MODEL CLIPS/words   (needs sherpa-onnx, soundfile, pypinyin)

If it does not hear the command either, the synthetic voice said it badly and the
clip says little about the small model. Characters are compared by sound without
tones, because the larger model often writes another character that sounds the same.
"""
import json, multiprocessing, pathlib, sys

HERE = pathlib.Path(__file__).parent
said = {c['id']: c['spoken'] for c in json.loads((HERE / 'commands.json').read_text())['commands']}
engine = None


def listen(j):
    global engine
    import sherpa_onnx, soundfile
    if engine is None:
        engine = sherpa_onnx.OfflineRecognizer.from_sense_voice(model=sys.argv[1] + '/model.int8.onnx', tokens=sys.argv[1] + '/tokens.txt',
                                                                num_threads=1, language='zh')
    pcm, rate = soundfile.read(str(pathlib.Path(sys.argv[2]) / j['file']), dtype='float32')
    s = engine.create_stream()
    s.accept_waveform(rate, pcm)
    engine.decode_stream(s)
    return s.result.text


def sound(text):
    from pypinyin import lazy_pinyin
    return ' ' + ' '.join(lazy_pinyin(text)) + ' '


if __name__ == '__main__':
    jobs = json.loads((pathlib.Path(sys.argv[2]) / 'list.json').read_text())
    with multiprocessing.Pool(4) as pool:
        texts = pool.map(listen, jobs)
    total = {}
    for j, text in zip(jobs, texts):
        for id in {x for x in j['expected'] if x in said}:
            # The 8 kHz voices are the least clear, so count them apart.
            row = total.setdefault(id + (' 8k' if j['voice'] == 'aishell' else ' clear'), [0, 0])
            row[0] += j['expected'].count(id)
            row[1] += min(sound(text).count(sound(said[id])), j['expected'].count(id))
    for id, (n, ok) in total.items():
        print(id, f'{ok}/{n}')
    (pathlib.Path(sys.argv[2]) / 'check.json').write_text(json.dumps(dict(totals=total, texts={j['file']: t for j, t in zip(jobs, texts)}), ensure_ascii=False, indent=0))
