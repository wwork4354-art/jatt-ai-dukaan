import "dotenv/config";
import express, { type Request, type Response, type NextFunction } from "express";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const STORE_PATH = "/tmp/jatt-dukaan-store.json";
const MAX_FREE_POSTERS_DAY1 = 2;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

interface DeviceRecord {
  deviceId: string;
  firstSeenDate: string;
  postersExported: number;
  videosExported: number;
  proExpiresAt: number | null;
}

interface PaymentRecord {
  id: string;
  deviceId: string;
  shopName: string;
  method: "JazzCash" | "EasyPaisa";
  tid: string;
  senderLast4: string;
  amountPkr: number;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
  reviewedAt?: string;
}

interface AdminPinHash {
  salt: string;
  hash: string;
}

interface StoreState {
  devices: Record<string, DeviceRecord>;
  payments: PaymentRecord[];
  adminPinHash: AdminPinHash | null;
}

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadStore(): StoreState {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      return {
        devices: parsed.devices ?? {},
        payments: Array.isArray(parsed.payments) ? parsed.payments : [],
        adminPinHash: parsed.adminPinHash ?? null,
      };
    }
  } catch {
    // Fallback to clean store
  }
  return {
    devices: {},
    payments: [],
    adminPinHash: null,
  };
}

const store: StoreState = loadStore();

function saveStore(): void {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save store:", err);
  }
}

function getOrInitDevice(deviceId: string): DeviceRecord {
  const cleanId = deviceId.trim().slice(0, 128);
  let rec = store.devices[cleanId];
  if (!rec) {
    rec = {
      deviceId: cleanId,
      firstSeenDate: getTodayKey(),
      postersExported: 0,
      videosExported: 0,
      proExpiresAt: null,
    };
    store.devices[cleanId] = rec;
    saveStore();
  }
  return rec;
}

function formatQuotaResponse(rec: DeviceRecord) {
  const now = Date.now();
  const isPro = Boolean(rec.proExpiresAt && rec.proExpiresAt > now);
  const isDay1 = rec.firstSeenDate === getTodayKey();
  const freeRemaining = isPro
    ? null
    : isDay1
      ? Math.max(0, MAX_FREE_POSTERS_DAY1 - rec.postersExported)
      : 0;

  return {
    deviceId: rec.deviceId,
    firstSeenDate: rec.firstSeenDate,
    postersExported: rec.postersExported,
    videosExported: rec.videosExported,
    maxFreePosters: MAX_FREE_POSTERS_DAY1,
    freePostersLeft: freeRemaining,
    isPro,
    proExpiresAt: isPro ? rec.proExpiresAt : null,
  };
}

// In-memory Admin Bearer Sessions (never persisted to client localStorage)
const adminSessions = new Map<string, number>();

function issueAdminToken(): string {
  const now = Date.now();
  for (const [token, exp] of adminSessions.entries()) {
    if (exp <= now) adminSessions.delete(token);
  }
  const token = crypto.randomBytes(32).toString("hex");
  adminSessions.set(token, now + 4 * 60 * 60 * 1000);
  return token;
}

function hashPin(pin: string, saltHex?: string): AdminPinHash {
  const salt = saltHex ?? crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pin, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPin(pin: string, stored: AdminPinHash): boolean {
  const candidate = crypto.scryptSync(pin, stored.salt, 64);
  const target = Buffer.from(stored.hash, "hex");
  if (candidate.length !== target.length) return false;
  return crypto.timingSafeEqual(candidate, target);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    res.status(401).json({ error: "Admin authentication required." });
    return;
  }
  const token = auth.slice(7).trim();
  const exp = adminSessions.get(token);
  if (!exp || exp <= Date.now()) {
    adminSessions.delete(token);
    res.status(401).json({ error: "Admin session expired. Please unlock again." });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "jatt-ai-dukaan" });
  });

  // 1. Device-Locked Free Tier & Pro Status
  app.get("/api/quota", (req, res) => {
    const deviceId = typeof req.query.deviceId === "string" ? req.query.deviceId : "";
    if (!deviceId || deviceId.length < 6) {
      res.status(400).json({ error: "Valid deviceId is required." });
      return;
    }
    const rec = getOrInitDevice(deviceId);
    res.json(formatQuotaResponse(rec));
  });

  app.post("/api/quota/consume", (req, res) => {
    const { deviceId, kind } = req.body as { deviceId?: string; kind?: string };
    if (!deviceId || deviceId.length < 6 || (kind !== "poster" && kind !== "video")) {
      res.status(400).json({ error: "Invalid deviceId or export kind." });
      return;
    }

    const rec = getOrInitDevice(deviceId);
    const now = Date.now();
    const isPro = Boolean(rec.proExpiresAt && rec.proExpiresAt > now);

    if (!isPro) {
      if (kind === "video") {
        res.status(403).json({
          error: "15-second Video Ad export is a Pro Shopkeeper feature (Rs. 300/month).",
          quota: formatQuotaResponse(rec),
        });
        return;
      }
      const isDay1 = rec.firstSeenDate === getTodayKey();
      if (!isDay1 || rec.postersExported >= MAX_FREE_POSTERS_DAY1) {
        res.status(429).json({
          error: "Free Day-1 trial limit (2 watermarked posters) reached on this device. Upgrade to Pro!",
          quota: formatQuotaResponse(rec),
        });
        return;
      }
      rec.postersExported += 1;
    } else {
      if (kind === "poster") rec.postersExported += 1;
      if (kind === "video") rec.videosExported += 1;
    }

    saveStore();
    res.json({ ok: true, quota: formatQuotaResponse(rec) });
  });

  // 2. JazzCash / EasyPaisa TID Submission (Rs. 300 / 30 Days)
  app.post("/api/payments", (req, res) => {
    const { deviceId, shopName, method, tid, senderLast4 } = req.body as {
      deviceId?: string;
      shopName?: string;
      method?: string;
      tid?: string;
      senderLast4?: string;
    };

    if (!deviceId || deviceId.length < 6) {
      res.status(400).json({ error: "Valid deviceId is required." });
      return;
    }
    if (method !== "JazzCash" && method !== "EasyPaisa") {
      res.status(400).json({ error: "Method must be JazzCash or EasyPaisa." });
      return;
    }
    const cleanTid = (tid || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{6,24}$/.test(cleanTid)) {
      res.status(400).json({ error: "Enter a valid 6–24 character Transaction ID (TID)." });
      return;
    }
    if (store.payments.some((p) => p.tid === cleanTid && p.status !== "Rejected")) {
      res.status(409).json({ error: "This Transaction ID (TID) has already been submitted." });
      return;
    }

    getOrInitDevice(deviceId);
    const payment: PaymentRecord = {
      id: crypto.randomUUID(),
      deviceId: deviceId.trim().slice(0, 128),
      shopName: (shopName || "My Dukaan").trim().slice(0, 60),
      method,
      tid: cleanTid,
      senderLast4: (senderLast4 || "").replace(/\D/g, "").slice(0, 4),
      amountPkr: 300,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    store.payments.unshift(payment);
    saveStore();
    res.status(201).json({ payment });
  });

  app.get("/api/payments/my", (req, res) => {
    const deviceId = typeof req.query.deviceId === "string" ? req.query.deviceId : "";
    if (!deviceId) {
      res.status(400).json({ error: "deviceId is required." });
      return;
    }
    res.json({ payments: store.payments.filter((p) => p.deviceId === deviceId) });
  });

  // 3. Server-Verified Admin Auth & 30-Day Pro Approval Routes
  app.get("/api/admin/status", (_req, res) => {
    const envConfigured = Boolean(process.env.ADMIN_PIN && process.env.ADMIN_PIN.trim().length > 0);
    res.json({
      envConfigured,
      claimed: Boolean(store.adminPinHash),
    });
  });

  app.post("/api/admin/claim", (req, res) => {
    if (process.env.ADMIN_PIN?.trim()) {
      res.status(403).json({ error: "Admin PIN is already configured in environment secrets." });
      return;
    }
    if (store.adminPinHash) {
      res.status(403).json({ error: "Admin PIN has already been claimed." });
      return;
    }
    const { pin } = req.body as { pin?: string };
    if (typeof pin !== "string" || pin.trim().length < 4 || pin.trim().length > 16) {
      res.status(400).json({ error: "PIN must be 4 to 16 characters." });
      return;
    }
    store.adminPinHash = hashPin(pin.trim());
    saveStore();
    res.json({ token: issueAdminToken() });
  });

  app.post("/api/admin/auth", (req, res) => {
    const { pin } = req.body as { pin?: string };
    if (typeof pin !== "string" || !pin.trim()) {
      res.status(400).json({ error: "Admin PIN is required." });
      return;
    }
    const submitted = pin.trim();
    const envPin = process.env.ADMIN_PIN?.trim();

    if (envPin) {
      const a = crypto.createHash("sha256").update(submitted).digest();
      const b = crypto.createHash("sha256").update(envPin).digest();
      if (!crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ error: "Incorrect Admin PIN." });
        return;
      }
      res.json({ token: issueAdminToken() });
      return;
    }

    if (!store.adminPinHash) {
      res.status(400).json({ error: "Admin PIN has not been claimed yet." });
      return;
    }
    if (!verifyPin(submitted, store.adminPinHash)) {
      res.status(401).json({ error: "Incorrect Admin PIN." });
      return;
    }
    res.json({ token: issueAdminToken() });
  });

  app.get("/api/admin/dashboard", requireAdmin, (_req, res) => {
    res.json({
      payments: store.payments,
      devices: Object.values(store.devices).map(formatQuotaResponse),
    });
  });

  app.post("/api/admin/payments/:id/approve", requireAdmin, (req, res) => {
    const payment = store.payments.find((p) => p.id === req.params.id);
    if (!payment) {
      res.status(404).json({ error: "Payment request not found." });
      return;
    }
    payment.status = "Approved";
    payment.reviewedAt = new Date().toISOString();

    const rec = getOrInitDevice(payment.deviceId);
    const base = rec.proExpiresAt && rec.proExpiresAt > Date.now() ? rec.proExpiresAt : Date.now();
    rec.proExpiresAt = base + THIRTY_DAYS_MS;
    saveStore();

    res.json({ payment, deviceQuota: formatQuotaResponse(rec) });
  });

  app.post("/api/admin/payments/:id/reject", requireAdmin, (req, res) => {
    const payment = store.payments.find((p) => p.id === req.params.id);
    if (!payment) {
      res.status(404).json({ error: "Payment request not found." });
      return;
    }
    payment.status = "Rejected";
    payment.reviewedAt = new Date().toISOString();
    saveStore();
    res.json({ payment });
  });

  // Vite Dev Middleware or Static Production Build
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Jatt AI Dukaan server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
