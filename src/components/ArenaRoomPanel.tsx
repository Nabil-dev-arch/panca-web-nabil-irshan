import { FormEvent, useMemo, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { Check, Copy, Crown, Play, Trophy, Users } from 'lucide-react';
import { api } from '../../convex/_generated/api';
import { usePlatform } from '../context/PlatformContext';
import { ARENA_MCQ_QUESTIONS } from '../data/arenaMcqQuestions';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatDuration(ms?: number): string {
  if (!ms || ms < 0) return '-';
  const totalSec = Math.round(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function ArenaRoomPanel() {
  const { isAuthenticated, convexConfigured, setAuthModalOpen } = usePlatform();

  const createRoom = useMutation(api.multiplayerQuiz.createRoom);
  const joinRoom = useMutation(api.multiplayerQuiz.joinRoom);
  const startRoom = useMutation(api.multiplayerQuiz.startRoom);
  const updateRoomProgress = useMutation(api.multiplayerQuiz.updateRoomProgress);

  const [joinInput, setJoinInput] = useState('');
  const [activeCode, setActiveCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const [qIdx, setQIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [localDone, setLocalDone] = useState(false);

  const roomState = useQuery(
    api.multiplayerQuiz.getRoomState,
    activeCode ? { code: activeCode } : 'skip'
  );

  const orderedQuestions = useMemo(() => {
    const map = new Map(ARENA_MCQ_QUESTIONS.map((q) => [q.id, q]));
    if (!roomState?.room.questionIds?.length) return ARENA_MCQ_QUESTIONS.slice(0, 30);
    return roomState.room.questionIds
      .map((id) => map.get(id))
      .filter((q): q is (typeof ARENA_MCQ_QUESTIONS)[number] => Boolean(q));
  }, [roomState?.room.questionIds]);

  const currentQuestion = orderedQuestions[qIdx];

  const resetLocalQuiz = () => {
    setQIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setLocalDone(false);
  };

  const handleCreate = async () => {
    setErrorMsg('');
    setBusy(true);
    try {
      const ids = ARENA_MCQ_QUESTIONS.slice(0, 30).map((q) => q.id);
      const shuffled = [...ids].sort(() => Math.random() - 0.5);
      const res = await createRoom({ questionIds: shuffled });
      resetLocalQuiz();
      setActiveCode(res.code);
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
      resetLocalQuiz();
      setActiveCode(res.code);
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
    } catch (err: any) {
      setErrorMsg(err?.message || 'Gagal memulai kuis.');
    }
  };

  const handleSelectOption = async (optIndex: number) => {
    if (!currentQuestion || !roomState || selectedIdx !== null) return;
    setSelectedIdx(optIndex);
    const isRight = optIndex === currentQuestion.correctIndex;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);

    const answered = qIdx + 1;
    const finished = answered >= orderedQuestions.length;
    const durationMs = finished
      ? Math.max(0, Date.now() - (roomState.room.startedAt ?? Date.now()))
      : undefined;

    try {
      await updateRoomProgress({
        roomId: roomState.room._id,
        correctCount: nextCorrect,
        answeredCount: answered,
        finished,
        durationMs,
      });
    } catch {
      // tetap lanjut bermain bila terjadi gangguan sesaat
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= orderedQuestions.length) {
      setLocalDone(true);
      return;
    }
    setQIdx((prev) => prev + 1);
    setSelectedIdx(null);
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
          Pastikan <code>VITE_CONVEX_URL</code> aktif dan jalankan <code>npx convex dev</code> atau deploy Convex agar room real-time berjalan.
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
          Supaya nama akun dan skor kamu muncul di papan peringkat room, silakan masuk atau daftar akun terlebih dahulu.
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
              Sistem akan membuat kode unik 6 huruf. Bagikan ke teman-temanmu, lalu mulai 30 soal A–E secara serentak.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleCreate()}
            className="w-full py-3 rounded-xl bg-[#161616] text-[#F9F8F5] text-sm font-bold hover:bg-[#B91C1C] disabled:opacity-50 transition-colors"
          >
            {busy ? 'Membuat room...' : 'Buat Room (30 Soal)'}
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

  if (!roomState) {
    return (
      <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 text-center text-sm text-[#57534E]">
        Memuat ruang kuis...
      </div>
    );
  }

  const mePlayer = roomState.players.find((p) => p.userId === roomState.meUserId);
  const showLeaderboard =
    roomState.room.status === 'finished' || localDone || Boolean(mePlayer?.finished);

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
            onClick={() => {
              setActiveCode('');
              resetLocalQuiz();
            }}
            className="text-xs font-semibold text-[#57534E] hover:text-[#B91C1C]"
          >
            Keluar Room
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
            Mulai Kuis 30 Soal Sekarang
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

  if (showLeaderboard) {
    return (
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
                {roomState.room.status === 'finished'
                  ? 'Semua peserta sudah selesai.'
                  : 'Memperbarui otomatis saat peserta lain menyelesaikan soal.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveCode('');
              resetLocalQuiz();
            }}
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
                <th className="py-3 font-semibold">Waktu / Status</th>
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
                      ? `Selesai (${formatDuration(p.durationMs)})`
                      : `Mengerjakan (${p.answeredCount}/${p.totalQuestions})`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((qIdx + 1) / orderedQuestions.length) * 100);

  return (
    <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold text-[#B91C1C]">
          Room {roomState.room.code} · Soal {qIdx + 1} dari {orderedQuestions.length}
        </span>
        <span className="text-xs font-semibold text-[#57534E] tabular-nums">
          Benar: {correctCount}
        </span>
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
              const chosen = selectedIdx === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              let style =
                'border-[#161616]/12 bg-[#F9F8F5] text-[#161616] hover:border-[#161616]';

              if (selectedIdx !== null) {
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
                  disabled={selectedIdx !== null}
                  onClick={() => void handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium flex items-start gap-3 transition-colors ${style}`}
                >
                  <span className="font-bold shrink-0">{LETTERS[idx]}.</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selectedIdx !== null && (
            <div className="rounded-xl bg-[#F2EFE9] border border-[#161616]/10 p-4 space-y-3">
              <p className="text-sm text-[#161616] leading-relaxed">
                {currentQuestion.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#161616] text-[#F9F8F5] text-xs font-bold hover:bg-[#B91C1C] transition-colors"
              >
                {qIdx + 1 >= orderedQuestions.length
                  ? 'Lihat Papan Skor'
                  : 'Soal Berikutnya'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
