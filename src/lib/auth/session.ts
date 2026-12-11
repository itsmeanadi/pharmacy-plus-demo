import crypto from "crypto";
import { cookies } from "next/headers";
import { createServerSupabaseClient, isSupabaseConfigured } from "../supabase/server";

export const DEMO_ADMIN_COOKIE = "pharmacy_plus_demo_admin";
export const DEMO_ADMIN_EMAIL = "admin@yourpharmacy.in";
export const DEMO_ADMIN_PASSWORD = "demo-password-123";
const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 8; // 8 hours

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "pharmacy-plus-demo-local-secret-key";
}

function computeSignature(payload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
}

export function verifyDemoToken(token: string | undefined): boolean {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;

  const payload = token.slice(0, lastDot);
  const providedSig = token.slice(lastDot + 1);
  const expectedSig = computeSignature(payload);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return false;

  const parts = payload.split("|");
  const issuedAt = Number(parts[1]);
  if (!Number.isFinite(issuedAt)) return false;
  if (Date.now() - issuedAt > SESSION_MAX_AGE_MS) return false;

  return true;
}

export function createDemoToken(email: string): string {
  const payload = `${email}|${Date.now()}`;
  return `${payload}.${computeSignature(payload)}`;
}

function isAllowedAdminEmail(email: string | null | undefined): boolean {
  const allowlist = process.env.ADMIN_EMAILS;
  if (!allowlist || !allowlist.trim()) return true;
  if (!email) return false;
  const allowed = allowlist
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.toLowerCase());
}

export async function isAuthenticatedAdmin(): Promise<{
  authenticated: boolean;
  email: string | null;
  mode: "supabase" | "demo";
}> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const allowed = Boolean(user) && isAllowedAdminEmail(user?.email);
    return {
      authenticated: allowed,
      email: allowed ? (user?.email ?? null) : null,
      mode: "supabase",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(DEMO_ADMIN_COOKIE)?.value;
  const valid = verifyDemoToken(token);
  return {
    authenticated: valid,
    email: valid ? DEMO_ADMIN_EMAIL : null,
    mode: "demo",
  };
}
