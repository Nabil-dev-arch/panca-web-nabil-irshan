import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export const vSilaAffinity = v.object({
  s1: v.number(),
  s2: v.number(),
  s3: v.number(),
  s4: v.number(),
  s5: v.number(),
});

export default defineSchema({
  users: defineTable({
    displayName: v.string(),
    role: v.string(),
    institution: v.optional(v.string()),
    xp: v.number(),
    level: v.number(),
    streakDays: v.number(),
    lastActiveDate: v.string(),
    silaAffinity: vSilaAffinity,
    createdAt: v.number(),
    lastLoginAt: v.number(),
  }).index('by_xp', ['xp']),

  authAccounts: defineTable({
    username: v.string(),
    userId: v.id('users'),
    passwordHash: v.string(),
    createdAt: v.number(),
  }).index('by_username', ['username']),

  moduleProgress: defineTable({
    userId: v.id('users'),
    moduleId: v.string(),
    completedSections: v.array(v.string()),
    reflectionNote: v.optional(v.string()),
    masteryScore: v.number(),
    completedAt: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_user_module', ['userId', 'moduleId']),

  dilemmaRuns: defineTable({
    userId: v.id('users'),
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
    completedAt: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_user_scenario', ['userId', 'scenarioId']),

  courtVerdicts: defineTable({
    userId: v.id('users'),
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
    decidedAt: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_user_case', ['userId', 'caseId']),

  quizAttempts: defineTable({
    userId: v.id('users'),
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
    completedAt: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_user_assessment', ['userId', 'assessmentId']),

  achievements: defineTable({
    userId: v.id('users'),
    badgeId: v.string(),
    title: v.string(),
    unlockedAt: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_user_badge', ['userId', 'badgeId']),

  socraticMessages: defineTable({
    userId: v.id('users'),
    contextType: v.string(),
    contextId: v.string(),
    role: v.union(v.literal('user'), v.literal('mentor')),
    content: v.string(),
    mode: v.string(),
    sources: v.array(v.string()),
    createdAt: v.number(),
  }).index('by_user_context', ['userId', 'contextType', 'contextId']),

  quizRooms: defineTable({
    code: v.string(),
    hostUserId: v.id('users'),
    hostName: v.string(),
    status: v.union(
      v.literal('waiting'),
      v.literal('playing'),
      v.literal('finished')
    ),
    questionIds: v.array(v.string()),
    createdAt: v.number(),
    startedAt: v.optional(v.number()),
    endsAt: v.optional(v.number()),
  })
    .index('by_code', ['code'])
    .index('by_status', ['status']),

  quizRoomPlayers: defineTable({
    roomId: v.id('quizRooms'),
    userId: v.id('users'),
    displayName: v.string(),
    questionOrder: v.optional(v.array(v.string())),
    answers: v.optional(
      v.array(
        v.object({
          questionId: v.string(),
          chosenIndex: v.number(),
          isCorrect: v.boolean(),
        })
      )
    ),
    score: v.number(),
    correctCount: v.number(),
    totalQuestions: v.number(),
    answeredCount: v.number(),
    finished: v.boolean(),
    durationMs: v.optional(v.number()),
    joinedAt: v.number(),
    finishedAt: v.optional(v.number()),
  })
    .index('by_room', ['roomId'])
    .index('by_user', ['userId'])
    .index('by_room_user', ['roomId', 'userId']),
});
