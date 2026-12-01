import type { DeviceQuota, VipPayment } from '../types/dukaan';

export const dukaanApi = {
  async fetchQuota(deviceId: string): Promise<DeviceQuota> {
    const res = await fetch(`/api/quota?deviceId=${encodeURIComponent(deviceId)}`);
    if (!res.ok) throw new Error('Unable to load device quota.');
    return (await res.json()) as DeviceQuota;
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
      return { ok: false, error: data.error || 'Limit reached.', quota: data.quota };
    }
    return { ok: true, quota: data.quota };
  },

  async submitPayment(payload: {
    deviceId: string;
    shopName: string;
    method: 'JazzCash' | 'EasyPaisa';
    tid: string;
    senderLast4: string;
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

  async getAdminStatus(): Promise<{ envConfigured: boolean; claimed: boolean }> {
    const res = await fetch('/api/admin/status');
    return (await res.json()) as { envConfigured: boolean; claimed: boolean };
  },

  async claimAdminPin(pin: string): Promise<string> {
    const res = await fetch('/api/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    const data = (await res.json()) as { token?: string; error?: string };
    if (!res.ok || !data.token) throw new Error(data.error || 'Could not claim PIN.');
    return data.token;
  },

  async loginAdmin(pin: string): Promise<string> {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    const data = (await res.json()) as { token?: string; error?: string };
    if (!res.ok || !data.token) throw new Error(data.error || 'Incorrect PIN.');
    return data.token;
  },

  async fetchAdminDashboard(token: string): Promise<{
    payments: VipPayment[];
    devices: DeviceQuota[];
  }> {
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json()) as {
      payments: VipPayment[];
      devices: DeviceQuota[];
      error?: string;
    };
    if (!res.ok) throw new Error(data.error || 'Unauthorized.');
    return data;
  },

  async approvePayment(token: string, paymentId: string): Promise<VipPayment> {
    const res = await fetch(`/api/admin/payments/${paymentId}/approve`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json()) as { payment?: VipPayment; error?: string };
    if (!res.ok || !data.payment) throw new Error(data.error || 'Approval failed.');
    return data.payment;
  },

  async rejectPayment(token: string, paymentId: string): Promise<VipPayment> {
    const res = await fetch(`/api/admin/payments/${paymentId}/reject`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json()) as { payment?: VipPayment; error?: string };
    if (!res.ok || !data.payment) throw new Error(data.error || 'Rejection failed.');
    return data.payment;
  },
};
