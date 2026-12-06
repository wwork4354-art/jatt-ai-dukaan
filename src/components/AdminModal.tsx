import React, { useEffect, useState } from 'react';
import {
  Ban,
  Check,
  Eye,
  Lock,
  RefreshCw,
  Shield,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { DeviceQuota, VipPayment } from '../types/shop';
import { shopApi, type AdminStatusResponse } from '../services/shopApi';

const ADMIN_DEVICE_LOCK_KEY = 'jatt_shop_admin_lock_until';

function readLocalAdminLockUntil(): number | null {
  try {
    const raw = localStorage.getItem(ADMIN_DEVICE_LOCK_KEY);
    if (!raw) return null;
    const ts = Number(raw);
    if (!Number.isFinite(ts) || ts <= Date.now()) {
      localStorage.removeItem(ADMIN_DEVICE_LOCK_KEY);
      return null;
    }
    return ts;
  } catch {
    return null;
  }
}

function writeLocalAdminLockUntil(ts: number | null): void {
  try {
    if (ts && ts > Date.now()) {
      localStorage.setItem(ADMIN_DEVICE_LOCK_KEY, String(ts));
    } else {
      localStorage.removeItem(ADMIN_DEVICE_LOCK_KEY);
    }
  } catch {
    // Ignore storage error
  }
}

interface AdminModalProps {
  deviceId: string;
  onClose: () => void;
  onQuotaUpdated: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ deviceId, onClose, onQuotaUpdated }) => {
  const [status, setStatus] = useState<AdminStatusResponse | null>(null);
  const [token, setToken] = useState<string | null>(null); // In-memory only
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState<VipPayment[]>([]);
  const [users, setUsers] = useState<DeviceQuota[]>([]);
  const [tab, setTab] = useState<'pending' | 'all' | 'users'>('pending');
  const [previewShot, setPreviewShot] = useState<string | null>(null);

  useEffect(() => {
    void shopApi.getAdminStatus(deviceId).then((serverStatus) => {
      const localLock = readLocalAdminLockUntil();
      const effectiveLock =
        serverStatus.lockedUntil && serverStatus.lockedUntil > Date.now()
          ? Math.max(serverStatus.lockedUntil, localLock ?? 0)
          : localLock;
      if (effectiveLock && effectiveLock > Date.now()) {
        writeLocalAdminLockUntil(effectiveLock);
      }
      setStatus({
        ...serverStatus,
        lockedUntil: effectiveLock,
        attemptsRemaining: effectiveLock ? 0 : serverStatus.attemptsRemaining,
      });
    });
  }, [deviceId]);

  const loadDashboard = async (authToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await shopApi.fetchAdminDashboard(authToken);
      setPayments(data.payments);
      setUsers(data.users);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const localLock = readLocalAdminLockUntil();
    if (localLock && localLock > Date.now()) {
      setError('3 wrong attempts detected. Admin Panel locked for 24 hours on this device.');
      setStatus((prev) =>
        prev ? { ...prev, lockedUntil: localLock, attemptsRemaining: 0 } : prev
      );
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const needsClaim = status && !status.envConfigured && !status.claimed;
      const issuedToken = needsClaim
        ? await shopApi.claimAdminPassword(password)
        : await shopApi.loginAdmin(password, deviceId);
      writeLocalAdminLockUntil(null);
      setToken(issuedToken);
      setPassword('');
      await loadDashboard(issuedToken);
    } catch (err: unknown) {
      const eObj = err as Error & { lockedUntil?: number | null; attemptsRemaining?: number };
      setError(eObj.message || 'Authentication failed.');
      if (eObj.lockedUntil && eObj.lockedUntil > Date.now()) {
        writeLocalAdminLockUntil(eObj.lockedUntil);
      }
      if (eObj.lockedUntil !== undefined || eObj.attemptsRemaining !== undefined) {
        setStatus((prev) =>
          prev
            ? {
                ...prev,
                lockedUntil: eObj.lockedUntil ?? prev.lockedUntil,
                attemptsRemaining: eObj.attemptsRemaining ?? prev.attemptsRemaining,
              }
            : prev
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (paymentId: string) => {
    if (!token) return;
    setError(null);
    try {
      await shopApi.approvePayment(token, paymentId);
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
      await shopApi.rejectPayment(token, paymentId);
      await loadDashboard(token);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Rejection failed.');
    }
  };

  const handleToggleBlock = async (deviceId: string, currentlyBlocked: boolean) => {
    if (!token) return;
    setError(null);
    try {
      await shopApi.toggleBlockUser(token, deviceId, !currentlyBlocked);
      await loadDashboard(token);
      onQuotaUpdated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not update suspension state.');
    }
  };

  const needsFirstRunClaim = status && !status.envConfigured && !status.claimed;
  const isLockedOut = Boolean(status?.lockedUntil && status.lockedUntil > Date.now());
  const pendingPayments = payments.filter((p) => p.status === 'PENDING_APPROVAL');
  const shownPayments = tab === 'pending' ? pendingPayments : payments;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 id="admin-modal-title" className="font-display text-xl font-bold text-slate-900">
                Jatt AI Shop · Admin Panel
              </h2>
              <p className="text-xs text-slate-500">
                Payment verification, credit issuance &amp; remote account suspension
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
                {isLockedOut
                  ? 'Admin Access Locked (24h)'
                  : needsFirstRunClaim
                    ? 'Set Master Password'
                    : 'Enter Master Password'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isLockedOut && status?.lockedUntil
                  ? `Locked until ${new Date(status.lockedUntil).toLocaleString()} after 3 wrong attempts.`
                  : needsFirstRunClaim
                    ? 'First-run setup: enter your Master Password to protect approval controls.'
                    : `3 wrong attempts trigger a strict 24-hour lockout (${status?.attemptsRemaining ?? 3} attempts left).`}
              </p>
            </div>

            {error && (
              <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {error}
              </div>
            )}

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLockedOut}
              placeholder={needsFirstRunClaim ? 'Choose Master Password' : 'Master Password'}
              required
              minLength={4}
              maxLength={64}
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 text-center text-base font-mono-tabular tracking-wider focus:outline-none focus:ring-2 focus:ring-slate-900/20 disabled:bg-slate-100"
            />

            <button
              type="submit"
              disabled={loading || !status || isLockedOut}
              className="w-full min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold text-sm transition-colors"
            >
              {loading
                ? 'Verifying...'
                : isLockedOut
                  ? 'Locked for 24 Hours'
                  : needsFirstRunClaim
                    ? 'Claim Master Password'
                    : 'Unlock Admin Panel'}
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-5">
            {error && (
              <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setTab('pending')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'pending' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Pending ({pendingPayments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('all')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  All Payments ({payments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('users')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'users' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Users &amp; Locks ({users.length})
                </button>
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

            {tab !== 'users' ? (
              shownPayments.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 text-center text-sm text-slate-500">
                  {tab === 'pending'
                    ? 'No pending payments waiting for approval.'
                    : 'No payment submissions recorded yet.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {shownPayments.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        {p.screenshotUrl ? (
                          <button
                            type="button"
                            onClick={() => setPreviewShot(p.screenshotUrl)}
                            className="relative w-16 h-20 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 group"
                            title="View full screenshot"
                          >
                            <img
                              src={p.screenshotUrl}
                              alt={`Receipt ${p.tid}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                              <Eye className="w-4 h-4" />
                            </span>
                          </button>
                        ) : (
                          <div className="w-16 h-20 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 text-[10px] shrink-0">
                            No Image
                          </div>
                        )}

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-bold text-slate-900">{p.userName}</span>
                            <span className="text-slate-400">·</span>
                            <span className="font-mono-tabular text-slate-600">{p.whatsappNumber}</span>
                            <span className="text-slate-400">·</span>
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

                          <div className="text-xs text-slate-600">
                            TID:{' '}
                            <strong className="font-mono-tabular text-slate-900">{p.tid}</strong>
                            {' · '}
                            {p.method} ({p.senderAccount})
                          </div>

                          <div className="text-xs text-slate-500">
                            Plan:{' '}
                            <strong className="text-slate-800">
                              {p.plan === 'starter'
                                ? 'Starter Pack (+5 HD Credits)'
                                : 'Pro Monthly (30 Days)'}
                            </strong>
                            {' · '}
                            <span className="font-mono-tabular font-semibold text-slate-900">
                              Rs. {p.amountPkr}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {p.status === 'PENDING_APPROVAL' && (
                          <>
                            <button
                              type="button"
                              onClick={() => void handleApprove(p.id)}
                              className="min-h-[40px] px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve &amp; Add Credits</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleReject(p.id)}
                              className="min-h-[40px] px-3 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold"
                            >
                              Reject (Fake TID)
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => void handleToggleBlock(p.deviceId, Boolean(p.userBlocked))}
                          className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border ${
                            p.userBlocked
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>{p.userBlocked ? 'Unblock User' : 'Block / Suspend User'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">User / Device</th>
                      <th className="py-3 px-4 font-semibold">Credits / Plan</th>
                      <th className="py-3 px-4 font-semibold">Previews</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((u) => (
                      <tr key={u.deviceId}>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">
                            {u.userName || 'Guest Device'}
                          </div>
                          <div className="text-[11px] font-mono-tabular text-slate-500">
                            {u.whatsappNumber ? `${u.whatsappNumber} · ` : ''}
                            {u.deviceId.slice(0, 14)}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono-tabular">
                          {u.isPro
                            ? 'Pro Active'
                            : `${u.credits} credits`}
                        </td>
                        <td className="py-3 px-4 font-mono-tabular">
                          {u.freePreviewsUsed}/{u.maxFreePreviews}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`font-semibold inline-flex items-center gap-1 ${
                              u.isBlocked ? 'text-rose-700' : 'text-emerald-700'
                            }`}
                          >
                            {u.isBlocked ? (
                              <>
                                <Ban className="w-3.5 h-3.5" />
                                Suspended
                              </>
                            ) : (
                              <>
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Active
                              </>
                            )}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => void handleToggleBlock(u.deviceId, u.isBlocked)}
                            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold ${
                              u.isBlocked
                                ? 'bg-slate-900 text-white'
                                : 'border border-rose-200 text-rose-700 hover:bg-rose-50'
                            }`}
                          >
                            {u.isBlocked ? 'Unblock' : 'Block / Suspend'}
                          </button>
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

      {/* Screenshot Full-Size Lightbox */}
      {previewShot && (
        <div
          onClick={() => setPreviewShot(null)}
          className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center p-4"
        >
          <div className="relative max-w-lg w-full">
            <button
              type="button"
              onClick={() => setPreviewShot(null)}
              className="absolute -top-12 right-0 min-h-[40px] px-3 rounded-xl bg-white/15 text-white text-xs font-semibold"
            >
              Close Preview
            </button>
            <img
              src={previewShot}
              alt="Full payment receipt"
              className="w-full max-h-[80vh] object-contain rounded-2xl bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
