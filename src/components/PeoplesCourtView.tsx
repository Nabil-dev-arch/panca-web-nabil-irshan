import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
  Gavel,
  MessageSquare,
  RotateCcw,
  Scale,
  UserCheck,
} from 'lucide-react';
import { COURT_CASES } from '../data/courtCases';
import { usePlatform } from '../context/PlatformContext';
import { CourtCase, CourtVerdictOption } from '../types/platform';
import { renderEditorialText } from '../utils/formatText';
import {
  CourtEvaluationResult,
  WitnessQuestionOption,
  computeCourtTiltFromChoices,
  evaluateTrial,
  getWitnessQuestionOptions,
} from '../utils/courtScoring';
import { SocraticMentorDrawer } from './SocraticMentorDrawer';
import { ReadingDrawer } from './ui/ReadingDrawer';
import {
  CourtDecreePanel,
  JudicialScaleVisual,
} from './court/CourtStagePanels';

type TrialStage = 'intro' | 'evidence' | 'witness' | 'weigh' | 'verdict' | 'decree';

const STAGE_LABELS: { id: TrialStage; label: string }[] = [
  { id: 'intro', label: '00 · Cerita' },
  { id: 'evidence', label: '01 · Bukti Kunci' },
  { id: 'witness', label: '02 · Uji Saksi' },
  { id: 'weigh', label: '03 · Konstitusi' },
  { id: 'verdict', label: '04 · Putusan' },
];

function getCaseStoryVisual(caseId: string): { src: string; alt: string; caption: string } {
  if (caseId.includes('majority')) {
    return {
      src: '/images/court-01-majority.webp',
      alt: 'Tumpukan kotak suara mayoritas berhadapan dengan perisai konstitusi emas',
      caption: 'Perkara 01: Suara mayoritas tetap dibatasi hak dasar warga dalam UUD 1945.',
    };
  }
  if (caseId.includes('development')) {
    return {
      src: '/images/court-02-development.webp',
      alt: 'Cetak biru dermaga nelayan bersama kompas dan palu hakim di meja sidang',
      caption: 'Perkara 02: Keseimbangan antara proyek pelabuhan dan mata pencaharian warga pesisir.',
    };
  }
  if (caseId.includes('equality')) {
    return {
      src: '/images/court-03-equality.webp',
      alt: 'Timbangan keadilan emas berdiri sejajar di hadapan warga yang setara',
      caption: 'Perkara 03: Setiap warga negara berdiri sama di hadapan hukum tanpa pengecualian.',
    };
  }
  if (caseId.includes('freedom')) {
    return {
      src: '/images/court-04-freedom.webp',
      alt: 'Mimbar sidang memisahkan kebebasan damai dan ujaran provokatif',
      caption: 'Perkara 04: Batas antara kebebasan berpendapat dan kewajiban menjaga martabat sesama.',
    };
  }
  if (caseId.includes('corruption')) {
    return {
      src: '/images/court-05-corruption.webp',
      alt: 'Berkas audit terbuka dengan kaca pembesar di atas meja lembaga publik',
      caption: 'Perkara 05: Membuka jejak penyalahgunaan amanah demi keadilan publik.',
    };
  }
  return {
    src: '/images/court-03-equality.webp',
    alt: 'Ilustrasi editorial ruang sidang Pengadilan Rakyat',
    caption: 'Ruang sidang warga: pahami duduk perkaranya sebelum mengetuk palu.',
  };
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

/**
 * Focused 4-Stage Courtroom Decision Game (“Pengadilan Rakyat”).
 * Every stage requires an intentional judicial decision before advancing, no blank skips,
 * no duplicate votes, and no distracting live scoreboards while deliberating.
 */
export function PeoplesCourtView() {
  const { selectedItemId, courtVerdicts, recordCourtVerdict, reducedMotion } =
    usePlatform();

  const initialCase = useMemo(() => {
    if (selectedItemId) {
      const match = COURT_CASES.find((c) => c.id === selectedItemId);
      if (match) return match;
    }
    return COURT_CASES[0];
  }, [selectedItemId]);

  const [activeCase, setActiveCase] = useState<CourtCase>(initialCase);
  const [stage, setStage] = useState<TrialStage>('intro');
  const [maxUnlockedIdx, setMaxUnlockedIdx] = useState(0);

  // Stage 1: Single decisive evidence
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string | null>(null);

  // Stage 2: Mandatory question choice per witness
  const [witnessIdx, setWitnessIdx] = useState(0);
  const [witnessAnswers, setWitnessAnswers] = useState<
    Record<string, WitnessQuestionOption>
  >({});

  // Stage 3: Single primary UUD 1945 constitutional anchor
  const [selectedLegalId, setSelectedLegalId] = useState<string | null>(null);

  // Stage 4: Final verdict & optional judicial note
  const [chosenVerdict, setChosenVerdict] = useState<CourtVerdictOption | null>(null);
  const [writtenReasoning, setWrittenReasoning] = useState('');
  const [lastResult, setLastResult] = useState<CourtEvaluationResult | null>(null);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);

  useEffect(() => {
    if (selectedItemId) {
      const match = COURT_CASES.find((c) => c.id === selectedItemId);
      if (match && match.id !== activeCase.id) {
        loadCase(match);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedItemId]);

  function goToStage(next: TrialStage) {
    const idx = STAGE_LABELS.findIndex((s) => s.id === next);
    if (idx !== -1) {
      setMaxUnlockedIdx((prev) => Math.max(prev, idx));
    }
    setStage(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function loadCase(next: CourtCase) {
    setActiveCase(next);
    setStage('intro');
    setMaxUnlockedIdx(0);
    setSelectedEvidenceId(null);
    setWitnessIdx(0);
    setWitnessAnswers({});
    setSelectedLegalId(null);
    setChosenVerdict(null);
    setWrittenReasoning('');
    setLastResult(null);
    setPickerOpen(false);
    setDossierOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const selectedEvidence = useMemo(
    () => activeCase.evidences.find((e) => e.id === selectedEvidenceId) ?? null,
    [activeCase.evidences, selectedEvidenceId]
  );

  const selectedLegal = useMemo(
    () => activeCase.legalRefs.find((r) => r.id === selectedLegalId) ?? null,
    [activeCase.legalRefs, selectedLegalId]
  );

  const computedTilt = useMemo(
    () => computeCourtTiltFromChoices(selectedEvidence, witnessAnswers),
    [selectedEvidence, witnessAnswers]
  );

  const currentWitness = activeCase.witnesses[witnessIdx];
  const currentWitnessOptions = useMemo(
    () => (currentWitness ? getWitnessQuestionOptions(currentWitness) : []),
    [currentWitness]
  );
  const currentWitnessAnswer = currentWitness
    ? witnessAnswers[currentWitness.id]
    : undefined;

  async function finalizeVerdict() {
    if (!selectedEvidence || !selectedLegal || !chosenVerdict) return;

    const evaluation = evaluateTrial({
      courtCase: activeCase,
      selectedEvidence,
      witnessAnswers,
      selectedLegal,
      verdict: chosenVerdict,
    });

    setLastResult(evaluation);
    setStage('decree');
    window.scrollTo({ top: 0, behavior: 'instant' });

    await recordCourtVerdict({
      caseId: activeCase.id,
      verdictChoice: evaluation.verdictLabel,
      citedEvidenceIds: [selectedEvidence.id],
      citedLegalRefs: [selectedLegal.id],
      writtenReasoning:
        writtenReasoning.trim() ||
        `Bukti kunci ${selectedEvidence.code} dengan pijakan ${selectedLegal.article}.`,
      evaluationScore: evaluation.score,
      evaluationBreakdown: evaluation.breakdown,
      feedbackSummary: evaluation.feedbackSummary,
    });
  }

  const caseIndex = COURT_CASES.findIndex((c) => c.id === activeCase.id);
  const nextCase = COURT_CASES[(caseIndex + 1) % COURT_CASES.length];

  const latestVerdictByCase = useMemo(() => {
    const map = new Map<string, (typeof courtVerdicts)[number]>();
    for (const v of courtVerdicts) {
      const existing = map.get(v.caseId);
      if (!existing || v.decidedAt > existing.decidedAt) {
        map.set(v.caseId, v);
      }
    }
    return map;
  }, [courtVerdicts]);

  const activeStageIndex = STAGE_LABELS.findIndex((s) => s.id === stage);

  const stepTransition = reducedMotion ? { duration: 0 } : { duration: 0.22 };
  const stepInitial = reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 };
  const stepExit = reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 };

  return (
    <section
      aria-label="Pengadilan Rakyat"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-20 pb-10 px-4 sm:px-6 flex flex-col justify-between"
    >
      {/* Top hairline bar */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-[#161616]/12 pb-3.5">
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className={`text-[11px] uppercase tracking-[0.16em] font-medium text-[#161616] px-3 py-1.5 rounded-lg border border-[#161616]/15 bg-white hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors tabular-nums shrink-0 ${FOCUS_RING}`}
        >
          Perkara {String(caseIndex + 1).padStart(2, '0')} /{' '}
          {String(COURT_CASES.length).padStart(2, '0')} · Ganti
        </button>

        {stage !== 'decree' && (
          <nav
            aria-label="Tahapan persidangan"
            className="flex flex-wrap items-center gap-1 sm:gap-2 text-[11px] uppercase tracking-[0.14em] tabular-nums"
          >
            {STAGE_LABELS.map((item, idx) => {
              const isCurrent = item.id === stage;
              const isUnlocked = idx <= maxUnlockedIdx;
              const isDone = idx < activeStageIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!isUnlocked}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => isUnlocked && goToStage(item.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border-b-2 transition-[color,border-color] ${FOCUS_RING} ${
                    isCurrent
                      ? 'text-[#B91C1C] border-[#B91C1C] font-semibold'
                      : isUnlocked
                        ? 'text-[#161616] border-transparent hover:border-[#161616]/25 font-medium'
                        : 'text-[#57534E]/45 border-transparent cursor-not-allowed'
                  }`}
                >
                  <span>{item.label}</span>
                  {isDone && (
                    <Check
                      className="w-3 h-3 text-[#166534] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setDossierOpen(true)}
            className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-[#57534E] hover:text-[#B91C1C] font-medium px-2 py-1 rounded-md transition-colors ${FOCUS_RING}`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Berkas & Mentor</span>
          </button>
          <button
            type="button"
            onClick={() => loadCase(activeCase)}
            aria-label="Ulangi persidangan"
            className={`p-1.5 rounded-md text-[#57534E] hover:text-[#161616] hover:bg-[#F2EFE9] transition-colors ${FOCUS_RING}`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Courtroom Stage */}
      <div className="max-w-5xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Courtroom Illustration & Case Framing (hidden during intro to avoid duplication) */}
        {stage !== 'intro' && (
          <aside className="lg:col-span-5 min-w-0 flex flex-col gap-4 lg:sticky lg:top-24">
          <figure className="rounded-xl overflow-hidden border border-[#161616]/12 bg-white">
            <img
              src={getCaseStoryVisual(activeCase.id).src}
              alt="Suasana ruang sidang Pengadilan Rakyat"
              width={1200}
              height={675}
              decoding="async"
              className="w-full aspect-[16/9] object-cover block"
            />
            <figcaption className="p-5 space-y-3 bg-white border-t border-[#161616]/10">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B91C1C] font-medium tabular-nums">
                  {activeCase.docketNumber}
                </p>
                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#161616] leading-snug text-balance">
                  {activeCase.title}
                </h1>
                <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                  {activeCase.coreConflict}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#161616]/10 text-[11px]">
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#B91C1C] font-semibold block">
                    Pemohon
                  </span>
                  <p className="text-[#161616] leading-snug text-pretty">
                    {activeCase.parties.applicant}
                  </p>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#57534E] font-semibold block">
                    Termohon
                  </span>
                  <p className="text-[#161616] leading-snug text-pretty">
                    {activeCase.parties.respondent}
                  </p>
                </div>
              </div>
            </figcaption>
          </figure>
          </aside>
        )}

        {/* Right: Active Decision Step */}
        <div
          className={`${stage === 'intro' ? 'lg:col-span-12 max-w-3xl mx-auto w-full' : 'lg:col-span-7'} min-w-0`}
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            {stage === 'intro' && (() => {
              const storyVisual = getCaseStoryVisual(activeCase.id);
              return (
                <motion.div
                  key="stage-intro"
                  initial={stepInitial}
                  animate={{ opacity: 1, y: 0 }}
                  exit={stepExit}
                  transition={stepTransition}
                  className="space-y-6"
                >
                  <figure className="rounded-xl overflow-hidden border border-[#161616]/12 bg-white">
                    <img
                      src={storyVisual.src}
                      alt={storyVisual.alt}
                      width={1344}
                      height={756}
                      className="w-full aspect-[16/9] object-cover block"
                    />
                    <figcaption className="px-5 py-3 text-xs text-[#57534E] bg-[#F9F8F5] border-t border-[#161616]/10">
                      {storyVisual.caption}
                    </figcaption>
                  </figure>

                  <div className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-7 space-y-4">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
                      Pengantar Cerita Perkara
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#161616] leading-snug">
                      {activeCase.title}
                    </h2>
                    <p className="text-sm text-[#161616]/90 leading-relaxed">
                      {activeCase.background}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#161616]/10 text-xs">
                      <div className="p-3.5 rounded-lg bg-[#F9F8F5] border border-[#161616]/8 space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#B91C1C]">
                          Pihak Pemohon
                        </span>
                        <p className="text-[#161616] leading-relaxed">
                          {activeCase.parties.applicant}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-[#F9F8F5] border border-[#161616]/8 space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#8F6B24]">
                          Pihak Termohon
                        </span>
                        <p className="text-[#161616] leading-relaxed">
                          {activeCase.parties.respondent}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#161616]/10 space-y-2">
                      <p className="text-xs font-semibold text-[#161616]">
                        Alur sidang yang akan kamu jalani:
                      </p>
                      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#57534E] list-decimal pl-4">
                        <li>Pilih satu bukti kunci yang paling menentukan.</li>
                        <li>Ajukan pertanyaan terbaik kepada para saksi.</li>
                        <li>Pilih pasal UUD 1945 sebagai dasar hukum utama.</li>
                        <li>Tetapkan putusan akhirmu dan baca evaluasi hakim.</li>
                      </ol>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => goToStage('evidence')}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs uppercase tracking-[0.14em] font-medium transition-colors ${FOCUS_RING}`}
                      >
                        <span>Mulai Sidang (Periksa Bukti)</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {stage === 'evidence' && (
              <motion.div
                key="stage-evidence"
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="space-y-5"
              >
                <div className="border-b border-[#161616]/12 pb-3 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
                    Babak 01 · Tetapkan 1 Bukti Kunci
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    Pilih satu alat bukti yang menurutmu paling menentukan inti perkara sebelum memanggil saksi.
                  </p>
                </div>

                <div className="space-y-3" role="radiogroup" aria-label="Pilih satu bukti kunci">
                  {activeCase.evidences.map((ev) => {
                    const picked = selectedEvidenceId === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        role="radio"
                        aria-checked={picked}
                        onClick={() => setSelectedEvidenceId(ev.id)}
                        className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-[border-color,background-color] space-y-3 ${FOCUS_RING} ${
                          picked
                            ? 'border-[#B91C1C] bg-white border-l-4 border-l-[#B91C1C]'
                            : 'border-[#161616]/12 bg-white hover:border-[#161616]/35 hover:bg-[#F2EFE9]/35'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                              <span className="font-medium text-[#B91C1C] tabular-nums">
                                {ev.code}
                              </span>
                              <span className="text-[#57534E]">· {ev.supportsSide}</span>
                            </div>
                            <p className="text-sm font-medium text-[#161616] text-pretty">
                              {ev.title}
                            </p>
                            <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                              {ev.summary}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-[0.14em] border shrink-0 mt-0.5 font-medium transition-colors ${
                              picked
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'text-[#57534E] border-[#161616]/15 bg-[#F9F8F5]'
                            }`}
                          >
                            {picked ? 'Bukti Kunci' : 'Pilih'}
                          </span>
                        </div>

                        {picked && (
                          <div className="rounded-lg bg-[#F2EFE9]/80 border border-[#161616]/10 px-3.5 py-2.5 space-y-0.5">
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8F6B24] font-semibold block">
                              Temuan Ruang Sidang
                            </span>
                            <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                              {ev.reliabilityNote}
                            </p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#57534E]">
                    {selectedEvidence
                      ? `${selectedEvidence.code} ditetapkan sebagai bukti kunci.`
                      : 'Pilih 1 bukti kunci untuk membuka mimbar saksi.'}
                  </span>
                  <button
                    type="button"
                    disabled={!selectedEvidence}
                    onClick={() => goToStage('witness')}
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] disabled:opacity-40 disabled:hover:bg-[#161616] disabled:cursor-not-allowed transition-colors shrink-0 ${FOCUS_RING}`}
                  >
                    <span>Panggil Saksi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {stage === 'witness' && currentWitness && (
              <motion.div
                key={`stage-witness-${currentWitness.id}`}
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161616]/10 pb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold tabular-nums">
                    Babak 02 · Uji Saksi ({witnessIdx + 1}/{activeCase.witnesses.length})
                  </span>
                  <span className="text-xs text-[#57534E]">{currentWitness.side}</span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div
                    className="w-10 h-10 rounded-lg bg-[#F2EFE9] border border-[#161616]/12 text-[#161616] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#161616] leading-snug">
                      {currentWitness.name}
                    </h2>
                    <p className="text-xs text-[#57534E]">{currentWitness.role}</p>
                  </div>
                </div>

                <blockquote className="font-serif italic text-xl leading-[1.45] text-[#161616] border-l-2 border-[#B91C1C] pl-4 py-1 text-pretty">
                  “{currentWitness.statement}”
                </blockquote>

                {!currentWitnessAnswer ? (
                  <div className="space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6B24] font-semibold">
                      Pilih Arah Pertanyaan Hakim untuk Saksi Ini
                    </p>
                    <div className="space-y-2.5">
                      {currentWitnessOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setWitnessAnswers((prev) => ({
                              ...prev,
                              [currentWitness.id]: opt,
                            }))
                          }
                          className={`w-full p-4 rounded-xl border border-[#161616]/15 bg-[#F9F8F5] hover:border-[#B91C1C] hover:bg-white transition-colors text-left flex items-start justify-between gap-4 ${FOCUS_RING}`}
                        >
                          <p className="text-sm font-medium text-[#161616] leading-snug text-pretty">
                            “{opt.question}”
                          </p>
                          <MessageSquare
                            className="w-4 h-4 text-[#8F6B24] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={stepTransition}
                    aria-live="polite"
                    className="space-y-3"
                  >
                    <div className="text-xs text-[#57534E] italic">
                      Hakim: “{currentWitnessAnswer.question}”
                    </div>
                    <div className="rounded-lg bg-[#F2EFE9] p-4 border border-[#161616]/10 space-y-1.5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#166534] font-semibold">
                        Jawaban di Bawah Sumpah
                      </p>
                      <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                        “{currentWitnessAnswer.answer}”
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-3.5 border-y border-r border-[#161616]/10 border-l-2 border-l-[#8F6B24] space-y-0.5">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F6B24] font-semibold">
                        Catatan Sidang
                      </p>
                      <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                        {renderEditorialText(currentWitnessAnswer.insight)}
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#161616]/10">
                  {witnessIdx > 0 ? (
                    <button
                      type="button"
                      onClick={() => setWitnessIdx((i) => i - 1)}
                      className={`text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] font-medium rounded-sm transition-colors ${FOCUS_RING}`}
                    >
                      ← Saksi Sebelumnya
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToStage('evidence')}
                      className={`text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] font-medium rounded-sm transition-colors ${FOCUS_RING}`}
                    >
                      ← Ubah Bukti
                    </button>
                  )}

                  {witnessIdx < activeCase.witnesses.length - 1 ? (
                    <button
                      type="button"
                      disabled={!currentWitnessAnswer}
                      onClick={() => setWitnessIdx((i) => i + 1)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] disabled:opacity-40 disabled:hover:bg-[#161616] disabled:cursor-not-allowed transition-colors ${FOCUS_RING}`}
                    >
                      <span>Saksi Berikutnya</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!currentWitnessAnswer}
                      onClick={() => goToStage('weigh')}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] disabled:opacity-40 disabled:hover:bg-[#161616] disabled:cursor-not-allowed transition-colors ${FOCUS_RING}`}
                    >
                      <span>Tetapkan Dasar Konstitusi</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {stage === 'weigh' && (
              <motion.div
                key="stage-weigh"
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="space-y-5"
              >
                <div className="bg-white rounded-xl border border-[#161616]/12 p-5 sm:p-6 flex flex-col items-center gap-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold text-center">
                    Babak 03 · Neraca Temuan & Pasal UUD 1945
                  </p>
                  <JudicialScaleVisual leaning={computedTilt} reducedMotion={reducedMotion} />
                  <p className="text-xs text-[#57534E] text-center max-w-md text-pretty">
                    Neraca bergerak otomatis mengikuti bukti kunci ({selectedEvidence?.code}) dan hasil pemeriksaan saksinya. Kini tetapkan <strong className="text-[#161616] font-medium">1 pasal utama</strong> sebagai perisai putusanmu.
                  </p>
                </div>

                <div
                  className="divide-y divide-[#161616]/10 rounded-xl border border-[#161616]/12 bg-white overflow-hidden"
                  role="radiogroup"
                  aria-label="Pilih satu pasal pijakan konstitusi"
                >
                  {activeCase.legalRefs.map((ref) => {
                    const active = selectedLegalId === ref.id;
                    return (
                      <button
                        key={ref.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedLegalId(ref.id)}
                        className={`w-full text-left p-4 sm:p-5 transition-colors space-y-2 border-l-2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B91C1C] ${
                          active
                            ? 'border-l-[#B91C1C] bg-[#F2EFE9]/70'
                            : 'border-l-transparent hover:bg-[#F2EFE9]/35'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <p className="text-xs font-semibold text-[#161616]">
                              {ref.article}
                            </p>
                            <p className="text-xs text-[#57534E] font-serif italic leading-relaxed text-pretty">
                              “{ref.excerpt}”
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-[0.14em] border shrink-0 mt-0.5 font-medium transition-colors ${
                              active
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'text-[#57534E] border-[#161616]/15 bg-[#F9F8F5]'
                            }`}
                          >
                            {active ? 'Dipakai' : 'Pilih'}
                          </span>
                        </div>
                        {active && (
                          <p className="text-xs text-[#161616] pt-1 border-t border-[#161616]/10 leading-relaxed text-pretty">
                            <strong className="text-[#8F6B24] font-medium">Penerapan:</strong>{' '}
                            {ref.relevance}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => goToStage('witness')}
                    className={`text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] font-medium rounded-sm transition-colors ${FOCUS_RING}`}
                  >
                    ← Kembali ke Saksi
                  </button>
                  <button
                    type="button"
                    disabled={!selectedLegal}
                    onClick={() => goToStage('verdict')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] disabled:opacity-40 disabled:hover:bg-[#161616] disabled:cursor-not-allowed transition-colors ${FOCUS_RING}`}
                  >
                    <span>Masuk Ruang Vonis</span>
                    <Scale className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {stage === 'verdict' && (
              <motion.div
                key="stage-verdict"
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="space-y-5"
              >
                <div className="border-b border-[#161616]/12 pb-3 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
                    Babak 04 · Ketuk Palu Majelis
                  </p>
                  <p className="text-xs text-[#57534E]">
                    Berlandaskan <strong className="text-[#161616] font-medium">{selectedEvidence?.code}</strong> dan{' '}
                    <strong className="text-[#161616] font-medium">{selectedLegal?.article}</strong>, putuskan amar yang paling adil.
                  </p>
                </div>

                <div className="space-y-2.5" role="radiogroup" aria-label="Pilih amar putusan akhir">
                  {activeCase.verdictOptions.map((opt) => {
                    const selected = chosenVerdict?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setChosenVerdict(opt)}
                        className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-[border-color,background-color] ${FOCUS_RING} ${
                          selected
                            ? 'border-[#B91C1C] bg-white border-l-4 border-l-[#B91C1C]'
                            : 'border-[#161616]/12 bg-white hover:border-[#161616]/35 hover:bg-[#F2EFE9]/40'
                        }`}
                      >
                        <p className="text-sm font-medium text-[#161616] text-pretty">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#57534E] mt-1 leading-relaxed text-pretty">
                          {opt.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-1">
                  <label
                    htmlFor="court-reasoning"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-medium"
                  >
                    Catatan Nurani Hakim (Opsional)
                  </label>
                  <textarea
                    id="court-reasoning"
                    rows={2}
                    autoComplete="off"
                    value={writtenReasoning}
                    onChange={(e) => setWrittenReasoning(e.target.value)}
                    placeholder="Tulis pesan pertimbangan pribadi jika ingin dicatat di lembar putusan…"
                    className={`w-full rounded-lg bg-white border border-[#161616]/18 focus:border-[#B91C1C] p-3 text-sm text-[#161616] placeholder:text-[#57534E]/70 ${FOCUS_RING}`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => goToStage('weigh')}
                    className={`text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] font-medium rounded-sm transition-colors ${FOCUS_RING}`}
                  >
                    ← Ubah Pijakan Konstitusi
                  </button>
                  <button
                    type="button"
                    disabled={!chosenVerdict}
                    onClick={finalizeVerdict}
                    className={`inline-flex items-center gap-2.5 px-6 py-2.5 rounded-lg bg-[#B91C1C] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#991B1B] disabled:opacity-40 disabled:hover:bg-[#B91C1C] disabled:cursor-not-allowed transition-colors ${FOCUS_RING}`}
                  >
                    <Gavel className="w-4 h-4" aria-hidden="true" />
                    <span>Ketuk Palu & Sahkan</span>
                  </button>
                </div>
              </motion.div>
            )}

            {stage === 'decree' && lastResult && (
              <motion.div
                key="stage-decree"
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                transition={stepTransition}
              >
                <CourtDecreePanel
                  activeCase={activeCase}
                  result={lastResult}
                  reducedMotion={reducedMotion}
                  onRetry={() => loadCase(activeCase)}
                  onNextCase={() => loadCase(nextCase)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom hairline status bar */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] pt-3.5 border-t border-[#161616]/12">
        <span className="tabular-nums">
          Vonis terbit: {latestVerdictByCase.size} / {COURT_CASES.length} perkara
        </span>
        <span className="text-left sm:text-right text-pretty">{activeCase.isFictionalNote}</span>
      </div>

      {/* Case Picker Drawer */}
      <ReadingDrawer
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        eyebrow="Pengadilan Rakyat"
        title="Daftar Perkara Konstitusi"
        subtitle="Simulasi peradilan etis empat babak: uji bukti, uji saksi, pilih pasal UUD 1945, dan ketuk palu."
      >
        <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12">
          {COURT_CASES.map((item) => {
            const saved = latestVerdictByCase.get(item.id);
            const active = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => loadCase(item)}
                className={`w-full text-left py-4 px-3 transition-colors flex items-start justify-between gap-4 border-l-2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B91C1C] ${
                  active
                    ? 'border-l-[#B91C1C] bg-[#F2EFE9]/70'
                    : 'border-l-transparent hover:bg-[#F2EFE9]/40'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#B91C1C] font-medium tabular-nums">
                    {item.docketNumber}
                  </span>
                  <p className="font-serif font-medium text-lg text-[#161616] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                    {item.subtitle}
                  </p>
                </div>
                {saved && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#166534] font-semibold shrink-0 mt-1 tabular-nums">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{saved.evaluationScore}/100</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </ReadingDrawer>

      {/* Case Dossier & Mentor Drawer */}
      <ReadingDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        eyebrow={activeCase.docketNumber}
        title={activeCase.title}
        subtitle={activeCase.subtitle}
      >
        <div className="space-y-8">
          <section className="space-y-2">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
              Duduk Perkara
            </h3>
            <p className="text-sm text-[#161616] leading-relaxed text-pretty">
              {renderEditorialText(activeCase.background)}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
              Kronologi Kejadian
            </h3>
            <div className="space-y-3.5 border-l border-[#B91C1C]/40 pl-4">
              {activeCase.timeline.map((t) => (
                <div key={t.date + t.title}>
                  <p className="text-xs font-medium text-[#161616] tabular-nums">
                    {t.date}, {t.title}
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed mt-0.5 text-pretty">
                    {t.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <SocraticMentorDrawer
            contextType="court"
            contextId={activeCase.id}
            contextSummary={`${activeCase.title}: ${activeCase.coreConflict}`}
            suggestedPrompts={[
              'Apa batas kewenangan mayoritas menurut UUD 1945 di perkara ini?',
              'Bagaimana hakim menyeimbangkan kepastian hukum dan keadilan sosial?',
            ]}
          />
        </div>
      </ReadingDrawer>
    </section>
  );
}
