import { getAuthUserId } from '@convex-dev/auth/server';
import { ConvexError, v } from 'convex/values';
import { internalMutation, mutation, query } from './_generated/server';
import {
  computeUpdatedStreak,
  getTodayIsoDate,
  requireAuthedUserId,
} from './lib/auth';
import { vSilaAffinity } from './schema';

export const createUserFromAuth = internalMutation({
  args: {
    method: v.object({
      name: v.literal('usernamePassword'),
      profile: v.object({}),
    }),
  },
  returns: v.id('users'),
  handler: async (ctx) => {
    const now = Date.now();
    const today = getTodayIsoDate();
    return await ctx.db.insert('users', {
      displayName: 'Penjelajah Pancasila',
      role: 'Mahasiswa / Publik',
      xp: 0,
      level: 1,
      streakDays: 1,
      lastActiveDate: today,
      silaAffinity: { s1: 20, s2: 20, s3: 20, s4: 20, s5: 20 },
      createdAt: now,
      lastLoginAt: now,
    });
  },
});

export const onSignInFromAuth = internalMutation({
  args: {
    method: v.object({
      name: v.literal('usernamePassword'),
      profile: v.object({}),
    }),
    userId: v.id('users'),
  },
  returns: v.null(),
  handler: async (ctx, { userId }) => {
    const user = await ctx.db.get(userId);
    if (!user) return null;
    const streak = computeUpdatedStreak(user.lastActiveDate, user.streakDays);
    await ctx.db.patch(userId, {
      lastLoginAt: Date.now(),
      streakDays: streak.streakDays,
      lastActiveDate: streak.lastActiveDate,
    });
    return null;
  },
});

export const me = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({
      _id: v.id('users'),
      displayName: v.string(),
      role: v.string(),
      institution: v.optional(v.string()),
      xp: v.number(),
      level: v.number(),
      streakDays: v.number(),
      lastActiveDate: v.string(),
      silaAffinity: vSilaAffinity,
    })
  ),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get(userId);
    if (!user) return null;
    return {
      _id: user._id,
      displayName: user.displayName,
      role: user.role,
      institution: user.institution,
      xp: user.xp,
      level: user.level,
      streakDays: user.streakDays,
      lastActiveDate: user.lastActiveDate,
      silaAffinity: user.silaAffinity,
    };
  },
});

export const updateProfile = mutation({
  args: {
    displayName: v.string(),
    role: v.string(),
    institution: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, { displayName, role, institution }) => {
    const userId = await requireAuthedUserId(ctx);
    const trimmedName = displayName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 60) {
      throw new ConvexError({
        code: 'INVALID_DISPLAY_NAME',
        message: 'Nama tampilan harus terdiri dari 2 hingga 60 karakter.',
      });
    }
    await ctx.db.patch(userId, {
      displayName: trimmedName,
      role: role.trim().slice(0, 50) || 'Mahasiswa / Publik',
      institution: institution ? institution.trim().slice(0, 80) : undefined,
    });
    return null;
  },
});

export const leaderboard = query({
  args: {},
  returns: v.array(
    v.object({
      rank: v.number(),
      displayName: v.string(),
      role: v.string(),
      xp: v.number(),
      level: v.number(),
      streakDays: v.number(),
    })
  ),
  handler: async (ctx) => {
    const topUsers = await ctx.db
      .query('users')
      .withIndex('by_xp')
      .order('desc')
      .take(15);

    return topUsers.map((u, idx) => ({
      rank: idx + 1,
      displayName: u.displayName,
      role: u.role,
      xp: u.xp,
      level: u.level,
      streakDays: u.streakDays,
    }));
  },
});
