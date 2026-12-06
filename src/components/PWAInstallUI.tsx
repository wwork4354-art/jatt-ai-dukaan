import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MoreVertical,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import type { PWAInstallState } from '../hooks/usePWAInstall';

interface HeaderInstallButtonProps {
  pwa: PWAInstallState;
  onTriggerInstall: () => void;
}

export const HeaderInstallButton: React.FC<HeaderInstallButtonProps> = ({
  pwa,
  onTriggerInstall,
}) => {
  if (pwa.isInstalled) return null;

  return (
    <button
      type="button"
      onClick={onTriggerInstall}
      className="min-h-[40px] px-3 py-2 rounded-xl border border-emerald-700/25 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
    >
      <Download className="w-3.5 h-3.5 text-emerald-700" />
      <span>Install App</span>
    </button>
  );
};

interface MobileInstallBannerProps {
  pwa: PWAInstallState;
  dismissed: boolean;
  onInstall: () => void;
  onContinueWebsite: () => void;
}

export const MobileInstallBanner: React.FC<MobileInstallBannerProps> = ({
  pwa,
  dismissed,
  onInstall,
  onContinueWebsite,
}) => {
  if (pwa.isInstalled || !pwa.isMobile || dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Install Jatt AI Shop app"
      className="fixed bottom-0 inset-x-0 z-40 p-3 pb-safe pointer-events-none"
    >
      <div className="max-w-md mx-auto bg-slate-900 text-white rounded-3xl shadow-2xl border border-white/10 p-4 pointer-events-auto">
        <div className="flex items-start gap-3">
          <img
            src="/pwa-192x192.png"
            alt="Jatt AI Shop icon"
            className="w-11 h-11 rounded-2xl shrink-0 border border-white/15"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-sm font-bold text-white leading-tight">
              Install Jatt AI Shop App
            </h3>
            <p className="text-xs text-slate-300 mt-0.5 leading-snug">
              Open faster from your home screen like a real studio app.
            </p>
          </div>
          <button
            type="button"
            onClick={onContinueWebsite}
            aria-label="Close install banner"
            className="min-h-[36px] min-w-[36px] rounded-xl text-slate-400 hover:text-white flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onContinueWebsite}
            className="min-h-[42px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 transition-colors"
          >
            Continue in Website
          </button>
          <button
            type="button"
            onClick={onInstall}
            className="min-h-[42px] px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install App</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface InstallGuideModalProps {
  pwa: PWAInstallState;
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({ pwa, onClose }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Jatt AI Shop"
              className="w-11 h-11 rounded-2xl border border-slate-200 shrink-0"
            />
            <div>
              <h2 id="install-guide-title" className="font-display text-lg font-bold text-slate-900">
                Install Jatt AI Shop
              </h2>
              <p className="text-xs text-slate-500">
                {pwa.isInAppBrowser
                  ? `Opened inside ${pwa.inAppName || 'in-app browser'}`
                  : pwa.isIOS
                    ? 'iPhone & iPad Safari Guide'
                    : 'Add to your Home Screen'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {pwa.isInAppBrowser ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p className="text-xs text-slate-600 leading-relaxed">
              {pwa.inAppName || 'In-app'} browsers block direct app installation. Open this link in{' '}
              <strong>{pwa.isIOS ? 'Safari' : 'Chrome'}</strong> to install:
            </p>
            <ol className="space-y-2.5 text-xs bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
              <li className="flex items-start gap-2.5">
                <MoreVertical className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Tap the <strong>Menu (⋮ or ⋯)</strong> or <strong>Share</strong> icon in the corner.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ExternalLink className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Select <strong>{pwa.isIOS ? 'Open in Safari' : 'Open in Chrome'}</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Tap <strong>Install App</strong> at the top of Jatt AI Shop.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => void handleCopyUrl()}
              className="w-full min-h-[44px] rounded-2xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 inline-flex items-center justify-center gap-2"
            >
              {copiedUrl ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedUrl ? 'Link Copied — Paste in Chrome/Safari' : 'Copy App Link'}</span>
            </button>
          </div>
        ) : pwa.isIOS ? (
          <div className="space-y-3">
            <ol className="space-y-2.5 text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
              <li className="flex items-start gap-2.5">
                <Share className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  1. Tap the <strong>Share</strong> button in your Safari toolbar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  2. Scroll down and tap <strong>Add to Home Screen</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  3. Tap <strong>Add</strong> to install <strong>Jatt AI Shop</strong> on your iPhone.
                </span>
              </li>
            </ol>
          </div>
        ) : (
          <div className="space-y-3">
            <ol className="space-y-2.5 text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
              <li className="flex items-start gap-2.5">
                <MoreVertical className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  1. Tap the <strong>Menu (⋮)</strong> in your browser&apos;s top-right bar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Download className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  2. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </span>
              </li>
            </ol>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[46px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
        >
          Got It
        </button>
      </div>
    </div>
  );
};

export const OfflineIndicator: React.FC<{ isOnline: boolean }> = ({ isOnline }) => {
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline Mode — Cached studio assets active</span>
    </div>
  );
};
