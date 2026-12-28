import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ConvexReactClient, useAction, useMutation, useQuery } from 'convex/react';
import { ConvexAuthProvider, useAuthActions } from '@convex-dev/auth/react';
import { api } from '../../convex/_generated/api';
import { BADGE_DEFINITIONS } from '../data/archiveDocuments';
import { PlatformSection, SilaProfile } from '../types/platform';

const RAW_CONVEX_URL = ((import.meta.env.VITE_CONVEX_URL as string | undefined) ?? '')
  .trim()
  .replace(/^['"]|['"]$/g, '');
const CONVEX_URL = /^https?:\/\//.test(RAW_CONVEX_URL) ? RAW_CONVEX_URL : '';
const LOCAL_STORAGE_KEY = 'pancasila_humanity_test_v1';

let convexClient: ConvexReactClient | null = null;
if (CONVEX_URL) {
  try {
    convexClient = new ConvexReactClient(CONVEX_URL);
  } catch (err) {
    console.warn('VITE_CONVEX_URL tidak valid, beralih ke mode lokal:', err);
    convexClient = null;
  }
}

export interface ModuleProgressRecord {
  moduleId: string;
  completedSections: string[];
  reflectionNote?: string;
  masteryScore: number;
  completedAt?: number;
}

export interface DilemmaRunRecord {
  scenarioId: string;
  endingId: string;
  endingTitle: string;
  reasoningScore: number;
  userReasoning?: string;
  completedAt: number;
}

export interface CourtVerdictRecord {
  caseId: string;
  verdictChoice: string;
  evaluationScore: number;
  feedbackSummary: string;
  decidedAt: number;
}

export interface QuizAttemptRecord {
  assessmentId: string;
  mode: string;
  score: number;
  maxScore: number;
  completedAt: number;
}

export interface AchievementRecord {
  badgeId: string;
  title: string;
  unlockedAt: number;
}

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  role: string;
  xp: number;
  level: number;
  streakDays: number;
}

export interface LocalGuestStore {
  displayName: string;
  role: string;
  institution?: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  silaAffinity: SilaProfile;
  moduleProgress: ModuleProgressRecord[];
  dilemmaRuns: DilemmaRunRecord[];
  courtVerdicts: CourtVerdictRecord[];
  quizAttempts: QuizAttemptRecord[];
  achievements: AchievementRecord[];
}

function computeLevelFromXp(xp: number): number {
  if (xp < 150) return 1;
  if (xp < 400) return 2;
  if (xp < 750) return 3;
  if (xp < 1200) return 4;
  if (xp < 1800) return 5;
  return 6 + Math.floor((xp - 1800) / 700);
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function createInitialGuestStore(): LocalGuestStore {
  return {
    displayName: 'Penjelajah Tamu',
    role: 'Mahasiswa / Publik',
    xp: 0,
    streakDays: 1,
    lastActiveDate: todayIso(),
    silaAffinity: { s1: 20, s2: 20, s3: 20, s4: 20, s5: 20 },
    moduleProgress: [],
    dilemmaRuns: [],
    courtVerdicts: [],
    quizAttempts: [],
    achievements: [],
  };
}

function loadGuestStore(): LocalGuestStore {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createInitialGuestStore();
    const parsed = JSON.parse(raw) as Partial<LocalGuestStore>;
    return { ...createInitialGuestStore(), ...parsed };
  } catch {
    return createInitialGuestStore();
  }
}

function buildLocalSocraticFallback(
  prompt: string,
  contextType: string,
  contextId: string
): { reply: string; mode: string; sources: string[] } {
  const lower = prompt.toLowerCase();
  const hasReason =
    lower.includes('karena') ||
    lower.includes('sebab') ||
    lower.includes('mengingat');
  const hasTension =
    lower.includes('namun') ||
    lower.includes('tetapi') ||
    lower.includes('walaupun') ||
    lower.includes('meskipun');
  const hasLaw =
    lower.includes('pasal') || lower.includes('uud') || lower.includes('hukum');

  const notes: string[] = [];
  if (hasReason) {
    notes.push('Anda sudah menyertakan landasan alasan kausal.');
  } else {
    notes.push('Perkuat posisi Anda dengan alasan mengapa satu nilai lebih mendesak daripada nilai tandingannya.');
  }
  if (hasTension) {
    notes.push('Anda mulai menimbang dua kepentingan yang saling bersaing.');
  } else {
    notes.push('Uji argumen Anda dengan menuliskan keberatan terkuat dari pihak yang dirugikan oleh pilihan tersebut.');
  }
  if (!hasLaw) {
    notes.push('Pertimbangkan keterkaitannya dengan Pasal 28E, 28J, 29, atau 33 UUD NRI Tahun 1945.');
  }

  return {
    mode: 'structured-fallback',
    sources: [
      'Pembukaan UUD NRI Tahun 1945 Alinea Ke-4',
      'Pasal 28E & Pasal 28J UUD NRI Tahun 1945',
    ],
    reply: [
      `[Mitra Sokratik · Mode Evaluasi Penalaran Lokal (${contextType}/${contextId})]`,
      '',
      ...notes.map((n) => `• ${n}`),
      '',
      'Pertanyaan Kritis Untukmu:',
      '"Jika keputusan ini menimpa dirimu atau keluargamu sendiri sebagai pihak paling lemah, apakah prinsip yang kamu gunakan masih terasa adil dan manusiawi?"',
    ].join('\n'),
  };
}

export interface PlatformContextValue {
  activeSection: PlatformSection;
  selectedItemId: string | null;
  navigateTo: (section: PlatformSection, itemId?: string) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  awakeningWorldIndex: number;
  setAwakeningWorldIndex: (idx: number) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  convexConfigured: boolean;
  isAuthenticated: boolean;
  authModeLabel: string;
  user: {
    displayName: string;
    role: string;
    institution?: string;
    xp: number;
    level: number;
    streakDays: number;
    silaAffinity: SilaProfile;
  };
  moduleProgress: ModuleProgressRecord[];
  dilemmaRuns: DilemmaRunRecord[];
  courtVerdicts: CourtVerdictRecord[];
  quizAttempts: QuizAttemptRecord[];
  achievements: AchievementRecord[];
  leaderboard: LeaderboardEntry[];
  recordModuleProgress: (input: {
    moduleId: string;
    completedSections: string[];
    reflectionNote?: string;
    masteryScore: number;
    completed: boolean;
  }) => Promise<number>;
  recordDilemmaRun: (input: {
    scenarioId: string;
    endingId: string;
    endingTitle: string;
    path: Array<{ nodeId: string; choiceId: string; choiceLabel: string }>;
    userReasoning?: string;
    silaImpacts: SilaProfile;
    reasoningScore: number;
  }) => Promise<number>;
  recordCourtVerdict: (input: {
    caseId: string;
    verdictChoice: string;
    citedEvidenceIds: string[];
    citedLegalRefs: string[];
    writtenReasoning: string;
    evaluationScore: number;
    evaluationBreakdown: {
      coherence: number;
      legalBasis: number;
      humanityBalance: number;
      multiperspective: number;
    };
    feedbackSummary: string;
  }) => Promise<number>;
  recordQuizAttempt: (input: {
    assessmentId: string;
    mode: string;
    score: number;
    maxScore: number;
    answersSummary: Array<{
      questionId: string;
      isCorrect: boolean;
      userAnswer: string;
    }>;
  }) => Promise<number>;
  askSocraticMentor: (input: {
    contextType: string;
    contextId: string;
    contextSummary: string;
    userPrompt: string;
  }) => Promise<{ reply: string; mode: string; sources: string[] }>;
  updateProfile: (input: {
    displayName: string;
    role: string;
    institution?: string;
  }) => Promise<void>;
  signInWithPassword: (
    username: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  signUpWithPassword: (
    username: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  signOutAccount: () => Promise<void>;
  resetGuestProgress: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function translateAuthError(code: string): string {
  switch (code) {
    case 'USERNAME_TAKEN':
      return 'Nama pengguna tersebut sudah terdaftar. Silakan gunakan nama lain atau masuk.';
    case 'USERNAME_TOO_SHORT':
      return 'Nama pengguna terlalu pendek.';
    case 'USERNAME_TOO_LONG':
      return 'Nama pengguna terlalu panjang.';
    case 'USERNAME_HAS_INVALID_CHARACTERS':
      return 'Nama pengguna hanya boleh menggunakan huruf, angka, garis bawah, atau titik.';
    case 'PASSWORD_TOO_SHORT':
      return 'Kata sandi terlalu pendek (minimal 8 karakter).';
    case 'PASSWORD_TOO_COMMON':
      return 'Kata sandi terlalu umum. Gunakan kombinasi yang lebih unik.';
    case 'PASSWORD_HAS_SURROUNDING_WHITESPACE':
      return 'Kata sandi tidak boleh diawali atau diakhiri spasi.';
    case 'USER_NOT_FOUND':
      return 'Akun tidak ditemukan. Periksa nama pengguna atau daftar akun baru.';
    case 'INVALID_CREDENTIALS':
      return 'Kata sandi yang Anda masukkan salah.';
    case 'RATE_LIMITED':
      return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
    default:
      return `Gagal memproses autentikasi (${code}). Pastikan layanan Convex aktif.`;
  }
}

function useSharedNavigationAndMotion() {
  const [activeSection, setActiveSection] = useState<PlatformSection>('awakening');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [awakeningWorldIndex, setAwakeningWorldIndex] = useState(0);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const html = document.documentElement;
    if (activeSection === 'awakening' && !reducedMotion && !authModalOpen) {
      html.classList.add('awakening-snap');
    } else {
      html.classList.remove('awakening-snap');
    }
  }, [activeSection, reducedMotion, authModalOpen]);

  const navigateTo = useCallback((section: PlatformSection, itemId?: string) => {
    setActiveSection(section);
    setSelectedItemId(itemId ?? null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  return {
    activeSection,
    selectedItemId,
    navigateTo,
    reducedMotion,
    toggleReducedMotion,
    awakeningWorldIndex,
    setAwakeningWorldIndex,
    authModalOpen,
    setAuthModalOpen,
  };
}

function useLocalGuestActions(
  guestStore: LocalGuestStore,
  setGuestStore: React.Dispatch<React.SetStateAction<LocalGuestStore>>
) {
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(guestStore));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [guestStore]);

  const grantBadge = (
    badges: AchievementRecord[],
    badgeId: string
  ): { next: AchievementRecord[]; bonus: number } => {
    if (badges.some((b) => b.badgeId === badgeId)) {
      return { next: badges, bonus: 0 };
    }
    const def = BADGE_DEFINITIONS.find((b) => b.id === badgeId);
    return {
      next: [
        ...badges,
        {
          badgeId,
          title: def?.title ?? badgeId,
          unlockedAt: Date.now(),
        },
      ],
      bonus: def?.xpReward ?? 50,
    };
  };

  const checkAndGrantPolymath = (
    badges: AchievementRecord[],
    hasModule: boolean,
    hasDilemma: boolean,
    hasCourt: boolean,
    hasQuiz: boolean
  ): { next: AchievementRecord[]; bonus: number } => {
    if (hasModule && hasDilemma && hasCourt && hasQuiz) {
      return grantBadge(badges, 'polymath-pancasila');
    }
    return { next: badges, bonus: 0 };
  };

  const recordModuleProgress = useCallback(
    async (input: {
      moduleId: string;
      completedSections: string[];
      reflectionNote?: string;
      masteryScore: number;
      completed: boolean;
    }): Promise<number> => {
      let earned = 0;
      setGuestStore((prev) => {
        const idx = prev.moduleProgress.findIndex(
          (m) => m.moduleId === input.moduleId
        );
        const now = Date.now();
        const nextModules = [...prev.moduleProgress];
        if (idx === -1) {
          nextModules.push({
            moduleId: input.moduleId,
            completedSections: input.completedSections,
            reflectionNote: input.reflectionNote,
            masteryScore: input.masteryScore,
            completedAt: input.completed ? now : undefined,
          });
          earned += input.completed ? 110 : 35;
        } else {
          const old = nextModules[idx];
          const newlyCompleted = input.completed && !old.completedAt;
          const addedSections = Math.max(
            0,
            input.completedSections.length - old.completedSections.length
          );
          nextModules[idx] = {
            moduleId: input.moduleId,
            completedSections: input.completedSections,
            reflectionNote: input.reflectionNote ?? old.reflectionNote,
            masteryScore: Math.max(old.masteryScore, input.masteryScore),
            completedAt: old.completedAt ?? (input.completed ? now : undefined),
          };
          earned += newlyCompleted ? 80 : addedSections * 15;
        }
        let nextBadges = prev.achievements;
        const b1 = grantBadge(nextBadges, 'first-awakening');
        nextBadges = b1.next;
        earned += b1.bonus;

        if (nextModules.filter((m) => Boolean(m.completedAt)).length >= 3) {
          const b2 = grantBadge(nextBadges, 'philosopher-path');
          nextBadges = b2.next;
          earned += b2.bonus;
        }

        const poly = checkAndGrantPolymath(
          nextBadges,
          nextModules.some((m) => Boolean(m.completedAt)),
          prev.dilemmaRuns.length > 0,
          prev.courtVerdicts.length > 0,
          prev.quizAttempts.length > 0
        );
        nextBadges = poly.next;
        earned += poly.bonus;

        return {
          ...prev,
          xp: prev.xp + earned,
          moduleProgress: nextModules,
          achievements: nextBadges,
        };
      });
      return earned;
    },
    [setGuestStore]
  );

  const recordDilemmaRun = useCallback(
    async (input: {
      scenarioId: string;
      endingId: string;
      endingTitle: string;
      path: Array<{ nodeId: string; choiceId: string; choiceLabel: string }>;
      userReasoning?: string;
      silaImpacts: SilaProfile;
      reasoningScore: number;
    }): Promise<number> => {
      const earned = 120 + Math.round(input.reasoningScore * 0.6);
      setGuestStore((prev) => {
        const clamp = (v: number) => Math.max(5, Math.min(100, v));
        let nextBadges = prev.achievements;
        let badgeBonus = 0;
        const b1 = grantBadge(nextBadges, 'first-awakening');
        nextBadges = b1.next;
        badgeBonus += b1.bonus;
        const b2 = grantBadge(nextBadges, 'dilemma-challenger');
        nextBadges = b2.next;
        badgeBonus += b2.bonus;

        const poly = checkAndGrantPolymath(
          nextBadges,
          prev.moduleProgress.some((m) => Boolean(m.completedAt)),
          true,
          prev.courtVerdicts.length > 0,
          prev.quizAttempts.length > 0
        );
        nextBadges = poly.next;
        badgeBonus += poly.bonus;

        return {
          ...prev,
          xp: prev.xp + earned + badgeBonus,
          silaAffinity: {
            s1: clamp(prev.silaAffinity.s1 + input.silaImpacts.s1),
            s2: clamp(prev.silaAffinity.s2 + input.silaImpacts.s2),
            s3: clamp(prev.silaAffinity.s3 + input.silaImpacts.s3),
            s4: clamp(prev.silaAffinity.s4 + input.silaImpacts.s4),
            s5: clamp(prev.silaAffinity.s5 + input.silaImpacts.s5),
          },
          dilemmaRuns: [
            {
              scenarioId: input.scenarioId,
              endingId: input.endingId,
              endingTitle: input.endingTitle,
              reasoningScore: input.reasoningScore,
              userReasoning: input.userReasoning,
              completedAt: Date.now(),
            },
            ...prev.dilemmaRuns,
          ],
          achievements: nextBadges,
        };
      });
      return earned;
    },
    [setGuestStore]
  );

  const recordCourtVerdict = useCallback(
    async (input: {
      caseId: string;
      verdictChoice: string;
      citedEvidenceIds: string[];
      citedLegalRefs: string[];
      writtenReasoning: string;
      evaluationScore: number;
      evaluationBreakdown: {
        coherence: number;
        legalBasis: number;
        humanityBalance: number;
        multiperspective: number;
      };
      feedbackSummary: string;
    }): Promise<number> => {
      const earned = 150 + Math.round(input.evaluationScore * 0.8);
      setGuestStore((prev) => {
        const clamp = (v: number) => Math.max(5, Math.min(100, v));
        let nextBadges = prev.achievements;
        let badgeBonus = 0;
        const b = grantBadge(nextBadges, 'court-arbiter');
        nextBadges = b.next;
        badgeBonus += b.bonus;

        const poly = checkAndGrantPolymath(
          nextBadges,
          prev.moduleProgress.some((m) => Boolean(m.completedAt)),
          prev.dilemmaRuns.length > 0,
          true,
          prev.quizAttempts.length > 0
        );
        nextBadges = poly.next;
        badgeBonus += poly.bonus;

        return {
          ...prev,
          xp: prev.xp + earned + badgeBonus,
          silaAffinity: {
            s1: clamp(prev.silaAffinity.s1 + 1),
            s2: clamp(prev.silaAffinity.s2 + 4),
            s3: clamp(prev.silaAffinity.s3 + 2),
            s4: clamp(prev.silaAffinity.s4 + 3),
            s5: clamp(prev.silaAffinity.s5 + 5),
          },
          courtVerdicts: [
            {
              caseId: input.caseId,
              verdictChoice: input.verdictChoice,
              evaluationScore: input.evaluationScore,
              feedbackSummary: input.feedbackSummary,
              decidedAt: Date.now(),
            },
            ...prev.courtVerdicts,
          ],
          achievements: nextBadges,
        };
      });
      return earned;
    },
    [setGuestStore]
  );

  const recordQuizAttempt = useCallback(
    async (input: {
      assessmentId: string;
      mode: string;
      score: number;
      maxScore: number;
      answersSummary: Array<{
        questionId: string;
        isCorrect: boolean;
        userAnswer: string;
      }>;
    }): Promise<number> => {
      const pct = input.maxScore > 0 ? input.score / input.maxScore : 0;
      const earned = 60 + Math.round(pct * 90);
      setGuestStore((prev) => {
        let nextBadges = prev.achievements;
        let badgeBonus = 0;
        const b = grantBadge(nextBadges, 'arena-scholar');
        nextBadges = b.next;
        badgeBonus += b.bonus;

        const poly = checkAndGrantPolymath(
          nextBadges,
          prev.moduleProgress.some((m) => Boolean(m.completedAt)),
          prev.dilemmaRuns.length > 0,
          prev.courtVerdicts.length > 0,
          true
        );
        nextBadges = poly.next;
        badgeBonus += poly.bonus;

        return {
          ...prev,
          xp: prev.xp + earned + badgeBonus,
          quizAttempts: [
            {
              assessmentId: input.assessmentId,
              mode: input.mode,
              score: input.score,
              maxScore: input.maxScore,
              completedAt: Date.now(),
            },
            ...prev.quizAttempts,
          ],
          achievements: nextBadges,
        };
      });
      return earned;
    },
    [setGuestStore]
  );

  return {
    recordModuleProgress,
    recordDilemmaRun,
    recordCourtVerdict,
    recordQuizAttempt,
  };
}

function ConvexBackedProvider({ children }: { children: ReactNode }) {
  const nav = useSharedNavigationAndMotion();
  const [guestStore, setGuestStore] = useState<LocalGuestStore>(loadGuestStore);
  const guestActions = useLocalGuestActions(guestStore, setGuestStore);

  const { signOut, setSession } = useAuthActions();
  const actSignIn = useAction(api.authActions.signIn);
  const actSignUp = useAction(api.authActions.signUp);

  const me = useQuery(api.users.me);
  const dashboard = useQuery(api.progress.getMyDashboard);
  const cloudLeaderboard = useQuery(api.users.leaderboard);

  const mutModule = useMutation(api.progress.recordModuleProgress);
  const mutDilemma = useMutation(api.progress.recordDilemmaRun);
  const mutCourt = useMutation(api.progress.recordCourtVerdict);
  const mutQuiz = useMutation(api.progress.recordQuizAttempt);
  const mutProfile = useMutation(api.users.updateProfile);
  const actMentor = useAction(api.mentor.askSocraticMentor);

  const isAuthenticated = Boolean(me);

  const value = useMemo<PlatformContextValue>(() => {
    const activeUser = me
      ? {
          displayName: me.displayName,
          role: me.role,
          institution: me.institution,
          xp: me.xp,
          level: me.level,
          streakDays: me.streakDays,
          silaAffinity: me.silaAffinity,
        }
      : {
          displayName: guestStore.displayName,
          role: guestStore.role,
          institution: guestStore.institution,
          xp: guestStore.xp,
          level: computeLevelFromXp(guestStore.xp),
          streakDays: guestStore.streakDays,
          silaAffinity: guestStore.silaAffinity,
        };

    return {
      ...nav,
      convexConfigured: true,
      isAuthenticated,
      authModeLabel: isAuthenticated
        ? 'Tersinkronisasi ke Convex Cloud/Server'
        : 'Mode Tamu Lokal (Masuk untuk Sinkronisasi Akun Convex)',
      user: activeUser,
      moduleProgress:
        isAuthenticated && dashboard
          ? dashboard.moduleProgress
          : guestStore.moduleProgress,
      dilemmaRuns:
        isAuthenticated && dashboard
          ? dashboard.dilemmaRuns
          : guestStore.dilemmaRuns,
      courtVerdicts:
        isAuthenticated && dashboard
          ? dashboard.courtVerdicts
          : guestStore.courtVerdicts,
      quizAttempts:
        isAuthenticated && dashboard
          ? dashboard.quizAttempts
          : guestStore.quizAttempts,
      achievements:
        isAuthenticated && dashboard
          ? dashboard.achievements
          : guestStore.achievements,
      leaderboard: cloudLeaderboard ?? [],
      recordModuleProgress: async (input) => {
        if (isAuthenticated) {
          try {
            const res = await mutModule(input);
            return res.xpEarned;
          } catch {
            // Fall through to local mirror if offline
          }
        }
        return guestActions.recordModuleProgress(input);
      },
      recordDilemmaRun: async (input) => {
        if (isAuthenticated) {
          try {
            const res = await mutDilemma(input);
            return res.xpEarned;
          } catch {
            // Fall through
          }
        }
        return guestActions.recordDilemmaRun(input);
      },
      recordCourtVerdict: async (input) => {
        if (isAuthenticated) {
          try {
            const res = await mutCourt(input);
            return res.xpEarned;
          } catch {
            // Fall through
          }
        }
        return guestActions.recordCourtVerdict(input);
      },
      recordQuizAttempt: async (input) => {
        if (isAuthenticated) {
          for (let attempt = 0; attempt < 2; attempt += 1) {
            try {
              const res = await mutQuiz(input);
              return res.xpEarned;
            } catch {
              // Retry once on transient local 1s timeout before local mirror
            }
          }
        }
        return guestActions.recordQuizAttempt(input);
      },
      askSocraticMentor: async (input) => {
        try {
          return await actMentor(input);
        } catch {
          return buildLocalSocraticFallback(
            input.userPrompt,
            input.contextType,
            input.contextId
          );
        }
      },
      updateProfile: async (input) => {
        if (isAuthenticated) {
          await mutProfile(input);
        } else {
          setGuestStore((prev) => ({
            ...prev,
            displayName: input.displayName.trim() || prev.displayName,
            role: input.role.trim() || prev.role,
            institution: input.institution,
          }));
        }
      },
      signInWithPassword: async (username, password) => {
        try {
          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('SERVER_UNREACHABLE_TIMEOUT')), 6500)
          );
          const res = await Promise.race([
            actSignIn({ username, password }),
            timeoutPromise,
          ]);
          if (res.status === 'complete') {
            await setSession(res.tokens);
            nav.setAuthModalOpen(false);
            return { ok: true };
          }
          return {
            ok: false,
            error: translateAuthError(res.userError.error),
          };
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          if (message === 'SERVER_UNREACHABLE_TIMEOUT') {
            return {
              ok: false,
              error:
                'Server lokal Convex (port 3210) belum aktif. Jalankan `$env:CONVEX_AGENT_MODE="anonymous"; npx convex dev` atau tutup modal untuk menyimpan progres secara lokal.',
            };
          }
          return {
            ok: false,
            error: `Gagal menghubungi server Convex (${message}).`,
          };
        }
      },
      signUpWithPassword: async (username, password) => {
        try {
          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('SERVER_UNREACHABLE_TIMEOUT')), 6500)
          );
          const res = await Promise.race([
            actSignUp({ username, password }),
            timeoutPromise,
          ]);
          if (res.status === 'complete') {
            await setSession(res.tokens);
            nav.setAuthModalOpen(false);
            return { ok: true };
          }
          return {
            ok: false,
            error: translateAuthError(res.userError.error),
          };
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          if (message === 'SERVER_UNREACHABLE_TIMEOUT') {
            return {
              ok: false,
              error:
                'Server lokal Convex (port 3210) belum aktif. Jalankan `$env:CONVEX_AGENT_MODE="anonymous"; npx convex dev` atau tutup modal untuk menyimpan progres secara lokal.',
            };
          }
          return {
            ok: false,
            error: `Gagal menghubungi server Convex (${message}).`,
          };
        }
      },
      signOutAccount: async () => {
        await signOut();
      },
      resetGuestProgress: () => {
        const fresh = createInitialGuestStore();
        setGuestStore(fresh);
      },
    };
  }, [
    actMentor,
    actSignIn,
    actSignUp,
    cloudLeaderboard,
    dashboard,
    guestActions,
    guestStore,
    isAuthenticated,
    me,
    mutCourt,
    mutDilemma,
    mutModule,
    mutProfile,
    mutQuiz,
    nav,
    setSession,
    signOut,
  ]);

  return (
    <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>
  );
}

function LocalOnlyPlatformProvider({ children }: { children: ReactNode }) {
  const nav = useSharedNavigationAndMotion();
  const [guestStore, setGuestStore] = useState<LocalGuestStore>(loadGuestStore);
  const guestActions = useLocalGuestActions(guestStore, setGuestStore);

  const value = useMemo<PlatformContextValue>(
    () => ({
      ...nav,
      convexConfigured: false,
      isAuthenticated: false,
      authModeLabel: 'Mode Penyimpanan Lokal Perangkat (VITE_CONVEX_URL belum dikonfigurasi)',
      user: {
        displayName: guestStore.displayName,
        role: guestStore.role,
        institution: guestStore.institution,
        xp: guestStore.xp,
        level: computeLevelFromXp(guestStore.xp),
        streakDays: guestStore.streakDays,
        silaAffinity: guestStore.silaAffinity,
      },
      moduleProgress: guestStore.moduleProgress,
      dilemmaRuns: guestStore.dilemmaRuns,
      courtVerdicts: guestStore.courtVerdicts,
      quizAttempts: guestStore.quizAttempts,
      achievements: guestStore.achievements,
      leaderboard: [],
      ...guestActions,
      askSocraticMentor: async (input) =>
        buildLocalSocraticFallback(
          input.userPrompt,
          input.contextType,
          input.contextId
        ),
      updateProfile: async (input) => {
        setGuestStore((prev) => ({
          ...prev,
          displayName: input.displayName.trim() || prev.displayName,
          role: input.role.trim() || prev.role,
          institution: input.institution,
        }));
      },
      signInWithPassword: async () => ({
        ok: false,
        error: 'Backend Convex belum aktif (VITE_CONVEX_URL kosong).',
      }),
      signUpWithPassword: async () => ({
        ok: false,
        error: 'Backend Convex belum aktif (VITE_CONVEX_URL kosong).',
      }),
      signOutAccount: async () => {},
      resetGuestProgress: () => {
        setGuestStore(createInitialGuestStore());
      },
    }),
    [guestActions, guestStore, nav]
  );

  return (
    <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>
  );
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  if (convexClient) {
    return (
      <ConvexAuthProvider
        client={convexClient}
        api={{
          refreshSession: api.auth.refreshSession,
          signOut: api.auth.signOut,
          isAuthenticated: api.auth.isAuthenticated,
        }}
      >
        <ConvexBackedProvider>{children}</ConvexBackedProvider>
      </ConvexAuthProvider>
    );
  }
  return <LocalOnlyPlatformProvider>{children}</LocalOnlyPlatformProvider>;
}

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return ctx;
}
