import json, sys, urllib.request, concurrent.futures as cf, pathlib
key=open(sys.argv[1]).read().strip(); out=pathlib.Path(sys.argv[2]); txt=open(sys.argv[3]).read()
INSTR=("Narrateur français de vidéo courte type TikTok, accent de France métropolitaine. Ton complice, vivant et un peu amusé, comme quelqu'un qui raconte une anecdote incroyable à un ami. Rythme assez vif, petites pauses dramatiques sur les points de suspension, appuie les chiffres. Ton constant du début à la fin.")
def run(t):
    b=dict(model="google/gemini-3.8-flash-tts",voice="Charon",instructions=INSTR,input=txt,response_format="wav")
    r=urllib.request.Request("https://openrouter.ai/api/v1/audio/speech",data=json.dumps(b).encode(),headers={"Authorization":f"Bearer {key}","Content-Type":"application/json"})
    (out/f"charon_v4_take{t}.wav").write_bytes(urllib.request.urlopen(r,timeout=300).read()); return t
with cf.ThreadPoolExecutor(3) as ex: print(list(ex.map(run,(1,2,3))))
