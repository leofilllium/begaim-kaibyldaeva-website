/**
 * Single-Owner Authentication Utility for the Site Constructor.
 *
 * Security model:
 * - Locked to ONE owner email (VITE_OWNER_EMAIL or default begaimkaibyldaeva@gmail.com).
 * - Verifies password against a SHA-256 salted hash (VITE_OWNER_PASS_HASH or default hash).
 * - Session lives in sessionStorage (auto-clears on tab close) with 5-attempt lockout protection.
 * - Owner can rotate password anytime in Vercel env vars using the hash generator inside Constructor -> Security.
 */

const SALT = 'samarkand-bk-constructor-v1::';
const SESSION_KEY = 'bk_constructor_owner_session_v1';
const LOCKOUT_KEY = 'bk_constructor_lockout_v1';

// Default single-owner credentials (can be overridden via Vercel Environment Variables):
// Email: begaimkaibyldaeva@gmail.com
// Default Passcode: Samarkand2026!  (SHA-256 of `${SALT}Samarkand2026!`)
const DEFAULT_OWNER_EMAIL = 'begaimkaibyldaeva@gmail.com';
const DEFAULT_PASS_HASH = '160768f68747bb999d4b9fcc4713e083ba9bdf44693d06a4cb120cb6208e1509';

export function getOwnerEmail(): string {
  return (import.meta.env.VITE_OWNER_EMAIL as string | undefined)?.trim().toLowerCase() || DEFAULT_OWNER_EMAIL;
}

function getExpectedPassHash(): string {
  return (import.meta.env.VITE_OWNER_PASS_HASH as string | undefined)?.trim().toLowerCase() || DEFAULT_PASS_HASH;
}

export async function computeSaltedHash(password: string): Promise<string> {
  const data = new TextEncoder().encode(`${SALT}${password}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  lockedUntil?: number;
}

interface LockoutState {
  attempts: number;
  lockedUntil: number;
}

function getLockoutState(): LockoutState {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (raw) return JSON.parse(raw) as LockoutState;
  } catch {
    // ignore
  }
  return { attempts: 0, lockedUntil: 0 };
}

function saveLockoutState(state: LockoutState): void {
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export async function verifyOwnerLogin(email: string, password: string): Promise<AuthResult> {
  const now = Date.now();
  const lock = getLockoutState();

  if (lock.lockedUntil > now) {
    const seconds = Math.ceil((lock.lockedUntil - now) / 1000);
    return {
      ok: false,
      error: `Too many failed attempts. Please wait ${seconds}s before trying again.`,
      lockedUntil: lock.lockedUntil,
    };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const expectedEmail = getOwnerEmail();
  const providedHash = await computeSaltedHash(password);
  const expectedHash = getExpectedPassHash();

  if (normalizedEmail === expectedEmail && providedHash === expectedHash) {
    saveLockoutState({ attempts: 0, lockedUntil: 0 });
    try {
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ email: expectedEmail, passHash: providedHash, signedInAt: now })
      );
    } catch {
      // ignore
    }
    return { ok: true };
  }

  const nextAttempts = lock.attempts + 1;
  if (nextAttempts >= 5) {
    const lockedUntil = now + 30_000;
    saveLockoutState({ attempts: 0, lockedUntil });
    return {
      ok: false,
      error: 'Invalid credentials. Access temporarily locked for 30 seconds.',
      lockedUntil,
    };
  }

  saveLockoutState({ attempts: nextAttempts, lockedUntil: 0 });
  return {
    ok: false,
    error: `Access denied. Only the designated site owner may sign in (${5 - nextAttempts} attempts remaining).`,
  };
}

export function isOwnerAuthenticated(): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { email?: string };
    return parsed.email === getOwnerEmail();
  } catch {
    return false;
  }
}

export function getOwnerSession(): { email: string; passHash: string } | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { email?: string; passHash?: string };
    if (parsed.email === getOwnerEmail() && parsed.passHash) {
      return { email: parsed.email, passHash: parsed.passHash };
    }
    return null;
  } catch {
    return null;
  }
}

export function signOutOwner(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}
