#!/usr/bin/env python3
"""Generate the chiptune audio of Fait d'hier (stdlib only).

Outputs (44.1 kHz, 16-bit, mono WAV, peak -3 dBFS):
  assets/musique/theme-geo.wav   ~32 s seamless loop, 105 BPM, C major, 14 bars
  assets/sfx/start.wav, fact.wav, checkpoint.wav, pop.wav, select.wav, ship.wav, bleep.wav

Channels for the theme: NES-like pulse lead (25% duty, vibrato, soft
envelope), triangle bass, soft triangle pad, noise hi-hat and light kick.
Run from the repo root: python3 tools/gen_audio.py  (overwrites the files in assets/)
"""
import math
import os
import random
import sys
import wave
from array import array

SR = 44100
PEAK = 10 ** (-3 / 20)  # -3 dBFS
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MUSIC_DIR = os.path.join(ROOT, "assets", "musique")
SFX_DIR = os.path.join(ROOT, "assets", "sfx")


# ---------------------------------------------------------------- primitives

def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def pulse(duty):
    def w(p):
        return 1.0 if (p % 1.0) < duty else -1.0
    return w


def triangle(p):
    return 4 * abs((p % 1.0) - 0.5) - 1


def sine(p):
    return math.sin(2 * math.pi * p)


def square_soft(p):
    return 1.0 if (p % 1.0) < 0.5 else -1.0


def voice(freq, dur, wave_fn, amp, attack=0.01, release=0.05,
          vib_rate=0.0, vib_depth=0.0, vib_delay=0.0, decay=0.0):
    """Render one note. freq may be a float or a callable f(t) -> Hz.
    attack/release are linear fades in seconds (no clicks at note edges)."""
    n = int(round(dur * SR))
    a = int(attack * SR)
    r = max(1, int(release * SR))
    out = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SR
        f = freq(t) if callable(freq) else freq
        if vib_rate and t > vib_delay:
            f *= 1 + vib_depth * math.sin(2 * math.pi * vib_rate * (t - vib_delay))
        phase += f / SR
        e = 1.0
        if a and i < a:
            e = i / a
        rem = n - i
        if rem <= r:
            e *= rem / r
        if decay:
            e *= math.exp(-decay * t)
        out[i] = amp * e * wave_fn(phase)
    return out


def mix_into(buf, seg, start, wrap=False):
    L = len(buf)
    for i, v in enumerate(seg):
        idx = start + i
        if wrap:
            idx %= L
        elif idx >= L:
            break
        buf[idx] += v


def lowpass(x, fc):
    a = 1 - math.exp(-2 * math.pi * fc / SR)
    y = 0.0
    out = []
    for v in x:
        y += a * (v - y)
        out.append(y)
    return out


def normalize(x, peak=PEAK):
    m = max(abs(v) for v in x) or 1.0
    g = peak / m
    return [v * g for v in x]


def write_wav(path, x):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pcm = array("h", (int(round(max(-1.0, min(1.0, v)) * 32767)) for v in x))
    if sys.byteorder == "big":
        pcm.byteswap()
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"wrote {path}  ({len(x) / SR:.3f} s)")


# ---------------------------------------------------------------- theme loop

BPM = 105                 # ~100 BPM, chosen so 14 bars are exactly 32.0 s
BEAT = 60.0 / BPM
BARS = 14
BEATS_TOTAL = BARS * 4
LOOP_N = int(round(BEATS_TOTAL * BEAT * SR))  # 1411200 samples = 32.0 s

# Chord per 2-bar block: I vi IV V (first 8 bars), IV V I (bars 9-14)
CHORDS = [
    # name, pad notes, bass root, bass fifth
    ("C",  [60, 64, 67], 36, 43),
    ("Am", [57, 60, 64], 45, 52),
    ("F",  [53, 57, 60], 41, 48),
    ("G",  [55, 59, 62], 43, 50),
]
PROGRESSION = [0, 1, 2, 3, 2, 3, 0]  # 7 blocks x 2 bars = 14 bars

# Melody: per bar, list of (midi, beats). Each bar sums to 4 beats.
MELODY = [
    [(76, 1), (79, 1), (84, 2)],
    [(83, 1), (81, 1), (79, 2)],
    [(81, 2), (84, 1), (83, 1)],
    [(81, 1), (79, 1), (76, 2)],
    [(77, 2), (81, 1), (79, 1)],
    [(77, 1), (76, 1), (74, 2)],
    [(74, 1), (76, 1), (79, 1), (83, 1)],
    [(79, 2), (74, 2)],
    [(81, 2), (79, 1), (77, 1)],
    [(76, 2), (77, 2)],
    [(79, 2), (83, 1), (86, 1)],
    [(86, 2), (83, 2)],
    [(76, 1), (79, 1), (84, 2)],
    [(79, 2), (72, 2)],
]


def build_theme():
    rng = random.Random(20261204)
    lead = [0.0] * LOOP_N
    bass = [0.0] * LOOP_N
    pad = [0.0] * LOOP_N
    perc = [0.0] * LOOP_N

    # Lead: 25% pulse, gentle vibrato, soft attack/release.
    lead_wave = pulse(0.25)
    for bar, notes in enumerate(MELODY):
        t_beat = bar * 4.0
        for midi, dur in notes:
            start = int(round(t_beat * BEAT * SR))
            length = dur * BEAT * 0.93  # small breath between notes
            seg = voice(midi_hz(midi), length, lead_wave, amp=0.22,
                        attack=0.012, release=0.08,
                        vib_rate=5.2, vib_depth=0.006, vib_delay=0.14)
            mix_into(lead, seg, start, wrap=True)
            t_beat += dur
    lead = lowpass(lead, 4000)  # tame 25% pulse harshness

    # Bass (triangle) and pad (soft triangle), per chord block.
    for blk, idx in enumerate(PROGRESSION):
        _, pad_notes, root, fifth = CHORDS[idx]
        b0 = blk * 2 * 4.0  # first beat of the 2-bar block
        # Pad: sustained chord over the 2-bar block
        p_len = 2 * 4 * BEAT
        p_start = int(round(b0 * BEAT * SR))
        for m in pad_notes:
            seg = voice(midi_hz(m), p_len, triangle, amp=0.055,
                        attack=0.08, release=0.35)
            mix_into(pad, seg, p_start, wrap=True)
        # Bass pattern, each bar: root | fifth | root
        for bar in range(2):
            bb = b0 + bar * 4.0
            for off, midi, dur in [(0.0, root, 1.5), (2.0, fifth, 1.0),
                                   (3.0, root, 0.9)]:
                start = int(round((bb + off) * BEAT * SR))
                seg = voice(midi_hz(midi), dur * BEAT, triangle, amp=0.30,
                            attack=0.006, release=0.06)
                mix_into(bass, seg, start, wrap=True)

    # Percussion: hi-hat on every 8th, light kick on beats 1 and 3.
    for bar in range(BARS):
        for eighth in range(8):
            beat = bar * 4.0 + eighth * 0.5
            start = int(round(beat * BEAT * SR))
            amp = 0.05 if eighth % 2 else 0.025
            seg = hihat(rng, amp)
            mix_into(perc, seg, start, wrap=True)
        for beat_in_bar in (0.0, 2.0):
            start = int(round((bar * 4.0 + beat_in_bar) * BEAT * SR))
            mix_into(perc, kick(), start, wrap=True)

    mix = [lead[i] + bass[i] + pad[i] + perc[i] for i in range(LOOP_N)]
    return normalize(mix)


def hihat(rng, amp, dur=0.035):
    n = int(dur * SR)
    out = [0.0] * n
    prev = 0.0
    for i in range(n):
        x = rng.uniform(-1.0, 1.0)
        hp = x - prev          # crude high-pass: keeps the metallic top end
        prev = x
        t = i / SR
        env = math.exp(-t * 110) * (1 - i / n)
        out[i] = amp * 0.5 * hp * env
    return out


def kick(amp=0.32):
    return voice(lambda t: 45 + 75 * math.exp(-t * 28), 0.16, sine,
                 amp=amp, attack=0.0, release=0.02, decay=16)


# ---------------------------------------------------------------- SFX

def sfx_start():
    """Bright 3-note rising jingle, ~0.6 s."""
    out = []
    for m, d in [(72, 0.14), (76, 0.14), (79, 0.32)]:  # C5 E5 G5
        out += voice(midi_hz(m), d, pulse(0.25), amp=0.6,
                     attack=0.002, release=0.04)
    return out


def sfx_fact():
    """'Fact unlocked': rising arpeggio + sparkle, ~0.8 s."""
    total = int(0.8 * SR)
    buf = [0.0] * total
    rng = random.Random(7)
    for k, m in enumerate([72, 76, 79, 84, 88]):  # C5 E5 G5 C6 E6
        mix_into(buf, voice(midi_hz(m), 0.2, pulse(0.25), amp=0.45,
                            attack=0.002, release=0.08),
                 int((0.07 * k) * SR))
    mix_into(buf, voice(midi_hz(84), 0.36, pulse(0.5), amp=0.3,
                        attack=0.002, release=0.12, vib_rate=6,
                        vib_depth=0.008, vib_delay=0.1),
             int(0.42 * SR))
    for _ in range(7):  # sparkle: short random high blips
        t0 = rng.uniform(0.44, 0.74)
        f = rng.uniform(1800, 3400)
        mix_into(buf, voice(f, 0.03, pulse(0.125), amp=0.12,
                            attack=0.001, release=0.02),
                 int(t0 * SR))
    return buf


def sfx_checkpoint():
    """Short flag/checkpoint chime, ~0.4 s."""
    total = int(0.4 * SR)
    buf = [0.0] * total
    mix_into(buf, voice(midi_hz(79), 0.16, pulse(0.5), amp=0.5,
                        attack=0.002, release=0.05, decay=6), 0)
    mix_into(buf, voice(midi_hz(88), 0.28, pulse(0.5), amp=0.45,
                        attack=0.002, release=0.12, decay=5), int(0.1 * SR))
    return buf


def sfx_pop():
    """Tiny text pop, ~0.08 s: downward pitch blip."""
    return voice(lambda t: 900 * math.exp(-t * 22) + 300, 0.08,
                 pulse(0.5), amp=0.5, attack=0.001, release=0.02)


def sfx_select():
    """Menu cursor move, ~0.1 s: quick upward blip."""
    return voice(lambda t: 1000 + 500 * min(1.0, t / 0.06), 0.1,
                 pulse(0.125), amp=0.45, attack=0.002, release=0.03)


def sfx_ship():
    """Soft low horn-like square tone with fade, ~1 s."""
    n = SR
    buf = [0.0] * n
    bend = lambda t: 110 * (1 - 0.03 * math.exp(-t * 12))
    mix_into(buf, voice(bend, 1.0, square_soft, amp=0.5, attack=0.12,
                        release=0.28, vib_rate=5, vib_depth=0.008,
                        vib_delay=0.2), 0)
    mix_into(buf, voice(165, 1.0, square_soft, amp=0.18, attack=0.12,
                        release=0.28), 0)
    return lowpass(buf, 900)


def sfx_bleep():
    """TV censor bleep, 0.6 s: pure 1 kHz sine, hard-ish edges (it must sound like a cut)."""
    return voice(1000, 0.6, sine, amp=0.6, attack=0.005, release=0.01)


# ---------------------------------------------------------------- main

def main():
    theme = build_theme()
    write_wav(os.path.join(MUSIC_DIR, "theme-geo.wav"), normalize(theme))

    sfx = {
        "start.wav": sfx_start(),
        "fact.wav": sfx_fact(),
        "checkpoint.wav": sfx_checkpoint(),
        "pop.wav": sfx_pop(),
        "select.wav": sfx_select(),
        "ship.wav": sfx_ship(),
        "bleep.wav": sfx_bleep(),
    }
    for name, samples in sfx.items():
        write_wav(os.path.join(SFX_DIR, name), normalize(samples))


if __name__ == "__main__":
    main()
