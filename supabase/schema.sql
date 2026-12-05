-- Jatt AI Shop — Supabase PostgreSQL Schema
-- Run this SQL in your Supabase SQL Editor and set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in Secrets.

create extension if not exists "pgcrypto";

-- 1. Device-Locked User Accounts, Credits, Pro Expiry & Remote Suspension
create table if not exists public.shop_users (
  device_id text primary key,
  user_name text,
  whatsapp_number text,
  free_previews_used integer not null default 0,
  credits integer not null default 0,
  pro_expires_at timestamptz,
  is_blocked boolean not null default false,
  block_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. JazzCash / EasyPaisa Payment Submissions (Strict Duplicate TID Lock)
create table if not exists public.shop_payments (
  id uuid primary key default gen_random_uuid(),
  device_id text not null references public.shop_users(device_id) on delete cascade,
  user_name text not null,
  whatsapp_number text not null,
  sender_account text not null,
  method text not null check (method in ('JazzCash', 'EasyPaisa')),
  plan text not null check (plan in ('starter', 'pro')),
  amount_pkr integer not null check (amount_pkr in (100, 300)),
  credits_granted integer not null default 0,
  tid text not null unique,
  screenshot_url text not null,
  status text not null default 'PENDING_APPROVAL'
    check (status in ('PENDING_APPROVAL', 'APPROVED', 'REJECTED')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists idx_shop_payments_device on public.shop_payments(device_id);
create index if not exists idx_shop_payments_status on public.shop_payments(status);

-- 3. Stealth Admin Lockout & Credential Hash State
create table if not exists public.shop_admin_security (
  scope_key text primary key,
  password_salt text,
  password_hash text,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.shop_users enable row level security;
alter table public.shop_payments enable row level security;
alter table public.shop_admin_security enable row level security;
