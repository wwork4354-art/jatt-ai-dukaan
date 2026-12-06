import type { DeviceQuota, PaymentPlanId, VipPayment } from '../types/shop';

export interface AdminStatusResponse {
  envConfigured: boolean;
  claimed: boolean;
  lockedUntil: number | null;
  attemptsRemaining: number;
}

export const shopApi = {
  async fetchQuota(deviceId: string): Promise<DeviceQuota> {
    const res = await fetch(`/api/quota?deviceId=${encodeURIComponent(deviceId)}`);
    if (!res.ok) throw new Error('Unable to load account status.');
    return (await res.json()) as DeviceQuota;
  },

  async consumeFreePreview(
    deviceId: string
  ): Promise<{ ok: boolean; error?: string; quota: DeviceQuota }> {
    const res = await fetch('/api/preview/consume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string; quota: DeviceQuota };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Preview limit reached.', quota: data.quota };
    }
    return { ok: true, quota: data.quota };
  },

  async consumeExport(
    deviceId: string,
    kind: 'poster' | 'video'
  ): Promise<{ ok: boolean; error?: string; quota: DeviceQuota }> {
    const res = await fetch('/api/quota/consume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId, kind }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string; quota: DeviceQuota };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Paid credits required.', quota: data.quota };
    }
    return { ok: true, quota: data.quota };
  },

  async submitPayment(payload: {
    deviceId: string;
    userName: string;
    whatsappNumber: string;
    senderAccount: string;
    method: 'JazzCash' | 'EasyPaisa';
    plan: PaymentPlanId;
    tid: string;
    screenshotUrl: string;
  }): Promise<VipPayment> {
    const res = await fetch('/api/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { payment?: VipPayment; error?: string };
    if (!res.ok || !data.payment) {
      throw new Error(data.error || 'Failed to submit payment.');
    }
    return data.payment;
  },

  async fetchMyPayments(deviceId: string): Promise<VipPayment[]> {
    const res = await fetch(`/api/payments/my?deviceId=${encodeURIComponent(deviceId)}`);
    if (!res.ok) return [];
    const data = (await res.json()) as { payments: VipPayment[] };
    return data.payments;
  },

  async getAdminStatus(deviceId?: string): Promise<AdminStatusResponse> {
    const query = deviceId ? `?deviceId=${encodeURIComponent(deviceId)}` : '';
    const res = await fetch(`/api/admin/status${query}`);
    return (await res.json()) as AdminStatusResponse;
  },

  async claimAdminPassword(password: string): Promise<string> {
    const res = await fetch('/api/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { token?: string; error?: string };
    if (!res.ok || !data.token) throw new Error(data.error || 'Could not claim Master Password.');
    return data.token;
  },

  async loginAdmin(password: string, deviceId?: string): Promise<string> {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, deviceId }),
    });
    const data = (await res.json()) as {
      token?: string;
      error?: string;
      lockedUntil?: number | null;
      attemptsRemaining?: number;
    };
    if (!res.ok || !data.token) {
      const err = new Error(data.error || 'Incorrect Master Password.') as Error & {
        lockedUntil?: number | null;
        attemptsRemaining?: number;
      };
      err.lockedUntil = data.lockedUntil;
      err.attemptsRemaining = data.attemptsRemaining;
      throw err;
    }
    return data.token;
  },

  async fetchAdminDashboard(token: string): Promise<{
    payments: VipPayment[];
    users: DeviceQuota[];
  }> {
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json()) as {
      payments: VipPayment[];
      users: DeviceQuota[];
      error?: string;
    };
    if (!res.ok) throw new Error(data.error || 'Unauthorized.');
    return data;
  },

  async approvePayment(token: string, paymentId: string): Promise<void> {
    const res = await fetch(`/api/admin/payments/${paymentId}/approve`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      throw new Error(data.error || 'Approval failed.');
    }
  },

  async rejectPayment(token: string, paymentId: string): Promise<void> {
    const res = await fetch(`/api/admin/payments/${paymentId}/reject`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      throw new Error(data.error || 'Rejection failed.');
    }
  },

  async toggleBlockUser(token: string, deviceId: string, blocked: boolean): Promise<void> {
    const res = await fetch(`/api/admin/users/${encodeURIComponent(deviceId)}/block`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ blocked }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      throw new Error(data.error || 'Failed to update user status.');
    }
  },
};
