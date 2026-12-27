import { getAuthUserId } from '@convex-dev/auth/server';
import { v } from 'convex/values';
import { internal } from './_generated/api';
import { action, internalMutation, internalQuery, query } from './_generated/server';
import { requireAuthedUserId } from './lib/auth';

declare const process: { env: Record<string, string | undefined> };

const VERIFIED_REFERENCES = [
  'Pembukaan UUD NRI Tahun 1945 Alinea ke-4',
  'Pasal 28E & Pasal 28J UUD NRI Tahun 1945',
  'Pasal 27 Ayat (1) & Pasal 28D Ayat (1) UUD NRI Tahun 1945',
  'Pasal 33 & Pasal 34 UUD NRI Tahun 1945',
  'Risalah Sidang BPUPKI 29 Mei – 1 Juni 1945 & Piagam Jakarta 22 Juni 1945',
  'Risalah Sidang PPKI 18 Agustus 1945',
];

function buildStructuredSocraticReply(
  prompt: string,
  contextType: string,
  contextId: string
): { reply: string; sources: string[] } {
  const lower = prompt.toLowerCase();
  const hasBecause =
    lower.includes('karena') ||
    lower.includes('sebab') ||
    lower.includes('mengingat') ||
    lower.includes('berdasarkan');
  const hasCounter =
    lower.includes('namun') ||
    lower.includes('tetapi') ||
    lower.includes('walaupun') ||
    lower.includes('meskipun') ||
    lower.includes('di sisi lain');
  const mentionsConstitutional =
    lower.includes('uud') ||
    lower.includes('pasal') ||
    lower.includes('hukum') ||
    lower.includes('hak');
  const mentionsJusticeOrHumanity =
    lower.includes('adil') ||
    lower.includes('kemanusiaan') ||
    lower.includes('martabat') ||
    lower.includes('korban') ||
    lower.includes('minoritas');

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (hasBecause) {
    strengths.push('Anda sudah menyertakan alasan kausal untuk menopang klaim utama.');
  } else {
    gaps.push(
      'Alasan filosofis di balik posisi Anda belum dinyatakan secara eksplisit (mengapa prinsip itu harus didahulukan?).'
    );
  }

  if (hasCounter) {
    strengths.push(
      'Anda mengenali adanya ketegangan antara dua nilai yang sama-sama sah.'
    );
  } else {
    gaps.push(
      'Argumen Anda belum menguji keberatan paling kuat dari pihak yang dirugikan oleh pilihan tersebut.'
    );
  }

  if (mentionsConstitutional) {
    strengths.push(
      'Anda berupaya mengaitkan sikap moral dengan kerangka hukum dan hak konstitusional.'
    );
  } else {
    gaps.push(
      'Pertimbangkan bagaimana Pasal 28E (kebebasan) dan Pasal 28J (batasan demi menghormati hak orang lain) berinteraksi dalam kasus ini.'
    );
  }

  if (mentionsJusticeOrHumanity) {
    strengths.push(
      'Dimensi martabat manusia (Sila ke-2) dan keadilan sosial (Sila ke-5) tampak hadir dalam pertimbangan Anda.'
    );
  }

  const probe =
    contextType === 'court'
      ? 'Jika putusan Anda dijadikan preseden untuk 100 kasus serupa tahun depan, kelompok rentan mana yang paling mungkin terdampak—dan prinsip Sila mana yang membatasi kekuasaan mayoritas maupun pejabat dalam situasi ini?'
      : contextType === 'dilemma'
        ? 'Apabila peran Anda dibalik—Anda menjadi pihak yang menanggung biaya paling berat dari keputusan itu—apakah argumen Anda tetap terasa adil menurut Sila ke-2 dan Sila ke-5?'
        : 'Bagaimana Anda membedakan antara kesepakatan prosedural (suara terbanyak atau aturan tertulis) dengan keadilan substantif dalam konteks Pancasila?';

  const reply = [
    `[Analisis Sokratik — Konteks ${contextType.toUpperCase()} (${contextId})]`,
    '',
    strengths.length > 0
      ? `Kekuatan Argumen:\n- ${strengths.join('\n- ')}`
      : 'Kekuatan Argumen:\n- Anda telah berani mengambil posisi awal terhadap persoalan etis yang tidak sederhana.',
    '',
    gaps.length > 0
      ? `Titik Kritis untuk Diperdalam:\n- ${gaps.join('\n- ')}`
      : 'Titik Kritis untuk Diperdalam:\n- Struktur penalaran Anda sudah seimbang; sekarang uji konsistensinya pada skenario ekstrem.',
    '',
    `Pertanyaan Sokratik Lanjutan:\n"${probe}"`,
    '',
    'Catatan Epistemik: Evaluasi ini menilai ketajaman penalaran dan kepekaan terhadap nilai yang saling bersaing, bukan kepatuhan pada satu jawaban tunggal.',
  ].join('\n');

  const sources = [
    VERIFIED_REFERENCES[0],
    mentionsConstitutional ? VERIFIED_REFERENCES[1] : VERIFIED_REFERENCES[2],
  ];

  return { reply, sources };
}

export const listContextDialogue = query({
  args: {
    contextType: v.string(),
    contextId: v.string(),
  },
  returns: v.array(
    v.object({
      _id: v.id('socraticMessages'),
      role: v.union(v.literal('user'), v.literal('mentor')),
      content: v.string(),
      mode: v.string(),
      sources: v.array(v.string()),
      createdAt: v.number(),
    })
  ),
  handler: async (ctx, { contextType, contextId }) => {
    const userId = await requireAuthedUserId(ctx).catch(() => null);
    if (!userId) return [];

    const rows = await ctx.db
      .query('socraticMessages')
      .withIndex('by_user_context', (q) =>
        q
          .eq('userId', userId)
          .eq('contextType', contextType)
          .eq('contextId', contextId)
      )
      .take(40);

    return rows.map((r) => ({
      _id: r._id,
      role: r.role,
      content: r.content,
      mode: r.mode,
      sources: r.sources,
      createdAt: r.createdAt,
    }));
  },
});

export const getCurrentAuthUserId = internalQuery({
  args: {},
  returns: v.union(v.null(), v.id('users')),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    return userId as never;
  },
});

export const saveExchange = internalMutation({
  args: {
    userId: v.id('users'),
    contextType: v.string(),
    contextId: v.string(),
    userPrompt: v.string(),
    mentorReply: v.string(),
    mode: v.string(),
    sources: v.array(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const now = Date.now();
    await ctx.db.insert('socraticMessages', {
      userId: args.userId,
      contextType: args.contextType,
      contextId: args.contextId,
      role: 'user',
      content: args.userPrompt,
      mode: args.mode,
      sources: [],
      createdAt: now,
    });
    await ctx.db.insert('socraticMessages', {
      userId: args.userId,
      contextType: args.contextType,
      contextId: args.contextId,
      role: 'mentor',
      content: args.mentorReply,
      mode: args.mode,
      sources: args.sources,
      createdAt: now + 1,
    });
    return null;
  },
});

export const askSocraticMentor = action({
  args: {
    contextType: v.string(),
    contextId: v.string(),
    contextSummary: v.string(),
    userPrompt: v.string(),
  },
  returns: v.object({
    reply: v.string(),
    mode: v.string(),
    sources: v.array(v.string()),
  }),
  handler: async (ctx, args) => {
    const cleanedPrompt = args.userPrompt.trim().slice(0, 1500);
    let reply = '';
    let mode = 'structured-fallback';
    let sources: string[] = [];

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    const systemInstruction = [
      'Anda adalah Mitra Diskusi Sokratik Filsafat Pancasila & Etika Konstitusional dalam Bahasa Indonesia.',
      'Aturan ketat:',
      '1) Bedakan tegas antara fakta sejarah/pasal UUD 1945 dan interpretasi filosofis.',
      '2) JANGAN pernah mengarang kutipan, tanggal, nomor pasal, atau peristiwa sejarah.',
      '3) Nilai kualitas penalaran argumen pengguna (koherensi, kesadaran atas nilai yang saling bersaing), BUKAN kepatuhan ideologis.',
      '4) Akui ketidakpastian dan tawarkan perspektif tandingan secara adil, lalu akhiri dengan 1 pertanyaan Sokratik yang tajam.',
    ].join(' ');

    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(15000),
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `Konteks (${args.contextType} / ${args.contextId}): ${args.contextSummary}\n\nArgumen/Pertanyaan Pengguna:\n${cleanedPrompt}`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };
          const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            reply = text;
            mode = 'live-gemini';
            sources = [VERIFIED_REFERENCES[0], VERIFIED_REFERENCES[1]];
          }
        }
      } catch {
        // Fallback smoothly if external API fails or times out
      }
    } else if (openaiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`,
          },
          signal: AbortSignal.timeout(15000),
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: systemInstruction },
              {
                role: 'user',
                content: `Konteks (${args.contextType} / ${args.contextId}): ${args.contextSummary}\n\nArgumen/Pertanyaan Pengguna:\n${cleanedPrompt}`,
              },
            ],
            temperature: 0.5,
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const text = json.choices?.[0]?.message?.content?.trim();
          if (text) {
            reply = text;
            mode = 'live-openai';
            sources = [VERIFIED_REFERENCES[0], VERIFIED_REFERENCES[1]];
          }
        }
      } catch {
        // Fallback smoothly if external API fails or times out
      }
    }

    if (!reply) {
      const fallback = buildStructuredSocraticReply(
        cleanedPrompt,
        args.contextType,
        args.contextId
      );
      reply = fallback.reply;
      sources = fallback.sources;
      mode = 'structured-fallback';
    }

    const userId = await ctx.runQuery(internal.mentor.getCurrentAuthUserId, {});
    if (userId !== null) {
      await ctx.runMutation(internal.mentor.saveExchange, {
        userId,
        contextType: args.contextType,
        contextId: args.contextId,
        userPrompt: cleanedPrompt,
        mentorReply: reply,
        mode,
        sources,
      });
    }

    return { reply, mode, sources };
  },
});
