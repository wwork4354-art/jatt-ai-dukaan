import "dotenv/config";
import express, { type Request, type Response, type NextFunction } from "express";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const STORE_PATH = "/tmp/jatt-ai-shop-credits-store.json";
const MAX_FREE_PREVIEWS = 1;
const STARTER_CREDITS = 5;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const ADMIN_LOCKOUT_MS = 24 * 60 * 60 * 1000;
const MAX_ADMIN_ATTEMPTS = 3;

type PaymentPlanId = "starter" | "pro";
type PaymentStatus = "PENDING_APPROVAL" | "APPROVED" | "REJECTED";

interface UserRecord {
  deviceId: string;
  userName?: string;
  whatsappNumber?: string;
  freePreviewsUsed: number;
  credits: number;
  proExpiresAt: number | null;
  isBlocked: boolean;
  blockReason: string | null;
  createdAt: string;
}

interface PaymentRecord {
  id: string;
  deviceId: string;
  userName: string;
  whatsappNumber: string;
  senderAccount: string;
  method: "JazzCash" | "EasyPaisa";
  plan: PaymentPlanId;
  amountPkr: number;
  creditsGranted: number;
  tid: string;
  screenshotUrl: string;
  status: PaymentStatus;
  createdAt: string;
  reviewedAt?: string;
}

interface AdminPinHash {
  salt: string;
  hash: string;
}

interface AdminLockRecord {
  failedAttempts: number;
  lockedUntil: number | null;
}

interface StoreState {
  users: Record<string, UserRecord>;
  payments: PaymentRecord[];
  adminPasswordHash: AdminPinHash | null;
  adminLocks: Record<string, AdminLockRecord>;
}

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const supabase: SupabaseClient | null =
  supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey) : null;

function loadStore(): StoreState {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      return {
        users: parsed.users ?? {},
        payments: Array.isArray(parsed.payments) ? parsed.payments : [],
        adminPasswordHash: parsed.adminPasswordHash ?? null,
        adminLocks: parsed.adminLocks ?? {},
      };
    }
  } catch {
    // Fallback to clean state
  }
  return {
    users: {},
    payments: [],
    adminPasswordHash: null,
    adminLocks: {},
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

function formatUserQuota(u: UserRecord) {
  const now = Date.now();
  const isPro = Boolean(u.proExpiresAt && u.proExpiresAt > now);
  const canDownloadHd = !u.isBlocked && (isPro || u.credits > 0);
  return {
    deviceId: u.deviceId,
    userName: u.userName,
    whatsappNumber: u.whatsappNumber,
    freePreviewsUsed: u.freePreviewsUsed,
    maxFreePreviews: MAX_FREE_PREVIEWS,
    freePreviewsLeft: Math.max(0, MAX_FREE_PREVIEWS - u.freePreviewsUsed),
    credits: u.credits,
    isPro,
    proExpiresAt: isPro ? u.proExpiresAt : null,
    canDownloadHd,
    isBlocked: u.isBlocked,
    blockReason: u.blockReason,
  };
}

async function getOrInitUser(deviceId: string): Promise<UserRecord> {
  const cleanId = deviceId.trim().slice(0, 128);
  if (supabase) {
    const { data } = await supabase
      .from("shop_users")
      .select("*")
      .eq("device_id", cleanId)
      .maybeSingle();

    if (data) {
      return {
        deviceId: data.device_id,
        userName: data.user_name ?? undefined,
        whatsappNumber: data.whatsapp_number ?? undefined,
        freePreviewsUsed: Number(data.free_previews_used ?? 0),
        credits: Number(data.credits ?? 0),
        proExpiresAt: data.pro_expires_at ? new Date(data.pro_expires_at).getTime() : null,
        isBlocked: Boolean(data.is_blocked),
        blockReason: data.block_reason ?? null,
        createdAt: data.created_at,
      };
    }

    const fresh = {
      device_id: cleanId,
      free_previews_used: 0,
      credits: 0,
      is_blocked: false,
    };
    await supabase.from("shop_users").upsert(fresh);
    return {
      deviceId: cleanId,
      freePreviewsUsed: 0,
      credits: 0,
      proExpiresAt: null,
      isBlocked: false,
      blockReason: null,
      createdAt: new Date().toISOString(),
    };
  }

  let rec = store.users[cleanId];
  if (!rec) {
    rec = {
      deviceId: cleanId,
      freePreviewsUsed: 0,
      credits: 0,
      proExpiresAt: null,
      isBlocked: false,
      blockReason: null,
      createdAt: new Date().toISOString(),
    };
    store.users[cleanId] = rec;
    saveStore();
  }
  return rec;
}

async function persistUser(u: UserRecord): Promise<void> {
  if (supabase) {
    await supabase.from("shop_users").upsert({
      device_id: u.deviceId,
      user_name: u.userName ?? null,
      whatsapp_number: u.whatsappNumber ?? null,
      free_previews_used: u.freePreviewsUsed,
      credits: u.credits,
      pro_expires_at: u.proExpiresAt ? new Date(u.proExpiresAt).toISOString() : null,
      is_blocked: u.isBlocked,
      block_reason: u.blockReason,
      updated_at: new Date().toISOString(),
    });
    return;
  }
  store.users[u.deviceId] = u;
  saveStore();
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

function hashPassword(secret: string, saltHex?: string): AdminPinHash {
  const salt = saltHex ?? crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(secret, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(secret: string, stored: AdminPinHash): boolean {
  const candidate = crypto.scryptSync(secret, stored.salt, 64);
  const target = Buffer.from(stored.hash, "hex");
  if (candidate.length !== target.length) return false;
  return crypto.timingSafeEqual(candidate, target);
}

function sanitizeDeviceId(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  if (cleaned.length < 6 || cleaned.length > 128) return null;
  return cleaned;
}

function getLockScopes(req: Request, rawDeviceId?: unknown): string[] {
  const fwd = req.headers["x-forwarded-for"];
  const ip = typeof fwd === "string" ? fwd.split(",")[0].trim() : req.socket.remoteAddress || "local";
  const scopes = [`admin:${ip}`];
  const cleanDeviceId = sanitizeDeviceId(rawDeviceId);
  if (cleanDeviceId) {
    scopes.unshift(`admin:dev:${cleanDeviceId}`);
  }
  return scopes;
}

function getConfiguredEnvPasswords(): string[] {
  return [process.env.ADMIN_PASSWORD?.trim(), process.env.ADMIN_PASSWORD_BACKUP?.trim()].filter(
    (p): p is string => Boolean(p)
  );
}

async function getAdminLock(scopeKey: string): Promise<AdminLockRecord> {
  const now = Date.now();
  if (supabase) {
    const { data } = await supabase
      .from("shop_admin_security")
      .select("failed_attempts, locked_until")
      .eq("scope_key", scopeKey)
      .maybeSingle();
    if (!data) return { failedAttempts: 0, lockedUntil: null };
    const lockedUntil = data.locked_until ? new Date(data.locked_until).getTime() : null;
    if (lockedUntil && lockedUntil <= now) {
      await supabase
        .from("shop_admin_security")
        .upsert({ scope_key: scopeKey, failed_attempts: 0, locked_until: null });
      return { failedAttempts: 0, lockedUntil: null };
    }
    return { failedAttempts: Number(data.failed_attempts ?? 0), lockedUntil };
  }

  const lock = store.adminLocks[scopeKey] ?? { failedAttempts: 0, lockedUntil: null };
  if (lock.lockedUntil && lock.lockedUntil <= now) {
    lock.failedAttempts = 0;
    lock.lockedUntil = null;
    store.adminLocks[scopeKey] = lock;
    saveStore();
  }
  return lock;
}

async function saveAdminLock(scopeKey: string, lock: AdminLockRecord): Promise<void> {
  if (supabase) {
    await supabase.from("shop_admin_security").upsert({
      scope_key: scopeKey,
      failed_attempts: lock.failedAttempts,
      locked_until: lock.lockedUntil ? new Date(lock.lockedUntil).toISOString() : null,
      updated_at: new Date().toISOString(),
    });
    return;
  }
  store.adminLocks[scopeKey] = lock;
  saveStore();
}

async function getStrictestAdminLock(scopes: string[]): Promise<AdminLockRecord> {
  const records = await Promise.all(scopes.map((s) => getAdminLock(s)));
  let failedAttempts = 0;
  let lockedUntil: number | null = null;
  for (const rec of records) {
    if (rec.failedAttempts > failedAttempts) failedAttempts = rec.failedAttempts;
    if (rec.lockedUntil && (!lockedUntil || rec.lockedUntil > lockedUntil)) {
      lockedUntil = rec.lockedUntil;
    }
  }
  return { failedAttempts, lockedUntil };
}

async function saveAdminLockForScopes(scopes: string[], lock: AdminLockRecord): Promise<void> {
  await Promise.all(scopes.map((s) => saveAdminLock(s, lock)));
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
  app.use(express.json({ limit: "4mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, supabase: Boolean(supabase) });
  });

  // 1. Device-Locked Quota, Credits & Remote Suspension Status
  app.get("/api/quota", async (req, res) => {
    const deviceId = typeof req.query.deviceId === "string" ? req.query.deviceId : "";
    if (!deviceId || deviceId.length < 6) {
      res.status(400).json({ error: "Valid deviceId is required." });
      return;
    }
    const user = await getOrInitUser(deviceId);
    res.json(formatUserQuota(user));
  });

  // Record the 1 free watermarked preview per new device
  app.post("/api/preview/consume", async (req, res) => {
    const { deviceId } = req.body as { deviceId?: string };
    if (!deviceId || deviceId.length < 6) {
      res.status(400).json({ error: "Valid deviceId is required." });
      return;
    }
    const user = await getOrInitUser(deviceId);
    if (user.isBlocked) {
      res.status(403).json({
        error: user.blockReason || "Your account has been suspended by Admin.",
        quota: formatUserQuota(user),
      });
      return;
    }

    const now = Date.now();
    const isPro = Boolean(user.proExpiresAt && user.proExpiresAt > now);
    if (!isPro && user.credits <= 0) {
      if (user.freePreviewsUsed >= MAX_FREE_PREVIEWS) {
        res.status(402).json({
          error: "Your 1 free watermarked preview has been used. Buy Credits or Pro Plan to continue.",
          quota: formatUserQuota(user),
        });
        return;
      }
      user.freePreviewsUsed += 1;
      await persistUser(user);
    }

    res.json({ ok: true, quota: formatUserQuota(user) });
  });

  // Strict Paid HD Download / Video Export Lock (Requires Credits > 0 or Active Pro Plan)
  app.post("/api/quota/consume", async (req, res) => {
    const { deviceId, kind } = req.body as { deviceId?: string; kind?: string };
    if (!deviceId || deviceId.length < 6 || (kind !== "poster" && kind !== "video")) {
      res.status(400).json({ error: "Invalid deviceId or export kind." });
      return;
    }

    const user = await getOrInitUser(deviceId);
    if (user.isBlocked) {
      res.status(403).json({
        error: user.blockReason || "Account suspended due to policy violation.",
        quota: formatUserQuota(user),
      });
      return;
    }

    const now = Date.now();
    const isPro = Boolean(user.proExpiresAt && user.proExpiresAt > now);

    if (!isPro) {
      if (user.credits <= 0) {
        res.status(402).json({
          error: "Paid Credits or Pro Plan required to download HD posters or export videos.",
          quota: formatUserQuota(user),
        });
        return;
      }
      user.credits -= 1;
      await persistUser(user);
    }

    res.json({ ok: true, quota: formatUserQuota(user) });
  });

  // 2. Self-Service JazzCash / EasyPaisa Payment Submission (Duplicate 11-Digit TID Locked)
  app.post("/api/payments", async (req, res) => {
    const {
      deviceId,
      userName,
      whatsappNumber,
      senderAccount,
      method,
      plan,
      tid,
      screenshotUrl,
    } = req.body as {
      deviceId?: string;
      userName?: string;
      whatsappNumber?: string;
      senderAccount?: string;
      method?: string;
      plan?: string;
      tid?: string;
      screenshotUrl?: string;
    };

    if (!deviceId || deviceId.length < 6) {
      res.status(400).json({ error: "Valid deviceId is required." });
      return;
    }

    const user = await getOrInitUser(deviceId);
    if (user.isBlocked) {
      res.status(403).json({
        error: "Your account is suspended and cannot submit payments.",
      });
      return;
    }

    if (method !== "JazzCash" && method !== "EasyPaisa") {
      res.status(400).json({ error: "Select JazzCash or EasyPaisa." });
      return;
    }
    if (plan !== "starter" && plan !== "pro") {
      res.status(400).json({ error: "Select Starter Pack (Rs. 100) or Pro Plan (Rs. 300)." });
      return;
    }

    const cleanName = (userName || "").trim().slice(0, 60);
    const cleanWhatsapp = (whatsappNumber || "").trim().slice(0, 24);
    const cleanSender = (senderAccount || "").trim().slice(0, 24);
    if (cleanName.length < 2) {
      res.status(400).json({ error: "Please enter your full name." });
      return;
    }
    if (!/^[0-9+\-\s]{10,16}$/.test(cleanWhatsapp)) {
      res.status(400).json({ error: "Please enter a valid WhatsApp number." });
      return;
    }
    if (cleanSender.length < 7) {
      res.status(400).json({ error: "Please enter the Sender Account Number." });
      return;
    }

    const cleanTid = (tid || "").replace(/\s+/g, "").trim();
    if (!/^\d{11}$/.test(cleanTid)) {
      res.status(400).json({
        error: "Transaction ID (TID) must be exactly 11 digits (e.g. 09841276543).",
      });
      return;
    }

    if (
      typeof screenshotUrl !== "string" ||
      !screenshotUrl.startsWith("data:image/") ||
      screenshotUrl.length > 2_500_000
    ) {
      res.status(400).json({
        error: "Please upload a valid payment screenshot image (under 2 MB).",
      });
      return;
    }

    const amountPkr = plan === "starter" ? 100 : 300;
    const creditsGranted = plan === "starter" ? STARTER_CREDITS : 0;

    if (supabase) {
      // Check duplicate TID in Supabase
      const { data: existingTid } = await supabase
        .from("shop_payments")
        .select("id")
        .eq("tid", cleanTid)
        .maybeSingle();

      if (existingTid) {
        res.status(409).json({
          error: "Duplicate TID detected: This 11-digit Transaction ID has already been submitted.",
        });
        return;
      }

      user.userName = cleanName;
      user.whatsappNumber = cleanWhatsapp;
      await persistUser(user);

      const { data: inserted, error } = await supabase
        .from("shop_payments")
        .insert({
          device_id: user.deviceId,
          user_name: cleanName,
          whatsapp_number: cleanWhatsapp,
          sender_account: cleanSender,
          method,
          plan,
          amount_pkr: amountPkr,
          credits_granted: creditsGranted,
          tid: cleanTid,
          screenshot_url: screenshotUrl,
          status: "PENDING_APPROVAL",
        })
        .select()
        .single();

      if (error || !inserted) {
        res.status(error?.code === "23505" ? 409 : 500).json({
          error:
            error?.code === "23505"
              ? "Duplicate TID detected: This 11-digit Transaction ID has already been submitted."
              : error?.message || "Failed to save payment.",
        });
        return;
      }

      res.status(201).json({
        payment: {
          id: inserted.id,
          deviceId: inserted.device_id,
          userName: inserted.user_name,
          whatsappNumber: inserted.whatsapp_number,
          senderAccount: inserted.sender_account,
          method: inserted.method,
          plan: inserted.plan,
          amountPkr: inserted.amount_pkr,
          creditsGranted: inserted.credits_granted,
          tid: inserted.tid,
          screenshotUrl: inserted.screenshot_url,
          status: inserted.status,
          createdAt: inserted.created_at,
        },
      });
      return;
    }

    // Local store fallback with strict duplicate TID check
    if (store.payments.some((p) => p.tid === cleanTid)) {
      res.status(409).json({
        error: "Duplicate TID detected: This 11-digit Transaction ID has already been submitted.",
      });
      return;
    }

    user.userName = cleanName;
    user.whatsappNumber = cleanWhatsapp;
    await persistUser(user);

    const payment: PaymentRecord = {
      id: crypto.randomUUID(),
      deviceId: user.deviceId,
      userName: cleanName,
      whatsappNumber: cleanWhatsapp,
      senderAccount: cleanSender,
      method,
      plan,
      amountPkr,
      creditsGranted,
      tid: cleanTid,
      screenshotUrl,
      status: "PENDING_APPROVAL",
      createdAt: new Date().toISOString(),
    };
    store.payments.unshift(payment);
    saveStore();
    res.status(201).json({ payment });
  });

  app.get("/api/payments/my", async (req, res) => {
    const deviceId = typeof req.query.deviceId === "string" ? req.query.deviceId : "";
    if (!deviceId) {
      res.status(400).json({ error: "deviceId is required." });
      return;
    }

    if (supabase) {
      const { data } = await supabase
        .from("shop_payments")
        .select("*")
        .eq("device_id", deviceId)
        .order("created_at", { ascending: false });

      const payments = (data ?? []).map((p) => ({
        id: p.id,
        deviceId: p.device_id,
        userName: p.user_name,
        whatsappNumber: p.whatsapp_number,
        senderAccount: p.sender_account,
        method: p.method,
        plan: p.plan,
        amountPkr: p.amount_pkr,
        creditsGranted: p.credits_granted,
        tid: p.tid,
        screenshotUrl: p.screenshot_url,
        status: p.status,
        createdAt: p.created_at,
        reviewedAt: p.reviewed_at ?? undefined,
      }));
      res.json({ payments });
      return;
    }

    res.json({
      payments: store.payments
        .filter((p) => p.deviceId === deviceId)
        .map((p) => ({ ...p, screenshotUrl: "" })),
    });
  });

  // 3. Stealth Admin Auth (Master Password from env or claimed, 3 wrong attempts -> 24h device lockout)
  app.get("/api/admin/status", async (req, res) => {
    const envConfigured = getConfiguredEnvPasswords().length > 0;
    let claimed = Boolean(store.adminPasswordHash);
    if (supabase) {
      const { data } = await supabase
        .from("shop_admin_security")
        .select("password_hash")
        .eq("scope_key", "master_credential")
        .maybeSingle();
      claimed = Boolean(data?.password_hash);
    }

    const scopes = getLockScopes(req, req.query.deviceId);
    const lock = await getStrictestAdminLock(scopes);
    res.json({
      envConfigured,
      claimed,
      lockedUntil: lock.lockedUntil,
      attemptsRemaining: Math.max(0, MAX_ADMIN_ATTEMPTS - lock.failedAttempts),
    });
  });

  app.post("/api/admin/claim", async (req, res) => {
    if (getConfiguredEnvPasswords().length > 0) {
      res.status(403).json({ error: "Admin password is already set in Secrets." });
      return;
    }

    const { password } = req.body as { password?: string };
    if (typeof password !== "string" || password.trim().length < 4 || password.trim().length > 64) {
      res.status(400).json({ error: "Master Password must be 4 to 64 characters." });
      return;
    }

    if (supabase) {
      const { data: existing } = await supabase
        .from("shop_admin_security")
        .select("password_hash")
        .eq("scope_key", "master_credential")
        .maybeSingle();
      if (existing?.password_hash) {
        res.status(403).json({ error: "Master Password has already been claimed." });
        return;
      }
      const hashed = hashPassword(password.trim());
      await supabase.from("shop_admin_security").upsert({
        scope_key: "master_credential",
        password_salt: hashed.salt,
        password_hash: hashed.hash,
      });
      res.json({ token: issueAdminToken() });
      return;
    }

    if (store.adminPasswordHash) {
      res.status(403).json({ error: "Master Password has already been claimed." });
      return;
    }
    store.adminPasswordHash = hashPassword(password.trim());
    saveStore();
    res.json({ token: issueAdminToken() });
  });

  app.post("/api/admin/auth", async (req, res) => {
    const { password, deviceId } = req.body as { password?: string; deviceId?: string };
    const scopes = getLockScopes(req, deviceId);
    const lock = await getStrictestAdminLock(scopes);
    const now = Date.now();

    if (lock.lockedUntil && lock.lockedUntil > now) {
      res.status(429).json({
        error: "Too many incorrect attempts. Admin access locked on this device for 24 hours.",
        lockedUntil: lock.lockedUntil,
        attemptsRemaining: 0,
      });
      return;
    }

    if (typeof password !== "string" || !password.trim()) {
      res.status(400).json({ error: "Master Password is required." });
      return;
    }

    const submitted = password.trim();
    const envPasswords = getConfiguredEnvPasswords();
    let valid = false;

    if (envPasswords.length > 0) {
      const submittedDigest = crypto.createHash("sha256").update(submitted).digest();
      for (const candidateEnv of envPasswords) {
        const targetDigest = crypto.createHash("sha256").update(candidateEnv).digest();
        if (crypto.timingSafeEqual(submittedDigest, targetDigest)) {
          valid = true;
        }
      }
    } else if (supabase) {
      const { data } = await supabase
        .from("shop_admin_security")
        .select("password_salt, password_hash")
        .eq("scope_key", "master_credential")
        .maybeSingle();
      if (!data?.password_salt || !data?.password_hash) {
        res.status(400).json({ error: "Master Password has not been claimed yet." });
        return;
      }
      valid = verifyPassword(submitted, { salt: data.password_salt, hash: data.password_hash });
    } else {
      if (!store.adminPasswordHash) {
        res.status(400).json({ error: "Master Password has not been claimed yet." });
        return;
      }
      valid = verifyPassword(submitted, store.adminPasswordHash);
    }

    if (!valid) {
      const nextAttempts = lock.failedAttempts + 1;
      const lockedUntil = nextAttempts >= MAX_ADMIN_ATTEMPTS ? now + ADMIN_LOCKOUT_MS : null;
      await saveAdminLockForScopes(scopes, { failedAttempts: nextAttempts, lockedUntil });
      const remaining = Math.max(0, MAX_ADMIN_ATTEMPTS - nextAttempts);

      res.status(lockedUntil ? 429 : 401).json({
        error: lockedUntil
          ? "3 wrong attempts detected. Admin Panel locked on this device for 24 hours."
          : `Incorrect Master Password. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining before 24h lock.`,
        lockedUntil,
        attemptsRemaining: remaining,
      });
      return;
    }

    // Reset failed attempts on success
    await saveAdminLockForScopes(scopes, { failedAttempts: 0, lockedUntil: null });
    res.json({ token: issueAdminToken() });
  });

  app.get("/api/admin/dashboard", requireAdmin, async (_req, res) => {
    if (supabase) {
      const [{ data: payRows }, { data: userRows }] = await Promise.all([
        supabase.from("shop_payments").select("*").order("created_at", { ascending: false }),
        supabase.from("shop_users").select("*").order("updated_at", { ascending: false }),
      ]);

      const blockedSet = new Set(
        (userRows ?? []).filter((u) => u.is_blocked).map((u) => u.device_id)
      );

      const payments = (payRows ?? []).map((p) => ({
        id: p.id,
        deviceId: p.device_id,
        userName: p.user_name,
        whatsappNumber: p.whatsapp_number,
        senderAccount: p.sender_account,
        method: p.method,
        plan: p.plan,
        amountPkr: p.amount_pkr,
        creditsGranted: p.credits_granted,
        tid: p.tid,
        screenshotUrl: p.screenshot_url,
        status: p.status,
        createdAt: p.created_at,
        reviewedAt: p.reviewed_at ?? undefined,
        userBlocked: blockedSet.has(p.device_id),
      }));

      const users = (userRows ?? []).map((u) =>
        formatUserQuota({
          deviceId: u.device_id,
          userName: u.user_name ?? undefined,
          whatsappNumber: u.whatsapp_number ?? undefined,
          freePreviewsUsed: Number(u.free_previews_used ?? 0),
          credits: Number(u.credits ?? 0),
          proExpiresAt: u.pro_expires_at ? new Date(u.pro_expires_at).getTime() : null,
          isBlocked: Boolean(u.is_blocked),
          blockReason: u.block_reason ?? null,
          createdAt: u.created_at,
        })
      );

      res.json({ payments, users });
      return;
    }

    const payments = store.payments.map((p) => ({
      ...p,
      userBlocked: Boolean(store.users[p.deviceId]?.isBlocked),
    }));
    const users = Object.values(store.users).map(formatUserQuota);
    res.json({ payments, users });
  });

  app.post("/api/admin/payments/:id/approve", requireAdmin, async (req, res) => {
    const paymentId = req.params.id;
    const nowIso = new Date().toISOString();

    if (supabase) {
      const { data: payment } = await supabase
        .from("shop_payments")
        .select("*")
        .eq("id", paymentId)
        .maybeSingle();

      if (!payment) {
        res.status(404).json({ error: "Payment not found." });
        return;
      }
      if (payment.status === "APPROVED") {
        res.status(409).json({ error: "Payment already approved." });
        return;
      }

      await supabase
        .from("shop_payments")
        .update({ status: "APPROVED", reviewed_at: nowIso })
        .eq("id", paymentId);

      const user = await getOrInitUser(payment.device_id);
      if (payment.plan === "starter") {
        user.credits += Number(payment.credits_granted || STARTER_CREDITS);
      } else {
        const base = user.proExpiresAt && user.proExpiresAt > Date.now() ? user.proExpiresAt : Date.now();
        user.proExpiresAt = base + THIRTY_DAYS_MS;
      }
      await persistUser(user);
      res.json({ ok: true, userQuota: formatUserQuota(user) });
      return;
    }

    const payment = store.payments.find((p) => p.id === paymentId);
    if (!payment) {
      res.status(404).json({ error: "Payment not found." });
      return;
    }
    if (payment.status === "APPROVED") {
      res.status(409).json({ error: "Payment already approved." });
      return;
    }

    payment.status = "APPROVED";
    payment.reviewedAt = nowIso;
    const user = await getOrInitUser(payment.deviceId);
    if (payment.plan === "starter") {
      user.credits += payment.creditsGranted || STARTER_CREDITS;
    } else {
      const base = user.proExpiresAt && user.proExpiresAt > Date.now() ? user.proExpiresAt : Date.now();
      user.proExpiresAt = base + THIRTY_DAYS_MS;
    }
    await persistUser(user);
    saveStore();
    res.json({ ok: true, userQuota: formatUserQuota(user) });
  });

  app.post("/api/admin/payments/:id/reject", requireAdmin, async (req, res) => {
    const paymentId = req.params.id;
    const nowIso = new Date().toISOString();

    if (supabase) {
      const { data } = await supabase
        .from("shop_payments")
        .update({ status: "REJECTED", reviewed_at: nowIso })
        .eq("id", paymentId)
        .select()
        .maybeSingle();
      if (!data) {
        res.status(404).json({ error: "Payment not found." });
        return;
      }
      res.json({ ok: true });
      return;
    }

    const payment = store.payments.find((p) => p.id === paymentId);
    if (!payment) {
      res.status(404).json({ error: "Payment not found." });
      return;
    }
    payment.status = "REJECTED";
    payment.reviewedAt = nowIso;
    saveStore();
    res.json({ ok: true });
  });

  app.post("/api/admin/users/:deviceId/block", requireAdmin, async (req, res) => {
    const deviceId = req.params.deviceId;
    const { blocked, reason } = req.body as { blocked?: boolean; reason?: string };
    const user = await getOrInitUser(deviceId);
    user.isBlocked = Boolean(blocked);
    user.blockReason = user.isBlocked
      ? reason?.trim() || "Account suspended by Admin for suspicious or reversed payment activity."
      : null;
    await persistUser(user);
    res.json({ ok: true, userQuota: formatUserQuota(user) });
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
    console.log(`Jatt AI Shop server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
