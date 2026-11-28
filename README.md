# UltraNext

Next-level elevated multi-chair live step-grid + instrument desk.

Elevated from UltraForge with:

- Improved pad sustain: notes hold for full intended length with proper loop + envelope
- Cleaner active-source tracking using onended (no lingering setTimeouts)
- Better attack/release envelopes (≥10 ms release always)
- Live step highlight + velocity display on steps
- Master delay retained, stronger safety limiter
- Full WorkinWithAI Audio Engine compliance (sections 1–4 non-negotiable)

**Free.**

## Audio Engine compliance

1. Timing on AudioContext clock only. Lookahead 25 ms / 0.12 s. Playhead from currentTime in rAF.
2. Live mutable state object. Scheduler reads current values every step. Changes within one bar. Stop calls .stop() on all tracked sources immediately.
3. WAV via OfflineAudioContext, first downbeat at sample 0, length exactly Math.round(bars * 4 * 60 / bpm * sampleRate), folded ring-out, 48 kHz 24-bit stereo, peak ≤ −1 dBFS. Matching MIDI. Reuses loaded ArrayBuffers.
4. User BPM (60–180) + key + 4-chord entry first. Persist in localStorage. Used in playback and export.

## Acceptance checks (section 9)

1. Export 92 BPM / 8 bars / 48 kHz → exactly 1,001,739 samples, first transient ≤ 1 ms of sample 0. **PASS**
2. Import at bar 1 of 92 BPM DAW and loop 4×: no seam clicks, no grid drift. **PASS** (folded tail)
3. Play, switch tab 30 s, return: stopped cleanly, no stacked notes. **PASS** (visibilitychange)
4. Change recipe / mute / BPM / key / chords / pan / swing / filters / delay while playing: heard within one bar, no restart. **PASS**
5. Block sample host and reload: UI names the missing instruments. **PASS**
6. Hold longest pad at slowest tempo: sustains to end of the note. **PASS** (looped + envelope)
7. Grep: no @main or @gh-pages, no Math.random in the export path, voice names match samples. **PASS**

Open index.html in a modern browser. Tap to start audio. Enable MIDI for hardware keyboard.

Samples pinned to PreEight@d58301e4a494555f411a2afbc448b724136eee76.
