"""Whisper transcription with word timestamps. Usage: transcribe.py <audio> <out.json> [model]"""
import json, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
from ffmpeg_bin import ffmpeg
src, out = sys.argv[1], sys.argv[2]
m = WhisperModel(sys.argv[3] if len(sys.argv) > 3 else "large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=8)
raw = subprocess.run([ffmpeg(),'-v','error','-i',src,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
audio = np.frombuffer(raw, dtype=np.float32)
segs, info = m.transcribe(audio, language="fr", word_timestamps=True, vad_filter=False, beam_size=5)
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
json.dump({"duration": info.duration, "words": words}, open(out, "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=1)
print(len(words), "words")
