import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { DILEMMA_SCENARIOS } from '../data/dilemmaScenarios';
import { usePlatform } from '../context/PlatformContext';
import { DilemmaChoice, DilemmaScenario, SilaProfile } from '../types/platform';
import { renderEditorialText } from '../utils/formatText';
import { SocraticMentorDrawer } from './SocraticMentorDrawer';
import { ReadingDrawer } from './ui/ReadingDrawer';

const EMPTY_DELTAS: SilaProfile = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 };

function addSila(a: SilaProfile, b: SilaProfile): SilaProfile {
  return {
    s1: a.s1 + b.s1,
    s2: a.s2 + b.s2,
    s3: a.s3 + b.s3,
    s4: a.s4 + b.s4,
    s5: a.s5 + b.s5,
  };
}

function computeTilt(profile: SilaProfile): number {
  const compassion = Math.max(0, profile.s2) + Math.max(0, profile.s3);
  const order = Math.max(0, profile.s4) + Math.max(0, profile.s5);
  const raw = (order - compassion) * 2.4;
  return Math.max(-18, Math.min(18, raw));
}

function computeEthicalMaturityScore(profile: SilaProfile): number {
  const net = profile.s1 + profile.s2 + profile.s3 + profile.s4 + profile.s5;
  return Math.max(48, Math.min(98, 72 + Math.round(net * 1.5)));
}

function describeScalePosture(profile: SilaProfile, tiltDeg: number): string {
  const net = profile.s1 + profile.s2 + profile.s3 + profile.s4 + profile.s5;
  if (net <= -3) return 'Kompromi mengikis nilai dasar';
  if (tiltDeg <= -4) return 'Condong ke Empati & Persatuan';
  if (tiltDeg >= 4) return 'Condong ke Aturan & Keadilan Publik';
  return 'Seimbang antara Nurani & Aturan';
}

function MoralScaleSvg({
  tiltDeg,
  previewDelta,
  reducedMotion,
}: {
  tiltDeg: number;
  previewDelta: SilaProfile | null;
  reducedMotion: boolean;
}) {
  const effectiveTilt = useMemo(() => {
    if (!previewDelta) return tiltDeg;
    const previewOffset =
      (previewDelta.s4 + previewDelta.s5 - (previewDelta.s2 + previewDelta.s3)) * 1.4;
    return Math.max(-22, Math.min(22, tiltDeg + previewOffset));
  }, [tiltDeg, previewDelta]);

  return (
    <div className="flex flex-col items-center gap-1.5 select-none w-full pt-1" aria-hidden="true">
      <div className="flex items-center justify-between w-56 text-[10px] uppercase tracking-[0.2em] text-[#57534E] font-medium">
        <span>Nurani</span>
        <span className="text-[#B91C1C]">Neraca</span>
        <span>Aturan</span>
      </div>
      <svg viewBox="0 0 240 104" className="w-56 h-[98px]" fill="none">
        <path
          d="M120 42 L120 84 M96 84 L144 84"
          stroke="#161616"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <polygon points="120,40 114,48 126,48" fill="#B91C1C" />

        <motion.g
          initial={false}
          animate={{ rotate: effectiveTilt }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 170, damping: 20 }
          }
          style={{ transformOrigin: '120px 42px' }}
        >
          <line
            x1="34"
            y1="42"
            x2="206"
            y2="42"
            stroke="#161616"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="38" y1="42" x2="28" y2="64" stroke="#57534E" strokeWidth="1" />
          <line x1="38" y1="42" x2="48" y2="64" stroke="#57534E" strokeWidth="1" />
          <path d="M24 64 Q38 73 52 64 Z" fill="#FFFFFF" stroke="#161616" strokeWidth="1.15" />
          <line x1="202" y1="42" x2="192" y2="64" stroke="#57534E" strokeWidth="1" />
          <line x1="202" y1="42" x2="212" y2="64" stroke="#57534E" strokeWidth="1" />
          <path d="M188 64 Q202 73 216 64 Z" fill="#FFFFFF" stroke="#161616" strokeWidth="1.15" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Editorial Moral Dilemma Simulator featuring illustrated scene framing,
 * live ethical balance scale, crisp dialogue beats, and minimalist tactile choices.
 */
const DILEMMA_CASE_VISUALS: Record<string, { src: string; alt: string; label: string }> = {
  'case-001-loyalty': {
    src: '/images/dilemma-01-loyalty.webp',
    alt: 'Dua mahasiswa berdiskusi dengan timbangan dan buku laporan dana di meja kayu',
    label: 'Kasus 01 · Kesetiaan vs. Dana Publik',
  },
  'case-002-tyranny': {
    src: '/images/dilemma-02-tyranny.webp',
    alt: 'Aula rapat suara mayoritas berhadapan dengan panggung budaya minoritas',
    label: 'Kasus 02 · Suara Mayoritas vs. Hak Minoritas',
  },
  'case-003-development': {
    src: '/images/dilemma-03-development.webp',
    alt: 'Perahu nelayan tradisional berhadapan dengan derek pelabuhan modern',
    label: 'Kasus 03 · Pembangunan vs. Warga Pesisir',
  },
  'case-004-expression': {
    src: '/images/dilemma-04-expression.webp',
    alt: 'Mikrofon dengan gelombang suara antara daun damai dan pecahan kata tajam',
    label: 'Kasus 04 · Kebebasan Bicara & Adab',
  },
  'case-005-compassion': {
    src: '/images/dilemma-05-compassion.webp',
    alt: 'Palu hakim dan buku aturan bersebelahan dengan tangan yang terulur lembut',
    label: 'Kasus 05 · Aturan Tegas vs. Belas Kasihan',
  },
  'case-006-bystander': {
    src: '/images/dilemma-06-bystander.webp',
    alt: 'Koridor kampus dengan satu mahasiswa melangkah menolong di tengah kerumunan diam',
    label: 'Kasus 06 · Keberanian Melawan Diam',
  },
  'case-007-ai-bias': {
    src: '/images/dilemma-07-ai-bias.webp',
    alt: 'Timbangan miring antara data manusia dan kisi algoritma kaku',
    label: 'Kasus 07 · Bias Algoritma Digital',
  },
  'case-008-family-nepotism': {
    src: '/images/dilemma-08-family-nepotism.webp',
    alt: 'Meja makan keluarga dengan amplop resmi bersegel merah di antara cangkir teh',
    label: 'Kasus 08 · Ikatan Keluarga vs. Integritas',
  },
};

function getDilemmaVisual(scenarioId: string): { src: string; alt: string; label: string } {
  return (
    DILEMMA_CASE_VISUALS[scenarioId] ?? {
      src: '/images/dilemma-01-loyalty.webp',
      alt: 'Ilustrasi editorial dilema etis Pancasila',
      label: 'Simulasi Dilema Moral',
    }
  );
}

export function DilemmaSimulatorView() {
  const { selectedItemId, dilemmaRuns, recordDilemmaRun, reducedMotion } = usePlatform();

  const initialScenario = useMemo(() => {
    if (selectedItemId) {
      const found = DILEMMA_SCENARIOS.find((s) => s.id === selectedItemId);
      if (found) return found;
    }
    return DILEMMA_SCENARIOS[0];
  }, [selectedItemId]);

  const [scenario, setScenario] = useState<DilemmaScenario>(initialScenario);
  const [currentNodeId, setCurrentNodeId] = useState<string>(initialScenario.startNodeId);
  const [history, setHistory] = useState<
    Array<{ nodeId: string; choiceId: string; choiceLabel: string }>
  >([]);
  const [accumulatedDeltas, setAccumulatedDeltas] = useState<SilaProfile>(EMPTY_DELTAS);
  const [pendingBeat, setPendingBeat] = useState<DilemmaChoice | null>(null);
  const [hoveredChoice, setHoveredChoice] = useState<DilemmaChoice | null>(null);
  const [savedEndingKey, setSavedEndingKey] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);

  useEffect(() => {
    if (selectedItemId) {
      const match = DILEMMA_SCENARIOS.find((s) => s.id === selectedItemId);
      if (match && match.id !== scenario.id) {
        selectScenario(match);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedItemId]);

  const currentNode = scenario.nodes[currentNodeId] ?? scenario.nodes[scenario.startNodeId];
  const scenarioIndex = DILEMMA_SCENARIOS.findIndex((s) => s.id === scenario.id);

  function selectScenario(next: DilemmaScenario) {
    setScenario(next);
    setCurrentNodeId(next.startNodeId);
    setHistory([]);
    setAccumulatedDeltas(EMPTY_DELTAS);
    setPendingBeat(null);
    setHoveredChoice(null);
    setSavedEndingKey(null);
    setPickerOpen(false);
    setDossierOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function restartScenario() {
    selectScenario(scenario);
  }

  function handleChoose(choice: DilemmaChoice) {
    setHoveredChoice(null);
    setHistory((prev) => [
      ...prev,
      {
        nodeId: currentNode.id,
        choiceId: choice.id,
        choiceLabel: choice.label,
      },
    ]);
    setAccumulatedDeltas((prev) => addSila(prev, choice.silaDelta));
    setPendingBeat(choice);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function advanceFromBeat() {
    if (!pendingBeat) return;
    const nextId = pendingBeat.nextNodeId;
    setPendingBeat(null);
    setCurrentNodeId(nextId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  useEffect(() => {
    const ending = currentNode?.ending;
    if (!ending || pendingBeat) return;
    const key = `${scenario.id}:${ending.id}:${history.length}`;
    if (savedEndingKey === key) return;

    setSavedEndingKey(key);
    const reasoningScore = computeEthicalMaturityScore(accumulatedDeltas);

    void recordDilemmaRun({
      scenarioId: scenario.id,
      endingId: ending.id,
      endingTitle: ending.title,
      path: history,
      silaImpacts: accumulatedDeltas,
      reasoningScore,
    });
  }, [
    currentNode,
    pendingBeat,
    scenario.id,
    history,
    accumulatedDeltas,
    savedEndingKey,
    recordDilemmaRun,
  ]);

  const completedIds = useMemo(
    () => new Set(dilemmaRuns.map((r) => r.scenarioId)),
    [dilemmaRuns]
  );

  const tiltDeg = computeTilt(accumulatedDeltas);
  const effectiveDeltas = hoveredChoice
    ? addSila(accumulatedDeltas, hoveredChoice.silaDelta)
    : accumulatedDeltas;
  const scaleStatus = describeScalePosture(
    effectiveDeltas,
    computeTilt(effectiveDeltas)
  );
  const outcomeScore = computeEthicalMaturityScore(accumulatedDeltas);
  const nextScenario =
    DILEMMA_SCENARIOS[(scenarioIndex + 1) % DILEMMA_SCENARIOS.length];

  const stepTransition = reducedMotion ? { duration: 0 } : { duration: 0.22 };
  const stepInitial = reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 };
  const stepExit = reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 };

  return (
    <section
      aria-label="Simulasi Dilema Moral"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-20 pb-10 px-4 sm:px-6 flex flex-col justify-between"
    >
      {/* Top hairline bar */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-[#161616]/12 pb-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="shrink-0 text-[11px] uppercase tracking-[0.16em] font-medium text-[#161616] px-3 py-1.5 rounded-lg border border-[#161616]/15 bg-white hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            Kasus {String(scenarioIndex + 1).padStart(2, '0')} /{' '}
            {String(DILEMMA_SCENARIOS.length).padStart(2, '0')} · Ganti
          </button>
          <span className="text-xs text-[#57534E] hidden sm:inline truncate min-w-0">
            {scenario.domain} · {scenario.title}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setDossierOpen(true)}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-[#57534E] hover:text-[#B91C1C] font-medium px-2 py-1 rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dossier & Mentor</span>
          </button>
          <button
            type="button"
            onClick={restartScenario}
            aria-label="Ulangi skenario ini"
            className="text-[#57534E] hover:text-[#161616] transition-colors p-1.5 rounded-md hover:bg-[#F2EFE9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Editorial Stage */}
      <div className="max-w-5xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 min-w-0 flex flex-col items-center gap-5">
          <figure className="w-full rounded-xl overflow-hidden border border-[#161616]/12 bg-white">
            {(() => {
              const vis = getDilemmaVisual(scenario.id);
              const previewTilt = hoveredChoice ? computeTilt(hoveredChoice.silaDelta) : 0;
              const nodeShift = hoveredChoice
                ? previewTilt > 0
                  ? 'scale-[1.04] object-right'
                  : previewTilt < 0
                  ? 'scale-[1.04] object-left'
                  : 'scale-[1.02] object-center'
                : 'scale-100 object-center';
              return (
                <>
                  <div className="relative overflow-hidden bg-[#F9F8F5]">
                    <img
                      key={vis.src}
                      src={vis.src}
                      alt={vis.alt}
                      width={1344}
                      height={756}
                      decoding="async"
                      className={`w-full aspect-[16/9] object-cover block transition-all duration-500 ease-out ${nodeShift}`}
                    />

                  </div>
                </>
              );
            })()}
            {currentNode.speaker && !currentNode.ending && (
              <figcaption className="px-4 py-3 bg-white border-t border-[#161616]/10 flex items-baseline justify-between gap-3 text-xs">
                <strong className="font-semibold text-[#161616] truncate">
                  {currentNode.speaker}
                </strong>
                <span className="text-[#57534E] shrink-0 text-right">
                  {currentNode.speakerRole}
                </span>
              </figcaption>
            )}
          </figure>

          <div className="w-full flex flex-col items-center gap-1">
            <MoralScaleSvg
              tiltDeg={tiltDeg}
              previewDelta={hoveredChoice ? hoveredChoice.silaDelta : null}
              reducedMotion={reducedMotion}
            />
            <p className="text-[11px] text-[#57534E] text-center">{scaleStatus}</p>
          </div>
        </div>

        {/* Right Interactive Column */}
        <div className="lg:col-span-7 min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            {pendingBeat ? (
              <motion.div
                key={`beat-${pendingBeat.id}`}
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-9 space-y-6"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-medium">
                  Reaksi Seketika
                </p>

                <blockquote className="font-serif italic text-2xl sm:text-[28px] leading-[1.35] text-[#161616] text-pretty">
                  {renderEditorialText(pendingBeat.immediateReaction)}
                </blockquote>

                <p className="text-sm text-[#57534E] leading-relaxed border-t border-[#161616]/10 pt-4 text-pretty">
                  {pendingBeat.tradeOffNote}
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={advanceFromBeat}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#B91C1C] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#991B1B] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <span>Hadapi Babak Berikutnya</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ) : currentNode.ending ? (
              <motion.div
                key={`ending-${currentNode.ending.id}`}
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-9 space-y-6"
              >
                <div className="space-y-2.5 border-b border-[#161616]/12 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#B91C1C]">
                      {currentNode.ending.verdictTag}
                    </span>
                    <span className="text-xs font-medium text-[#57534E] tabular-nums">
                      Kematangan Etis:{' '}
                      <strong className="text-[#161616]">{outcomeScore}</strong>/100
                    </span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-[#161616] text-balance">
                    {currentNode.ending.title}
                  </h1>
                  <p className="text-sm text-[#57534E] leading-relaxed text-pretty">
                    {renderEditorialText(currentNode.ending.immediateConsequence)}
                  </p>
                </div>

                <div className="border-l-2 border-[#8F6B24] pl-4 space-y-1">
                  <p className="text-xs font-semibold text-[#8F6B24]">
                    Dampak Jangka Panjang
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#161616] leading-relaxed text-pretty">
                    {renderEditorialText(currentNode.ending.delayedConsequence)}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#161616]/12">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#166534]">
                      Berhasil Dijaga
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#161616] leading-relaxed">
                      {currentNode.ending.protectedValues.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#166534] font-semibold" aria-hidden="true">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2 sm:border-l sm:border-[#161616]/12 sm:pl-6">
                    <p className="text-xs font-semibold text-[#B91C1C]">
                      Harga yang Dibayar
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#57534E] leading-relaxed">
                      {currentNode.ending.sacrificedValues.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#B91C1C] font-semibold" aria-hidden="true">
                            −
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {currentNode.ending.pancasilaConnection.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[#57534E]">
                      Cermin Sila Pancasila &amp; Ketegangan Tersisa
                    </p>
                    <dl className="divide-y divide-[#161616]/10 border-t border-[#161616]/10">
                      {currentNode.ending.pancasilaConnection.map((conn) => (
                        <div key={conn.sila} className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs">
                          <dt className="sm:col-span-4 font-semibold text-[#161616]">
                            {conn.sila}
                          </dt>
                          <dd className="sm:col-span-8 text-[#57534E] leading-relaxed text-pretty">
                            {renderEditorialText(conn.explanation)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-[#57534E] leading-relaxed pt-1 text-pretty">
                      <strong className="text-[#161616] font-medium">Ketegangan tersisa:</strong>{' '}
                      {renderEditorialText(currentNode.ending.unresolvedTension)}
                    </p>
                  </div>
                )}

                {history.length > 0 && (
                  <div className="text-xs text-[#57534E] border-t border-[#161616]/10 pt-4 space-y-1.5">
                    <p className="font-semibold text-[#161616]">
                      Jejak Keputusan ({history.length} babak)
                    </p>
                    <ol className="space-y-1 list-decimal pl-4">
                      {history.map((h) => (
                        <li key={h.nodeId + h.choiceId} className="text-pretty">
                          {h.choiceLabel}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <blockquote className="font-serif italic text-base text-[#161616] leading-relaxed border-l-2 border-[#B91C1C] pl-4 py-0.5 text-pretty">
                  “{currentNode.ending.reflectionQuestion}”
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#161616]/12">
                  <button
                    type="button"
                    onClick={restartScenario}
                    className="text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] underline underline-offset-4 font-medium rounded-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    Ulangi Pilihan
                  </button>

                  <button
                    type="button"
                    onClick={() => selectScenario(nextScenario)}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <span>Lanjut Kasus Berikutnya</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`node-${scenario.id}-${currentNode.id}`}
                initial={stepInitial}
                animate={{ opacity: 1, y: 0 }}
                exit={stepExit}
                transition={stepTransition}
                className="space-y-5"
              >
                <div className="border-b border-[#161616]/12 pb-5 space-y-3">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-medium">
                    {currentNode.stageLabel}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl leading-[1.4] font-medium text-[#161616] text-pretty">
                    {renderEditorialText(currentNode.narrative)}
                  </h2>
                  {currentNode.tensionContext && (
                    <p className="text-xs sm:text-[13px] text-[#57534E] border-l-2 border-[#8F6B24] pl-3.5 leading-relaxed text-pretty">
                      {renderEditorialText(currentNode.tensionContext)}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5" role="group" aria-label="Pilihan keputusan">
                  {currentNode.choices?.map((choice, idx) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleChoose(choice)}
                      onMouseEnter={() => setHoveredChoice(choice)}
                      onMouseLeave={() => setHoveredChoice(null)}
                      onFocus={() => setHoveredChoice(choice)}
                      onBlur={() => setHoveredChoice(null)}
                      className="w-full text-left p-4 rounded-xl border border-[#161616]/12 bg-white hover:border-[#B91C1C] hover:bg-[#F2EFE9]/50 transition-[border-color,background-color] group flex items-start justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[11px] font-medium tracking-[0.12em] text-[#B91C1C] tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-medium text-[#161616] leading-snug text-pretty">
                            {choice.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] pl-7 leading-relaxed text-pretty">
                          {choice.stanceSummary}
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#57534E] group-hover:text-[#B91C1C] group-hover:translate-x-0.5 transition-[color,transform] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom hairline status bar */}
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] pt-3.5 border-t border-[#161616]/12">
        <span className="tabular-nums">
          Selesai: {completedIds.size} / {DILEMMA_SCENARIOS.length} kasus
        </span>
        <span className="text-left sm:text-right text-pretty">{scenario.sourceNote}</span>
      </div>

      {/* Scenario Picker Drawer */}
      <ReadingDrawer
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        eyebrow="Dilema Moral"
        title="Pilih Skenario Ujian"
        subtitle="Delapan situasi nyata kampus, keluarga, ruang digital, hingga kebijakan publik."
      >
        <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12">
          {DILEMMA_SCENARIOS.map((item) => {
            const done = completedIds.has(item.id);
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectScenario(item)}
                aria-current={active ? 'true' : undefined}
                className={`w-full text-left py-4 px-3 transition-colors flex items-start justify-between gap-4 border-l-2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B91C1C] ${
                  active
                    ? 'border-l-[#B91C1C] bg-[#F2EFE9]/70'
                    : 'border-l-transparent hover:bg-[#F2EFE9]/40'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                    <span className="text-[#B91C1C] font-medium tabular-nums">{item.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.domain}</span>
                  </div>
                  <p className="font-serif font-medium text-lg text-[#161616] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                    {item.tagline}
                  </p>
                </div>
                {done && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#166534] font-medium shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Selesai</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </ReadingDrawer>

      {/* Dossier Drawer */}
      <ReadingDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        eyebrow={scenario.code}
        title={scenario.title}
        subtitle={scenario.tagline}
      >
        <div className="space-y-8">
          <section className="space-y-2">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-medium">
              Konteks Situasi
            </h3>
            <p className="text-sm text-[#161616] leading-relaxed text-pretty">
              {renderEditorialText(scenario.context)}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-medium">
              Pihak Terlibat
            </h3>
            <div className="divide-y divide-[#161616]/10 border-y border-[#161616]/12">
              {scenario.stakeholders.map((person) => (
                <div key={person.name} className="py-3.5">
                  <p className="text-sm font-medium text-[#161616]">
                    {person.name}{' '}
                    <span className="font-normal text-[#57534E]">,  {person.role}</span>
                  </p>
                  <p className="text-xs text-[#57534E] mt-1 leading-relaxed text-pretty">
                    {person.motive}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {currentNode.ending && (
            <section className="space-y-2.5 border-t border-[#161616]/12 pt-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B91C1C] font-medium">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Analisis Filosofis</span>
              </div>
              <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                {renderEditorialText(currentNode.ending.philosophicalAnalysis)}
              </p>
            </section>
          )}

          <SocraticMentorDrawer
            contextType="dilemma"
            contextId={scenario.id}
            contextSummary={`${scenario.title}: ${scenario.tagline}`}
            suggestedPrompts={[
              'Nilai Pancasila mana yang saling bertabrakan di kasus ini?',
              'Bagaimana mengambil keputusan tanpa mengorbankan integritas?',
            ]}
          />
        </div>
      </ReadingDrawer>
    </section>
  );
}
