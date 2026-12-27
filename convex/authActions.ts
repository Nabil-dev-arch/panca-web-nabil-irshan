import { v } from 'convex/values';
import { internal } from './_generated/api';
import { action } from './_generated/server';
import type { TokenBundlePayload } from './auth';

const vTokenBundle = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  refreshTokenExpiresAt: v.number(),
  userId: v.string(),
});

const vAuthResult = v.union(
  v.object({
    status: v.literal('complete'),
    tokens: vTokenBundle,
  }),
  v.object({
    status: v.literal('error'),
    userError: v.object({ error: v.string() }),
  })
);

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualHex(aHex: string, bHex: string): boolean {
  if (aHex.length !== bHex.length) return false;
  let diff = 0;
  for (let i = 0; i < aHex.length; i += 1) {
    diff |= aHex.charCodeAt(i) ^ bHex.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPasswordPbkdf2(
  password: string,
  saltHex?: string
): Promise<string> {
  const saltBytes = saltHex
    ? hexToBytes(saltHex)
    : crypto.getRandomValues(new Uint8Array(16));
  const saltSlice = new Uint8Array(saltBytes).buffer;
  const encoder = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password.normalize('NFC')),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltSlice,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    256
  );
  const hashHex = bytesToHex(new Uint8Array(bits));
  return `pbkdf2:${bytesToHex(saltBytes)}:${hashHex}`;
}

async function verifyPasswordPbkdf2(
  password: string,
  stored: string
): Promise<boolean> {
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'pbkdf2') return false;
  const [, saltHex, expectedHex] = parts;
  const recomputed = await hashPasswordPbkdf2(password, saltHex);
  const computedHex = recomputed.split(':')[2];
  return timingSafeEqualHex(computedHex, expectedHex);
}

function validateUsername(raw: string): string | null {
  const u = raw.trim();
  if (u.length < 3) return 'USERNAME_TOO_SHORT';
  if (u.length > 32) return 'USERNAME_TOO_LONG';
  if (!/^[a-zA-Z0-9._-]+$/.test(u)) return 'USERNAME_HAS_INVALID_CHARACTERS';
  return null;
}

function validatePassword(raw: string): string | null {
  if (raw !== raw.trim()) return 'PASSWORD_HAS_SURROUNDING_WHITESPACE';
  if (raw.length < 8) return 'PASSWORD_TOO_SHORT';
  if (raw.length > 128) return 'PASSWORD_TOO_LONG';
  const weakList = ['12345678', 'password', 'qwerty123', '87654321'];
  if (weakList.includes(raw.toLowerCase())) return 'PASSWORD_TOO_COMMON';
  return null;
}

export const signUp = action({
  args: {
    username: v.string(),
    password: v.string(),
  },
  returns: vAuthResult,
  handler: async (
    ctx,
    { username, password }
  ): Promise<
    | { status: 'complete'; tokens: TokenBundlePayload }
    | { status: 'error'; userError: { error: string } }
  > => {
    const uErr = validateUsername(username);
    if (uErr) return { status: 'error', userError: { error: uErr } };

    const pErr = validatePassword(password);
    if (pErr) return { status: 'error', userError: { error: pErr } };

    const normalized = username.trim().toLowerCase();
    const existing = await ctx.runQuery(internal.auth.findAccountByUsername, {
      username: normalized,
    });
    if (existing) {
      return { status: 'error', userError: { error: 'USERNAME_TAKEN' } };
    }

    const passwordHash = await hashPasswordPbkdf2(password);
    return await ctx.runMutation(internal.auth.completeScryptSignUp, {
      username: normalized,
      passwordHash,
      displayName: username.trim(),
    });
  },
});

export const signIn = action({
  args: {
    username: v.string(),
    password: v.string(),
  },
  returns: vAuthResult,
  handler: async (
    ctx,
    { username, password }
  ): Promise<
    | { status: 'complete'; tokens: TokenBundlePayload }
    | { status: 'error'; userError: { error: string } }
  > => {
    const normalized = username.trim().toLowerCase();
    if (!normalized || !password) {
      return { status: 'error', userError: { error: 'INVALID_CREDENTIALS' } };
    }

    const record = await ctx.runQuery(internal.auth.findAccountByUsername, {
      username: normalized,
    });
    if (!record) {
      return { status: 'error', userError: { error: 'USER_NOT_FOUND' } };
    }

    const valid = await verifyPasswordPbkdf2(password, record.passwordHash);
    if (!valid) {
      return { status: 'error', userError: { error: 'INVALID_CREDENTIALS' } };
    }

    return await ctx.runMutation(internal.auth.completeScryptSignIn, {
      userId: record.userId,
    });
  },
});
