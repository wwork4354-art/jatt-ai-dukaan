import React, { useRef, useState } from 'react';
import { ImagePlus, Mic, Music, Square, Trash2, Volume2, Wand2 } from 'lucide-react';
import type { MusicTrackId, VoiceLang } from '../types/dukaan';
import { COMMERCIAL_TRACKS, synthesizeCommercialTrack } from '../utils/adMusicSynth';

interface VideoStudioPanelProps {
  durationSec: 10 | 15;
  extraPhotos: string[];
  musicTrack: MusicTrackId;
  voiceLang: VoiceLang;
  voiceScript: string;
  hasRecordedVoice: boolean;
  onDurationChange: (dur: 10 | 15) => void;
  onAddExtraPhotos: (files: FileList) => void;
  onRemoveExtraPhoto: (index: number) => void;
  onMusicChange: (id: MusicTrackId) => void;
  onVoiceLangChange: (lang: VoiceLang) => void;
  onVoiceScriptChange: (script: string) => void;
  onAutoScript: () => void;
  onRecordedVoiceReady: (buffer: AudioBuffer | null) => void;
}

export const VideoStudioPanel: React.FC<VideoStudioPanelProps> = ({
  durationSec,
  extraPhotos,
  musicTrack,
  voiceLang,
  voiceScript,
  hasRecordedVoice,
  onDurationChange,
  onAddExtraPhotos,
  onRemoveExtraPhoto,
  onMusicChange,
  onVoiceLangChange,
  onVoiceScriptChange,
  onAutoScript,
  onRecordedVoiceReady,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTestingMusic, setIsTestingMusic] = useState(false);
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const testAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);

  const handleTestVoiceTTS = () => {
    if (!('speechSynthesis' in window)) {
      setMicError('Text-to-Speech is not supported in this browser.');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!voiceScript.trim()) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(voiceScript.trim());
    utter.lang = voiceLang;
    utter.rate = 1.0;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handleToggleTestMusic = async (trackId: MusicTrackId) => {
    if (testAudioCtxRef.current) {
      void testAudioCtxRef.current.close();
      testAudioCtxRef.current = null;
      if (isTestingMusic) {
        setIsTestingMusic(false);
        return;
      }
    }
    if (trackId === 'none') return;
    setIsTestingMusic(true);
    try {
      const ctx = new AudioContext();
      testAudioCtxRef.current = ctx;
      const buf = await synthesizeCommercialTrack(trackId, 5);
      if (buf && testAudioCtxRef.current === ctx) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.onended = () => setIsTestingMusic(false);
        src.start(0);
      } else {
        setIsTestingMusic(false);
      }
    } catch {
      setIsTestingMusic(false);
    }
  };

  const handleMicToggle = async () => {
    setMicError(null);
    if (isRecordingMic && mediaRecRef.current) {
      mediaRecRef.current.stop();
      setIsRecordingMic(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        const arrBuf = await blob.arrayBuffer();
        const decodeCtx = new AudioContext();
        const decoded = await decodeCtx.decodeAudioData(arrBuf);
        void decodeCtx.close();
        onRecordedVoiceReady(decoded);
      };
      mediaRecRef.current = rec;
      rec.start();
      setIsRecordingMic(true);
    } catch {
      setMicError('Microphone access denied. You can still export with upbeat background music & TTS preview.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Multi-Photo Reel & Duration */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Auto Video Ad Reel
            </h2>
            <p className="text-xs text-slate-500">
              Turns your poster or 3–5 product photos into an animated status ad
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {([10, 15] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onDurationChange(d)}
                className={`min-h-[38px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors font-mono-tabular ${
                  durationSec === d
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {d}s Video
              </button>
            ))}
          </div>
        </div>

        {/* Extra Photos Uploader (Up to 4 additional photos = 5 total scenes) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Additional Product Photos ({extraPhotos.length}/4 added)
            </span>
            <label className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer">
              <ImagePlus className="w-4 h-4 text-emerald-700" />
              <span>Add Photos (3–5)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  if (e.target.files?.length) onAddExtraPhotos(e.target.files);
                }}
                className="sr-only"
              />
            </label>
          </div>

          {extraPhotos.length > 0 ? (
            <div className="grid grid-cols-4 gap-2.5">
              {extraPhotos.map((src, idx) => (
                <div
                  key={`${src.slice(0, 24)}-${idx}`}
                  className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100"
                >
                  <img
                    src={src}
                    alt={`Scene ${idx + 2}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveExtraPhoto(idx)}
                    aria-label="Remove scene photo"
                    className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              Your main poster photo is animated automatically with smooth zoom/pan, pulsing sale stickers, and bouncing price tag. Add up to 4 more product photos for a multi-scene reel.
            </p>
          )}
        </div>
      </div>

      {/* Built-in Ad Voiceover (Urdu / Hindi / English) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Promo Voiceover (Urdu / Hindi / English)
            </h2>
            <p className="text-xs text-slate-500">
              Zero-cost browser speech preview + mic voice recording for video export
            </p>
          </div>

          <button
            type="button"
            onClick={onAutoScript}
            className="min-h-[38px] px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
          >
            <Wand2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>Auto-Write Script</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
          {(
            [
              { id: 'ur-PK', label: 'Urdu (اردو)' },
              { id: 'hi-IN', label: 'Hindi (हिन्दी)' },
              { id: 'en-PK', label: 'English' },
            ] as { id: VoiceLang; label: string }[]
          ).map((vl) => (
            <button
              key={vl.id}
              type="button"
              onClick={() => onVoiceLangChange(vl.id)}
              className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                voiceLang === vl.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {vl.label}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          dir="auto"
          value={voiceScript}
          onChange={(e) => onVoiceScriptChange(e.target.value)}
          placeholder="Write your shop offer announcement..."
          className="w-full p-3.5 rounded-2xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none"
        />

        {micError && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
            {micError}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleTestVoiceTTS}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 inline-flex items-center gap-2"
          >
            <Volume2 className="w-4 h-4 text-emerald-700" />
            <span>{isSpeaking ? 'Stop TTS Voice' : 'Preview TTS Voice'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleMicToggle()}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
              isRecordingMic
                ? 'bg-rose-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {isRecordingMic ? <Square className="w-3.5 h-3.5 fill-current" /> : <Mic className="w-4 h-4" />}
            <span>{isRecordingMic ? 'Stop Recording' : 'Record Mic Voice'}</span>
          </button>

          {hasRecordedVoice && (
            <button
              type="button"
              onClick={() => onRecordedVoiceReady(null)}
              className="min-h-[40px] px-3 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50"
            >
              Clear Mic Voice
            </button>
          )}
        </div>
      </div>

      {/* Upbeat Commercial Background Music */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Commercial Background Music
            </h2>
            <p className="text-xs text-slate-500">
              Synthesized 100% in-browser and embedded directly into your video export
            </p>
          </div>
          <Music className="w-5 h-5 text-emerald-700" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {COMMERCIAL_TRACKS.map((track) => {
            const active = musicTrack === track.id;
            return (
              <div
                key={track.id}
                className={`rounded-2xl border p-3 flex items-center justify-between gap-2 transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-50/50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onMusicChange(track.id)}
                  className="text-left flex-1 min-w-0"
                >
                  <div className="text-xs font-bold text-slate-900 truncate">{track.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {track.vibe}
                    {track.bpm > 0 && ` · ${track.bpm} BPM`}
                  </div>
                </button>
                {track.id !== 'none' && (
                  <button
                    type="button"
                    onClick={() => void handleToggleTestMusic(track.id)}
                    className="min-h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 shrink-0"
                  >
                    {isTestingMusic && active ? 'Stop' : 'Listen'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
