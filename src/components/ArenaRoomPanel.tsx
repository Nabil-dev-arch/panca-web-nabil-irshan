import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { Check, CheckCircle2, Clock, Copy, Crown, Play, Trophy, Users, XCircle } from 'lucide-react';
import { api } from '../../convex/_generated/api';
import { usePlatform } from '../context/PlatformContext';
import { ARENA_MCQ_QUESTIONS } from '../data/arenaMcqQuestions';
import { playClick, playCorrect, playStart, playSuccess, playWrong } from '../utils/soundFx';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const ACTIVE_ROOM_STORAGE_KEY = 'panca_active_room_code';

function formatClock(ms: number): string {
  const safe = Math.max(0, Math.floor(ms / 1000));
  const min = Math.floor(safe / 60);
  const sec = safe % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function ArenaRoomPanel() {
  const { isAuthenticated, convexConfigured, setAuthModalOpen } = usePlatform();

  const createRoom = useMutation(api.multiplayerQuiz.createRoom);
  const joinRoom = useMutation(api.multiplayerQuiz.joinRoom);
  const startRoom = useMutation(api.multiplayerQuiz.startRoom);
  const submitAnswer = useMutation(api.multiplayerQuiz.submitAnswer);
  const finalizeRoomTimeout = useMutation(api.multiplayerQuiz.finalizeRoomTimeout);

  const [joinInput, setJoinInput] = useState('');
  const [activeCode, setActiveCode] = useState<string>(() => {
    try {
      return window.localStorage.getItem(ACTIVE_ROOM_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [tickNow, setTickNow] = useState(() => Date.now());
  const [showReview, setShowReview] = useState(true);
  const timeoutTriggeredRef = useRef<string | null>(null);
  const restoredIdxRef = useRef<string | null>(null);
  const dismissedCodeRef = useRef<string>('');

  const myActiveRoom = useQuery(
    api.multiplayerQuiz.getMyActiveRoom,
    isAuthenticated && convexConfigured ? {} : 'skip'
  );

  // Sinkronkan room aktif dari server kalau localStorage kosong & user belum sengaja keluar
  useEffect(() => {
    if (
      !activeCode &&
      myActiveRoom?.code &&
      myActiveRoom.code !== dismissedCodeRef.current
    ) {
      setActiveCode(myActiveRoom.code);
      try {
        window.localStorage.setItem(ACTIVE_ROOM_STORAGE_KEY, myActiveRoom.code);
      } catch {
        // abaikan
      }
    }
  }, [activeCode, myActiveRoom]);

  const roomState = useQuery(
    api.multiplayerQuiz.getRoomState,
    activeCode ? { code: activeCode } : 'skip'
  );

  const mePlayer = useMemo(() => {
    if (!roomState) return undefined;
    return roomState.players.find((p) => p.userId === roomState.meUserId);
  }, [roomState]);

  // Urutan soal diacak khusus per akun (tersimpan di Convex)
  const orderedQuestions = useMemo(() => {
    const map = new Map(ARENA_MCQ_QUESTIONS.map((q) => [q.id, q]));
    const order =
      mePlayer?.questionOrder && mePlayer.questionOrder.length > 0
        ? mePlayer.questionOrder
        : roomState?.room.questionIds ?? [];
    if (!order.length) return ARENA_MCQ_QUESTIONS.slice(0, 30);
    return order
      .map((id) => map.get(id))
      .filter((q): q is (typeof ARENA_MCQ_QUESTIONS)[number] => Boolean(q));
  }, [mePlayer?.questionOrder, roomState?.room.questionIds]);

  const answerMap = useMemo(() => {
    const m = new Map<string, { chosenIndex: number; isCorrect: boolean }>();
    for (const a of mePlayer?.answers ?? []) {
      m.set(a.questionId, { chosenIndex: a.chosenIndex, isCorrect: a.isCorrect });
    }
    return m;
  }, [mePlayer?.answers]);

  // Saat masuk kembali ke section / refresh, lanjutkan otomatis di soal pertama yang belum dijawab
  useEffect(() => {
    if (!roomState || !mePlayer || roomState.room.status !== 'playing') return;
    if (restoredIdxRef.current === roomState.room._id) return;
    restoredIdxRef.current = roomState.room._id;

    const firstUnanswered = orderedQuestions.findIndex(
      (q) => !answerMap.has(q.id)
    );
    if (firstUnanswered >= 0) {
      setCurrentIdx(firstUnanswered);
    } else if (orderedQuestions.length > 0) {
      setCurrentIdx(orderedQuestions.length - 1);
    }
  }, [roomState, mePlayer, orderedQuestions, answerMap]);

  // Fallback otomatis ke startedAt + 10 menit jika room dibuat sebelum fitur endsAt aktif
  const effectiveEndsAt =
    roomState?.room.endsAt ??
    (roomState?.room.startedAt
      ? roomState.room.startedAt + 10 * 60 * 1000
      : undefined);

  // Timer real-time 10 menit mengacu ke effectiveEndsAt
  useEffect(() => {
    if (roomState?.room.status !== 'playing' || !effectiveEndsAt) return undefined;
    setTickNow(Date.now());
    const id = window.setInterval(() => {
      setTickNow(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [roomState?.room.status, effectiveEndsAt]);

  const remainingMs = effectiveEndsAt
    ? Math.max(0, effectiveEndsAt - tickNow)
    : 10 * 60 * 1000;
  const isTimeExpired = Boolean(
    effectiveEndsAt && (roomState?.isTimeUp || remainingMs <= 0)
  );

  // Kunci otomatis di Convex ketika waktu 10 menit habis
  useEffect(() => {
    if (!roomState || roomState.room.status !== 'playing') return;
    if (!isTimeExpired) return;
    if (timeoutTriggeredRef.current === roomState.room._id) return;
    timeoutTriggeredRef.current = roomState.room._id;
    void finalizeRoomTimeout({ roomId: roomState.room._id });
  }, [roomState, isTimeExpired, finalizeRoomTimeout]);

  const saveActiveCode = (code: string) => {
    if (!code && activeCode) {
      dismissedCodeRef.current = activeCode;
    } else if (code) {
      dismissedCodeRef.current = '';
    }
    setActiveCode(code);
    restoredIdxRef.current = null;
    timeoutTriggeredRef.current = null;
    setCurrentIdx(0);
    setErrorMsg('');
    setBusy(false);
    setCopied(false);
    try {
      if (code) {
        window.localStorage.setItem(ACTIVE_ROOM_STORAGE_KEY, code);
      } else {
        window.localStorage.removeItem(ACTIVE_ROOM_STORAGE_KEY);
      }
    } catch {
      // abaikan
    }
  };

  const handleCreate = async () => {
    setErrorMsg('');
    setBusy(true);
    try {
      const ids = ARENA_MCQ_QUESTIONS.slice(0, 30).map((q) => q.id);
      const res = await createRoom({ questionIds: ids });
      saveActiveCode(res.code);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Gagal membuat room.');
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async (e: FormEvent) => {
    e.preventDefault();
    const clean = joinInput.trim().toUpperCase();
    if (!clean) return;
    setErrorMsg('');
    setBusy(true);
    try {
      const res = await joinRoom({ code: clean });
      saveActiveCode(res.code);
      setJoinInput('');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Gagal bergabung ke room.');
    } finally {
      setBusy(false);
    }
  };

  const handleStart = async () => {
    if (!roomState?.room._id) return;
    setErrorMsg('');
    try {
      await startRoom({ roomId: roomState.room._id });
      playStart();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Gagal memulai kuis.');
    }
  };

  const currentQuestion = orderedQuestions[currentIdx];
  const currentSavedAnswer = currentQuestion
    ? answerMap.get(currentQuestion.id)
    : undefined;

  const handleSelectOption = async (optIndex: number) => {
    if (!currentQuestion || !roomState || currentSavedAnswer || isTimeExpired) return;
    const isCorrect = optIndex === currentQuestion.correctIndex;
    if (isCorrect) playCorrect();
    else playWrong();
    try {
      await submitAnswer({
        roomId: roomState.room._id,
        questionId: currentQuestion.id,
        chosenIndex: optIndex,
        isCorrect,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Gagal menyimpan jawaban.');
    }
  };

  const handleNext = () => {
    playClick();
    if (currentIdx + 1 < orderedQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      playSuccess();
    }
  };

  const handleCopyCode = async () => {
    if (!activeCode) return;
    await navigator.clipboard.writeText(activeCode).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  if (!convexConfigured) {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 text-center space-y-3">
        <p className="font-display text-xl font-bold">Mode Room butuh koneksi Convex</p>
        <p className="text-sm text-[#57534E]">
          Pastikan <code>VITE_CONVEX_URL</code> aktif dan jalankan <code>npx convex deploy</code> agar room real-time berjalan.
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 sm:p-10 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-[#B91C1C]/10 text-[#B91C1C] flex items-center justify-center mx-auto">
          <Users className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#161616]">
          Masuk Dulu untuk Main Bareng
        </h3>
        <p className="text-sm text-[#57534E] max-w-md mx-auto">
          Supaya nama akun, urutan soal acak, progres, dan skor kamu tersimpan serta muncul di papan peringkat room, silakan masuk atau daftar akun dulu.
        </p>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors"
        >
          Masuk / Daftar Akun
        </button>
      </div>
    );
  }

  // Belum masuk room
  if (!activeCode) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#B91C1C]">Jadi Host</span>
            <h3 className="font-display text-2xl font-bold text-[#161616]">
              Buat Room Baru
            </h3>
            <p className="text-sm text-[#57534E]">
              Kode room 6 huruf dibuat otomatis. Semua peserta dapat 30 soal A–E yang sama dengan urutan diacak per akun dan waktu 10 menit.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleCreate()}
            className="w-full py-3 rounded-xl bg-[#161616] text-[#F9F8F5] text-sm font-bold hover:bg-[#B91C1C] disabled:opacity-50 transition-colors"
          >
            {busy ? 'Membuat room...' : 'Buat Room (30 Soal · 10 Menit)'}
          </button>
        </div>

        <form
          onSubmit={(e) => void handleJoin(e)}
          className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="space-y-3">
            <span className="text-xs font-semibold text-[#8F6B24]">Jadi Peserta</span>
            <h3 className="font-display text-2xl font-bold text-[#161616]">
              Gabung Pakai Kode
            </h3>
            <input
              type="text"
              value={joinInput}
              onChange={(e) => setJoinInput(e.target.value.toUpperCase())}
              maxLength={8}
              placeholder="Contoh: PNK482"
              className="w-full rounded-xl border border-[#161616]/15 bg-[#F9F8F5] px-4 py-3 text-base font-bold tracking-[0.2em] uppercase text-[#161616] placeholder:tracking-normal placeholder:font-normal focus:outline-none focus:border-[#B91C1C]"
            />
          </div>
          <button
            type="submit"
            disabled={busy || !joinInput.trim()}
            className="w-full py-3 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] disabled:opacity-40 transition-colors"
          >
            Gabung Room
          </button>
        </form>

        {errorMsg && (
          <p className="md:col-span-2 text-sm text-[#B91C1C] font-medium">{errorMsg}</p>
        )}
      </div>
    );
  }

  if (roomState === undefined) {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 text-center text-sm text-[#57534E]">
        Memuat ruang kuis...
      </div>
    );
  }

  if (roomState === null) {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 text-center space-y-4">
        <p className="text-sm font-semibold text-[#161616]">
          Room dengan kode <span className="font-bold">{activeCode}</span> sudah tidak tersedia.
        </p>
        <button
          type="button"
          onClick={() => saveActiveCode('')}
          className="px-5 py-2.5 rounded-xl bg-[#161616] text-[#F9F8F5] text-xs font-bold hover:bg-[#B91C1C] transition-colors"
        >
          Kembali / Buat Room Baru
        </button>
      </div>
    );
  }

  // Lobby menunggu mulai
  if (roomState.room.status === 'waiting') {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#161616]/10 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#8F6B24]">Kode Room</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="font-display text-4xl font-extrabold tracking-[0.16em] text-[#161616]">
                {roomState.room.code}
              </span>
              <button
                type="button"
                onClick={() => void handleCopyCode()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#161616]/15 text-xs font-semibold hover:border-[#161616]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Disalin' : 'Salin'}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => saveActiveCode('')}
            className="text-xs font-semibold text-[#57534E] hover:text-[#B91C1C]"
          >
            Keluar Tampilan Room
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-bold text-[#161616]">
            Peserta di Lobby ({roomState.players.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {roomState.players.map((p) => (
              <div
                key={p._id}
                className="rounded-xl border border-[#161616]/10 bg-[#F9F8F5] px-4 py-3 flex items-center justify-between gap-2"
              >
                <span className="text-sm font-semibold text-[#161616] truncate">
                  {p.displayName}
                </span>
                {p.userId === roomState.room.hostUserId && (
                  <span className="text-[11px] font-bold text-[#8F6B24] shrink-0">
                    Host
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {roomState.isHost ? (
          <button
            type="button"
            onClick={() => void handleStart()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            Mulai Kuis 30 Soal (10 Menit)
          </button>
        ) : (
          <p className="text-sm text-[#57534E]">
            Menunggu host ({roomState.room.hostName}) menekan tombol mulai...
          </p>
        )}

        {errorMsg && <p className="text-sm text-[#B91C1C] font-medium">{errorMsg}</p>}
      </div>
    );
  }

  const showResults =
    roomState.room.status === 'finished' ||
    isTimeExpired ||
    Boolean(mePlayer?.finished);

  // Hasil Akhir: Papan Skor + Pembahasan Benar/Salah Lengkap
  if (showResults) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#8F6B24]/15 text-[#8F6B24] flex items-center justify-center">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#161616]">
                  Papan Skor Room {roomState.room.code}
                </h3>
                <p className="text-xs text-[#57534E]">
                  {isTimeExpired || roomState.room.status === 'finished'
                    ? 'Waktu selesai. Berikut peringkat dan hasil akhir seluruh peserta.'
                    : `Kamu sudah selesai. Sisa waktu room: ${formatClock(remainingMs)}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => saveActiveCode('')}
              className="px-4 py-2 rounded-xl border border-[#161616]/15 text-xs font-bold hover:border-[#161616]"
            >
              Buat / Gabung Room Lain
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#161616]/12 text-xs text-[#57534E]">
                  <th className="py-3 pr-3 font-semibold">Rank</th>
                  <th className="py-3 pr-3 font-semibold">Akun</th>
                  <th className="py-3 pr-3 font-semibold">Benar</th>
                  <th className="py-3 pr-3 font-semibold">Skor</th>
                  <th className="py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#161616]/8 text-sm">
                {roomState.players.map((p) => (
                  <tr
                    key={p._id}
                    className={p.userId === roomState.meUserId ? 'bg-[#F2EFE9]/70' : ''}
                  >
                    <td className="py-3.5 pr-3 font-bold tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        {p.rank === 1 && <Crown className="w-4 h-4 text-[#8F6B24]" />}
                        #{p.rank}
                      </span>
                    </td>
                    <td className="py-3.5 pr-3 font-semibold text-[#161616]">
                      {p.displayName}
                    </td>
                    <td className="py-3.5 pr-3 tabular-nums">
                      {p.correctCount}/{p.totalQuestions}
                    </td>
                    <td className="py-3.5 pr-3 font-bold text-[#B91C1C] tabular-nums">
                      {p.score}
                    </td>
                    <td className="py-3.5 text-xs text-[#57534E] tabular-nums">
                      {p.finished
                        ? `Selesai (${formatClock(p.durationMs ?? 0)})`
                        : `Mengerjakan (${p.answeredCount}/${p.totalQuestions})`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Review mana yang benar & mana yang salah */}
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-display text-xl font-bold text-[#161616]">
                Review Jawaban Kamu
              </h4>
              <p className="text-xs text-[#57534E]">
                Menampilkan urutan soal milik akunmu, mana yang benar, mana yang salah, dan kunci jawabannya.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="text-xs font-bold text-[#B91C1C]"
            >
              {showReview ? 'Sembunyikan' : 'Tampilkan'}
            </button>
          </div>

          {showReview && (
            <div className="space-y-4">
              {orderedQuestions.map((q, idx) => {
                const ans = answerMap.get(q.id);
                const isCorrect = Boolean(ans?.isCorrect);
                const answered = Boolean(ans);
                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-red-200 bg-red-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-[#161616]">
                        {idx + 1}. {q.question}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                          isCorrect ? 'text-emerald-700' : 'text-[#B91C1C]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Benar
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> {answered ? 'Salah' : 'Kosong'}
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs text-[#57534E]">
                      Jawabanmu:{' '}
                      <strong className="text-[#161616]">
                        {answered
                          ? `${LETTERS[ans!.chosenIndex]}. ${q.options[ans!.chosenIndex]}`
                          : 'Belum dijawab'}
                      </strong>
                    </p>
                    {!isCorrect && (
                      <p className="text-xs text-emerald-800">
                        Kunci benar:{' '}
                        <strong>
                          {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                        </strong>
                      </p>
                    )}
                    <p className="text-xs text-[#57534E] leading-relaxed pt-1">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Sedang mengerjakan 30 soal dengan timer 10 menit berjalan terus
  const progressPct = Math.round(
    ((mePlayer?.answeredCount ?? 0) / Math.max(1, orderedQuestions.length)) * 100
  );
  const urgent = remainingMs <= 60 * 1000;

  return (
    <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold text-[#B91C1C]">
          Room {roomState.room.code} · Soal {currentIdx + 1} dari {orderedQuestions.length}
        </span>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#57534E] tabular-nums">
            Dijawab: {mePlayer?.answeredCount ?? 0}/{orderedQuestions.length}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tabular-nums ${
              urgent
                ? 'bg-[#B91C1C] text-white'
                : 'bg-[#F2EFE9] text-[#161616]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {formatClock(remainingMs)}
          </span>
        </div>
      </div>

      <div className="h-2 w-full rounded-full bg-[#F2EFE9] overflow-hidden">
        <div
          className="h-full bg-[#B91C1C] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {currentQuestion && (
        <div className="space-y-5">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161616] leading-snug">
            {currentQuestion.question}
          </h3>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const chosen = currentSavedAnswer?.chosenIndex === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              let style =
                'border-[#161616]/12 bg-[#F9F8F5] text-[#161616] hover:border-[#161616]';

              if (currentSavedAnswer) {
                if (isCorrect) {
                  style = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                } else if (chosen) {
                  style = 'border-[#B91C1C] bg-red-50 text-[#991B1B]';
                } else {
                  style = 'border-[#161616]/8 bg-white text-[#57534E]/70';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(currentSavedAnswer)}
                  onClick={() => void handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium flex items-start gap-3 transition-colors ${style}`}
                >
                  <span className="font-bold shrink-0">{LETTERS[idx]}.</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {currentSavedAnswer && (
            <div className="rounded-xl bg-[#F2EFE9] border border-[#161616]/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#161616] leading-relaxed flex-1 min-w-[200px]">
                {currentQuestion.explanation}
              </p>
              {currentIdx + 1 < orderedQuestions.length && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-[#161616] text-[#F9F8F5] text-xs font-bold hover:bg-[#B91C1C] transition-colors shrink-0"
                >
                  Soal Berikutnya
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {errorMsg && <p className="text-xs font-medium text-[#B91C1C]">{errorMsg}</p>}
    </div>
  );
}
