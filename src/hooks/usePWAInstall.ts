import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export interface PWAInstallState {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isMobile: boolean;
  isInAppBrowser: boolean;
  inAppName: string | null;
  isOnline: boolean;
  install: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

function detectInAppBrowser(ua: string): { isInApp: boolean; name: string | null } {
  const lower = ua.toLowerCase();
  if (/whatsapp/.test(lower)) return { isInApp: true, name: 'WhatsApp' };
  if (/tiktok|bytedance|musical_ly/.test(lower)) return { isInApp: true, name: 'TikTok' };
  if (/instagram/.test(lower)) return { isInApp: true, name: 'Instagram' };
  if (/fban|fbav|fb_iab/.test(lower)) return { isInApp: true, name: 'Facebook' };
  if (/snapchat/.test(lower)) return { isInApp: true, name: 'Snapchat' };
  if (/\bwv\b/.test(lower) && /android/.test(lower)) return { isInApp: true, name: 'In-App Browser' };
  return { isInApp: false, name: null };
}

export function usePWAInstall(): PWAInstallState {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [inAppName, setInAppName] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const checkStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(checkStandalone);

    const ua = window.navigator.userAgent || '';
    const lower = ua.toLowerCase();
    const ios =
      /iphone|ipad|ipod/.test(lower) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(ios);

    const mobile =
      ios ||
      /android|mobile|webos|blackberry|iemobile|opera mini/.test(lower) ||
      window.innerWidth < 768;
    setIsMobile(mobile);

    const inApp = detectInAppBrowser(ua);
    setIsInAppBrowser(inApp.isInApp);
    setInAppName(inApp.name);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const install = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return 'accepted';
    }
    return 'dismissed';
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isMobile,
    isInAppBrowser,
    inAppName,
    isOnline,
    install,
  };
}
