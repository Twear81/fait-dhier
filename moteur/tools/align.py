"""Align faster-whisper word timings (words.json) with the episode script.

Display words carry `|n` = number of TTS tokens they cover (e.g. TDCU|4 = "T, D, C, U").
Output: ../src/episodes/ep01.timeline.json  (per beat: start/end + per-display-word timings).
"""
import json, re, sys, unicodedata, difflib, pathlib

root = pathlib.Path(__file__).resolve().parents[2]
words = json.load(open(root / "audio/voix/ep01/words_v4.json"))["words"]
script = (root / "script/episode-01.md").read_text()
tts_block = re.search(r"```\n(.*?)```", script, re.S).group(1).strip().splitlines()

DISPLAY = [
    "Tu viens de naître… sur l'île habitée la plus isolée du monde.",
    "Bienvenue à Tristan da Cunha. 240|3 habitants, un seul village.",
    "Tu t'appelles Uto Glass. Normal : ici, il n'existe que sept noms de famille.",
    "Tes plus proches voisins ? À plus de 2~400|4 kilomètres.",
    "Pas d'aéroport : six jours de bateau depuis Le Cap.",
    "Ton code postal, TDCU|4 1ZZ|3, a été créé juste pour commander sur Internet. Le colis, lui, met des semaines à arriver.",
    "À six ans : une seule école. La moitié de ta classe ? Tes cousins.",
    "À seize ans, tu pêches la langouste avec ton père. C'est elle qui fait vivre l'île.",
    "Mais en 1961|6, le volcan s'est réveillé. Toute l'île a été évacuée… en Angleterre.",
    "Deux ans plus tard, presque tous sont rentrés. Le port porte encore le nom du village anglais qui les avait accueillis : Calshot.",
    "À trente ans, tu te maries. Deux cents invités : presque toute l'île.",
    "Et tu vieillis au bout du monde… toujours à planter des patates.",
    "Niveau terminé. Où vas-tu naître la prochaine fois ?",
]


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
        a, z = cursor, min(cursor + cnt - 1, n - 1)
        out.append({"w": txt, "start": round(tt[a][0], 3), "end": round(tt[z][1], 3)})
        cursor += cnt
    beats.append({"id": f"{b+1:02d}", "words": out})
# fix drift if counts mismatched: resync cursor to the beat start
json.dump({"duration": words[-1]["end"], "beats": beats}, open(root / "moteur/src/episodes/ep01.timeline.json", "w"), ensure_ascii=False, indent=1)
for bt in beats:
    print(bt["id"], round(bt["words"][0]["start"], 2), round(bt["words"][-1]["end"], 2), " ".join(w["w"] for w in bt["words"])[:60])
