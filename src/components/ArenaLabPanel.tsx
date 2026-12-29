import { useState } from 'react';
import { Flame, RotateCcw, Sparkles, Wand2, Zap } from 'lucide-react';
import { playClick, playCorrect, playSuccess, playWrong } from '../utils/soundFx';

interface SilaReflexItem {
  id: string;
  situation: string;
  sila: 1 | 2 | 3 | 4 | 5;
  reason: string;
}

const SILA_META = [
  { num: 1, label: 'Sila 1', short: 'Ketuhanan', color: 'border-amber-500/40 bg-amber-50 text-amber-900' },
  { num: 2, label: 'Sila 2', short: 'Kemanusiaan', color: 'border-rose-500/40 bg-rose-50 text-rose-900' },
  { num: 3, label: 'Sila 3', short: 'Persatuan', color: 'border-emerald-600/40 bg-emerald-50 text-emerald-900' },
  { num: 4, label: 'Sila 4', short: 'Musyawarah', color: 'border-sky-600/40 bg-sky-50 text-sky-900' },
  { num: 5, label: 'Sila 5', short: 'Keadilan', color: 'border-violet-600/40 bg-violet-50 text-violet-900' },
] as const;

const REFLEX_ITEMS: SilaReflexItem[] = [
  {
    id: 'rx1',
    situation: 'Menunggu teman menyelesaikan ibadah sebelum mulai rapat kelompok.',
    sila: 1,
    reason: 'Menghormati waktu dan kebebasan beribadah teman adalah wujud nyata Sila 1.',
  },
  {
    id: 'rx2',
    situation: 'Tidak mengejek teman yang sedang kesulitan belajar, justru menawarkan bantuan.',
    sila: 2,
    reason: 'Memperlakukan sesama dengan empati dan menghargai martabatnya adalah inti Sila 2.',
  },
  {
    id: 'rx3',
    situation: 'Berhenti menyebarkan tangkapan layar yang memicu perpecahan antar suku di media sosial.',
    sila: 3,
    reason: 'Menjaga kerukunan di ruang digital memperkuat Persatuan Indonesia (Sila 3).',
  },
  {
    id: 'rx4',
    situation: 'Mendengarkan alasan semua anggota kelompok sebelum memutuskan jadwal presentasi.',
    sila: 4,
    reason: 'Mengambil keputusan lewat dialog dan pertimbangan bijak adalah semangat Sila 4.',
  },
  {
    id: 'rx5',
    situation: 'Membagi tugas proyek secara adil sesuai beban kerja, bukan berdasarkan siapa yang paling dekat dengan ketua.',
    sila: 5,
    reason: 'Kesetaraan hak dan kewajiban tanpa pilih kasih mencerminkan Keadilan Sosial (Sila 5).',
  },
  {
    id: 'rx6',
    situation: 'Menghargai pilihan teman yang berbeda keyakinan saat makan siang bersama.',
    sila: 1,
    reason: 'Toleransi sederhana dalam pergaulan sehari-hari menghidupkan nilai Ketuhanan yang ramah.',
  },
  {
    id: 'rx7',
    situation: 'Membela adik kelas yang sedang direndahkan karena latar belakang keluarganya.',
    sila: 2,
    reason: 'Menolak perundungan adalah sikap berani membela derajat kemanusiaan.',
  },
  {
    id: 'rx8',
    situation: 'Bangga memakai produk lokal buatan teman sendiri dan mengenalkannya ke orang lain.',
    sila: 3,
    reason: 'Mendukung karya anak bangsa mempererat solidaritas dan kebanggaan bersama.',
  },
  {
    id: 'rx9',
    situation: 'Menerima hasil kesepakatan kelas dengan lapang dada walau usulan pribadi tidak terpilih.',
    sila: 4,
    reason: 'Kedewasaan bermusyawarah terlihat saat kita menghormati hasil keputusan bersama.',
  },
  {
    id: 'rx10',
    situation: 'Menyalurkan sisa dana kas kegiatan untuk membantu anggota yang benar-benar membutuhkan.',
    sila: 5,
    reason: 'Mengutamakan kemanfaatan bersama dan kepedulian sosial adalah inti Sila 5.',
  },
];

interface CreativeLabCase {
  id: string;
  title: string;
  prompt: string;
  archetypes: Record<string, { label: string; summary: string }>;
}

const CREATIVE_CASES: CreativeLabCase[] = [
  {
    id: 'lab-hoax',
    title: 'Aturan Grup Chat Angkatan',
    prompt: 'Pilih 2 nilai sila utama yang paling kamu jadikan fondasi aturan grup agar tidak rusuh, tidak toxic, dan tetap terbuka.',
    archetypes: {
      '1-2': {
        label: 'Penjaga Etika & Nurani',
        summary: 'Grup dibangun di atas saling menghormati keyakinan dan empati antaranggota.',
      },
      '2-3': {
        label: 'Perajut Harmoni Digital',
        summary: 'Fokus utamanya mencegah perundungan sekaligus menjaga keutuhan angkatan.',
      },
      '3-4': {
        label: 'Arsitek Diskusi Sehat',
        summary: 'Menggabungkan persatuan dengan ruang debat yang dewasa dan berbasis fakta.',
      },
      '4-5': {
        label: 'Demokrat yang Adil',
        summary: 'Semua suara didengar dan sanksi berlaku setara untuk semua anggota tanpa pandang bulu.',
      },
    },
  },
  {
    id: 'lab-dana',
    title: 'Sisa Dana Kegiatan Rp500.000',
    prompt: 'Organisasimu punya sisa kas Rp500.000. Pilih 2 nilai sila yang jadi kompas keputusanmu sebelum menentukan pemakaiannya.',
    archetypes: {
      '1-5': {
        label: 'Berbagi dengan Tulus',
        summary: 'Dana diarahkan untuk kebaikan bersama dan membantu yang membutuhkan secara transparan.',
      },
      '2-5': {
        label: 'Pejuang Keadilan Sosial',
        summary: 'Prioritas utama adalah memastikan dampak paling besar dirasakan anggota yang kurang mampu.',
      },
      '4-5': {
        label: 'Bendahara Amanah',
        summary: 'Keputusan dibahas terbuka bersama seluruh anggota dan laporannya bisa diperiksa siapa saja.',
      },
      '3-4': {
        label: 'Penggerak Kebersamaan',
        summary: 'Dana dipakai untuk kegiatan yang merangkul semua anggota berdasarkan hasil musyawarah.',
      },
    },
  },
];

export function ArenaLabPanel() {
  const [subMode, setSubMode] = useState<'reflex' | 'composer'>('reflex');

  // State Tebak Sila Kilat
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [done, setDone] = useState(false);

  // State Rakitan Prioritas Nilai
  const [caseIdx, setCaseIdx] = useState(0);
  const [chosenSilas, setChosenSilas] = useState<number[]>([]);

  const item = REFLEX_ITEMS[idx];
  const currentCase = CREATIVE_CASES[caseIdx];

  const handlePickSila = (num: number) => {
    if (picked !== null || done) return;
    setPicked(num);
    if (num === item.sila) {
      playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setScore((s) => s + 10 + (nextStreak >= 3 ? 5 : 0));
    } else {
      playWrong();
      setStreak(0);
    }
  };

  const handleNextReflex = () => {
    playClick();
    if (idx + 1 >= REFLEX_ITEMS.length) {
      setDone(true);
      playSuccess();
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const resetReflex = () => {
    playClick();
    setIdx(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setDone(false);
  };

  const toggleComposerSila = (num: number) => {
    playClick();
    setChosenSilas((prev) => {
      if (prev.includes(num)) return prev.filter((x) => x !== num);
      if (prev.length >= 2) return [prev[1], num];
      return [...prev, num].sort((a, b) => a - b);
    });
  };

  const pairKey = [...chosenSilas].sort((a, b) => a - b).join('-');
  const archetype =
    chosenSilas.length === 2
      ? currentCase.archetypes[pairKey] ?? {
          label: 'Kompas Nilai Seimbang',
          summary: `Kamu memadukan Sila ${chosenSilas[0]} dan Sila ${chosenSilas[1]} untuk menciptakan keputusan yang utuh, manusiawi, dan bisa dipertanggungjawabkan.`,
        }
      : null;

  return (
    <div className="space-y-6">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playClick();
            setSubMode('reflex');
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
            subMode === 'reflex'
              ? 'bg-[#161616] text-[#F9F8F5] border-[#161616]'
              : 'bg-white text-[#161616] border-[#161616]/15 hover:border-[#161616]'
          }`}
        >
          <Zap className="w-4 h-4" aria-hidden="true" />
          Tebak Sila Kilat
        </button>
        <button
          type="button"
          onClick={() => {
            playClick();
            setSubMode('composer');
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
            subMode === 'composer'
              ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
              : 'bg-white text-[#161616] border-[#161616]/15 hover:border-[#B91C1C]'
          }`}
        >
          <Wand2 className="w-4 h-4" aria-hidden="true" />
          Perancang Kompas Nilai
        </button>
      </div>

      {subMode === 'reflex' ? (
        done ? (
          <div className="rounded-2xl border border-[#161616]/12 bg-white p-8 sm:p-10 text-center space-y-5">
            <Sparkles className="w-10 h-10 text-[#8F6B24] mx-auto" aria-hidden="true" />
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#161616]">
              Sesi Tebak Sila Selesai!
            </h3>
            <p className="text-sm text-[#57534E]">
              Skor akhir: <strong className="text-[#B91C1C]">{score} poin</strong> · Combo terbaik:{' '}
              <strong className="text-[#161616]">{bestStreak}x</strong>
            </p>
            <button
              type="button"
              onClick={resetReflex}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161616] text-[#F9F8F5] text-sm font-bold hover:bg-[#B91C1C] transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Main Lagi
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
              <span className="text-[#8F6B24]">
                Situasi {idx + 1} / {REFLEX_ITEMS.length}
              </span>
              <div className="flex items-center gap-3 tabular-nums">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2EFE9] text-[#161616]">
                  <Flame className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                  Combo {streak}x
                </span>
                <span className="text-[#B91C1C]">Skor: {score}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F9F8F5] border border-[#161616]/10 p-6 sm:p-8">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#161616] leading-snug">
                “{item.situation}”
              </p>
              <p className="text-xs text-[#57534E] mt-3">
                Pilih sila yang paling tepat menggambarkan sikap di atas:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SILA_META.map((meta) => {
                const isPicked = picked === meta.num;
                const isRight = meta.num === item.sila;
                let cls =
                  'border-[#161616]/12 bg-white text-[#161616] hover:border-[#161616]';
                if (picked !== null) {
                  if (isRight) {
                    cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                  } else if (isPicked) {
                    cls = 'border-[#B91C1C] bg-red-50 text-[#991B1B]';
                  } else {
                    cls = 'border-[#161616]/8 bg-white opacity-50';
                  }
                }
                return (
                  <button
                    key={meta.num}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handlePickSila(meta.num)}
                    className={`rounded-xl border p-4 text-left transition-all ${cls}`}
                  >
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8F6B24]">
                      {meta.label}
                    </span>
                    <span className="block font-display text-base font-bold mt-1">
                      {meta.short}
                    </span>
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="rounded-xl bg-[#F2EFE9] border border-[#161616]/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#161616] leading-relaxed flex-1 min-w-[200px]">
                  <strong className={picked === item.sila ? 'text-emerald-700' : 'text-[#B91C1C]'}>
                    {picked === item.sila ? 'Tepat! ' : `Kurang tepat (Sila ${item.sila}). `}
                  </strong>
                  {item.reason}
                </p>
                <button
                  type="button"
                  onClick={handleNextReflex}
                  className="px-5 py-2.5 rounded-xl bg-[#161616] text-[#F9F8F5] text-xs font-bold hover:bg-[#B91C1C] transition-colors shrink-0"
                >
                  {idx + 1 >= REFLEX_ITEMS.length ? 'Lihat Hasil' : 'Lanjut'}
                </button>
              </div>
            )}
          </div>
        )
      ) : (
        <div className="rounded-2xl border border-[#161616]/12 bg-white p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                Lab Kreatif
              </p>
              <h3 className="font-display text-2xl font-bold text-[#161616]">
                {currentCase.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {CREATIVE_CASES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setCaseIdx(i);
                    setChosenSilas([]);
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                    caseIdx === i
                      ? 'bg-[#161616] text-[#F9F8F5] border-[#161616]'
                      : 'bg-[#F9F8F5] text-[#161616] border-[#161616]/15'
                  }`}
                >
                  Kasus {i + 1}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-[#57534E] leading-relaxed">{currentCase.prompt}</p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {SILA_META.map((meta) => {
              const active = chosenSilas.includes(meta.num);
              return (
                <button
                  key={meta.num}
                  type="button"
                  onClick={() => toggleComposerSila(meta.num)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                      : 'border-[#161616]/12 bg-[#F9F8F5] text-[#161616] hover:border-[#161616]'
                  }`}
                >
                  <span className={`block text-[11px] font-bold uppercase tracking-wider ${active ? 'text-white/80' : 'text-[#8F6B24]'}`}>
                    {meta.label}
                  </span>
                  <span className="block font-display text-base font-bold mt-1">
                    {meta.short}
                  </span>
                </button>
              );
            })}
          </div>

          {archetype ? (
            <div className="rounded-2xl border border-[#8F6B24]/40 bg-[#F2EFE9]/80 p-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F6B24]">
                Karakter Kebijakanmu (Sila {chosenSilas[0]} + Sila {chosenSilas[1]})
              </p>
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#161616]">
                {archetype.label}
              </h4>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {archetype.summary}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#57534E]">
              Pilih tepat <strong>2 sila</strong> di atas untuk merancang karakter kebijakanmu.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
