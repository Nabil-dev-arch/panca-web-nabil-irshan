import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Link2,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { ARENA_MCQ_QUESTIONS, McqDifficulty, McqTopic } from '../data/arenaMcqQuestions';
import { playCorrect, playStart, playSuccess, playWrong } from '../utils/soundFx';
import { ArenaRoomPanel } from './ArenaRoomPanel';
import { ArenaLabPanel } from './ArenaLabPanel';

type ArenaGameMode = 'mitos' | 'rangkai' | 'spektrum' | 'kuis' | 'room' | 'lab';

interface MythCard {
  id: string;
  statement: string;
  isFact: boolean;
  proof: string;
  source: string;
}

const MYTH_CARDS: MythCard[] = [
  {
    id: 'm1',
    statement:
      'TAP MPR No. XVIII/MPR/1998 mencabut status Pancasila sebagai dasar negara Republik Indonesia.',
    isFact: false,
    proof:
      'Ini Mitos. Ketetapan itu mencabut pedoman tafsir tunggal P4 (1978), namun menegaskan kembali Pancasila sebagai dasar negara.',
    source: 'TAP MPR RI No. XVIII/MPR/1998',
  },
  {
    id: 'm2',
    statement:
      'Istilah “Pancasila” pertama kali diperkenalkan oleh Ir. Soekarno dalam pidatonya pada 1 Juni 1945 di hadapan BPUPKI.',
    isFact: true,
    proof:
      'Ini Fakta. Atas saran ahli bahasa Muhammad Yamin, Soekarno menamai lima dasar filosofis itu “Pancasila”.',
    source: 'Risalah Sidang BPUPKI & Keppres No. 24 Tahun 2016',
  },
  {
    id: 'm3',
    statement:
      'Dalam demokrasi Pancasila (Sila ke-4), suara 82% mayoritas selalu sah untuk mencabut hak beribadah kelompok minoritas.',
    isFact: false,
    proof:
      'Ini Mitos. Sila ke-4 dibimbing hikmat kebijaksanaan dan tunduk pada jaminan kebebasan beragama dalam Pasal 29 UUD 1945.',
    source: 'Pasal 28E & 29 UUD NRI Tahun 1945',
  },
  {
    id: 'm4',
    statement:
      'Pasal 2 UU Nomor 12 Tahun 2011 menetapkan Pancasila sebagai sumber segala sumber hukum negara.',
    isFact: true,
    proof:
      'Ini Fakta. Seluruh peraturan perundang-undangan tidak boleh bertentangan dengan nilai Pancasila dalam Pembukaan UUD 1945.',
    source: 'UU No. 12 Tahun 2011 Pasal 2',
  },
  {
    id: 'm5',
    statement:
      'Perubahan tujuh kata pada Piagam Jakarta disepakati PPKI pada pagi hari tanggal 18 Agustus 1945 demi keutuhan bangsa.',
    isFact: true,
    proof:
      'Ini Fakta. Mohammad Hatta bersama tokoh-tokoh kebangsaan bermusyawarah sebelum pengesahan UUD 1945.',
    source: 'Risalah Sidang PPKI, 18 Agustus 1945',
  },
  {
    id: 'm6',
    statement:
      'Kritik berbasis data terhadap kebijakan publik otomatis melanggar Sila ke-3 karena merusak persatuan.',
    isFact: false,
    proof:
      'Ini Mitos. Kritik kebijakan berlandaskan fakta dijamin Pasal 28E ayat (3) UUD 1945 demi koreksi menuju keadilan.',
    source: 'Pasal 28E Ayat (3) UUD NRI Tahun 1945',
  },
];

interface LinkPair {
  id: string;
  principle: string;
  article: string;
  note: string;
}

const CONSTITUTION_PAIRS: LinkPair[] = [
  {
    id: 'p1',
    principle: 'Sila 1 · Jaminan Kemerdekaan Memeluk Agama',
    article: 'Pasal 29 Ayat (1) & (2) UUD 1945',
    note: 'Negara menjamin kemerdekaan tiap penduduk beribadat menurut agama dan kepercayaannya.',
  },
  {
    id: 'p2',
    principle: 'Sila 2 & 4 · Batas Adil Hak atas Kebebasan Orang Lain',
    article: 'Pasal 28J Ayat (1) & (2) UUD 1945',
    note: 'Setiap kebebasan wajib menghormati hak asasi manusia orang lain demi ketertiban yang adil.',
  },
  {
    id: 'p3',
    principle: 'Sila 5 · Persamaan Kedudukan di Hadapan Hukum',
    article: 'Pasal 27 Ayat (1) UUD 1945',
    note: 'Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan tanpa kecuali.',
  },
  {
    id: 'p4',
    principle: 'Sila 5 · Perekonomian Kekeluargaan & Kekayaan Alam',
    article: 'Pasal 33 Ayat (1)–(3) UUD 1945',
    note: 'Bumi, air, dan kekayaan alam dipergunakan sebesar-besarnya untuk kemakmuran rakyat.',
  },
];

interface SpectrumPrompt {
  id: string;
  title: string;
  dilemma: string;
  leftPole: string;
  rightPole: string;
  idealRange: [number, number];
  insight: string;
  reference: string;
}

const SPECTRUM_PROMPTS: SpectrumPrompt[] = [
  {
    id: 'sp1',
    title: 'Kebebasan Berekspresi vs Ketertiban',
    dilemma:
      'Di mana posisi negara terhadap unggahan kritik keras mahasiswa kepada pejabat publik?',
    leftPole: 'Bebas Tanpa Batas (Tanpa Etika)',
    rightPole: 'Sensor Ketat Setiap Kritik',
    idealRange: [2, 3],
    insight:
      'Konstitusi melindungi kritik terbuka berbasis fakta (Pasal 28E), sambil memberi batas sempit hanya terhadap hasutan kekerasan dan kebencian yang merampas hak orang lain (Pasal 28J).',
    reference: 'Pasal 28E & 28J UUD NRI Tahun 1945',
  },
  {
    id: 'sp2',
    title: 'Suara Mayoritas vs Hak Minoritas',
    dilemma:
      'Jika 85% warga rapat lingkungan menolak kegiatan budaya minoritas tanpa bukti gangguan, ke mana bandul harus condong?',
    leftPole: 'Tunduk Penuh pada Voting Terbanyak',
    rightPole: 'Lindungi Mutlak Hak Setara Warga',
    idealRange: [4, 5],
    insight:
      'Sila ke-4 bukan kediktatoran suara terbanyak. Musyawarah harus dikawal hikmat kebijaksanaan agar hak dasar warga yang setara di hadapan konstitusi tidak terhapus oleh voting kilat.',
    reference: 'Sila ke-4 & Pasal 28I Ayat (2) UUD 1945',
  },
  {
    id: 'sp3',
    title: 'Pertumbuhan Ekonomi vs Ruang Hidup Warga',
    dilemma:
      'Dalam proyek infrastruktur strategis nasional yang berbatasan dengan lahan petani, bagaimana negara membagi prioritas?',
    leftPole: 'Fokus Martabat & Pulihkan Warga Dulu',
    rightPole: 'Eksekusi Cepat Demi Target Investasi',
    idealRange: [1, 2],
    insight:
      'Ontologi monopluralis Pancasila dan Pasal 33 UUD 1945 menempatkan kemakmuran rakyat sebagai tujuan, pembangunan yang menggusur martabat warga kehilangan legitimasi Sila ke-5.',
    reference: 'Pasal 33 UUD 1945 & Filsafat Nilai Pancasila',
  },
];

function shuffleStrings(items: string[], avoidIdentityOrder = false): string[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidIdentityOrder && arr.every((v, idx) => v === items[idx]) && arr.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

/**
 * Minimalist Editorial 3-Mode Interactive Micro-Game Arena (“Arena Gim”).
 */
export function ArenaView() {
  const { recordQuizAttempt, quizAttempts, reducedMotion } = usePlatform();
  const [mode, setMode] = useState<ArenaGameMode>('mitos');

  // Mode 01 · Mitos vs Fakta
  const [mythDeck, setMythDeck] = useState<MythCard[]>(() => MYTH_CARDS);
  const [mythIdx, setMythIdx] = useState(0);
  const [mythStreak, setMythStreak] = useState(0);
  const [mythBestStreak, setMythBestStreak] = useState(0);
  const [mythAnswers, setMythAnswers] = useState<
    Array<{ questionId: string; isCorrect: boolean; userAnswer: string }>
  >([]);
  const [mythReveal, setMythReveal] = useState<{
    correct: boolean;
    card: MythCard;
  } | null>(null);
  const [mythFinished, setMythFinished] = useState(false);
  const [mythXpEarned, setMythXpEarned] = useState<number | null>(null);

  // Mode 02 · Rangkai Pasal
  const [rightOrderIds, setRightOrderIds] = useState<string[]>(() =>
    shuffleStrings(
      CONSTITUTION_PAIRS.map((p) => p.id),
      true
    )
  );
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchPair, setMismatchPair] = useState<string | null>(null);
  const [rangkaiStatus, setRangkaiStatus] = useState('');
  const [rangkaiAttempts, setRangkaiAttempts] = useState(0);
  const [rangkaiCompleted, setRangkaiCompleted] = useState(false);
  const [rangkaiFinalScore, setRangkaiFinalScore] = useState<number>(4);
  const [rangkaiXpEarned, setRangkaiXpEarned] = useState<number | null>(null);
  const mismatchTimerRef = useRef<number | null>(null);

  // Mode 03 · Spektrum Nilai
  const [specIdx, setSpecIdx] = useState(0);
  const [specValue, setSpecValue] = useState(3);
  const [specRevealed, setSpecRevealed] = useState(false);
  const [specResults, setSpecResults] = useState<
    Array<{
      questionId: string;
      isCorrect: boolean;
      userAnswer: string;
      value: number;
    }>
  >([]);
  const [specFinished, setSpecFinished] = useState(false);
  const [specXpEarned, setSpecXpEarned] = useState<number | null>(null);

  // Mode 04 · Kuis Pilihan Ganda (20 Soal A-E)
  const [mcqStarted, setMcqStarted] = useState(false);
  const [mcqDifficulty, setMcqDifficulty] = useState<'semua' | McqDifficulty>('semua');
  const [mcqTopic, setMcqTopic] = useState<'semua' | McqTopic>('semua');
  const [mcqCount, setMcqCount] = useState<number>(10);
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [mcqResults, setMcqResults] = useState<
    Array<{ questionId: string; isCorrect: boolean; userAnswer: string }>
  >([]);
  const [mcqFinished, setMcqFinished] = useState(false);
  const [mcqXpEarned, setMcqXpEarned] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
    };
  }, []);

  const currentMyth = mythDeck[mythIdx];

  const handleMythChoice = useCallback(
    async (guessFact: boolean) => {
      if (mythReveal || mythFinished || !currentMyth) return;
      const isCorrect = guessFact === currentMyth.isFact;
      const nextStreak = isCorrect ? mythStreak + 1 : 0;
      setMythStreak(nextStreak);
      setMythBestStreak((b) => Math.max(b, nextStreak));
      setMythReveal({ correct: isCorrect, card: currentMyth });

      const updatedAnswers = [
        ...mythAnswers,
        {
          questionId: currentMyth.id,
          isCorrect,
          userAnswer: guessFact ? 'Fakta' : 'Mitos',
        },
      ];
      setMythAnswers(updatedAnswers);

      if (updatedAnswers.length === mythDeck.length) {
        const correctCount = updatedAnswers.filter((a) => a.isCorrect).length;
        const xp = await recordQuizAttempt({
          assessmentId: 'arena-timed-blitz',
          mode: 'Mitos vs Fakta',
          score: correctCount,
          maxScore: mythDeck.length,
          answersSummary: updatedAnswers,
        });
        setMythXpEarned(xp);
      }
    },
    [mythReveal, mythFinished, currentMyth, mythStreak, mythAnswers, mythDeck.length, recordQuizAttempt]
  );

  const nextMythCard = useCallback(() => {
    setMythReveal(null);
    if (mythIdx + 1 >= mythDeck.length) {
      setMythFinished(true);
    } else {
      setMythIdx((i) => i + 1);
    }
  }, [mythIdx, mythDeck.length]);

  useEffect(() => {
    if (mode !== 'mitos' || mythFinished) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && !mythReveal) void handleMythChoice(false);
      if (e.key === 'ArrowRight' && !mythReveal) void handleMythChoice(true);
      if ((e.key === 'Enter' || e.key === ' ') && mythReveal) {
        e.preventDefault();
        nextMythCard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, mythFinished, mythReveal, handleMythChoice, nextMythCard]);

  function resetMyth() {
    const orderIds = shuffleStrings(
      MYTH_CARDS.map((c) => c.id),
      true
    );
    setMythDeck(orderIds.map((id) => MYTH_CARDS.find((c) => c.id === id)!));
    setMythIdx(0);
    playWrong();
      setMythStreak(0);
    setMythBestStreak(0);
    setMythAnswers([]);
    setMythReveal(null);
    setMythFinished(false);
    setMythXpEarned(null);
  }

  const orderedRightPairs = useMemo(
    () =>
      rightOrderIds.map(
        (id) => CONSTITUTION_PAIRS.find((p) => p.id === id)!
      ),
    [rightOrderIds]
  );

  function handleLeftToggle(id: string) {
    if (matchedIds.includes(id)) return;
    if (selectedLeft === id) {
      setSelectedLeft(null);
      setRangkaiStatus('');
      return;
    }
    const pair = CONSTITUTION_PAIRS.find((p) => p.id === id);
    setSelectedLeft(id);
    setMismatchPair(null);
    setRangkaiStatus(
      pair ? `Terpilih: “${pair.principle}”, sekarang ketuk pasalnya di sebelah kanan.` : ''
    );
  }

  async function handleRightPick(rightId: string) {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    const tries = rangkaiAttempts + 1;
    setRangkaiAttempts(tries);

    if (selectedLeft === rightId) {
      const nextMatched = [...matchedIds, rightId];
      const pair = CONSTITUTION_PAIRS.find((p) => p.id === rightId);
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setMismatchPair(null);
      setRangkaiStatus(
        pair ? `Tepat! ${pair.article}, ${pair.note}` : 'Pasangan tepat.'
      );

      if (nextMatched.length === CONSTITUTION_PAIRS.length) {
        const mistakes = Math.max(0, tries - CONSTITUTION_PAIRS.length);
        const accuracyScore = Math.max(1, CONSTITUTION_PAIRS.length - mistakes);
        setRangkaiFinalScore(accuracyScore);
        setRangkaiCompleted(true);
        const xp = await recordQuizAttempt({
          assessmentId: 'arena-foundation',
          mode: 'Rangkai Pasal',
          score: accuracyScore,
          maxScore: CONSTITUTION_PAIRS.length,
          answersSummary: CONSTITUTION_PAIRS.map((p) => ({
            questionId: p.id,
            isCorrect: true,
            userAnswer: p.article,
          })),
        });
        setRangkaiXpEarned(xp);
      }
    } else {
      setMismatchPair(rightId);
      setRangkaiStatus('Belum sesuai. Cocokkan kembali prinsip sila dengan isi pasalnya.');
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
      mismatchTimerRef.current = window.setTimeout(() => {
        setMismatchPair(null);
        mismatchTimerRef.current = null;
      }, 650);
    }
  }

  function resetRangkai() {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    setRightOrderIds(
      shuffleStrings(
        CONSTITUTION_PAIRS.map((p) => p.id),
        true
      )
    );
    setSelectedLeft(null);
    setMatchedIds([]);
    setMismatchPair(null);
    setRangkaiStatus('');
    setRangkaiAttempts(0);
    setRangkaiCompleted(false);
    setRangkaiFinalScore(CONSTITUTION_PAIRS.length);
    setRangkaiXpEarned(null);
  }

  const currentSpec = SPECTRUM_PROMPTS[specIdx];

  async function lockSpectrum() {
    if (!currentSpec || specRevealed) return;
    setSpecRevealed(true);
    const inZone =
      specValue >= currentSpec.idealRange[0] &&
      specValue <= currentSpec.idealRange[1];
    const updated = [
      ...specResults,
      {
        questionId: currentSpec.id,
        isCorrect: inZone,
        userAnswer: `${specValue}/5`,
        value: specValue,
      },
    ];
    setSpecResults(updated);

    if (updated.length === SPECTRUM_PROMPTS.length) {
      const hits = updated.filter((u) => u.isCorrect).length;
      const xp = await recordQuizAttempt({
        assessmentId: 'arena-reasoning',
        mode: 'Spektrum Nilai',
        score: hits,
        maxScore: SPECTRUM_PROMPTS.length,
        answersSummary: updated.map(({ questionId, isCorrect, userAnswer }) => ({
          questionId,
          isCorrect,
          userAnswer,
        })),
      });
      setSpecXpEarned(xp);
    }
  }

  function nextSpectrum() {
    setSpecRevealed(false);
    setSpecValue(3);
    if (specIdx + 1 >= SPECTRUM_PROMPTS.length) {
      setSpecFinished(true);
    } else {
      setSpecIdx((i) => i + 1);
    }
  }

  function resetSpektrum() {
    setSpecIdx(0);
    setSpecValue(3);
    setSpecRevealed(false);
    setSpecResults([]);
    setSpecFinished(false);
    setSpecXpEarned(null);
  }

  const mythScore = mythAnswers.filter((a) => a.isCorrect).length;
  const rangkaiMistakes = Math.max(0, rangkaiAttempts - matchedIds.length);
  const specInZone =
    currentSpec &&
    specValue >= currentSpec.idealRange[0] &&
    specValue <= currentSpec.idealRange[1];

  const stepTransition = reducedMotion ? { duration: 0 } : { duration: 0.22 };
  const stepInitial = reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 };
  const stepExit = reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 };

  const filteredPool = useMemo(() => {
    return ARENA_MCQ_QUESTIONS.filter((q) => {
      const okDiff = mcqDifficulty === 'semua' || q.difficulty === mcqDifficulty;
      const okTopic = mcqTopic === 'semua' || q.topic === mcqTopic;
      return okDiff && okTopic;
    });
  }, [mcqDifficulty, mcqTopic]);

  const activeMcqList = useMemo(() => {
    const pool = filteredPool.length > 0 ? filteredPool : ARENA_MCQ_QUESTIONS;
    return pool.slice(0, Math.min(mcqCount, pool.length));
  }, [filteredPool, mcqCount]);

  const currentMcq = activeMcqList[mcqIdx];
  const optionLetters = ['A', 'B', 'C', 'D', 'E'] as const;

  const startCustomMcq = () => {
    playStart();
    setMcqIdx(0);
    setMcqSelected(null);
    setMcqResults([]);
    setMcqFinished(false);
    setMcqXpEarned(null);
    setMcqStarted(true);
  };

  const handleMcqPick = async (optionIdx: number) => {
    if (mcqSelected !== null || mcqFinished || !currentMcq) return;
    setMcqSelected(optionIdx);
    const isCorrect = optionIdx === currentMcq.correctIndex;
    if (isCorrect) playCorrect();
    else playWrong();

    const updated = [
      ...mcqResults,
      {
        questionId: currentMcq.id,
        isCorrect,
        userAnswer: optionLetters[optionIdx],
      },
    ];
    setMcqResults(updated);
    if (updated.length === activeMcqList.length) {
      playSuccess();
      const score = updated.filter((r) => r.isCorrect).length;
      const xp = await recordQuizAttempt({
        assessmentId: `arena-mcq-${mcqDifficulty}-${mcqTopic}-${activeMcqList.length}`,
        mode: `Pilihan Ganda (${activeMcqList.length} Soal)`,
        score,
        maxScore: activeMcqList.length,
        answersSummary: updated,
      });
      setMcqXpEarned(xp);
    }
  };

  const nextMcq = () => {
    if (mcqIdx + 1 >= activeMcqList.length) {
      setMcqFinished(true);
      playSuccess();
    } else {
      setMcqIdx((i) => i + 1);
      setMcqSelected(null);
    }
  };

  const resetMcq = () => {
    setMcqStarted(false);
    setMcqIdx(0);
    setMcqSelected(null);
    setMcqResults([]);
    setMcqFinished(false);
    setMcqXpEarned(null);
  };

  return (
    <section
      aria-label="Arena Gim Pancasila"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-20 pb-10 px-4 sm:px-6 flex flex-col justify-between"
    >
      {/* Top hairline mode selector */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-[#161616]/12 pb-3.5">
        <div
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          role="group"
          aria-label="Pilih mode arena gim"
        >
          {(
            [
              { id: 'mitos', label: '01 · Mitos vs Fakta', icon: Flame },
              { id: 'rangkai', label: '02 · Rangkai Pasal', icon: Link2 },
              { id: 'spektrum', label: '03 · Spektrum Nilai', icon: SlidersHorizontal },
              { id: 'kuis', label: '04 · Pilihan Ganda', icon: ListChecks },
              { id: 'room', label: '05 · Room Kuis', icon: Users },
              { id: 'lab', label: '06 · Lab Nilai', icon: Sparkles },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs border transition-[border-color,background-color,color] font-medium tabular-nums ${FOCUS_RING} ${
                  active
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                    : 'border-[#161616]/15 bg-white text-[#57534E] hover:border-[#161616]/45 hover:text-[#161616]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#57534E] tabular-nums shrink-0">
          Riwayat Sesi: {quizAttempts.length} selesai
        </span>
      </div>

      {/* Center Interactive Game Stage */}
      <div className="max-w-3xl w-full mx-auto my-auto py-8 min-w-0">
        <AnimatePresence mode="wait">
          {mode === 'mitos' && (
            <motion.div
              key="mode-mitos"
              initial={stepInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={stepExit}
              transition={stepTransition}
              className="space-y-6"
            >
              {!mythFinished ? (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs tracking-normal text-[#57534E] font-medium tabular-nums">
                      <span>
                        Kartu {mythIdx + 1} / {mythDeck.length} · Benar {mythScore}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#B91C1C]">
                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Combo {mythStreak}x</span>
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-[#161616]/10 overflow-hidden">
                      <div
                        className="h-full bg-[#B91C1C] transition-[width] duration-300"
                        style={{
                          width: `${Math.round(
                            ((mythIdx + (mythReveal ? 1 : 0)) / mythDeck.length) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#161616]/12 bg-white p-7 sm:p-10 min-h-[240px] flex flex-col justify-center text-center space-y-6">
                    <h2 className="font-display text-xl sm:text-2xl font-bold leading-[1.35] tracking-[-0.02em] text-[#161616] text-balance">
                      “{currentMyth.statement}”
                    </h2>

                    <div aria-live="polite">
                      {mythReveal && (
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={stepTransition}
                          className={`p-4 rounded-lg border text-left space-y-1.5 ${
                            mythReveal.correct
                              ? 'border-[#166534]/35 bg-[#166534]/[0.05]'
                              : 'border-[#B91C1C]/35 bg-[#B91C1C]/[0.05]'
                          }`}
                        >
                          <p
                            className={`text-xs tracking-normal font-medium ${
                              mythReveal.correct ? 'text-[#166534]' : 'text-[#B91C1C]'
                            }`}
                          >
                            {mythReveal.correct ? 'Tepat (+XP)' : 'Terkoreksi'} · Jawaban:{' '}
                            {mythReveal.card.isFact ? 'FAKTA' : 'MITOS'}
                          </p>
                          <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                            {mythReveal.card.proof}
                          </p>
                          <p className="text-xs text-[#57534E]">
                            Sumber: {mythReveal.card.source}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {!mythReveal ? (
                    <div className="grid grid-cols-2 gap-3.5">
                      <button
                        type="button"
                        onClick={() => void handleMythChoice(false)}
                        className={`py-3.5 px-5 rounded-lg border border-[#161616]/18 bg-white hover:bg-[#B91C1C] hover:text-white hover:border-[#B91C1C] transition-[border-color,background-color,color] flex items-center justify-center gap-2 text-xs tracking-normal font-medium ${FOCUS_RING}`}
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Mitos</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleMythChoice(true)}
                        className={`py-3.5 px-5 rounded-lg border border-[#161616]/18 bg-white hover:bg-[#166534] hover:text-white hover:border-[#166534] transition-[border-color,background-color,color] flex items-center justify-center gap-2 text-xs tracking-normal font-medium ${FOCUS_RING}`}
                      >
                        <span>Fakta</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={nextMythCard}
                        className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#161616] text-white text-xs tracking-normal font-medium hover:bg-[#B91C1C] transition-colors ${FOCUS_RING}`}
                      >
                        <span>
                          {mythIdx + 1 >= mythDeck.length
                            ? 'Lihat Hasil Dek'
                            : 'Kartu Berikutnya'}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <p className="hidden sm:block text-center text-xs text-[#57534E]">
                    Tip: gunakan tombol panah kiri (← Mitos) atau kanan (→ Fakta).
                  </p>
                </>
              ) : (
                <div
                  aria-live="polite"
                  className="bg-white rounded-xl border border-[#161616]/12 p-7 sm:p-9 space-y-6"
                >
                  <div className="text-center space-y-2">
                    <p className="text-xs tracking-normal text-[#B91C1C] font-medium">
                      Dek Selesai {mythXpEarned !== null ? `· +${mythXpEarned} XP` : ''}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#161616] tabular-nums">
                      {mythScore} / {mythDeck.length} Tepat
                    </h2>
                    <p className="text-sm text-[#57534E] tabular-nums">
                      Combo terbaik: {mythBestStreak}x beruntun.
                    </p>
                  </div>

                  {/* Card-by-card review */}
                  <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12">
                    {mythDeck.map((card, i) => {
                      const ans = mythAnswers[i];
                      const ok = ans?.isCorrect;
                      return (
                        <div key={card.id} className="py-3 space-y-1 text-left">
                          <div className="flex items-center justify-between gap-2 text-xs tracking-normal">
                            <span
                              className={`font-semibold ${
                                ok ? 'text-[#166534]' : 'text-[#B91C1C]'
                              }`}
                            >
                              {ok ? '✓ Tepat' : '✗ Terkoreksi'} · Kunci:{' '}
                              {card.isFact ? 'Fakta' : 'Mitos'}
                            </span>
                            <span className="text-[#57534E]">{card.source}</span>
                          </div>
                          <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                            {card.proof}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={resetMyth}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#161616]/18 hover:border-[#161616] text-xs tracking-normal font-medium transition-colors ${FOCUS_RING}`}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Main Lagi</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('rangkai')}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B91C1C] text-white text-xs tracking-normal font-medium hover:bg-[#991B1B] transition-colors ${FOCUS_RING}`}
                    >
                      <span>Lanjut Rangkai Pasal</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {mode === 'rangkai' && (
            <motion.div
              key="mode-rangkai"
              initial={stepInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={stepExit}
              transition={stepTransition}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#161616]/12 pb-3.5">
                <div className="space-y-1">
                  <p className="text-xs tracking-normal text-[#8F6B24] font-medium">
                    Tautan Konstitusi
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#161616] text-balance">
                    Pasangkan Sila dengan Pasal UUD 1945
                  </h2>
                </div>
                <span className="text-xs text-[#B91C1C] font-medium tabular-nums shrink-0">
                  {matchedIds.length}/{CONSTITUTION_PAIRS.length} tertaut · {rangkaiMistakes} salah
                </span>
              </div>

              {!rangkaiCompleted ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2.5" role="group" aria-label="Pilih prinsip sila">
                      <p className="text-xs tracking-normal text-[#57534E] font-medium">
                        1. Pilih Prinsip Sila
                      </p>
                      {CONSTITUTION_PAIRS.map((pair) => {
                        const matched = matchedIds.includes(pair.id);
                        const active = selectedLeft === pair.id;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={matched}
                            aria-pressed={active}
                            onClick={() => handleLeftToggle(pair.id)}
                            className={`w-full text-left p-4 rounded-xl border text-xs sm:text-[13px] leading-snug transition-[border-color,background-color,color] ${FOCUS_RING} ${
                              matched
                                ? 'border-[#161616]/10 bg-[#F2EFE9]/70 text-[#57534E]/60 line-through cursor-default'
                                : active
                                  ? 'border-[#8F6B24] bg-[#8F6B24]/[0.08] font-medium text-[#161616]'
                                  : 'border-[#161616]/12 bg-white hover:border-[#8F6B24]/60 text-[#161616]'
                            }`}
                          >
                            {pair.principle}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2.5" role="group" aria-label="Ketuk pasal penopang">
                      <p className="text-xs tracking-normal text-[#57534E] font-medium">
                        2. Ketuk Pasal Penopang
                      </p>
                      {orderedRightPairs.map((pair) => {
                        const matched = matchedIds.includes(pair.id);
                        const wrong = mismatchPair === pair.id;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={matched || !selectedLeft}
                            onClick={() => void handleRightPick(pair.id)}
                            className={`w-full text-left p-4 rounded-xl border text-xs sm:text-[13px] leading-snug transition-[border-color,background-color,color] flex items-center justify-between gap-2 ${FOCUS_RING} ${
                              matched
                                ? 'border-[#166534]/35 bg-[#166534]/[0.06] text-[#166534] font-medium cursor-default'
                                : wrong
                                  ? 'border-[#B91C1C] bg-[#B91C1C]/[0.08] text-[#B91C1C]'
                                  : selectedLeft
                                    ? 'border-[#161616]/25 hover:border-[#8F6B24] bg-white text-[#161616]'
                                    : 'border-[#161616]/10 bg-white/70 text-[#57534E] cursor-not-allowed'
                            }`}
                          >
                            <span>{pair.article}</span>
                            {matched && (
                              <Check
                                className="w-4 h-4 text-[#166534] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p
                    aria-live="polite"
                    className={`min-h-[1.5rem] text-xs text-center text-pretty ${
                      mismatchPair ? 'text-[#B91C1C]' : 'text-[#57534E]'
                    }`}
                  >
                    {rangkaiStatus || 'Ketuk satu prinsip di kiri untuk memulai menautkan.'}
                  </p>
                </div>
              ) : (
                <div
                  aria-live="polite"
                  className="bg-white rounded-xl border border-[#161616]/12 p-7 sm:p-9 text-center space-y-6"
                >
                  <div
                    className="w-10 h-10 rounded-full border border-[#166534]/35 bg-[#166534]/[0.06] text-[#166534] mx-auto flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs tracking-normal text-[#166534] font-medium tabular-nums">
                      Akurasi {rangkaiFinalScore}/{CONSTITUTION_PAIRS.length} ·{' '}
                      {rangkaiMistakes} salah coba
                      {rangkaiXpEarned !== null ? ` · +${rangkaiXpEarned} XP` : ''}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#161616] text-balance">
                      Keempat Pasal Tertaut Sempurna
                    </h3>
                  </div>
                  <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12 text-left max-w-lg mx-auto">
                    {CONSTITUTION_PAIRS.map((pair) => (
                      <div key={pair.id} className="py-3 text-xs text-[#57534E] leading-relaxed">
                        <strong className="font-medium text-[#161616]">{pair.article}:</strong>{' '}
                        {pair.note}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={resetRangkai}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#161616]/18 hover:border-[#161616] text-xs tracking-normal font-medium transition-colors ${FOCUS_RING}`}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Acak Ulang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('spektrum')}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B91C1C] text-white text-xs tracking-normal font-medium hover:bg-[#991B1B] transition-colors ${FOCUS_RING}`}
                    >
                      <span>Lanjut Spektrum Nilai</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {mode === 'spektrum' && (
            <motion.div
              key="mode-spektrum"
              initial={stepInitial}
              animate={{ opacity: 1, y: 0 }}
              exit={stepExit}
              transition={stepTransition}
              className="space-y-6"
            >
              {!specFinished ? (
                <div className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-9 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-normal text-[#57534E] font-medium border-b border-[#161616]/10 pb-3">
                    <span className="tabular-nums">
                      Studi {specIdx + 1} / {SPECTRUM_PROMPTS.length}
                    </span>
                    <span className="text-[#8F6B24]">{currentSpec.title}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold leading-[1.35] tracking-[-0.02em] text-[#161616] text-balance">
                    {currentSpec.dilemma}
                  </h2>

                  <div className="space-y-3 py-2">
                    <label
                      htmlFor="spectrum-range"
                      className="flex items-center justify-between text-xs tracking-normal text-[#57534E]"
                    >
                      <span>Geser Posisi Kebijakan</span>
                      <output
                        htmlFor="spectrum-range"
                        className="font-medium text-[#B91C1C] tabular-nums"
                      >
                        Posisimu: {specValue} dari 5
                      </output>
                    </label>

                    <div className="relative pt-7 pb-3">
                      {specRevealed && (
                        <div
                          className="absolute top-2 h-8 bg-[#166534]/12 border-x border-[#166534] pointer-events-none flex items-start justify-center rounded-sm"
                          style={{
                            left: `${((currentSpec.idealRange[0] - 1) / 4) * 100}%`,
                            width: `${Math.max(18, ((currentSpec.idealRange[1] - currentSpec.idealRange[0]) / 4) * 100)}%`,
                          }}
                          aria-hidden="true"
                        >
                          <span className="text-[9px] tracking-normal text-[#166534] font-semibold whitespace-nowrap -mt-4 tabular-nums">
                            Zona Ideal ({currentSpec.idealRange[0]} sampai {currentSpec.idealRange[1]})
                          </span>
                        </div>
                      )}

                      <input
                        id="spectrum-range"
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        value={specValue}
                        disabled={specRevealed}
                        onChange={(e) => setSpecValue(Number(e.target.value))}
                        className="w-full accent-[#B91C1C] cursor-pointer disabled:cursor-default h-2 bg-[#F2EFE9] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
                      />
                      <div className="flex justify-between mt-2 px-0.5 text-xs font-medium text-[#57534E] tabular-nums">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            disabled={specRevealed}
                            onClick={() => setSpecValue(n)}
                            className={`w-7 h-7 rounded-full border transition-colors ${
                              specValue === n
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'bg-white text-[#161616] border-[#161616]/15 hover:border-[#B91C1C]'
                            } disabled:cursor-default`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between gap-6 text-xs text-[#57534E] leading-snug">
                      <span className="max-w-[44%] text-pretty">{currentSpec.leftPole}</span>
                      <span className="max-w-[44%] text-right text-pretty">
                        {currentSpec.rightPole}
                      </span>
                    </div>
                  </div>

                  <div aria-live="polite">
                    {specRevealed && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={stepTransition}
                        className="p-4 sm:p-5 rounded-lg border border-[#161616]/12 bg-[#F2EFE9] space-y-2"
                      >
                        <p
                          className={`text-xs tracking-normal font-medium tabular-nums ${
                            specInZone ? 'text-[#166534]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {specInZone ? 'Dalam Zona Seimbang' : 'Di Luar Zona Seimbang'} (Posisimu:{' '}
                          {specValue} · Zona: {currentSpec.idealRange[0]}–{currentSpec.idealRange[1]})
                          {' '}· {currentSpec.reference}
                        </p>
                        <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                          {currentSpec.insight}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex justify-center pt-1">
                    {!specRevealed ? (
                      <button
                        type="button"
                        onClick={() => void lockSpectrum()}
                        className={`px-6 py-3 rounded-lg bg-[#161616] text-white text-xs tracking-normal font-medium hover:bg-[#B91C1C] transition-colors ${FOCUS_RING}`}
                      >
                        Kunci Posisi & Uji Konstitusi
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={nextSpectrum}
                        className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#B91C1C] text-white text-xs tracking-normal font-medium hover:bg-[#991B1B] transition-colors ${FOCUS_RING}`}
                      >
                        <span>
                          {specIdx + 1 >= SPECTRUM_PROMPTS.length
                            ? 'Selesaikan Arena'
                            : 'Dilema Berikutnya'}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  aria-live="polite"
                  className="bg-white rounded-xl border border-[#161616]/12 p-7 sm:p-9 space-y-6"
                >
                  <div className="text-center space-y-2">
                    <p className="text-xs tracking-normal text-[#B91C1C] font-medium tabular-nums">
                      Spektrum Selesai{specXpEarned !== null ? ` · +${specXpEarned} XP` : ''}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#161616] tabular-nums">
                      {specResults.filter((r) => r.isCorrect).length} /{' '}
                      {SPECTRUM_PROMPTS.length} Dalam Zona Seimbang
                    </h2>
                  </div>

                  <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12 text-left">
                    {SPECTRUM_PROMPTS.map((sp, i) => {
                      const res = specResults[i];
                      const ok = res?.isCorrect;
                      return (
                        <div key={sp.id} className="py-3 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <strong className="font-medium text-[#161616]">{sp.title}</strong>
                            <span
                              className={`text-xs tracking-normal font-semibold tabular-nums ${
                                ok ? 'text-[#166534]' : 'text-[#B91C1C]'
                              }`}
                            >
                              {ok ? '✓ Tepat' : '✗ Melenceng'} · {res?.value ?? 50}/100 (Zona{' '}
                              {sp.idealRange[0]}–{sp.idealRange[1]})
                            </span>
                          </div>
                          <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                            {sp.insight}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={resetSpektrum}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#161616]/18 hover:border-[#161616] text-xs tracking-normal font-medium transition-colors ${FOCUS_RING}`}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kalibrasi Ulang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('mitos')}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs tracking-normal font-medium hover:bg-[#B91C1C] transition-colors ${FOCUS_RING}`}
                    >
                      <span>Kembali ke Mitos vs Fakta</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {mode === 'kuis' && (
            <motion.div
              key="mode-kuis"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {!mcqStarted ? (
                <div className="bg-white rounded-2xl border border-[#161616]/12 p-6 sm:p-8 space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl font-bold text-[#161616]">
                      Atur Kuis Pilihan Ganda
                    </h2>
                    <p className="text-sm text-[#57534E]">
                      Pilih tingkat kesulitan, bidang soal, dan jumlah soal sebelum mulai. Tersedia {filteredPool.length} soal yang cocok.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8F6B24] block">
                        Tingkat Kesulitan
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {([
                          { id: 'semua', label: 'Semua' },
                          { id: 'mudah', label: 'Mudah' },
                          { id: 'sedang', label: 'Sedang' },
                          { id: 'sulit', label: 'Sulit' },
                        ] as const).map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setMcqDifficulty(d.id)}
                            className={`px-4 py-2 rounded-xl border text-xs font-bold transition-colors ${
                              mcqDifficulty === d.id
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'bg-[#F9F8F5] text-[#161616] border-[#161616]/15 hover:border-[#B91C1C]'
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8F6B24] block">
                        Bidang Soal
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {([
                          { id: 'semua', label: 'Semua Bidang' },
                          { id: 'sejarah', label: 'Sejarah 1945' },
                          { id: 'nilai', label: 'Nilai & Filsafat' },
                          { id: 'hukum', label: 'Hukum & Pasal' },
                          { id: 'modern', label: 'Isu Modern' },
                        ] as const).map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setMcqTopic(t.id)}
                            className={`px-4 py-2 rounded-xl border text-xs font-bold transition-colors ${
                              mcqTopic === t.id
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'bg-[#F9F8F5] text-[#161616] border-[#161616]/15 hover:border-[#B91C1C]'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8F6B24] block">
                        Jumlah Soal
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {[5, 10, 15, 20, 30].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setMcqCount(num)}
                            className={`px-4 py-2 rounded-xl border text-xs font-bold tabular-nums transition-colors ${
                              mcqCount === num
                                ? 'bg-[#161616] text-[#F9F8F5] border-[#161616]'
                                : 'bg-[#F9F8F5] text-[#161616] border-[#161616]/15 hover:border-[#161616]'
                            }`}
                          >
                            {num} Soal
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={startCustomMcq}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors ${FOCUS_RING}`}
                  >
                    <span>Mulai Kuis ({activeMcqList.length} Soal)</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : !mcqFinished && currentMcq ? (
                <div className="bg-white rounded-2xl border border-[#161616]/12 p-6 sm:p-8 space-y-6">
                  {/* Top progress */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#57534E] tabular-nums">
                      <span>Soal {mcqIdx + 1} dari {activeMcqList.length}</span>
                      <span className="text-[#8F6B24]">
                        Benar: {mcqResults.filter((r) => r.isCorrect).length}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#F2EFE9] overflow-hidden">
                      <div
                        className="h-full bg-[#B91C1C] transition-[width] duration-300"
                        style={{
                          width: `${((mcqIdx + (mcqSelected !== null ? 1 : 0)) / activeMcqList.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#161616] leading-snug">
                    {currentMcq.question}
                  </h2>

                  {/* Options A-E */}
                  <div className="space-y-2.5">
                    {currentMcq.options.map((opt, idx) => {
                      const picked = mcqSelected === idx;
                      const isRight = idx === currentMcq.correctIndex;
                      const revealed = mcqSelected !== null;

                      let btnStyle =
                        'bg-[#F9F8F5] border-[#161616]/12 text-[#161616] hover:border-[#B91C1C] hover:bg-white';
                      if (revealed) {
                        if (isRight) {
                          btnStyle = 'bg-[#ECFDF5] border-[#166534] text-[#14532D]';
                        } else if (picked && !isRight) {
                          btnStyle = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                        } else {
                          btnStyle = 'bg-[#F9F8F5]/60 border-[#161616]/10 text-[#57534E]';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={revealed}
                          onClick={() => void handleMcqPick(idx)}
                          className={`w-full text-left rounded-xl border px-4 py-3.5 flex items-start gap-3.5 transition-colors ${btnStyle} ${FOCUS_RING}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 border ${
                              revealed && isRight
                                ? 'bg-[#166534] text-white border-[#166534]'
                                : revealed && picked && !isRight
                                  ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                  : 'bg-white text-[#161616] border-[#161616]/15'
                            }`}
                          >
                            {optionLetters[idx]}
                          </span>
                          <span className="text-sm sm:text-[15px] leading-relaxed pt-0.5">
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation + Next */}
                  {mcqSelected !== null && (
                    <div className="border-t border-[#161616]/10 pt-5 space-y-4">
                      <div className="rounded-xl bg-[#F2EFE9]/70 p-4 space-y-1">
                        <p
                          className={`text-xs font-bold ${
                            mcqSelected === currentMcq.correctIndex
                              ? 'text-[#166534]'
                              : 'text-[#B91C1C]'
                          }`}
                        >
                          {mcqSelected === currentMcq.correctIndex
                            ? 'Jawaban tepat!'
                            : `Kurang tepat. Jawaban yang benar adalah ${optionLetters[currentMcq.correctIndex]}.`}
                        </p>
                        <p className="text-sm text-[#161616] leading-relaxed">
                          {currentMcq.explanation}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={nextMcq}
                          className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors ${FOCUS_RING}`}
                        >
                          <span>
                            {mcqIdx + 1 >= activeMcqList.length
                              ? 'Lihat Skor Akhir'
                              : 'Soal Berikutnya'}
                          </span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  aria-live="polite"
                  className="bg-white rounded-2xl border border-[#161616]/12 p-7 sm:p-9 space-y-6 text-center"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#8F6B24] tabular-nums">
                      Kuis Pilihan Ganda Selesai
                      {mcqXpEarned !== null ? ` · +${mcqXpEarned} XP` : ''}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#161616] tabular-nums">
                      {mcqResults.filter((r) => r.isCorrect).length} / {activeMcqList.length} Benar
                    </h2>
                    <p className="text-sm text-[#57534E]">
                      Nilai akhir:{' '}
                      <strong className="text-[#161616]">
                        {Math.round(
                          (mcqResults.filter((r) => r.isCorrect).length /
                            activeMcqList.length) *
                            100
                        )}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetMcq}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-sm font-bold hover:bg-[#B91C1C] transition-colors ${FOCUS_RING}`}
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Ulangi Kuis</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {mode === 'room' && (
            <motion.div
              key="mode-room"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
              className="max-w-5xl w-full mx-auto"
            >
              <ArenaRoomPanel />
            </motion.div>
          )}

          {mode === 'lab' && (
            <motion.div
              key="mode-lab"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
              className="max-w-5xl w-full mx-auto"
            >
              <ArenaLabPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom hairline footer */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pt-3.5 border-t border-[#161616]/12">
        <span>Arena Gim Interaktif · Tanpa hafalan mati</span>
        <span>Rujukan: UUD NRI 1945 & Risalah BPUPKI–PPKI</span>
      </div>
    </section>
  );
}
