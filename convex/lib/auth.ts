import { getAuthUserId } from '@convex-dev/auth/server';
import { ConvexError } from 'convex/values';
import type { Id } from '../_generated/dataModel';
import type { MutationCtx, QueryCtx } from '../_generated/server';

export async function requireAuthedUserId(
  ctx: QueryCtx | MutationCtx
): Promise<Id<'users'>> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) {
    throw new ConvexError({
      code: 'UNAUTHENTICATED',
      message: 'Silakan masuk terlebih dahulu untuk menyimpan atau membaca data akun.',
    });
  }
  return userId as Id<'users'>;
}

export function computeLevelFromXp(xp: number): number {
  if (xp < 150) return 1;
  if (xp < 400) return 2;
  if (xp < 750) return 3;
  if (xp < 1200) return 4;
  if (xp < 1800) return 5;
  return 6 + Math.floor((xp - 1800) / 700);
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function computeUpdatedStreak(
  lastActiveDate: string,
  currentStreak: number
): { streakDays: number; lastActiveDate: string } {
  const today = getTodayIsoDate();
  if (lastActiveDate === today) {
    return { streakDays: Math.max(1, currentStreak), lastActiveDate: today };
  }
  const prev = new Date(`${lastActiveDate}T00:00:00.000Z`);
  const now = new Date(`${today}T00:00:00.000Z`);
  const diffDays = Math.round(
    (now.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays === 1) {
    return { streakDays: currentStreak + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}
