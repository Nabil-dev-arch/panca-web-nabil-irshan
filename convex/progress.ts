import { v } from 'convex/values';
import type { Id } from './_generated/dataModel';
import { MutationCtx, mutation, query } from './_generated/server';
import {
  computeLevelFromXp,
  computeUpdatedStreak,
  requireAuthedUserId,
} from './lib/auth';
import { vSilaAffinity } from './schema';

const BADGE_TITLES: Record<string, string> = {
  'first-awakening': 'Penyelidik Nilai Pertama',
  'philosopher-path': 'Penelaah Filsafat Pancasila',
  'dilemma-challenger': 'Pengambil Keputusan Etis',
  'court-arbiter': 'Hakim Nurani Konstitusi',
  'arena-scholar': 'Cendekia Arena Ujian',
  'polymath-pancasila': 'Penjaga Kemanusiaan Nusantara',
};

async function grantBadgeIfAbsent(
  ctx: MutationCtx,
  userId: Id<'users'>,
  badgeId: string
): Promise<number> {
  const existing = await ctx.db
    .query('achievements')
    .withIndex('by_user_badge', (q) =>
      q.eq('userId', userId).eq('badgeId', badgeId)
    )
    .unique();
  if (existing !== null) return 0;
  await ctx.db.insert('achievements', {
    userId,
    badgeId,
    title: BADGE_TITLES[badgeId] ?? badgeId,
    unlockedAt: Date.now(),
  });
  return badgeId === 'polymath-pancasila' ? 100 : 50;
}

async function grantPolymathIfEligible(
  ctx: MutationCtx,
  userId: Id<'users'>
): Promise<number> {
  const existing = await ctx.db
    .query('achievements')
    .withIndex('by_user_badge', (q) =>
      q.eq('userId', userId).eq('badgeId', 'polymath-pancasila')
    )
    .unique();
  if (existing !== null) return 0;

  const [mods, dilemmas, courts, quizzes] = await Promise.all([
    ctx.db.query('moduleProgress').withIndex('by_user', (q) => q.eq('userId', userId)).take(20),
    ctx.db.query('dilemmaRuns').withIndex('by_user', (q) => q.eq('userId', userId)).take(1),
    ctx.db.query('courtVerdicts').withIndex('by_user', (q) => q.eq('userId', userId)).take(1),
    ctx.db.query('quizAttempts').withIndex('by_user', (q) => q.eq('userId', userId)).take(1),
  ]);

  const hasModule = mods.some((m) => Boolean(m.completedAt));
  if (hasModule && dilemmas.length > 0 && courts.length > 0 && quizzes.length > 0) {
    return grantBadgeIfAbsent(ctx, userId, 'polymath-pancasila');
  }
  return 0;
}

async function addXpAndUpdateAffinity(
  ctx: MutationCtx,
  userId: Id<'users'>,
  xpDelta: number,
  silaDelta?: { s1: number; s2: number; s3: number; s4: number; s5: number }
) {
  const user = await ctx.db.get(userId);
  if (!user) return;
  const newXp = Math.max(0, user.xp + xpDelta);
  const streak = computeUpdatedStreak(user.lastActiveDate, user.streakDays);
  const clamp = (val: number) => Math.max(5, Math.min(100, val));
  const nextAffinity = silaDelta
    ? {
        s1: clamp(user.silaAffinity.s1 + silaDelta.s1),
        s2: clamp(user.silaAffinity.s2 + silaDelta.s2),
        s3: clamp(user.silaAffinity.s3 + silaDelta.s3),
        s4: clamp(user.silaAffinity.s4 + silaDelta.s4),
        s5: clamp(user.silaAffinity.s5 + silaDelta.s5),
      }
    : user.silaAffinity;

  await ctx.db.patch(userId, {
    xp: newXp,
    level: computeLevelFromXp(newXp),
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    silaAffinity: nextAffinity,
  });
}

export const getMyDashboard = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({
      moduleProgress: v.array(
        v.object({
          moduleId: v.string(),
          completedSections: v.array(v.string()),
          reflectionNote: v.optional(v.string()),
          masteryScore: v.number(),
          completedAt: v.optional(v.number()),
        })
      ),
      dilemmaRuns: v.array(
        v.object({
          scenarioId: v.string(),
          endingId: v.string(),
          endingTitle: v.string(),
          reasoningScore: v.number(),
          userReasoning: v.optional(v.string()),
          completedAt: v.number(),
        })
      ),
      courtVerdicts: v.array(
        v.object({
          caseId: v.string(),
          verdictChoice: v.string(),
          evaluationScore: v.number(),
          feedbackSummary: v.string(),
          decidedAt: v.number(),
        })
      ),
      quizAttempts: v.array(
        v.object({
          assessmentId: v.string(),
          mode: v.string(),
          score: v.number(),
          maxScore: v.number(),
          completedAt: v.number(),
        })
      ),
      achievements: v.array(
        v.object({
          badgeId: v.string(),
          title: v.string(),
          unlockedAt: v.number(),
        })
      ),
    })
  ),
  handler: async (ctx) => {
    const userId = await requireAuthedUserId(ctx).catch(() => null);
    if (!userId) return null;

    const [modules, dilemmas, verdicts, quizzes, badges] = await Promise.all([
      ctx.db
        .query('moduleProgress')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .take(50),
      ctx.db
        .query('dilemmaRuns')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .order('desc')
        .take(50),
      ctx.db
        .query('courtVerdicts')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .order('desc')
        .take(50),
      ctx.db
        .query('quizAttempts')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .order('desc')
        .take(50),
      ctx.db
        .query('achievements')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .take(50),
    ]);

    return {
      moduleProgress: modules.map((m) => ({
        moduleId: m.moduleId,
        completedSections: m.completedSections,
        reflectionNote: m.reflectionNote,
        masteryScore: m.masteryScore,
        completedAt: m.completedAt,
      })),
      dilemmaRuns: dilemmas.map((d) => ({
        scenarioId: d.scenarioId,
        endingId: d.endingId,
        endingTitle: d.endingTitle,
        reasoningScore: d.reasoningScore,
        userReasoning: d.userReasoning,
        completedAt: d.completedAt,
      })),
      courtVerdicts: verdicts.map((c) => ({
        caseId: c.caseId,
        verdictChoice: c.verdictChoice,
        evaluationScore: c.evaluationScore,
        feedbackSummary: c.feedbackSummary,
        decidedAt: c.decidedAt,
      })),
      quizAttempts: quizzes.map((q) => ({
        assessmentId: q.assessmentId,
        mode: q.mode,
        score: q.score,
        maxScore: q.maxScore,
        completedAt: q.completedAt,
      })),
      achievements: badges.map((b) => ({
        badgeId: b.badgeId,
        title: b.title,
        unlockedAt: b.unlockedAt,
      })),
    };
  },
});

export const recordModuleProgress = mutation({
  args: {
    moduleId: v.string(),
    completedSections: v.array(v.string()),
    reflectionNote: v.optional(v.string()),
    masteryScore: v.number(),
    completed: v.boolean(),
  },
  returns: v.object({ xpEarned: v.number() }),
  handler: async (
    ctx,
    { moduleId, completedSections, reflectionNote, masteryScore, completed }
  ) => {
    const userId = await requireAuthedUserId(ctx);
    const existing = await ctx.db
      .query('moduleProgress')
      .withIndex('by_user_module', (q) =>
        q.eq('userId', userId).eq('moduleId', moduleId)
      )
      .unique();

    const now = Date.now();
    let xpEarned = 0;

    if (existing === null) {
      await ctx.db.insert('moduleProgress', {
        userId,
        moduleId,
        completedSections,
        reflectionNote,
        masteryScore,
        completedAt: completed ? now : undefined,
        updatedAt: now,
      });
      xpEarned += completed ? 110 : 35;
    } else {
      const newlyCompleted = completed && !existing.completedAt;
      const newSectionsCount = Math.max(
        0,
        completedSections.length - existing.completedSections.length
      );
      await ctx.db.patch(existing._id, {
        completedSections,
        reflectionNote: reflectionNote ?? existing.reflectionNote,
        masteryScore: Math.max(existing.masteryScore, masteryScore),
        completedAt: existing.completedAt ?? (completed ? now : undefined),
        updatedAt: now,
      });
      xpEarned += newlyCompleted ? 80 : newSectionsCount * 15;
    }

    xpEarned += await grantBadgeIfAbsent(ctx, userId, 'first-awakening');
    if (completed) {
      const allCompleted = await ctx.db
        .query('moduleProgress')
        .withIndex('by_user', (q) => q.eq('userId', userId))
        .take(20);
      const countCompleted = allCompleted.filter((m) => Boolean(m.completedAt)).length;
      if (countCompleted >= 3) {
        xpEarned += await grantBadgeIfAbsent(ctx, userId, 'philosopher-path');
      }
      xpEarned += await grantPolymathIfEligible(ctx, userId);
    }

    if (xpEarned > 0) {
      await addXpAndUpdateAffinity(ctx, userId, xpEarned);
    }

    return { xpEarned };
  },
});

export const recordDilemmaRun = mutation({
  args: {
    scenarioId: v.string(),
    endingId: v.string(),
    endingTitle: v.string(),
    path: v.array(
      v.object({
        nodeId: v.string(),
        choiceId: v.string(),
        choiceLabel: v.string(),
      })
    ),
    userReasoning: v.optional(v.string()),
    silaImpacts: vSilaAffinity,
    reasoningScore: v.number(),
  },
  returns: v.object({ xpEarned: v.number() }),
  handler: async (ctx, args) => {
    const userId = await requireAuthedUserId(ctx);
    await ctx.db.insert('dilemmaRuns', {
      userId,
      scenarioId: args.scenarioId,
      endingId: args.endingId,
      endingTitle: args.endingTitle,
      path: args.path,
      userReasoning: args.userReasoning,
      silaImpacts: args.silaImpacts,
      reasoningScore: args.reasoningScore,
      completedAt: Date.now(),
    });

    let xpEarned = 120 + Math.round(args.reasoningScore * 0.6);
    xpEarned += await grantBadgeIfAbsent(ctx, userId, 'first-awakening');
    xpEarned += await grantBadgeIfAbsent(ctx, userId, 'dilemma-challenger');
    xpEarned += await grantPolymathIfEligible(ctx, userId);

    await addXpAndUpdateAffinity(ctx, userId, xpEarned, args.silaImpacts);
    return { xpEarned };
  },
});

export const recordCourtVerdict = mutation({
  args: {
    caseId: v.string(),
    verdictChoice: v.string(),
    citedEvidenceIds: v.array(v.string()),
    citedLegalRefs: v.array(v.string()),
    writtenReasoning: v.string(),
    evaluationScore: v.number(),
    evaluationBreakdown: v.object({
      coherence: v.number(),
      legalBasis: v.number(),
      humanityBalance: v.number(),
      multiperspective: v.number(),
    }),
    feedbackSummary: v.string(),
  },
  returns: v.object({ xpEarned: v.number() }),
  handler: async (ctx, args) => {
    const userId = await requireAuthedUserId(ctx);
    await ctx.db.insert('courtVerdicts', {
      userId,
      caseId: args.caseId,
      verdictChoice: args.verdictChoice,
      citedEvidenceIds: args.citedEvidenceIds,
      citedLegalRefs: args.citedLegalRefs,
      writtenReasoning: args.writtenReasoning,
      evaluationScore: args.evaluationScore,
      evaluationBreakdown: args.evaluationBreakdown,
      feedbackSummary: args.feedbackSummary,
      decidedAt: Date.now(),
    });

    let xpEarned = 150 + Math.round(args.evaluationScore * 0.8);
    xpEarned += await grantBadgeIfAbsent(ctx, userId, 'court-arbiter');
    xpEarned += await grantPolymathIfEligible(ctx, userId);
    await addXpAndUpdateAffinity(ctx, userId, xpEarned, {
      s1: 1,
      s2: 4,
      s3: 2,
      s4: 3,
      s5: 5,
    });
    return { xpEarned };
  },
});

export const recordQuizAttempt = mutation({
  args: {
    assessmentId: v.string(),
    mode: v.string(),
    score: v.number(),
    maxScore: v.number(),
    answersSummary: v.array(
      v.object({
        questionId: v.string(),
        isCorrect: v.boolean(),
        userAnswer: v.string(),
      })
    ),
  },
  returns: v.object({ xpEarned: v.number() }),
  handler: async (ctx, args) => {
    const userId = await requireAuthedUserId(ctx);
    const [user, existingBadge] = await Promise.all([
      ctx.db.get(userId),
      ctx.db
        .query('achievements')
        .withIndex('by_user_badge', (q) =>
          q.eq('userId', userId).eq('badgeId', 'arena-scholar')
        )
        .unique(),
    ]);

    const pct = args.maxScore > 0 ? args.score / args.maxScore : 0;
    let xpEarned = 60 + Math.round(pct * 90);
    const writes: Promise<unknown>[] = [
      ctx.db.insert('quizAttempts', {
        userId,
        assessmentId: args.assessmentId,
        mode: args.mode,
        score: args.score,
        maxScore: args.maxScore,
        answersSummary: args.answersSummary,
        completedAt: Date.now(),
      }),
    ];

    if (existingBadge === null) {
      xpEarned += 50;
      writes.push(
        ctx.db.insert('achievements', {
          userId,
          badgeId: 'arena-scholar',
          title: BADGE_TITLES['arena-scholar'] ?? 'arena-scholar',
          unlockedAt: Date.now(),
        })
      );
    }

    if (user) {
      const newXp = Math.max(0, user.xp + xpEarned);
      const streak = computeUpdatedStreak(user.lastActiveDate, user.streakDays);
      writes.push(
        ctx.db.patch(userId, {
          xp: newXp,
          level: computeLevelFromXp(newXp),
          streakDays: streak.streakDays,
          lastActiveDate: streak.lastActiveDate,
        })
      );
    }

    await Promise.all(writes);
    const polyBonus = await grantPolymathIfEligible(ctx, userId);
    if (polyBonus > 0) {
      await addXpAndUpdateAffinity(ctx, userId, polyBonus);
      xpEarned += polyBonus;
    }
    return { xpEarned };
  },
});
