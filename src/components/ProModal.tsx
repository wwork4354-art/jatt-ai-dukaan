import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  ImagePlus,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { DeviceQuota, PaymentPlanId, VipPayment } from '../types/shop';
import { shopApi } from '../services/shopApi';

interface ProModalProps {
  deviceId: string;
  defaultShopName: string;
  quota: DeviceQuota | null;
  onClose: () => void;
  onRefreshQuota: () => void;
  onPaymentSubmitted: () => void;
}

const ACCOUNT_TITLE = 'Jatt Developer';
const PAYMENT_NUMBER = '03214383976';

function compressScreenshot(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Could not process screenshot image.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read screenshot file.'));
    reader.readAsDataURL(file);
  });
}

export const ProModal: React.FC<ProModalProps> = ({
  deviceId,
  defaultShopName,
  quota,
  onClose,
  onRefreshQuota,
  onPaymentSubmitted,
}) => {
  const [plan, setPlan] = useState<PaymentPlanId>('pro');
  const [method, setMethod] = useState<'JazzCash' | 'EasyPaisa'>('JazzCash');
  const [userName, setUserName] = useState(quota?.userName ?? defaultShopName ?? '');
  const [whatsappNumber, setWhatsappNumber] = useState(quota?.whatsappNumber ?? '');
  const [senderAccount, setSenderAccount] = useState('');
  const [tid, setTid] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [myPayments, setMyPayments] = useState<VipPayment[]>([]);

  useEffect(() => {
    void shopApi.fetchMyPayments(deviceId).then(setMyPayments);
  }, [deviceId]);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleScreenshotChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const compressed = await compressScreenshot(file);
      setScreenshotUrl(compressed);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Screenshot upload failed.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!/^\d{11}$/.test(tid.trim())) {
      setError('Please enter your exact 11-digit Transaction ID (TID).');
      return;
    }
    if (!screenshotUrl) {
      setError('Please upload your JazzCash or EasyPaisa payment screenshot.');
      return;
    }

    setSubmitting(true);
    try {
      const payment = await shopApi.submitPayment({
        deviceId,
        userName: userName.trim(),
        whatsappNumber: whatsappNumber.trim(),
        senderAccount: senderAccount.trim(),
        method,
        plan,
        tid: tid.trim(),
        screenshotUrl,
      });
      setMyPayments((prev) => [payment, ...prev]);
      setTid('');
      setSenderAccount('');
      setScreenshotUrl('');
      setSuccessMsg(
        'Payment submitted to Jatt AI Shop! Your HD access will unlock automatically within 10 minutes after verification.'
      );
      onRefreshQuota();
      onPaymentSubmitted();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedAmount = plan === 'starter' ? 100 : 300;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full max-w-xl bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" />
              Jatt AI Shop · Prepaid HD Access &amp; Pro Studio
            </p>
            <h2 id="pro-modal-title" className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              Buy Credits / Pro Plan (Rs. 300/mo)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {(quota?.isPro || (quota?.credits ?? 0) > 0) && (
          <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">
                {quota?.isPro
                  ? 'Unlimited Pro Monthly Active'
                  : `${quota?.credits} Paid HD Credits Available`}
              </p>
              <p className="text-xs text-emerald-700 mt-0.5">
                {quota?.isPro && quota.proExpiresAt
                  ? `Valid until ${new Date(quota.proExpiresAt).toLocaleDateString()} · Unlimited watermark-free HD exports.`
                  : 'You can download clean HD posters and video ads right now.'}
              </p>
            </div>
          </div>
        )}

        {/* Plan Selector */}
        <div className="mt-4">
          <span className="block text-xs font-semibold text-slate-700 mb-2">Choose a Plan</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPlan('starter')}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                plan === 'starter'
                  ? 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Starter Pack</span>
                <span className="font-mono-tabular text-sm font-extrabold text-emerald-700">
                  Rs. 100
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">5 HD Downloads (No Watermark)</p>
            </button>

            <button
              type="button"
              onClick={() => setPlan('pro')}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                plan === 'pro'
                  ? 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Unlimited Pro Monthly</span>
                <span className="font-mono-tabular text-sm font-extrabold text-emerald-700">
                  Rs. 300/mo
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Unlimited HD Posters, Videos &amp; All 22 Themes
              </p>
            </button>
          </div>
        </div>

        {/* Account Details Card */}
        <div className="mt-4 p-4 rounded-2xl bg-slate-900 text-white space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Account Title: <strong className="text-white">{ACCOUNT_TITLE}</strong></span>
            <span className="font-mono-tabular text-amber-300 font-semibold">
              Pay Rs. {selectedAmount}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-slate-400">JazzCash / EasyPaisa Number</p>
              <span className="font-mono-tabular text-2xl font-bold tracking-wide text-amber-400">
                {PAYMENT_NUMBER}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyNumber()}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Number'}</span>
            </button>
          </div>
        </div>

        {/* Submission Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {error && (
            <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              {error}
            </div>
          )}
          {successMsg && (
            <div role="status" className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span className="font-medium leading-relaxed">{successMsg}</span>
            </div>
          )}

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1">Payment Method</span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              {(['JazzCash', 'EasyPaisa'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
                    method === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="pay-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Your Name
              </label>
              <input
                id="pay-name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g. Usman Tariq"
                required
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label htmlFor="pay-wa" className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Number
              </label>
              <input
                id="pay-wa"
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="03001234567"
                required
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label htmlFor="pay-sender" className="block text-xs font-semibold text-slate-700 mb-1">
                Sender Account Number
              </label>
              <input
                id="pay-sender"
                type="tel"
                value={senderAccount}
                onChange={(e) => setSenderAccount(e.target.value)}
                placeholder="03xx-xxxxxxx"
                required
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label htmlFor="pay-tid" className="block text-xs font-semibold text-slate-700 mb-1">
                11-Digit Transaction ID (TID)
              </label>
              <input
                id="pay-tid"
                type="text"
                inputMode="numeric"
                maxLength={11}
                value={tid}
                onChange={(e) => setTid(e.target.value.replace(/\D/g, '').slice(0, 11))}
                placeholder="11 digits (e.g. 09841276543)"
                required
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Screenshot Upload */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Payment Screenshot
            </span>
            <label className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                {screenshotUrl ? (
                  <img
                    src={screenshotUrl}
                    alt="Payment proof"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {screenshotUrl ? 'Screenshot attached' : 'Upload JazzCash / EasyPaisa receipt'}
                  </p>
                  <p className="text-[11px] text-slate-500">PNG or JPG receipt image</p>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold shrink-0">
                {screenshotUrl ? 'Change' : 'Upload'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => void handleScreenshotChange(e)}
                className="sr-only"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>
              {submitting
                ? 'Submitting Payment...'
                : `Submit Rs. ${selectedAmount} Payment for Verification`}
            </span>
          </button>
        </form>

        {/* Recent Submissions for This Device */}
        {myPayments.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-700 mb-2">Your Payment Status</h3>
            <div className="space-y-2">
              {myPayments.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-xs py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div>
                    <span className="font-mono-tabular font-semibold text-slate-900">{p.tid}</span>
                    <span className="text-slate-500">
                      {' · '}
                      {p.plan === 'starter' ? 'Starter (5 Credits)' : 'Pro Monthly'}
                      {' · Rs. '}
                      {p.amountPkr}
                    </span>
                  </div>
                  <span
                    className={`font-semibold ${
                      p.status === 'APPROVED'
                        ? 'text-emerald-700'
                        : p.status === 'REJECTED'
                          ? 'text-rose-700'
                          : 'text-amber-700'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
