import type { MusicTrackId } from '../types/dukaan';

export interface MusicTrackMeta {
  id: MusicTrackId;
  name: string;
  vibe: string;
  bpm: number;
}

export const COMMERCIAL_TRACKS: MusicTrackMeta[] = [
  { id: 'dhol_pop', name: 'Desi Dhol & Bass Pop', vibe: 'Festive Bazaar Beat', bpm: 118 },
  { id: 'tech_pulse', name: 'Modern Tech Showcase', vibe: 'Crisp Synth Groove', bpm: 124 },
  { id: 'boutique_lounge', name: 'Velvet Boutique Lounge', vibe: 'Warm Luxury Chords', bpm: 96 },
  { id: 'food_hype', name: 'Street Food Hype', vibe: 'Punchy Clap & Bass', bpm: 128 },
  { id: 'none', name: 'No Background Music', vibe: 'Silent / Voice Only', bpm: 0 },
];

export async function synthesizeCommercialTrack(
  trackId: MusicTrackId,
  durationSec: number
): Promise<AudioBuffer | null> {
  if (trackId === 'none') return null;

  const sampleRate = 44100;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const offline = new OfflineAudioContext(2, totalSamples, sampleRate);

  const meta = COMMERCIAL_TRACKS.find((t) => t.id === trackId) ?? COMMERCIAL_TRACKS[0];
  const stepSec = 60 / meta.bpm / 2; // 8th-note grid
  const totalSteps = Math.floor(durationSec / stepSec);

  const master = offline.createGain();
  master.gain.setValueAtTime(0.32, 0);
  // Smooth fade-out on final 1.2s
  if (durationSec > 2) {
    master.gain.setValueAtTime(0.32, durationSec - 1.2);
    master.gain.linearRampToValueAtTime(0.001, durationSec);
  }
  master.connect(offline.destination);

  const triggerKick = (t: number, punch = 135) => {
    const osc = offline.createOscillator();
    const g = offline.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(punch, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.85, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + 0.2);
  };

  const triggerSnareClap = (t: number) => {
    const bufferSize = Math.floor(sampleRate * 0.11);
    const noiseBuf = offline.createBuffer(1, bufferSize, sampleRate);
    const out = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) out[i] = Math.random() * 2 - 1;
    const src = offline.createBufferSource();
    src.buffer = noiseBuf;
    const filter = offline.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, t);
    const g = offline.createGain();
    g.gain.setValueAtTime(0.4, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    src.connect(filter).connect(g).connect(master);
    src.start(t);
  };

  const triggerHat = (t: number) => {
    const bufferSize = Math.floor(sampleRate * 0.04);
    const noiseBuf = offline.createBuffer(1, bufferSize, sampleRate);
    const out = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) out[i] = Math.random() * 2 - 1;
    const src = offline.createBufferSource();
    src.buffer = noiseBuf;
    const filter = offline.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7500, t);
    const g = offline.createGain();
    g.gain.setValueAtTime(0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    src.connect(filter).connect(g).connect(master);
    src.start(t);
  };

  const triggerSynthNote = (t: number, freq: number, dur: number, wave: OscillatorType, vol = 0.22) => {
    const osc = offline.createOscillator();
    const g = offline.createGain();
    const filter = offline.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t);
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(filter).connect(g).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  // Musical patterns tailored per track style
  const scaleDhol = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66]; // D minor pentatonic
  const scaleTech = [130.81, 164.81, 196.0, 246.94, 261.63, 329.63]; // C maj7
  const scaleLounge = [220.0, 261.63, 329.63, 392.0, 440.0]; // A min7

  for (let s = 0; s < totalSteps; s++) {
    const t = s * stepSec;
    const barStep = s % 8;

    if (trackId === 'dhol_pop') {
      if (barStep === 0 || barStep === 3 || barStep === 6) triggerKick(t, 160);
      if (barStep === 2 || barStep === 6) triggerSnareClap(t);
      if (s % 2 === 1) triggerHat(t);
      if (barStep === 0 || barStep === 2 || barStep === 4 || barStep === 7) {
        const note = scaleDhol[(s + barStep) % scaleDhol.length];
        triggerSynthNote(t, note * 2, stepSec * 1.3, 'triangle', 0.24);
      }
      if (barStep === 0) triggerSynthNote(t, 73.42, stepSec * 3.5, 'sawtooth', 0.16);
    } else if (trackId === 'tech_pulse') {
      if (s % 2 === 0) triggerKick(t, 130);
      if (barStep === 2 || barStep === 6) triggerSnareClap(t);
      triggerHat(t);
      const note = scaleTech[s % scaleTech.length];
      triggerSynthNote(t, note * 1.5, stepSec * 0.9, 'sawtooth', 0.14);
      if (barStep === 0 || barStep === 4) {
        triggerSynthNote(t, 65.41, stepSec * 3, 'triangle', 0.22);
      }
    } else if (trackId === 'boutique_lounge') {
      if (barStep === 0 || barStep === 5) triggerKick(t, 105);
      if (barStep === 4) triggerSnareClap(t);
      if (barStep === 0 || barStep === 4) {
        const root = scaleLounge[Math.floor(s / 8) % scaleLounge.length];
        triggerSynthNote(t, root, stepSec * 3.8, 'sine', 0.2);
        triggerSynthNote(t, root * 1.25, stepSec * 3.8, 'sine', 0.15);
        triggerSynthNote(t, root * 1.5, stepSec * 3.8, 'triangle', 0.12);
      }
    } else if (trackId === 'food_hype') {
      if (barStep === 0 || barStep === 2 || barStep === 4 || barStep === 6) triggerKick(t, 150);
      if (barStep === 2 || barStep === 6) triggerSnareClap(t);
      triggerHat(t);
      if (barStep % 2 === 0) {
        const note = scaleDhol[(s * 2) % scaleDhol.length];
        triggerSynthNote(t, note * 2, stepSec * 0.85, 'square', 0.11);
      }
    }
  }

  return offline.startRendering();
}
