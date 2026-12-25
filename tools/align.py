"""Align faster-whisper word timings (voix/words.json) with the episode script.
Usage: align.py <slug>

Display words carry `|n` = number of TTS tokens they cover (e.g. TDCU|4 = "T, D, C, U"; |0 = not spoken).
Output: episodes/<slug>/video/timeline.json  (per beat: per-display-word timings).
"""
import json, re, sys, unicodedata, difflib, pathlib, subprocess
from ffmpeg_bin import ffmpeg

root = pathlib.Path(__file__).resolve().parents[1]
ep = root / "episodes" / sys.argv[1]
words = json.load(open(ep / "voix/words.json", encoding="utf-8"))["words"]
script = (ep / "script.md").read_text(encoding="utf-8")
tts_block = re.search(r"## Texte envoyé au TTS.*?```\n(.*?)```", script, re.S).group(1).strip().splitlines()

# Display lines (one per beat): voix/display.txt if present, else the TTS lines themselves.
# Annotate a display word with |n when it covers n TTS tokens (e.g. TDCU|4, 2~400|4: ~ = non-breaking space).
dfile = ep / "voix" / "display.txt"
# Phonetic spellings written for the TTS only are shown with their real spelling ("Uteau" is read, "Uto" is displayed).
PHONETIC = {"Uteau": "Uto"}
def spelled(line):
    for k, v in PHONETIC.items():
        line = re.sub(rf"\b{k}\b", v, line)
    return line
DISPLAY = [spelled(l) for l in (dfile.read_text(encoding="utf-8").strip().splitlines() if dfile.exists() else tts_block)]


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", t)


tts_tokens = []  # (beat, token)
for b, line in enumerate(tts_block):
    for tok in line.split():
        if norm(tok):
            tts_tokens.append((b, norm(tok)))
wt = [(norm(w["w"]), w) for w in words if norm(w["w"])]

# Needleman-Wunsch
n, m = len(tts_tokens), len(wt)
GAP = -0.45
def sim(a, b):
    if a == b:
        return 1.0
    r = difflib.SequenceMatcher(None, a, b).ratio()
    return (r - 0.55) * 2 if r > 0.55 else -0.7
S = [[0.0] * (m + 1) for _ in range(n + 1)]
P = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    S[i][0] = i * GAP; P[i][0] = 1
for j in range(1, m + 1):
    S[0][j] = j * GAP; P[0][j] = 2
for i in range(1, n + 1):
    for j in range(1, m + 1):
        d = S[i - 1][j - 1] + sim(tts_tokens[i - 1][1], wt[j - 1][0])
        u = S[i - 1][j] + GAP
        l = S[i][j - 1] + GAP
        best = max(d, u, l)
        S[i][j] = best
        P[i][j] = 0 if best == d else (1 if best == u else 2)
i, j = n, m
match = {}
while i > 0 or j > 0:
    if i > 0 and j > 0 and P[i][j] == 0:
        if sim(tts_tokens[i - 1][1], wt[j - 1][0]) > 0:
            match[i - 1] = wt[j - 1][1]
        i -= 1; j -= 1
    elif i > 0 and (j == 0 or P[i][j] == 1):
        i -= 1
    else:
        j -= 1

# times per tts token (interpolate the unmatched)
tt = [None] * n
for k, w in match.items():
    tt[k] = [w["start"], w["end"]]
k = 0
while k < n:
    if tt[k] is None:
        a = k
        while k < n and tt[k] is None:
            k += 1
        t0 = tt[a - 1][1] if a > 0 else 0.0
        t1 = tt[k][0] if k < n else words[-1]["end"]
        cnt = k - a
        for q in range(cnt):
            tt[a + q] = [t0 + (t1 - t0) * q / cnt, t0 + (t1 - t0) * (q + 1) / cnt]
    else:
        k += 1
# Whisper often starts a word inside the pause before it (or ends it inside the next pause): snap the edges
# out of the real silences of final.wav so a caption word never lights up before it is heard.
def silences(wav):
    r = subprocess.run([ffmpeg(), "-i", str(wav), "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"], capture_output=True, encoding="utf-8", errors="replace")
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r.stderr)]
    en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r.stderr)]
    return list(zip(st, en))
snapped = 0
for s0, s1 in silences(ep / "voix/final.wav"):
    for t in tt:
        if s0 <= t[0] < s1 and t[1] > s1 + 0.05:
            t[0] = s1; snapped += 1
        if s0 < t[1] <= s1 and t[0] < s0 - 0.05:
            t[1] = s0
print(f"snapped {snapped} word starts out of silences", file=sys.stderr)
matched = len(match)
print(f"matched {matched}/{n} tts tokens ({m} whisper words)", file=sys.stderr)

# display words
beats = []
cursor = 0
for b, line in enumerate(DISPLAY):
    dw = []
    for raw in line.split():
        cnt = 1
        mm = re.match(r"^(.*)\|(\d+)([^\w]*)$", raw)
        txt = raw
        if mm:
            txt = mm.group(1) + mm.group(3)
            cnt = int(mm.group(2))
        if not norm(txt) and dw:
            dw[-1] = (dw[-1][0] + "\u00a0" + txt, dw[-1][1])
            continue
        dw.append((txt.replace("~", "\u00a0"), cnt))
    # words without |n count 1 token each EXCEPT: handled via explicit annotations only
    total = sum(c for _, c in dw)
    expect = sum(1 for bb, _ in tts_tokens if bb == b)
    if total != expect:
        print(f"WARNING beat {b+1}: display covers {total} tokens, tts has {expect}", file=sys.stderr)
    out = []
    cursor = sum(1 for bb, _ in tts_tokens if bb < b)
    for txt, cnt in dw:
        if not cnt and out:  # |0: shown but not spoken (a role in brackets), lit with the word before it
            out.append({**out[-1], "w": txt})
            continue
        a, z = cursor, min(cursor + cnt - 1, n - 1)
        out.append({"w": txt, "start": round(tt[a][0], 3), "end": round(tt[z][1], 3)})
        cursor += cnt
    beats.append({"id": f"{b+1:02d}", "words": out})
# fix drift if counts mismatched: resync cursor to the beat start
json.dump({"duration": words[-1]["end"], "beats": beats}, open(ep / "video/timeline.json", "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=1)
for bt in beats:
    print(bt["id"], round(bt["words"][0]["start"], 2), round(bt["words"][-1]["end"], 2), " ".join(w["w"] for w in bt["words"])[:60])
