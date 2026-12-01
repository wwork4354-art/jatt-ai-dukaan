import React, { useEffect, useRef, useState } from 'react';
import { Download, Film, Pause, Play, Sparkles } from 'lucide-react';
import type {
  BackgroundTheme,
  DeviceQuota,
  MusicTrackId,
  PosterAspect,
  PosterConfig,
} from '../types/dukaan';
import { getAspectDimensions, renderPosterCanvas } from '../utils/posterRenderer';
import { removeImageBackground } from '../utils/bgRemover';
import { synthesizeCommercialTrack } from '../utils/adMusicSynth';
import { loadImageElement } from '../utils/videoAdEngine';

interface PosterPreviewProps {
  config: PosterConfig;
  theme: BackgroundTheme;
  quota: DeviceQuota | null;
  activeMode: 'poster' | 'video';
  videoDuration: 10 | 15;
  musicTrack: MusicTrackId;
  voiceScript: string;
  voiceLang: string;
  isExportingVideo: boolean;
  videoProgress: number;
  onAspectChange: (aspect: PosterAspect) => void;
  onDownloadPoster: (processedImgUrl: string) => void;
  onExportVideo: (processedImgUrl: string) => void;
  onOpenPro: () => void;
}

export const PosterPreview: React.FC<PosterPreviewProps> = ({
  config,
  theme,
  quota,
  activeMode,
  videoDuration,
  musicTrack,
  voiceScript,
  voiceLang,
  isExportingVideo,
  videoProgress,
  onAspectChange,
  onDownloadPoster,
  onExportVideo,
  onOpenPro,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [processedImgUrl, setProcessedImgUrl] = useState<string>(config.productImageUrl);
  const [isRemovingBg, setIsRemovingBg] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const previewAudioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const includeWatermark = !(quota?.isPro ?? false);

  // Process 1-click background removal whenever toggle, image, or sensitivity changes
  useEffect(() => {
    let cancelled = false;
    if (!config.removeBg) {
      setProcessedImgUrl(config.productImageUrl);
      return;
    }
    setIsRemovingBg(true);
    void removeImageBackground(config.productImageUrl, config.bgSensitivity).then((result) => {
      if (!cancelled) {
        setProcessedImgUrl(result);
        setIsRemovingBg(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [config.productImageUrl, config.removeBg, config.bgSensitivity]);

  // Load images and draw static preview frame
  useEffect(() => {
    let cancelled = false;
    const urls = [processedImgUrl, ...config.extraPhotos].filter(Boolean).slice(0, 5);

    Promise.all(
      urls.map((u) => loadImageElement(u).catch(() => null))
    ).then((imgs) => {
      if (cancelled) return;
      const valid = imgs.filter((i): i is HTMLImageElement => i !== null);
      loadedImagesRef.current = valid;

      if (!isPlayingPreview && canvasRef.current) {
        const { width, height } = getAspectDimensions(config.aspect, 'video');
        canvasRef.current.width = width;
        canvasRef.current.height = height;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          renderPosterCanvas(ctx, width, height, config, theme, {
            includeWatermark,
            images: valid,
          });
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [processedImgUrl, config, theme, includeWatermark, isPlayingPreview]);

  // Stop preview animation on mode switch or unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (previewAudioCtxRef.current) {
        void previewAudioCtxRef.current.close();
        previewAudioCtxRef.current = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const stopAnimatedPreview = () => {
    setIsPlayingPreview(false);
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (previewAudioCtxRef.current) {
      void previewAudioCtxRef.current.close();
      previewAudioCtxRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const startAnimatedPreview = async () => {
    if (isPlayingPreview) {
      stopAnimatedPreview();
      return;
    }
    setIsPlayingPreview(true);

    // Play synthesized commercial music track
    try {
      const audioCtx = new AudioContext();
      previewAudioCtxRef.current = audioCtx;
      const buf = await synthesizeCommercialTrack(musicTrack, videoDuration);
      if (buf && previewAudioCtxRef.current === audioCtx) {
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        const g = audioCtx.createGain();
        g.gain.value = 0.6;
        src.connect(g).connect(audioCtx.destination);
        src.start(0);
      }
    } catch {
      // Ignore audio autoplay issues
    }

    // Speak voiceover via browser SpeechSynthesis
    if ('speechSynthesis' in window && voiceScript.trim()) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(voiceScript.trim());
      utter.lang = voiceLang;
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    }

    const startMs = performance.now();
    const totalMs = videoDuration * 1000;

    const tick = () => {
      const elapsedMs = performance.now() - startMs;
      const elapsedSec = Math.min(videoDuration, elapsedMs / 1000);

      if (canvasRef.current) {
        const { width, height } = getAspectDimensions(config.aspect, 'video');
        if (canvasRef.current.width !== width || canvasRef.current.height !== height) {
          canvasRef.current.width = width;
          canvasRef.current.height = height;
        }
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          renderPosterCanvas(ctx, width, height, config, theme, {
            includeWatermark,
            animTimeSec: elapsedSec,
            totalVideoSec: videoDuration,
            images: loadedImagesRef.current,
          });
        }
      }

      if (elapsedMs < totalMs) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        stopAnimatedPreview();
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  };

  const aspectBoxClass =
    config.aspect === '9:16'
      ? 'aspect-[9/16] max-h-[460px]'
      : config.aspect === '16:9'
        ? 'aspect-[16/9] w-full'
        : 'aspect-square max-h-[420px]';

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-5 space-y-4">
      {/* Export Aspect Size Selector */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">Export Size</span>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          {(
            [
              { id: '9:16', label: '9:16 Status' },
              { id: '1:1', label: '1:1 Post' },
              { id: '16:9', label: '16:9 Banner' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (isPlayingPreview) stopAnimatedPreview();
                onAspectChange(item.id);
              }}
              className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                config.aspect === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Canvas Stage */}
      <div className="w-full rounded-2xl bg-slate-100 border border-slate-200/70 p-3 flex items-center justify-center min-h-[300px] relative overflow-hidden">
        <canvas
          ref={canvasRef}
          className={`${aspectBoxClass} w-auto max-w-full rounded-xl shadow-md object-contain bg-slate-900`}
        />

        {isRemovingBg && (
          <div className="absolute inset-0 bg-white/75 backdrop-blur-xs flex items-center justify-center">
            <span className="text-xs font-semibold text-slate-800">Removing background...</span>
          </div>
        )}

        {activeMode === 'video' && (
          <button
            type="button"
            onClick={() => void startAnimatedPreview()}
            className="absolute bottom-5 right-5 min-h-[44px] px-4 py-2 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-2 shadow-lg backdrop-blur-sm transition-transform active:scale-95"
          >
            {isPlayingPreview ? (
              <>
                <Pause className="w-4 h-4 text-amber-400" />
                <span>Stop Preview</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-emerald-400 fill-current" />
                <span>Play {videoDuration}s Ad</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Quota & Primary Download Actions */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between text-xs text-slate-600">
          {quota?.isPro ? (
            <span className="font-medium text-emerald-700 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Pro Shopkeeper Active · Watermark-Free HD
            </span>
          ) : (
            <span>
              Free Trial ·{' '}
              <strong className="font-mono-tabular text-slate-900">
                {quota?.freePostersLeft ?? 2}/{quota?.maxFreePosters ?? 2}
              </strong>{' '}
              watermarked posters left
            </span>
          )}

          {!quota?.isPro && (
            <button
              type="button"
              onClick={onOpenPro}
              className="text-emerald-700 font-semibold hover:underline whitespace-nowrap"
            >
              Remove Watermark
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onDownloadPoster(processedImgUrl)}
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm active:scale-[0.99]"
          >
            <Download className="w-4 h-4" />
            <span>Download HD PNG</span>
          </button>

          <button
            type="button"
            disabled={isExportingVideo}
            onClick={() => onExportVideo(processedImgUrl)}
            className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm active:scale-[0.99]"
          >
            <Film className="w-4 h-4 text-amber-400" />
            <span>
              {isExportingVideo
                ? `Rendering ${videoProgress}%`
                : quota?.isPro
                  ? `Export ${videoDuration}s Video`
                  : `Export Video (Pro)`}
            </span>
          </button>
        </div>

        {theme.isPro && !quota?.isPro && (
          <p className="text-xs text-amber-700 text-center">
            Previewing Pro theme &ldquo;{theme.name}&rdquo; — upgrade to Pro (Rs. 300/mo) to export without limits.
          </p>
        )}
      </div>
    </div>
  );
};
