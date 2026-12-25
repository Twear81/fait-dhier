"""Generates TTS takes (Gemini 3.8 Flash TTS, voice Charon) from the fenced block under "## Texte envoyé au TTS" of script.md.

Usage: tts.py <slug> [--takes N] [--provider google|openrouter]
N new takes in episodes/<slug>/voix/, numbered after the existing ones (take1..take3, then take4..take6, ...): never overwritten.
Same model and voice with both providers:
  google      GEMINI_API_KEY, free tier of Google AI Studio (few requests per day). Default when the key exists.
  openrouter  OPENROUTER_API_KEY, paid. Never used as a silent fallback of google.
Keys come from the environment or from the .env at the repo root (never printed).
"""
import argparse, base64, concurrent.futures as cf, json, os, pathlib, re, sys, urllib.error, urllib.request, wave

root = pathlib.Path(__file__).resolve().parents[1]
INSTR = ("Narrateur français de vidéo courte type TikTok, accent de France métropolitaine. Ton complice, vivant et un peu amusé, "
         "comme quelqu'un qui raconte une anecdote incroyable à un ami. Rythme assez vif, petites pauses dramatiques sur les points de suspension, "
         "appuie les chiffres. Ton constant du début à la fin.")

ap = argparse.ArgumentParser()
ap.add_argument("slug")
ap.add_argument("--takes", type=int, default=3)
ap.add_argument("--provider", choices=["google", "openrouter"])
a = ap.parse_args()

env = root / ".env"
env_text = env.read_text(encoding="utf-8-sig") if env.exists() else ""


def read_key(name):
    m = re.search(rf"^{name}=(.*)$", env_text, re.M)
    return os.environ.get(name) or (m.group(1).strip().strip("\"'") if m else "")


KEYS = {"google": "GEMINI_API_KEY", "openrouter": "OPENROUTER_API_KEY"}
provider = a.provider or ("google" if read_key(KEYS["google"]) else "openrouter")
key = read_key(KEYS[provider])
if not key:
    sys.exit("Aucune clé pour la voix : GEMINI_API_KEY (gratuite, https://aistudio.google.com/apikey) dans .env" if not a.provider
             else f"{KEYS[provider]} absente (.env ou environnement)")

ep = root / "episodes" / a.slug
m = re.search(r"## Texte envoyé au TTS.*?```\n(.*?)```", (ep / "script.md").read_text(encoding="utf-8"), re.S)
if not m:
    sys.exit('no fenced block under "## Texte envoyé au TTS" in script.md')
txt = m.group(1).strip()
out = ep / "voix"
out.mkdir(exist_ok=True)


HELP = {
    ("google", 429): "quota gratuit atteint. Attendre une minute ; si ça continue, le quota du jour est épuisé (remis à zéro vers 9 h, heure de Paris)",
    ("google", 400): "requête ou clé refusée",
    ("google", 403): "clé refusée : en créer une autre sur https://aistudio.google.com/apikey",
    ("openrouter", 401): "clé refusée : en créer une autre sur https://openrouter.ai/keys",
    ("openrouter", 402): "plus de crédit : en ajouter sur https://openrouter.ai/credits",
}


def request():
    if provider == "google":
        url = "https://generativelanguage.googleapis.com/v1beta/interactions"
        headers = {"x-goog-api-key": key}
        body = {
            "model": "gemini-3.8-flash-tts",
            "input": [{"type": "user_input", "content": [
                {"type": "text", "text": txt, "annotations": [{"type": "speech_metadata", "style": INSTR}]}]}],
            "response_format": {"type": "audio"},
            "generation_config": {"speech_config": [{"voice": "Charon"}]},
        }
    else:
        url = "https://openrouter.ai/api/v1/audio/speech"
        headers = {"Authorization": f"Bearer {key}"}
        body = dict(model="google/gemini-3.8-flash-tts", voice="Charon", instructions=INSTR, input=txt, response_format="wav")
    return urllib.request.Request(url, data=json.dumps(body).encode(), headers={**headers, "Content-Type": "application/json"})


def run(t):
    """None when the take is written, else the error: a failed take never loses the others."""
    try:
        audio = urllib.request.urlopen(request(), timeout=300).read()
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")
        return f"{provider} {e.code} : {HELP.get((provider, e.code), '')} {detail[:400] if e.code not in (401, 402) else ''}".strip()
    except OSError as e:
        return f"{provider} injoignable : {e}"
    if provider == "google":
        parts = [c for s in json.loads(audio).get("steps", []) if s.get("type") == "model_output"
                 for c in s.get("content", []) if c.get("type") == "audio"]
        if not parts:
            return "google : réponse sans audio, relancer"
        audio = base64.b64decode(parts[-1]["data"])
    (out / f"take{t}.wav").write_bytes(audio)


existing = [int(m.group(1)) for f in out.iterdir() if (m := re.fullmatch(r"take(\d+)\.wav", f.name))]
first = max(existing, default=0) + 1
with cf.ThreadPoolExecutor(min(a.takes, 3)) as ex:
    results = dict(zip(range(first, first + a.takes), ex.map(run, range(first, first + a.takes))))
done = [t for t, err in results.items() if not err]
words = len([w for w in txt.split() if re.search(r"\w", w)])
for t in done:
    with wave.open(str(out / f"take{t}.wav")) as w:
        d = w.getnframes() / w.getframerate()
    print(f"new take: voix/take{t}.wav  {d:.1f} s  {words / d:.2f} words/s")
errors = {err for err in results.values() if err}
if errors:
    sys.exit(f"{len(results) - len(done)} prise(s) en échec\n" + "\n".join(sorted(errors)))
