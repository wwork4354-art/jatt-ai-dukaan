import type { BackgroundTheme, MusicTrackId, PosterConfig } from '../types/dukaan';
import { synthesizeCommercialTrack } from './adMusicSynth';
import { getAspectDimensions, renderPosterCanvas } from './posterRenderer';

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image for video export.'));
    img.src = src;
  });
}

export interface VideoExportOptions {
  config: PosterConfig;
  theme: BackgroundTheme;
  durationSec: 10 | 15;
  musicTrack: MusicTrackId;
  recordedVoiceBuffer: AudioBuffer | null;
  includeWatermark: boolean;
  onProgress: (pct: number) => void;
}

export async function exportAnimatedVideoAd(options: VideoExportOptions): Promise<{
  blob: Blob;
  extension: string;
}> {
  const {
    config,
    theme,
    durationSec,
    musicTrack,
    recordedVoiceBuffer,
    includeWatermark,
    onProgress,
  } = options;

  const { width, height } = getAspectDimensions(config.aspect, 'video');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not initialize video canvas.');

  // Load main product photo + up to 4 extra photos
  const urls = [config.productImageUrl, ...config.extraPhotos].filter(Boolean).slice(0, 5);
  const loadedImages: HTMLImageElement[] = [];
  for (const url of urls) {
    try {
      const img = await loadImageElement(url);
      loadedImages.push(img);
    } catch {
      // Skip unreadable photo
    }
  }

  // Prepare Web Audio Mix (Synthesized Commercial Music + Optional Mic Voiceover)
  const audioCtx = new AudioContext();
  const dest = audioCtx.createMediaStreamDestination();
  const musicBuffer = await synthesizeCommercialTrack(musicTrack, durationSec);

  if (musicBuffer) {
    const src = audioCtx.createBufferSource();
    src.buffer = musicBuffer;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(recordedVoiceBuffer ? 0.45 : 0.85, 0);
    src.connect(gain).connect(dest);
    src.start(0);
  }

  if (recordedVoiceBuffer) {
    const voiceSrc = audioCtx.createBufferSource();
    voiceSrc.buffer = recordedVoiceBuffer;
    const voiceGain = audioCtx.createGain();
    voiceGain.gain.setValueAtTime(1.15, 0);
    voiceSrc.connect(voiceGain).connect(dest);
    voiceSrc.start(0.25);
  }

  const canvasStream = canvas.captureStream(30);
  const combinedTracks = [...canvasStream.getVideoTracks()];
  if (musicBuffer || recordedVoiceBuffer) {
    combinedTracks.push(...dest.stream.getAudioTracks());
  }
  const combinedStream = new MediaStream(combinedTracks);

  const mimeCandidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4',
  ];
  const selectedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  const recorder = new MediaRecorder(
    combinedStream,
    selectedMime ? { mimeType: selectedMime, videoBitsPerSecond: 3_500_000 } : undefined
  );

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const recordingDone = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      void audioCtx.close();
      resolve(new Blob(chunks, { type: selectedMime || 'video/webm' }));
    };
    recorder.onerror = () => {
      void audioCtx.close();
      reject(new Error('Video recording failed in this browser.'));
    };
  });

  recorder.start(250);

  const startMs = performance.now();
  const totalMs = durationSec * 1000;

  await new Promise<void>((resolve) => {
    const renderFrame = () => {
      const elapsedMs = performance.now() - startMs;
      const elapsedSec = Math.min(durationSec, elapsedMs / 1000);
      renderPosterCanvas(ctx, width, height, config, theme, {
        includeWatermark,
        animTimeSec: elapsedSec,
        totalVideoSec: durationSec,
        images: loadedImages,
      });

      onProgress(Math.min(99, Math.round((elapsedMs / totalMs) * 100)));

      if (elapsedMs < totalMs) {
        requestAnimationFrame(renderFrame);
      } else {
        resolve();
      }
    };
    requestAnimationFrame(renderFrame);
  });

  recorder.stop();
  const blob = await recordingDone;
  onProgress(100);
  const extension = selectedMime.includes('mp4') ? 'mp4' : 'webm';
  return { blob, extension };
}
