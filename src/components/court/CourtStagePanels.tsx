import { motion } from 'framer-motion';
import { ArrowRight, Gavel, RotateCcw } from 'lucide-react';
import { CourtCase } from '../../types/platform';
import { CourtEvaluationResult, VerdictAlignment } from '../../utils/courtScoring';
import { renderEditorialText } from '../../utils/formatText';

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

export function JudicialScaleVisual({
  leaning,
  reducedMotion,
}: {
  leaning: VerdictAlignment;
  reducedMotion: boolean;
}) {
  const angle = leaning === 'pemohon' ? -13 : leaning === 'termohon' ? 13 : 0;
  return (
    <div className="flex flex-col items-center gap-1 select-none" aria-hidden="true">
      <div className="flex justify-between w-52 text-[10px] uppercase tracking-[0.2em] text-[#57534E] font-medium">
        <span>Pemohon</span>
        <span>Termohon</span>
      </div>
      <svg viewBox="0 0 200 78" className="w-52 h-[78px]" fill="none">
        <path
          d="M100 28 L100 66 M80 66 L120 66"
          stroke="#161616"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="100" cy="28" r="2.75" fill="#B91C1C" />
        <motion.g
          initial={false}
          animate={{ rotate: angle }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 160, damping: 20 }
          }
          style={{ transformOrigin: '100px 28px' }}
        >
          <line x1="28" y1="28" x2="172" y2="28" stroke="#161616" strokeWidth="1.5" />
          <path d="M18 50 Q28 59 38 50 Z" fill="#FFFFFF" stroke="#161616" strokeWidth="1.15" />
          <line x1="28" y1="28" x2="20" y2="50" stroke="#57534E" strokeWidth="1" />
          <line x1="28" y1="28" x2="36" y2="50" stroke="#57534E" strokeWidth="1" />
          <path d="M162 50 Q172 59 182 50 Z" fill="#FFFFFF" stroke="#161616" strokeWidth="1.15" />
          <line x1="172" y1="28" x2="164" y2="50" stroke="#57534E" strokeWidth="1" />
          <line x1="172" y1="28" x2="180" y2="50" stroke="#57534E" strokeWidth="1" />
        </motion.g>
      </svg>
    </div>
  );
}

export function WaxSealStamp({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { scale: 1.2, opacity: 0, rotate: -10 }}
      animate={{ scale: 1, opacity: 1, rotate: -4 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 240, damping: 20 }
      }
      className="inline-flex flex-col items-center justify-center w-[82px] h-[82px] rounded-full border-2 border-[#B91C1C] bg-[#B91C1C] text-white select-none ring-1 ring-inset ring-white/35"
      aria-hidden="true"
    >
      <Gavel className="w-4 h-4 mb-0.5" aria-hidden="true" />
      <span className="text-[9px] font-medium uppercase tracking-[0.2em]">Putusan</span>
      <span className="text-[8px] uppercase tracking-[0.2em] text-white/85">Sah</span>
    </motion.div>
  );
}

export function CourtDecreePanel({
  activeCase,
  result,
  reducedMotion,
  onRetry,
  onNextCase,
}: {
  activeCase: CourtCase;
  result: CourtEvaluationResult;
  reducedMotion: boolean;
  onRetry: () => void;
  onNextCase: () => void;
}) {
  const gradeTone =
    result.score >= 90
      ? 'text-[#166534] bg-[#166534]/10 border-[#166534]/25'
      : result.score >= 75
        ? 'text-[#8F6B24] bg-[#8F6B24]/10 border-[#8F6B24]/25'
        : 'text-[#B91C1C] bg-[#B91C1C]/10 border-[#B91C1C]/25';

  return (
    <div className="bg-white rounded-xl border border-[#161616]/12 p-6 sm:p-9 space-y-6">
      {/* Header Seal + Verdict + Total Score */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-[#161616]/12 pb-6 text-center sm:text-left">
        <div className="shrink-0">
          <WaxSealStamp reducedMotion={reducedMotion} />
        </div>
        <div className="flex-1 space-y-2 min-w-0">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <span
              className={`px-2.5 py-0.5 rounded-md border text-[10px] uppercase tracking-[0.14em] font-semibold ${gradeTone}`}
            >
              {result.grade}
            </span>
            <span className="text-xs font-medium text-[#57534E] tabular-nums">
              Nilai Majelis: <strong className="text-[#161616]">{result.score}</strong>/100
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-[1.65rem] font-medium text-[#161616] leading-snug text-balance">
            {result.verdictLabel}
          </h2>
        </div>
      </div>

      {/* Open Hairline 4-Decision Judicial Assessment (zero nested boxes) */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#57534E]">
          Evaluasi Keputusan Persidangan
        </p>

        <dl className="divide-y divide-[#161616]/10 border-t border-[#161616]/12">
          {result.items.map((item) => (
            <div key={item.id} className="py-3.5 space-y-1">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-xs font-semibold text-[#161616]">
                  {item.label}
                  <span className="font-normal text-[#57534E] ml-2">
                   , {item.chosenLabel}
                  </span>
                </dt>
                <dd className="text-xs font-semibold text-[#161616] tabular-nums shrink-0">
                  {item.score}/{item.max}
                </dd>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                {renderEditorialText(item.reason)}
              </p>
            </div>
          ))}
        </dl>
      </div>

      {/* Unboxed Hairline Constitutional Alignment vs Remaining Risk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#161616]/12">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[#166534]">
            Keselarasan Konstitusi
          </span>
          <p className="text-xs text-[#161616] leading-relaxed text-pretty">
            {renderEditorialText(result.constitutionalAlignment)}
          </p>
        </div>
        <div className="space-y-1 sm:border-l sm:border-[#161616]/12 sm:pl-6">
          <span className="text-xs font-semibold text-[#8F6B24]">
            Risiko yang Tersisa
          </span>
          <p className="text-xs text-[#161616] leading-relaxed text-pretty">
            {renderEditorialText(result.dissentingRisk)}
          </p>
        </div>
      </div>

      {/* Clean Editorial Reflection Quote */}
      {activeCase.philosophicalQuestions[0] && (
        <blockquote className="font-serif italic text-base text-[#161616] leading-relaxed border-l-2 border-[#B91C1C] pl-4 py-0.5 text-pretty">
          “{activeCase.philosophicalQuestions[0]}”
        </blockquote>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#161616]/12">
        <button
          type="button"
          onClick={onRetry}
          className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#161616] font-medium rounded-sm transition-colors ${FOCUS_RING}`}
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sidangkan Ulang</span>
        </button>
        <button
          type="button"
          onClick={onNextCase}
          className={`inline-flex items-center gap-2.5 px-6 py-2.5 rounded-lg bg-[#161616] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B91C1C] transition-colors ${FOCUS_RING}`}
        >
          <span>Perkara Berikutnya</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
