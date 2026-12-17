"""
Erzeugt eine ruhige, selbst komponierte Hintergrundmusik (keine fremden Samples, keine Lizenzfragen)
als WAV (48 kHz, Stereo) nach docs/social/audio/musik-<n>.wav.

    python3 scripts/social-music.py

Aufbau: weiche Akkordflächen (Pad) + leises Arpeggio + dezente Bassnoten, 90 BPM, 64 Sekunden, nahtlos loopbar.
"""
import os
import wave

import numpy as np

SR = 48000
OUT = os.path.join(os.getcwd(), "docs", "social", "audio")


def note(n):  # MIDI-Nummer -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def env(length, attack, release):
    e = np.ones(length)
    a, r = int(attack * SR), int(release * SR)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


def pad(freqs, dur):
    t = np.arange(int(dur * SR)) / SR
    sig = np.zeros_like(t)
    for f in freqs:
        for detune in (-0.12, 0.0, 0.12):  # leichtes Chorus
            ff = f * 2 ** (detune / 12)
            sig += 0.6 * np.sin(2 * np.pi * ff * t) + 0.15 * np.sin(2 * np.pi * 2 * ff * t)
    return sig / (len(freqs) * 3) * env(len(t), 1.2, 1.2)


def pluck(f, dur):
    t = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 5) * env(len(t), 0.005, 0.05)


def render(progression, bpm=90, bars_per_chord=2, repeats=2):
    beat = 60 / bpm
    chord_len = 4 * beat * bars_per_chord
    total = chord_len * len(progression) * repeats
    left = np.zeros(int(total * SR) + SR)
    right = np.zeros_like(left)
    pos = 0.0
    for _ in range(repeats):
        for root, third, fifth in progression:
            chord = [note(root), note(third), note(fifth)]
            p = pad([note(root + 12), note(third + 12), note(fifth + 12)], chord_len + 1.0)
            i = int(pos * SR)
            left[i:i + len(p)] += 0.55 * p
            right[i:i + len(p)] += 0.55 * p
            # Arpeggio in Achteln, abwechselnd links/rechts
            arp = [chord[0] * 2, chord[1] * 2, chord[2] * 2, chord[1] * 2]
            for k in range(int(chord_len / (beat / 2))):
                s = pluck(arp[k % 4], beat)
                j = int((pos + k * beat / 2) * SR)
                gain = 0.10 if k % 2 == 0 else 0.07
                (left if k % 2 == 0 else right)[j:j + len(s)] += gain * s
                (right if k % 2 == 0 else left)[j:j + len(s)] += gain * 0.5 * s
            # Bass auf Zählzeit 1 jedes Takts
            for b in range(bars_per_chord):
                s = pluck(chord[0] / 2, beat * 3.5) * 1.4
                j = int((pos + b * 4 * beat) * SR)
                left[j:j + len(s)] += 0.25 * s
                right[j:j + len(s)] += 0.25 * s
            pos += chord_len
    n = int(total * SR)
    left, right = left[:n], right[:n]
    stereo = np.stack([left, right], axis=1)
    stereo /= np.max(np.abs(stereo)) + 1e-9
    return (stereo * 0.8 * 32767).astype(np.int16)


def save(name, data):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(path, f"{len(data) / SR:.1f} s")


if __name__ == "__main__":
    # MIDI: A3=57, F3=53, C3=48, G3=55 ... (Am – F – C – G), freundlich und ruhig
    save("musik-1.wav", render([(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]))
    # C – G – Am – F
    save("musik-2.wav", render([(48, 52, 55), (55, 59, 62), (57, 60, 64), (53, 57, 60)], bpm=84))
