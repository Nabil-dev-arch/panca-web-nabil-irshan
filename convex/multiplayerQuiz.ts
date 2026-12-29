import { mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { getAuthUserId } from '@convex-dev/auth/server';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const QUIZ_DURATION_MS = 10 * 60 * 1000; // 10 menit

function makeRoomCode(length = 6): string {
  let code = '';
  for (let i = 0; i < length; i += 1) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const createRoom = mutation({
  args: {
    questionIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Silakan masuk akun terlebih dahulu untuk membuat room.');

    const user = await ctx.db.get(userId);
    if (!user) throw new Error('Data akun tidak ditemukan.');

    if (args.questionIds.length < 1) {
      throw new Error('Daftar soal tidak boleh kosong.');
    }

    let code = makeRoomCode(6);
    for (let i = 0; i < 6; i += 1) {
      const exists = await ctx.db
        .query('quizRooms')
        .withIndex('by_code', (q) => q.eq('code', code))
        .first();
      if (!exists) break;
      code = makeRoomCode(6);
    }

    const now = Date.now();
    const roomId = await ctx.db.insert('quizRooms', {
      code,
      hostUserId: user._id,
      hostName: user.displayName,
      status: 'waiting',
      questionIds: args.questionIds,
      createdAt: now,
    });

    await ctx.db.insert('quizRoomPlayers', {
      roomId,
      userId: user._id,
      displayName: user.displayName,
      questionOrder: shuffleIds(args.questionIds),
      answers: [],
      score: 0,
      correctCount: 0,
      totalQuestions: args.questionIds.length,
      answeredCount: 0,
      finished: false,
      joinedAt: now,
    });

    return { roomId, code };
  },
});

export const joinRoom = mutation({
  args: {
    code: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Silakan masuk akun terlebih dahulu untuk bergabung ke room.');

    const user = await ctx.db.get(userId);
    if (!user) throw new Error('Data akun tidak ditemukan.');

    const cleanCode = args.code.trim().toUpperCase();
    const room = await ctx.db
      .query('quizRooms')
      .withIndex('by_code', (q) => q.eq('code', cleanCode))
      .first();

    if (!room) throw new Error('Kode room tidak ditemukan. Cek kembali kodenya.');

    const existing = await ctx.db
      .query('quizRoomPlayers')
      .withIndex('by_room_user', (q) => q.eq('roomId', room._id).eq('userId', user._id))
      .first();

    if (existing) {
      return { roomId: room._id, code: room.code };
    }

    if (room.status !== 'waiting') {
      throw new Error('Room ini sudah mulai atau selesai. Minta host membuat room baru.');
    }

    await ctx.db.insert('quizRoomPlayers', {
      roomId: room._id,
      userId: user._id,
      displayName: user.displayName,
      questionOrder: shuffleIds(room.questionIds),
      answers: [],
      score: 0,
      correctCount: 0,
      totalQuestions: room.questionIds.length,
      answeredCount: 0,
      finished: false,
      joinedAt: Date.now(),
    });

    return { roomId: room._id, code: room.code };
  },
});

export const startRoom = mutation({
  args: {
    roomId: v.id('quizRooms'),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Silakan masuk akun terlebih dahulu.');

    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error('Room tidak ditemukan.');
    if (room.hostUserId !== userId) {
      throw new Error('Hanya pembuat room (host) yang bisa memulai kuis.');
    }
    if (room.status !== 'waiting') return { ok: true };

    const now = Date.now();
    await ctx.db.patch(room._id, {
      status: 'playing',
      startedAt: now,
      endsAt: now + QUIZ_DURATION_MS,
    });

    return { ok: true, endsAt: now + QUIZ_DURATION_MS };
  },
});

export const submitAnswer = mutation({
  args: {
    roomId: v.id('quizRooms'),
    questionId: v.string(),
    chosenIndex: v.number(),
    isCorrect: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Silakan masuk akun terlebih dahulu.');

    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error('Room tidak ditemukan.');

    const player = await ctx.db
      .query('quizRoomPlayers')
      .withIndex('by_room_user', (q) => q.eq('roomId', room._id).eq('userId', userId))
      .first();
    if (!player) throw new Error('Kamu belum terdaftar di room ini.');

    const now = Date.now();
    const expired = Boolean(room.endsAt && now >= room.endsAt);

    if (expired) {
      if (!player.finished) {
        await ctx.db.patch(player._id, {
          finished: true,
          durationMs: QUIZ_DURATION_MS,
          finishedAt: now,
        });
      }
      if (room.status !== 'finished') {
        await ctx.db.patch(room._id, { status: 'finished' });
      }
      return { expired: true, score: player.score };
    }

    const currentAnswers = player.answers ?? [];
    const already = currentAnswers.some((a) => a.questionId === args.questionId);
    if (already || player.finished) {
      return { expired: false, score: player.score };
    }

    const nextAnswers = [
      ...currentAnswers,
      {
        questionId: args.questionId,
        chosenIndex: args.chosenIndex,
        isCorrect: args.isCorrect,
      },
    ];
    const correctCount = nextAnswers.filter((a) => a.isCorrect).length;
    const answeredCount = nextAnswers.length;
    const total = room.questionIds.length || 1;
    const score = Math.round((correctCount / total) * 100);
    const finished = answeredCount >= total;
    const durationMs = finished
      ? Math.max(0, Math.min(QUIZ_DURATION_MS, now - (room.startedAt ?? now)))
      : undefined;

    await ctx.db.patch(player._id, {
      answers: nextAnswers,
      correctCount,
      answeredCount,
      score,
      finished,
      durationMs: finished ? durationMs : player.durationMs,
      finishedAt: finished ? now : player.finishedAt,
    });

    if (finished) {
      const allPlayers = await ctx.db
        .query('quizRoomPlayers')
        .withIndex('by_room', (q) => q.eq('roomId', room._id))
        .collect();
      const everyoneDone = allPlayers.every((p) =>
        p._id === player._id ? true : p.finished
      );
      if (everyoneDone && room.status !== 'finished') {
        await ctx.db.patch(room._id, { status: 'finished' });
      }
    }

    return { expired: false, score, finished };
  },
});

export const finalizeRoomTimeout = mutation({
  args: {
    roomId: v.id('quizRooms'),
  },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) return { ok: false };

    const now = Date.now();
    if (!room.endsAt || now < room.endsAt) {
      return { ok: false };
    }

    if (room.status !== 'finished') {
      await ctx.db.patch(room._id, { status: 'finished' });
    }

    const players = await ctx.db
      .query('quizRoomPlayers')
      .withIndex('by_room', (q) => q.eq('roomId', room._id))
      .collect();

    for (const p of players) {
      if (!p.finished) {
        await ctx.db.patch(p._id, {
          finished: true,
          durationMs: QUIZ_DURATION_MS,
          finishedAt: room.endsAt,
        });
      }
    }

    return { ok: true };
  },
});

export const getMyActiveRoom = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const memberships = await ctx.db
      .query('quizRoomPlayers')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .collect();

    if (memberships.length === 0) return null;

    const now = Date.now();
    const sorted = [...memberships].sort((a, b) => b.joinedAt - a.joinedAt);

    for (const m of sorted) {
      if (m.finished) continue;
      const room = await ctx.db.get(m.roomId);
      if (!room) continue;
      if (room.status === 'finished') continue;
      const effectiveEndsAt =
        room.endsAt ?? (room.startedAt ? room.startedAt + QUIZ_DURATION_MS : undefined);
      if (effectiveEndsAt && now >= effectiveEndsAt) continue;

      return {
        code: room.code,
        status: room.status,
        endsAt: effectiveEndsAt ?? null,
      };
    }

    return null;
  },
});

export const getRoomState = query({
  args: {
    code: v.string(),
  },
  handler: async (ctx, args) => {
    const cleanCode = args.code.trim().toUpperCase();
    if (!cleanCode) return null;

    const room = await ctx.db
      .query('quizRooms')
      .withIndex('by_code', (q) => q.eq('code', cleanCode))
      .first();
    if (!room) return null;

    const userId = await getAuthUserId(ctx);
    const players = await ctx.db
      .query('quizRoomPlayers')
      .withIndex('by_room', (q) => q.eq('roomId', room._id))
      .collect();

    const ranked = [...players].sort((a, b) => {
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      if (b.answeredCount !== a.answeredCount) return b.answeredCount - a.answeredCount;
      const durA = a.durationMs ?? Number.MAX_SAFE_INTEGER;
      const durB = b.durationMs ?? Number.MAX_SAFE_INTEGER;
      if (durA !== durB) return durA - durB;
      return a.joinedAt - b.joinedAt;
    });

    const serverNow = Date.now();
    const isTimeUp = Boolean(room.endsAt && serverNow >= room.endsAt);

    return {
      room,
      serverNow,
      isTimeUp,
      isHost: Boolean(userId && room.hostUserId === userId),
      meUserId: userId ?? null,
      players: ranked.map((p, idx) => ({
        rank: idx + 1,
        ...p,
      })),
    };
  },
});
