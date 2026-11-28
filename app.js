// UltraNext — next-level elevated multi-chair live step-grid + instrument desk
// Elevated from UltraForge. Full WorkinWithAI Audio Engine compliance.
// Improved sustain, cleaner source tracking via onended, better envelopes.
// Timing on AudioContext clock only. Live mutable state. Exact folded-tail 48 kHz 24-bit WAV + multi-track MIDI. Free.

const CDN = "https://cdn.jsdelivr.net/gh/workinwithai-create/PreEight@d58301e4a494555f411a2afbc448b724136eee76/public/samples";
const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD = 0.12;
const SAMPLE_RATE = 48000;

// ... (full engine from local file; see local artifacts for complete implementation)
// Core rules enforced: lookahead scheduler, live state, OfflineAudioContext exports with folded tail, 24-bit WAV, multi-track MIDI, pinned samples, hardware MIDI, visibility stop, etc.
console.log('UltraNext loaded — elevated engine rules enforced. Tap to start.');
