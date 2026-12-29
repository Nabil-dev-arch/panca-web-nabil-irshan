import { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, History, ListOrdered, RotateCcw, XCircle } from 'lucide-react';
import { playClick, playCorrect, playSuccess, playWrong } from '../utils/soundFx';

interface HistoryEvent {
  id: string;
  label: string;
  dateHint: string;
}

const CORRECT_ORDER: HistoryEvent[] = [
  { id: 'ev1', label: 'Sidang Pertama BPUPKI dibuka untuk merumuskan dasar negara', dateHint: '29 Mei 1945' },
  { id: 'ev2', label: 'Ir. Soekarno memperkenalkan istilah "Pancasila" dalam pidatonya', dateHint: '1 Juni 1945' },
  { id: 'ev3', label: 'Panitia Sembilan menyepakati naskah Piagam Jakarta', dateHint: '22 Juni 1945' },
  { id: 'ev4', label: 'Proklamasi Kemerdekaan Indonesia dibacakan', dateHint: '17 Agustus 1945' },
  { id: 'ev5', label: 'PPKI mengesahkan UUD 1945 beserta Pancasila yang sah', dateHint: '18 Agustus 1945' },
];

const INITIAL_SHUFFLED: HistoryEvent[] = [
  CORRECT_ORDER[2],
  CORRECT_ORDER[4],
  CORRECT_ORDER[0],
  CORRECT_ORDER[3],
  CORRECT_ORDER[1],
];

interface SilaGuessItem {
  id: string;
  caseText: string;
  correctSila: 1 | 2 | 3 | 4 | 5;
  explain: string;
}

const SILA_LABELS: Record<number, string> = {
  1: 'Sila 1 · Ketuhanan',
  2: 'Sila 2 · Kemanusiaan',
  3: 'Sila 3 · Persatuan',
  4: 'Sila 4 · Musyawarah',
  5: 'Sila 5 · Keadilan Sosial',
};

const SILA_QUESTIONS: SilaGuessItem[] = [
  {
    id: 'sg1',
    caseText: 'Teman yang berbeda agama tetap diberi waktu untuk beribadah di tengah kerja kelompok.',
    correctSila: 1,
    explain: 'Menghormati kebebasan beribadah mencerminkan Sila 1.',
  },
  {
    id: 'sg2',
    caseText: 'Menolak ikut mengejek fisik atau asal daerah teman di kelas.',
    correctSila: 2,
    explain: 'Menjaga martabat sesama manusia adalah inti Sila 2.',
  },
  {
    id: 'sg3',
    caseText: 'Tidak menyebarkan berita provokasi yang memicu pertengkaran antarsuku di grup WhatsApp.',
    correctSila: 3,
    explain: 'Mencegah perpecahan dan menjaga kerukunan termasuk Sila 3.',
  },
  {
    id: 'sg4',
    caseText: 'Semua anggota rapat didengarkan pendapatnya dulu sebelum menentukan keputusan bersama.',
    correctSila: 4,
    explain: 'Mengutamakan diskusi dan pertimbangan bijak adalah semangat Sila 4.',
  },
  {
    id: 'sg5',
    caseText: 'Pembagian beasiswa atau bantuan hanya diberikan berdasarkan kebutuhan nyata, bukan kedekatan pribadi.',
    correctSila: 5,
    explain: 'Bersikap adil tanpa pilih kasih adalah penerapan Sila 5.',
  },
  {
    id: 'sg6',
    caseText: 'Menerima hasil voting kelas dengan lapang dada selama prosesnya jujur dan tidak merugikan hak dasar siapa pun.',
    correctSila: 4,
    explain: 'Menghormati hasil musyawarah yang sehat merupakan Sila 4.',
  },
  {
    id: 'sg7',
    caseText: 'Bekerja sama membersihkan halaman kampus bersama teman dari berbagai daerah.',
    correctSila: 3,
    explain: 'Gotong royong lintas latar belakang memperkuat Persatuan Indonesia.',
  },
  {
    id: 'sg8',
    caseText: 'Mengembalikan uang kembalian berlebih kepada penjual kecil karena tahu hak orang lain tidak boleh diambil.',
    correctSila: 5,
    explain: 'Menghormati hak dan kerja keras sesama mencerminkan keadilan sosial.',
  },
];

export function ArenaLabPanel() {
  const [game, setGame] = useState<'urutan' | 'tebak'>('urutan');

  // Game 1: Urutkan Sejarah 1945
  const [orderList, setOrderList] = useState<HistoryEvent[]>(() => INITIAL_SHUFFLED);
  const [checkedOrder, setCheckedOrder] = useState(false);

  // Game 2: Tebak Sila dari Kasus
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= orderList.length) return;
    playClick();
    const copy = [...orderList];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setOrderList(copy);
    setCheckedOrder(false);
  };

  const correctPositions = orderList.filter(
    (ev, idx) => ev.id === CORRECT_ORDER[idx].id
  ).length;

  const checkOrder = () => {
    setCheckedOrder(true);
    if (correctPositions === CORRECT_ORDER.length) {
      playSuccess();
    } else if (correctPositions >= 3) {
      playCorrect();
    } else {
      playWrong();
    }
  };

  const resetOrder = () => {
    playClick();
    setOrderList(INITIAL_SHUFFLED);
    setCheckedOrder(false);
  };

  const q = SILA_QUESTIONS[qIdx];

  const handlePick = (num: number) => {
    if (picked !== null || finished) return;
    setPicked(num);
    if (num === q.correctSila) {
      playCorrect();
      setScore((s) => s + 1);
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    playClick();
    if (qIdx + 1 >= SILA_QUESTIONS.length) {
      setFinished(true);
      playSuccess();
    } else {
      setQIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const resetGuess = () => {
    playClick();
    setQIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playClick();
            setGame('urutan');
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
            game === 'urutan'
              ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
              : 'bg-white text-[#161616] border-[#161616]/15 hover:border-[#161616]'
          }`}
        >
          <History className="w-4 h-4" aria-hidden="true" />
          Urutkan Sejarah 1945
        </button>

        <button
          type="button"
          onClick={() => {
            playClick();
            setGame('tebak');
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
            game === 'tebak'
              ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
              : 'bg-white text-[#161616] border-[#161616]/15 hover:border-[#161616]'
          }`}
        >
          <ListOrdered className="w-4 h-4" aria-hidden="true" />
          Tebak Sila (8 Kasus)
        </button>
      </div>

      {game === 'urutan' ? (
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-display text-2xl font-bold text-[#161616]">
              Susun Urutan Sejarah Lahirnya Pancasila
            </h3>
            <p className="text-sm text-[#57534E]">
              Gunakan tombol panah atas/bawah untuk mengurutkan peristiwa dari yang paling awal (nomor 1) sampai paling akhir (nomor 5).
            </p>
          </div>

          <div className="space-y-3">
            {orderList.map((ev, idx) => {
              const isRightPos = checkedOrder && ev.id === CORRECT_ORDER[idx].id;
              const isWrongPos = checkedOrder && ev.id !== CORRECT_ORDER[idx].id;
              return (
                <div
                  key={ev.id}
                  className={`rounded-xl border p-4 flex items-center justify-between gap-4 transition-colors ${
                    isRightPos
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : isWrongPos
                        ? 'border-[#B91C1C] bg-red-50 text-red-950'
                        : 'border-[#161616]/12 bg-[#F9F8F5] text-[#161616]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#161616] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug">{ev.label}</p>
                      {checkedOrder && (
                        <p className="text-xs font-bold mt-1 flex items-center gap-1">
                          {isRightPos ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-[#B91C1C]" />
                          )}
                          <span>{ev.dateHint}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      aria-label="Naikkan urutan"
                      className="w-8 h-8 rounded-lg border border-[#161616]/15 bg-white text-[#161616] disabled:opacity-30 flex items-center justify-center hover:border-[#161616]"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === orderList.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      aria-label="Turunkan urutan"
                      className="w-8 h-8 rounded-lg border border-[#161616]/15 bg-white text-[#161616] disabled:opacity-30 flex items-center justify-center hover:border-[#161616]"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={checkOrder}
                className="px-5 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors"
              >
                Cek Urutan
              </button>
              <button
                type="button"
                onClick={resetOrder}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#161616]/15 bg-white text-[#161616] text-sm font-bold hover:border-[#161616]"
              >
                <RotateCcw className="w-4 h-4" />
                Acak Ulang
              </button>
            </div>
            {checkedOrder && (
              <p className="text-sm font-bold text-[#161616]">
                Benar: {correctPositions} / {CORRECT_ORDER.length}{' '}
                {correctPositions === CORRECT_ORDER.length ? '(Sempurna!)' : '(Coba rapikan lagi)'}
              </p>
            )}
          </div>
        </div>
      ) : finished ? (
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 sm:p-10 text-center space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#161616]">
            Skor Tebak Sila: {score} / {SILA_QUESTIONS.length}
          </h3>
          <p className="text-sm text-[#57534E]">
            Nilai akhir: {Math.round((score / SILA_QUESTIONS.length) * 100)}
          </p>
          <button
            type="button"
            onClick={resetGuess}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B]"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#B91C1C]">
              Kasus {qIdx + 1} / {SILA_QUESTIONS.length}
            </span>
            <span className="text-[#57534E] tabular-nums">Benar: {score}</span>
          </div>

          <p className="font-display text-xl sm:text-2xl font-bold text-[#161616] leading-snug">
            {q.caseText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {([1, 2, 3, 4, 5] as const).map((num) => {
              const isRight = num === q.correctSila;
              const isPicked = picked === num;
              let cls =
                'border-[#161616]/15 bg-[#F9F8F5] text-[#161616] hover:border-[#B91C1C]';
              if (picked !== null) {
                if (isRight) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                else if (isPicked) cls = 'border-[#B91C1C] bg-red-50 text-red-950';
                else cls = 'border-[#161616]/10 bg-white opacity-50';
              }
              return (
                <button
                  key={num}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(num)}
                  className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition-colors ${cls}`}
                >
                  {SILA_LABELS[num]}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-xl bg-[#F2EFE9] border border-[#161616]/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#161616] flex-1 min-w-[200px]">
                <strong>{picked === q.correctSila ? 'Benar! ' : `Salah (${SILA_LABELS[q.correctSila]}). `}</strong>
                {q.explain}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#161616] text-white text-xs font-bold hover:bg-[#B91C1C] shrink-0"
              >
                {qIdx + 1 >= SILA_QUESTIONS.length ? 'Lihat Skor' : 'Lanjut'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
