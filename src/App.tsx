import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Crown, Film, Image, ShieldCheck } from 'lucide-react';
import type {
  DeviceQuota,
  LanguageMode,
  MusicTrackId,
  PosterConfig,
  ShopCategoryId,
  VoiceLang,
} from './types/dukaan';
import { BG_THEMES, SHOP_TEMPLATES } from './data/dukaanTemplates';
import { getDeviceFingerprint } from './utils/deviceFingerprint';
import { dukaanApi } from './services/dukaanApi';
import { getAspectDimensions, renderPosterCanvas } from './utils/posterRenderer';
import { exportAnimatedVideoAd, loadImageElement } from './utils/videoAdEngine';
import { PosterPreview } from './components/PosterPreview';
import { PosterEditorPanel } from './components/PosterEditorPanel';
import { VideoStudioPanel } from './components/VideoStudioPanel';
import { ProModal } from './components/ProModal';
import { AdminModal } from './components/AdminModal';

function buildInitialConfig(categoryId: ShopCategoryId, langMode: LanguageMode = 'en'): PosterConfig {
  const tpl = SHOP_TEMPLATES.find((t) => t.id === categoryId) ?? SHOP_TEMPLATES[0];
  const preset = tpl.presets[langMode];
  return {
    categoryId: tpl.id,
    themeId: tpl.defaultThemeId,
    aspect: '9:16',
    langMode,
    shopName: preset.shopName,
    headline: preset.headline,
    subHeadline: preset.subHeadline,
    priceTag: preset.priceTag,
    oldPrice: preset.oldPrice,
    badgeText: preset.badgeText,
    badgeStyle: 'gold',
    phone: '0321-4383976',
    address: preset.address,
    productImageUrl: tpl.defaultImageUrl,
    removeBg: false,
    bgSensitivity: 55,
    frameStyle: 'card',
    extraPhotos: [],
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const deviceId = useMemo(() => getDeviceFingerprint(), []);
  const [activeMode, setActiveMode] = useState<'poster' | 'video'>('poster');
  const [config, setConfig] = useState<PosterConfig>(() => buildInitialConfig('mobile', 'en'));
  const [quota, setQuota] = useState<DeviceQuota | null>(null);
  const [toast, setToast] = useState<{ type: 'ok' | 'warn'; text: string } | null>(null);

  // Video Studio State
  const [videoDuration, setVideoDuration] = useState<10 | 15>(10);
  const [musicTrack, setMusicTrack] = useState<MusicTrackId>('dhol_pop');
  const [voiceLang, setVoiceLang] = useState<VoiceLang>('ur-PK');
  const [voiceScript, setVoiceScript] = useState<string>(
    SHOP_TEMPLATES[0].presets.ur.voiceScript
  );
  const [recordedVoiceBuffer, setRecordedVoiceBuffer] = useState<AudioBuffer | null>(null);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  // Modals
  const [showProModal, setShowProModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const showToast = useCallback((type: 'ok' | 'warn', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const refreshQuota = useCallback(async () => {
    try {
      const q = await dukaanApi.fetchQuota(deviceId);
      setQuota(q);
    } catch {
      // Non-blocking
    }
  }, [deviceId]);

  useEffect(() => {
    void refreshQuota();
  }, [refreshQuota]);

  const activeTheme = useMemo(
    () => BG_THEMES.find((t) => t.id === config.themeId) ?? BG_THEMES[0],
    [config.themeId]
  );

  const handleSelectCategory = (categoryId: ShopCategoryId) => {
    const tpl = SHOP_TEMPLATES.find((t) => t.id === categoryId) ?? SHOP_TEMPLATES[0];
    const preset = tpl.presets[config.langMode];
    setConfig((prev) => ({
      ...prev,
      categoryId: tpl.id,
      themeId: tpl.defaultThemeId,
      shopName: preset.shopName,
      headline: preset.headline,
      subHeadline: preset.subHeadline,
      priceTag: preset.priceTag,
      oldPrice: preset.oldPrice,
      badgeText: preset.badgeText,
      address: preset.address,
      productImageUrl: tpl.defaultImageUrl,
      removeBg: false,
    }));
    setVoiceScript(tpl.presets[voiceLang === 'en-PK' ? 'en' : 'ur'].voiceScript);
  };

  const handleLanguageSwitch = (lang: LanguageMode) => {
    const tpl = SHOP_TEMPLATES.find((t) => t.id === config.categoryId) ?? SHOP_TEMPLATES[0];
    const preset = tpl.presets[lang];
    setConfig((prev) => ({
      ...prev,
      langMode: lang,
      shopName: preset.shopName,
      headline: preset.headline,
      subHeadline: preset.subHeadline,
      badgeText: preset.badgeText,
      address: preset.address,
    }));
    if (lang === 'ur') setVoiceLang('ur-PK');
    else if (lang === 'en') setVoiceLang('en-PK');
    setVoiceScript(preset.voiceScript);
  };

  const handleUploadProductPhoto = async (file: File) => {
    try {
      const url = await readFileAsDataUrl(file);
      setConfig((prev) => ({ ...prev, productImageUrl: url }));
    } catch {
      showToast('warn', 'Could not read image file.');
    }
  };

  const handleAddExtraPhotos = async (files: FileList) => {
    const slotsLeft = Math.max(0, 4 - config.extraPhotos.length);
    const chosen = Array.from(files).slice(0, slotsLeft);
    if (chosen.length === 0) {
      showToast('warn', 'Maximum 5 total product photos reached.');
      return;
    }
    const urls = await Promise.all(chosen.map(readFileAsDataUrl));
    setConfig((prev) => ({ ...prev, extraPhotos: [...prev.extraPhotos, ...urls] }));
  };

  const handleDownloadPoster = async (processedImgUrl: string) => {
    const res = await dukaanApi.consumeExport(deviceId, 'poster');
    setQuota(res.quota);
    if (!res.ok) {
      showToast('warn', res.error || 'Free poster limit reached.');
      setShowProModal(true);
      return;
    }

    try {
      const { width, height } = getAspectDimensions(config.aspect, 'hd');
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = await loadImageElement(processedImgUrl).catch(() => null);
      renderPosterCanvas(ctx, width, height, config, activeTheme, {
        includeWatermark: !res.quota.isPro,
        images: img ? [img] : [],
      });

      const link = document.createElement('a');
      link.download = `jatt-ai-dukaan-${config.categoryId}-${config.aspect.replace(':', 'x')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast(
        'ok',
        res.quota.isPro
          ? 'HD Watermark-Free Poster downloaded!'
          : `Poster downloaded (${res.quota.freePostersLeft ?? 0} free trial left today).`
      );
    } catch {
      showToast('warn', 'Failed to render HD PNG poster.');
    }
  };

  const handleExportVideo = async (processedImgUrl: string) => {
    const check = await dukaanApi.consumeExport(deviceId, 'video');
    setQuota(check.quota);
    if (!check.ok) {
      showToast('warn', check.error || 'Video export requires Pro Shopkeeper (Rs. 300/mo).');
      setShowProModal(true);
      return;
    }

    setIsExportingVideo(true);
    setVideoProgress(0);
    try {
      const { blob, extension } = await exportAnimatedVideoAd({
        config: { ...config, productImageUrl: processedImgUrl },
        theme: activeTheme,
        durationSec: videoDuration,
        musicTrack,
        recordedVoiceBuffer,
        includeWatermark: !check.quota.isPro,
        onProgress: setVideoProgress,
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `jatt-dukaan-ad-${videoDuration}s.${extension}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast('ok', `${videoDuration}s Promo Video Ad exported!`);
    } catch (err: unknown) {
      showToast('warn', err instanceof Error ? err.message : 'Video export failed.');
    } finally {
      setIsExportingVideo(false);
      setVideoProgress(0);
    }
  };

  const handleAutoWriteScript = () => {
    const tpl = SHOP_TEMPLATES.find((t) => t.id === config.categoryId) ?? SHOP_TEMPLATES[0];
    const key: LanguageMode = voiceLang === 'en-PK' ? 'en' : 'ur';
    setVoiceScript(tpl.presets[key].voiceScript);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-slate-900">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Jatt AI Dukaan
          </a>

          {/* Zone 2: Studio Mode Switcher */}
          <nav className="hidden sm:flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveMode('poster')}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                activeMode === 'poster'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Image className="w-3.5 h-3.5" />
              <span>Poster Maker</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('video')}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                activeMode === 'video'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Video Ad Studio</span>
            </button>
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <button
            type="button"
            onClick={() => setShowProModal(true)}
            className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              quota?.isPro
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Crown className={`w-3.5 h-3.5 ${quota?.isPro ? 'text-emerald-700' : 'text-amber-400'}`} />
            <span>{quota?.isPro ? 'Pro Active' : 'Pro · Rs. 300/mo'}</span>
          </button>
        </div>

        {/* Mobile Mode Switcher Row */}
        <div className="sm:hidden px-4 pb-2.5 flex items-center gap-2">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl w-full">
            <button
              type="button"
              onClick={() => setActiveMode('poster')}
              className={`min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
                activeMode === 'poster' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <Image className="w-3.5 h-3.5" />
              <span>Poster Maker</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('video')}
              className={`min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
                activeMode === 'video' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Video Ad Studio</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-40 max-w-sm px-4 py-3 rounded-2xl shadow-lg border text-xs font-semibold ${
            toast.type === 'ok'
              ? 'bg-emerald-900 text-white border-emerald-700'
              : 'bg-amber-50 text-amber-900 border-amber-300'
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Main Studio Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5">
        {/* 7 Shop Category Templates Strip */}
        <section aria-label="Shop categories">
          <div className="flex items-center justify-between mb-2">
            <h1 className="font-display text-sm font-bold text-slate-800">
              1-Click Shop Category Templates
            </h1>
            <span className="text-xs text-slate-500 hidden sm:inline">
              Zero paid APIs · Instant Urdu &amp; English Canvas Engine
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {SHOP_TEMPLATES.map((tpl) => {
              const active = config.categoryId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectCategory(tpl.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {tpl.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Responsive 2-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Preview Stage (First on Mobile for instant visual feedback, Sticky Right on Desktop) */}
          <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-20">
            <PosterPreview
              config={config}
              theme={activeTheme}
              quota={quota}
              activeMode={activeMode}
              videoDuration={videoDuration}
              musicTrack={musicTrack}
              voiceScript={voiceScript}
              voiceLang={voiceLang}
              isExportingVideo={isExportingVideo}
              videoProgress={videoProgress}
              onAspectChange={(aspect) => setConfig((prev) => ({ ...prev, aspect }))}
              onDownloadPoster={(url) => void handleDownloadPoster(url)}
              onExportVideo={(url) => void handleExportVideo(url)}
              onOpenPro={() => setShowProModal(true)}
            />
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-7 lg:order-1">
            {activeMode === 'poster' ? (
              <PosterEditorPanel
                config={config}
                isPro={Boolean(quota?.isPro)}
                onChange={(patch) => setConfig((prev) => ({ ...prev, ...patch }))}
                onLanguageSwitch={handleLanguageSwitch}
                onUploadProductPhoto={(file) => void handleUploadProductPhoto(file)}
              />
            ) : (
              <VideoStudioPanel
                durationSec={videoDuration}
                extraPhotos={config.extraPhotos}
                musicTrack={musicTrack}
                voiceLang={voiceLang}
                voiceScript={voiceScript}
                hasRecordedVoice={Boolean(recordedVoiceBuffer)}
                onDurationChange={setVideoDuration}
                onAddExtraPhotos={(files) => void handleAddExtraPhotos(files)}
                onRemoveExtraPhoto={(idx) =>
                  setConfig((prev) => ({
                    ...prev,
                    extraPhotos: prev.extraPhotos.filter((_, i) => i !== idx),
                  }))
                }
                onMusicChange={setMusicTrack}
                onVoiceLangChange={setVoiceLang}
                onVoiceScriptChange={setVoiceScript}
                onAutoScript={handleAutoWriteScript}
                onRecordedVoiceReady={setRecordedVoiceBuffer}
              />
            )}
          </div>
        </div>
      </main>

      {/* Quiet Footer with JazzCash/EasyPaisa Info & Admin Portal */}
      <footer className="border-t border-slate-200/80 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Jatt AI Dukaan · 100% Client-Side Poster &amp; Video Ad Studio · JazzCash / EasyPaisa:{' '}
            <span className="font-mono-tabular font-semibold text-slate-700">03214383976</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAdminModal(true)}
            className="min-h-[36px] px-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>
      </footer>

      {showProModal && (
        <ProModal
          deviceId={deviceId}
          defaultShopName={config.shopName}
          quota={quota}
          onClose={() => setShowProModal(false)}
          onRefreshQuota={() => void refreshQuota()}
        />
      )}

      {showAdminModal && (
        <AdminModal
          onClose={() => setShowAdminModal(false)}
          onQuotaUpdated={() => void refreshQuota()}
        />
      )}
    </div>
  );
}
