import sys,json,subprocess,pathlib,wave,vosk
from piper import PiperVoice,SynthesisConfig
voice=PiperVoice.load(sys.argv[2])
out=pathlib.Path(__file__).parent/'neural'
rate=voice.config.sample_rate
vosk.SetLogLevel(-1)
model=vosk.Model(sys.argv[1])
digits='零一二三四五六七八九'
def distance(a,b):
 d=list(range(len(b)+1))
 for i,x in enumerate(a):
  r=[i+1]
  for j,y in enumerate(b):r.append(min(d[j+1]+1,r[-1]+1,d[j]+(x!=y)))
  d=r
 return d[-1]
report=[]
for key,seq,speed in [('repeat','34'*12,160),('fast','34'*12,235),('quadrant','343456233445343434454567334455233445343456344556'*2,185)]:
 target=''.join(digits[int(x)] for x in seq)
 pcm=[]
 for i in range(0,len(target),12):
  for chunk in voice.synthesize(" ".join(target[i:i+12]),syn_config=SynthesisConfig(length_scale=160/speed)):
   pcm.append(chunk.audio_int16_bytes)
 path=out/(key+'.wav')
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','-','-ar','16000',str(path)],input=b''.join(pcm),check=True)
 with wave.open(str(path)) as w:
  rec=vosk.KaldiRecognizer(model,16000,json.dumps(list(digits),ensure_ascii=False))
  text=''
  while data:=w.readframes(4000):
   if rec.AcceptWaveform(data):text+=json.loads(rec.Result())['text']
  text+=json.loads(rec.FinalResult())['text']
  text=text.replace(' ','')
  item=dict(file=path.name,seconds=w.getnframes()/16000,speed=speed,expected=target,recognized=text,edits=distance(text,target))
  report.append(item);print(item)
(out/'result.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
