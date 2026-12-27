import { setupConvexAuth } from '@convex-dev/auth/server';
import { createFunctionHandle } from 'convex/server';
import { v } from 'convex/values';
import { components, internal } from './_generated/api';
import { internalMutation, internalQuery } from './_generated/server';

const DEFAULT_TTL = {
  accessTokenTtlSeconds: 60,
  refreshInactivityTimeoutSeconds: 30 * 24 * 60 * 60,
  sessionMaxLifetimeSeconds: 30 * 24 * 60 * 60,
};

const auth = setupConvexAuth({
  component: components.auth,
});

export const { signOut, refreshSession, isAuthenticated } = auth;

export interface TokenBundlePayload {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt: number;
  userId: string;
}

const vTokenBundle = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  refreshTokenExpiresAt: v.number(),
  userId: v.string(),
});

export const findAccountByUsername = internalQuery({
  args: { username: v.string() },
  returns: v.union(
    v.null(),
    v.object({
      _id: v.id('authAccounts'),
      username: v.string(),
      userId: v.id('users'),
      passwordHash: v.string(),
    })
  ),
  handler: async (ctx, { username }) => {
    const normalized = username.trim().toLowerCase();
    const record = await ctx.db
      .query('authAccounts')
      .withIndex('by_username', (q) => q.eq('username', normalized))
      .unique();
    if (!record) return null;
    return {
      _id: record._id,
      username: record.username,
      userId: record.userId,
      passwordHash: record.passwordHash,
    };
  },
});

export const completeScryptSignUp = internalMutation({
  args: {
    username: v.string(),
    passwordHash: v.string(),
    displayName: v.string(),
  },
  returns: v.union(
    v.object({ status: v.literal('complete'), tokens: vTokenBundle }),
    v.object({
      status: v.literal('error'),
      userError: v.object({ error: v.literal('USERNAME_TAKEN') }),
    })
  ),
  handler: async (
    ctx,
    { username, passwordHash, displayName }
  ): Promise<
    | { status: 'complete'; tokens: TokenBundlePayload }
    | { status: 'error'; userError: { error: 'USERNAME_TAKEN' } }
  > => {
    const normalized = username.trim().toLowerCase();
    const existing = await ctx.db
      .query('authAccounts')
      .withIndex('by_username', (q) => q.eq('username', normalized))
      .unique();
    if (existing) {
      return {
        status: 'error',
        userError: { error: 'USERNAME_TAKEN' },
      };
    }

    const createUserHandle: string = await createFunctionHandle(
      internal.users.createUserFromAuth
    );
    const onSignInHandle: string = await createFunctionHandle(
      internal.users.onSignInFromAuth
    );

    const tokens: TokenBundlePayload = await ctx.runMutation(
      components.auth.public._internal_dangerous_signUp,
      {
        claims: { method: 'usernamePassword', profile: {} },
        componentPath: 'auth',
        createUserHandle,
        onSignInHandle,
        ...DEFAULT_TTL,
      }
    );

    const userId = ctx.db.normalizeId('users', tokens.userId);
    if (userId) {
      await ctx.db.patch(userId, {
        displayName: displayName.trim().slice(0, 60) || normalized,
      });
      await ctx.db.insert('authAccounts', {
        username: normalized,
        userId,
        passwordHash,
        createdAt: Date.now(),
      });
    }

    return {
      status: 'complete',
      tokens,
    };
  },
});

export const completeScryptSignIn = internalMutation({
  args: {
    userId: v.id('users'),
  },
  returns: v.object({
    status: v.literal('complete'),
    tokens: vTokenBundle,
  }),
  handler: async (
    ctx,
    { userId }
  ): Promise<{ status: 'complete'; tokens: TokenBundlePayload }> => {
    const onSignInHandle: string = await createFunctionHandle(
      internal.users.onSignInFromAuth
    );

    const tokens: TokenBundlePayload = await ctx.runMutation(
      components.auth.public._internal_dangerous_signIn,
      {
        userId,
        claims: { method: 'usernamePassword', profile: {} },
        componentPath: 'auth',
        onSignInHandle,
        ...DEFAULT_TTL,
      }
    );

    return {
      status: 'complete',
      tokens,
    };
  },
});
