import React from 'react';
import { Eraser, ImagePlus, Lock, Sparkles } from 'lucide-react';
import type {
  BadgeStyle,
  BackgroundTheme,
  LanguageMode,
  PosterConfig,
  ProductFrameStyle,
} from '../types/shop';
import { BG_THEMES, SHOP_TEMPLATES } from '../data/shopTemplates';

interface PosterEditorPanelProps {
  config: PosterConfig;
  isPro: boolean;
  onChange: (patch: Partial<PosterConfig>) => void;
  onLanguageSwitch: (lang: LanguageMode) => void;
  onUploadProductPhoto: (file: File) => void;
}

export const PosterEditorPanel: React.FC<PosterEditorPanelProps> = ({
  config,
  isPro,
  onChange,
  onLanguageSwitch,
  onUploadProductPhoto,
}) => {
  const activeTemplate =
    SHOP_TEMPLATES.find((t) => t.id === config.categoryId) ?? SHOP_TEMPLATES[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadProductPhoto(file);
  };

  return (
    <div className="space-y-5">
      {/* Multi-Language Switcher & Quick Urdu Phrases */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Poster Text &amp; Language
            </h2>
            <p className="text-xs text-slate-500">
              Switch between English, Urdu Nastaliq, and Roman Urdu
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'ur', label: 'اردو Urdu' },
                { id: 'roman', label: 'Roman Urdu' },
              ] as const
            ).map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onLanguageSwitch(l.id)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  config.langMode === l.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* One-tap Category-Specific Urdu Headlines */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-medium text-slate-500">
              Tap to apply {activeTemplate.shortLabel} Urdu headline:
            </span>
            <span dir="rtl" className="text-xs font-semibold text-emerald-700">
              {activeTemplate.urduLabel}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeTemplate.urduQuickPhrases.map((phrase) => (
              <button
                key={phrase}
                type="button"
                dir="rtl"
                onClick={() => onChange({ headline: phrase })}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-xs font-semibold text-slate-800 transition-colors"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>

        {/* Smart Shop Form Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <div>
            <label htmlFor="dk-shop" className="block text-xs font-semibold text-slate-700 mb-1">
              Shop / Business Name
            </label>
            <input
              id="dk-shop"
              type="text"
              dir="auto"
              value={config.shopName}
              onChange={(e) => onChange({ shopName: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label htmlFor="dk-offer" className="block text-xs font-semibold text-slate-700 mb-1">
              Offer / Discount Headline
            </label>
            <input
              id="dk-offer"
              type="text"
              dir="auto"
              value={config.headline}
              onChange={(e) => onChange({ headline: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="dk-sub" className="block text-xs font-semibold text-slate-700 mb-1">
              Details / Tagline
            </label>
            <input
              id="dk-sub"
              type="text"
              dir="auto"
              value={config.subHeadline}
              onChange={(e) => onChange({ subHeadline: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label htmlFor="dk-price" className="block text-xs font-semibold text-slate-700 mb-1">
              Sale Price Tag
            </label>
            <input
              id="dk-price"
              type="text"
              value={config.priceTag}
              onChange={(e) => onChange({ priceTag: e.target.value })}
              placeholder="e.g. Rs. 1,499"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label htmlFor="dk-oldprice" className="block text-xs font-semibold text-slate-700 mb-1">
              Old Price (Strikethrough)
            </label>
            <input
              id="dk-oldprice"
              type="text"
              value={config.oldPrice}
              onChange={(e) => onChange({ oldPrice: e.target.value })}
              placeholder="e.g. Rs. 2,500"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label htmlFor="dk-badge" className="block text-xs font-semibold text-slate-700 mb-1">
              Badge Text
            </label>
            <input
              id="dk-badge"
              type="text"
              dir="auto"
              value={config.badgeText}
              onChange={(e) => onChange({ badgeText: e.target.value })}
              placeholder="MEGA SALE"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1">Badge Style</span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
              {(
                [
                  { id: 'gold', label: 'Gold' },
                  { id: 'neon', label: 'Neon' },
                  { id: 'crimson', label: 'Crimson' },
                ] as { id: BadgeStyle; label: string }[]
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onChange({ badgeStyle: b.id })}
                  className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${
                    config.badgeStyle === b.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="dk-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              Phone / WhatsApp Number
            </label>
            <input
              id="dk-phone"
              type="tel"
              value={config.phone}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="0300-1234567"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label htmlFor="dk-addr" className="block text-xs font-semibold text-slate-700 mb-1">
              Shop Address
            </label>
            <input
              id="dk-addr"
              type="text"
              dir="auto"
              value={config.address}
              onChange={(e) => onChange({ address: e.target.value })}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
        </div>
      </div>

      {/* Product Photo + 1-Click Background Remover & Frame */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Product Photo &amp; Smart Cutout
            </h2>
            <p className="text-xs text-slate-500">
              Upload your product shot and isolate it cleanly in 1 click
            </p>
          </div>
          <label className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
            <ImagePlus className="w-4 h-4" />
            <span>Upload Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <button
            type="button"
            onClick={() => onChange({ removeBg: !config.removeBg })}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              config.removeBg
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Eraser className="w-4 h-4" />
            <span>{config.removeBg ? 'Background Removed (On)' : '1-Click Remove Background'}</span>
          </button>

          {config.removeBg && (
            <div className="flex items-center gap-3 flex-1 sm:max-w-[220px]">
              <span className="text-xs text-slate-600 whitespace-nowrap">Edge Blend</span>
              <input
                type="range"
                min={25}
                max={95}
                value={config.bgSensitivity}
                onChange={(e) => onChange({ bgSensitivity: Number(e.target.value) })}
                className="w-full accent-emerald-700"
              />
            </div>
          )}
        </div>

        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-2">Product Frame</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: 'cutout', label: 'Floating Cutout' },
                { id: 'circle', label: 'Gold Circle' },
                { id: 'arch', label: 'Mughal Arch' },
                { id: 'card', label: 'Clean Card' },
              ] as { id: ProductFrameStyle; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChange({ frameStyle: f.id })}
                className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold border transition-colors ${
                  config.frameStyle === f.id
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 22 Vibrant Background Themes */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900">
            Background Themes ({BG_THEMES.length})
          </h2>
          <span className="text-xs text-slate-500">
            6 Free · 16 Pro Studio
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {BG_THEMES.map((t: BackgroundTheme) => {
            const active = config.themeId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChange({ themeId: t.id })}
                className={`group relative rounded-2xl p-2.5 text-left border transition-all min-h-[68px] flex flex-col justify-between ${
                  active
                    ? 'border-emerald-600 ring-2 ring-emerald-500/25 bg-emerald-50/40'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className="w-7 h-7 rounded-lg border border-black/10 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.bgStart}, ${t.bgEnd})`,
                    }}
                  />
                  {t.isPro && !isPro && (
                    <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-label="Pro theme" />
                  )}
                  {t.isPro && isPro && (
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-800 mt-1.5 truncate w-full">
                  {t.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
