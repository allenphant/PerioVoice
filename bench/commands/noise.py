"""Copy a clip set with steady pink noise at a fixed loudness gap. This is not clinic noise.

python3 bench/commands/noise.py CLIPS SET DB [EVERY]   writes CLIPS/SET-DBdb (needs numpy, soundfile)
"""
import json, pathlib, sys
import numpy as np, soundfile

root, name, db, every = pathlib.Path(sys.argv[1]), sys.argv[2], float(sys.argv[3]), int((sys.argv + ['1'])[4])
out = root / f'{name}-{sys.argv[3]}db'
out.mkdir(exist_ok=True)
clips = json.loads((root / name / 'list.json').read_text())[::every]
for i, clip in enumerate(clips):
    pcm, rate = soundfile.read(root / name / clip['file'], dtype='float32')
    rng = np.random.default_rng(i)
    spectrum = np.fft.rfft(rng.standard_normal(len(pcm)))
    spectrum[1:] /= np.sqrt(np.arange(1, len(spectrum)))
    noise = np.fft.irfft(spectrum, len(pcm))
    loud = np.abs(pcm) > .02  # leave pauses out of the speech level
    noise *= np.sqrt(np.mean(pcm[loud] ** 2)) / 10 ** (db / 20) / np.std(noise)
    mix = pcm + noise
    soundfile.write(out / clip['file'], mix / max(1, np.abs(mix).max()), rate, subtype='PCM_16')
(out / 'list.json').write_text(json.dumps(clips, ensure_ascii=False, indent=0))
print(out, len(clips))
