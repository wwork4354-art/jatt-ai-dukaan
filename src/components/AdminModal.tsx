import React, { useEffect, useState } from 'react';
import { Check, Lock, RefreshCw, Shield, X } from 'lucide-react';
import type { DeviceQuota, VipPayment } from '../types/dukaan';
import { dukaanApi } from '../services/dukaanApi';

interface AdminModalProps {
  onClose: () => void;
  onQuotaUpdated: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ onClose, onQuotaUpdated }) => {
  const [status, setStatus] = useState<{ envConfigured: boolean; claimed: boolean } | null>(null);
  const [token, setToken] = useState<string | null>(null); // In-memory only
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState<VipPayment[]>([]);
  const [devices, setDevices] = useState<DeviceQuota[]>([]);

  useEffect(() => {
    void dukaanApi.getAdminStatus().then(setStatus);
  }, []);

  const loadDashboard = async (authToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await dukaanApi.fetchAdminDashboard(authToken);
      setPayments(data.payments);
      setDevices(data.devices);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const needsClaim = status && !status.envConfigured && !status.claimed;
      const issuedToken = needsClaim
        ? await dukaanApi.claimAdminPin(pin)
        : await dukaanApi.loginAdmin(pin);
      setToken(issuedToken);
      setPin('');
      await loadDashboard(issuedToken);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (paymentId: string) => {
    if (!token) return;
    setError(null);
    try {
      await dukaanApi.approvePayment(token, paymentId);
      await loadDashboard(token);
      onQuotaUpdated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Approval failed.');
    }
  };

  const handleReject = async (paymentId: string) => {
    if (!token) return;
    setError(null);
    try {
      await dukaanApi.rejectPayment(token, paymentId);
      await loadDashboard(token);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Rejection failed.');
    }
  };

  const needsFirstRunClaim = status && !status.envConfigured && !status.claimed;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 id="admin-modal-title" className="font-display text-xl font-bold text-slate-900">
                Admin Approval Panel
              </h2>
              <p className="text-xs text-slate-500">
                Verify JazzCash &amp; EasyPaisa TIDs for 30-day Pro activations
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin panel"
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!token ? (
          <form onSubmit={handleAuthSubmit} className="max-w-sm mx-auto py-8 space-y-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                {needsFirstRunClaim ? 'Set Your Admin PIN' : 'Unlock Admin Panel'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {needsFirstRunClaim
                  ? 'First-run setup: choose your Admin PIN (e.g. 1122) to secure subscription approvals.'
                  : 'Enter your server-verified Admin PIN to review pending payments.'}
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {error}
              </div>
            )}

            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={needsFirstRunClaim ? 'Choose PIN (4+ digits)' : 'Enter Admin PIN'}
              required
              minLength={4}
              maxLength={16}
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 text-center text-lg font-mono-tabular tracking-widest focus:outline-none focus:ring-2 focus:ring-slate-900/20"
            />

            <button
              type="submit"
              disabled={loading || !status}
              className="w-full min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
            >
              {loading
                ? 'Verifying...'
                : needsFirstRunClaim
                  ? 'Save Admin PIN & Unlock'
                  : 'Unlock Dashboard'}
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-6">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-600">
                Total Requests:{' '}
                <strong className="font-mono-tabular text-slate-900">{payments.length}</strong>
                {' · '}
                Active Devices:{' '}
                <strong className="font-mono-tabular text-slate-900">{devices.length}</strong>
              </div>
              <button
                type="button"
                onClick={() => void loadDashboard(token)}
                className="min-h-[38px] px-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh</span>
              </button>
            </div>

            {payments.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 text-center text-sm text-slate-500">
                No JazzCash or EasyPaisa payment requests submitted yet.
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Shop</th>
                      <th className="py-3 px-4 font-semibold">Method / TID</th>
                      <th className="py-3 px-4 font-semibold">Amount</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">{p.shopName}</div>
                          <div className="text-slate-400 font-mono-tabular text-[11px]">
                            {p.deviceId.slice(0, 12)}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-mono-tabular font-semibold text-slate-900">{p.tid}</div>
                          <div className="text-slate-500">
                            {p.method}
                            {p.senderLast4 ? ` · ****${p.senderLast4}` : ''}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono-tabular font-semibold text-slate-900">
                          Rs. {p.amountPkr}
                        </td>
                        <td className="py-3 px-4">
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
                        </td>
                        <td className="py-3 px-4 text-right">
                          {p.status === 'Pending' ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleApprove(p.id)}
                                className="min-h-[34px] px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold inline-flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Approve 30d</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleReject(p.id)}
                                className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 font-medium"
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-slate-400 font-mono-tabular">
                              {p.reviewedAt ? new Date(p.reviewedAt).toLocaleDateString() : '—'}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
