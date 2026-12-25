"""Generates TTS takes (voice Charon) from the fenced block under "## Texte envoyé au TTS" of script.md.

Usage: tts.py <slug> [--takes N]      ->  N new takes in episodes/<slug>/voix/, numbered after the existing ones
(take1..take3 the first time, then take4..take6, ...): an existing take is never overwritten.
The key OPENROUTER_API_KEY comes from the environment or from the .env at the repo root (never printed).
"""
import argparse, concurrent.futures as cf, json, os, pathlib, re, sys, urllib.error, urllib.request, wave

root = pathlib.Path(__file__).resolve().parents[1]
INSTR = ("Narrateur français de vidéo courte type TikTok, accent de France métropolitaine. Ton complice, vivant et un peu amusé, "
         "comme quelqu'un qui raconte une anecdote incroyable à un ami. Rythme assez vif, petites pauses dramatiques sur les points de suspension, "
         "appuie les chiffres. Ton constant du début à la fin.")

ap = argparse.ArgumentParser()
ap.add_argument("slug")
ap.add_argument("--takes", type=int, default=3)
a = ap.parse_args()

key = os.environ.get("OPENROUTER_API_KEY", "")
env = root / ".env"
if not key and env.exists():
    m = re.search(r"^OPENROUTER_API_KEY=(.*)$", env.read_text(encoding="utf-8"), re.M)
    key = m.group(1).strip().strip("\"'") if m else ""
if not key:
    sys.exit("OPENROUTER_API_KEY missing (environment or .env at the repo root)")

ep = root / "episodes" / a.slug
m = re.search(r"## Texte envoyé au TTS.*?```\n(.*?)```", (ep / "script.md").read_text(encoding="utf-8"), re.S)
if not m:
    sys.exit('no fenced block under "## Texte envoyé au TTS" in script.md')
txt = m.group(1).strip()
out = ep / "voix"
out.mkdir(exist_ok=True)


def run(t):
    body = dict(model="google/gemini-3.8-flash-tts", voice="Charon", instructions=INSTR, input=txt, response_format="wav")
    r = urllib.request.Request("https://openrouter.ai/api/v1/audio/speech", data=json.dumps(body).encode(),
                               headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    try:
        audio = urllib.request.urlopen(r, timeout=300).read()
    except urllib.error.HTTPError as e:
        why = {401: "clé refusée : en créer une autre sur https://openrouter.ai/keys et la mettre dans .env",
               402: "plus de crédit : en ajouter sur https://openrouter.ai/credits"}.get(e.code, e.read().decode("utf-8", "replace")[:300])
        sys.exit(f"OpenRouter {e.code} : {why}")
    (out / f"take{t}.wav").write_bytes(audio)
    return t


existing = [int(m.group(1)) for f in out.iterdir() if (m := re.fullmatch(r"take(\d+)\.wav", f.name))]
first = max(existing, default=0) + 1
with cf.ThreadPoolExecutor(min(a.takes, 4)) as ex:
    done = list(ex.map(run, range(first, first + a.takes)))
words = len([w for w in txt.split() if re.search(r"\w", w)])
for t in done:
    with wave.open(str(out / f"take{t}.wav")) as w:
        d = w.getnframes() / w.getframerate()
    print(f"new take: voix/take{t}.wav  {d:.1f} s  {words / d:.2f} words/s")
