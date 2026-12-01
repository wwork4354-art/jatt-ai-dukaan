import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Crown, ShieldCheck, X } from 'lucide-react';
import type { DeviceQuota, VipPayment } from '../types/dukaan';
import { dukaanApi } from '../services/dukaanApi';

interface ProModalProps {
  deviceId: string;
  defaultShopName: string;
  quota: DeviceQuota | null;
  onClose: () => void;
  onRefreshQuota: () => void;
}

const PAYMENT_NUMBER = '03214383976';

export const ProModal: React.FC<ProModalProps> = ({
  deviceId,
  defaultShopName,
  quota,
  onClose,
  onRefreshQuota,
}) => {
  const [method, setMethod] = useState<'JazzCash' | 'EasyPaisa'>('JazzCash');
  const [shopName, setShopName] = useState(defaultShopName || 'My Dukaan');
  const [tid, setTid] = useState('');
  const [senderLast4, setSenderLast4] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [myPayments, setMyPayments] = useState<VipPayment[]>([]);

  useEffect(() => {
    void dukaanApi.fetchMyPayments(deviceId).then(setMyPayments);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const payment = await dukaanApi.submitPayment({
        deviceId,
        shopName,
        method,
        tid,
        senderLast4,
      });
      setMyPayments((prev) => [payment, ...prev]);
      setTid('');
      setSenderLast4('');
      setSuccessMsg(
        `TID ${payment.tid} submitted! Admin approval activates your 30-day Pro Shopkeeper plan.`
      );
      onRefreshQuota();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" />
              Pro Shopkeeper Plan
            </p>
            <h2 id="pro-modal-title" className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Rs. 300 / 30 Days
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

        {quota?.isPro && quota.proExpiresAt && (
          <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Pro Shopkeeper Active</p>
              <p className="text-xs text-emerald-700 mt-0.5">
                Valid until{' '}
                <span className="font-mono-tabular font-semibold">
                  {new Date(quota.proExpiresAt).toLocaleDateString()}
                </span>{' '}
                · Unlimited HD posters &amp; 15s Video Ads unlocked.
              </p>
            </div>
          </div>
        )}

        {/* Benefits Summary */}
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Unlimited watermark-free HD posters (9:16, 1:1, 16:9)</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>10s &amp; 15s Animated Video Ads with music &amp; voiceover export</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>All 22+ Premium Pakistani &amp; Indian festival/shop themes</span>
          </li>
        </ul>

        {/* JazzCash / EasyPaisa Account Number Box */}
        <div className="mt-5 p-4 rounded-2xl bg-slate-900 text-white">
          <p className="text-xs text-slate-300">Send Rs. 300 via JazzCash or EasyPaisa to:</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="font-mono-tabular text-2xl font-bold tracking-wide text-amber-400">
              {PAYMENT_NUMBER}
            </span>
            <button
              type="button"
              onClick={() => void handleCopyNumber()}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Number'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            After sending Rs. 300, paste your Transaction ID (TID) below for 30-day activation.
          </p>
        </div>

        {/* TID Submission Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
              {successMsg}
            </div>
          )}

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Method</span>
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
              <label htmlFor="pro-shop" className="block text-xs font-semibold text-slate-700 mb-1">
                Shop Name
              </label>
              <input
                id="pro-shop"
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                required
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label htmlFor="pro-last4" className="block text-xs font-semibold text-slate-700 mb-1">
                Sender Last 4 Digits
              </label>
              <input
                id="pro-last4"
                type="text"
                maxLength={4}
                placeholder="e.g. 3976"
                value={senderLast4}
                onChange={(e) => setSenderLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pro-tid" className="block text-xs font-semibold text-slate-700 mb-1">
              Transaction ID (TID)
            </label>
            <input
              id="pro-tid"
              type="text"
              placeholder="e.g. 0984127654"
              value={tid}
              onChange={(e) => setTid(e.target.value)}
              required
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-sm font-mono-tabular uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{submitting ? 'Submitting...' : 'Submit TID for 30-Day Pro'}</span>
          </button>
        </form>

        {/* Recent Submissions for This Device */}
        {myPayments.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-700 mb-2">Your Device Submissions</h3>
            <div className="space-y-2">
              {myPayments.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div>
                    <span className="font-mono-tabular font-semibold text-slate-900">{p.tid}</span>
                    <span className="text-slate-500"> · {p.method} · Rs. {p.amountPkr}</span>
                  </div>
                  <span
                    className={`font-semibold ${
                      p.status === 'Approved'
                        ? 'text-emerald-700'
                        : p.status === 'Rejected'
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
