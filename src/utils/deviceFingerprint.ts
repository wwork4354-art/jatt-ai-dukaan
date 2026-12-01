const DEVICE_KEY = 'jm_device_id_v1';

function hashString(input: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

function getCanvasSignature(): string {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 40;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'no-canvas';
    ctx.textBaseline = 'top';
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(10, 5, 60, 20);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('JattMatch-FP', 14, 10);
    return canvas.toDataURL().slice(-48);
  } catch {
    return 'canvas-err';
  }
}

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string): void {
  try {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${60 * 60 * 24 * 365}; path=/; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts
  }
}

export function getDeviceFingerprint(): string {
  // Check existing persisted device token across storage layers
  const existing =
    localStorage.getItem(DEVICE_KEY) ||
    sessionStorage.getItem(DEVICE_KEY) ||
    readCookie(DEVICE_KEY);

  if (existing && existing.length >= 8) {
    localStorage.setItem(DEVICE_KEY, existing);
    sessionStorage.setItem(DEVICE_KEY, existing);
    writeCookie(DEVICE_KEY, existing);
    return existing;
  }

  // Deterministic hardware/browser signal hash so clearing localStorage doesn't easily reset device
  const signals = [
    navigator.userAgent,
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    `${screen.width}x${screen.height}x${screen.colorDepth}`,
    String(navigator.hardwareConcurrency || 4),
    getCanvasSignature(),
  ].join('|');

  const computed = `jm_${hashString(signals)}_${hashString(signals.split('').reverse().join(''))}`;
  localStorage.setItem(DEVICE_KEY, computed);
  sessionStorage.setItem(DEVICE_KEY, computed);
  writeCookie(DEVICE_KEY, computed);
  return computed;
}
