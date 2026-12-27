import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  ChevronDown,
  Clock,
  Lightbulb,
  Scale,
} from 'lucide-react';
import { KnowledgeModule } from '../../types/platform';
import { renderEditorialText } from '../../utils/formatText';
import { SocraticMentorDrawer } from '../SocraticMentorDrawer';
import { ModuleConceptGraphic } from './KnowledgeInfographics';

interface ModuleVisualReaderProps {
  modules: KnowledgeModule[];
  activeModule: KnowledgeModule;
  completedSet: Set<string>;
  selectedQuizOption: number | null;
  wrongQuizOptions: number[];
  quizFeedback: string | null;
  onBackToIndex: () => void;
  onSelectModule: (mod: KnowledgeModule) => void;
  onSubmitQuiz: (optionIdx: number) => void;
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

/**
 * Airy, visual-first reader for the 7 Pancasila modules.
 * Replaces dense journal paragraphs with concept diagrams, numbered insight tiles,
 * visual comparisons, dual-column debates, real-world callouts, and progressive disclosure.
 */
const MODULE_READING_LINKS: Record<string, Array<{ label: string; url: string; source: string }>> = {
  'mod-1-definition': [
    { label: 'Pancasila: Pengertian dan Rumusan Resmi', url: 'https://id.wikipedia.org/wiki/Pancasila', source: 'Wikipedia Indonesia' },
    { label: 'Naskah UUD NRI Tahun 1945 (PDF)', url: 'https://www.mkri.id/public/content/infoumum/regulation/pdf/UUD45%20ASLI.pdf', source: 'Mahkamah Konstitusi RI' },
  ],
  'mod-2-history': [
    { label: 'Sejarah BPUPKI dan PPKI', url: 'https://id.wikipedia.org/wiki/Badan_Penyelidik_Usaha-Usaha_Persiapan_Kemerdekaan', source: 'Wikipedia Indonesia' },
    { label: 'Perbandingan Rumusan-Rumusan Pancasila', url: 'https://id.wikipedia.org/wiki/Rumusan-rumusan_Pancasila', source: 'Wikipedia Indonesia' },
    { label: 'Sejarah Hari Lahir Pancasila', url: 'https://id.wikipedia.org/wiki/Pancasila', source: 'Wikipedia Indonesia' },
  ],
  'mod-3-principles': [
    { label: 'Pengamalan Sila ke-2 di Masyarakat', url: 'https://bpip.go.id/artikel/pentingnya-pengamalan-pancasila-sila-ke-2-di-lingkungan-masyarakat?page=95', source: 'BPIP RI' },
    { label: 'Pengamalan Sila ke-3 di Keluarga', url: 'https://bpip.go.id/berita/contoh-pengamalan-sila-ke-3-pancasila-di-lingkungan-keluarga?page=5', source: 'BPIP RI' },
  ],
  'mod-4-symbols': [
    { label: 'UU No. 24 Tahun 2009 tentang Lambang Negara', url: 'https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009', source: 'JDIH BPK RI' },
    { label: 'Teks Lengkap UU No. 24 Tahun 2009', url: 'https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_24_Tahun_2009', source: 'Wikisource Indonesia' },
  ],
  'mod-5-moral': [
    { label: 'Pentingnya Pengamalan Nilai Kemanusiaan', url: 'https://bpip.go.id/artikel/pentingnya-pengamalan-pancasila-sila-ke-2-di-lingkungan-masyarakat?page=95', source: 'BPIP RI' },
    { label: 'Naskah UUD NRI Tahun 1945 (PDF)', url: 'https://www.mkri.id/public/content/infoumum/regulation/pdf/UUD45%20ASLI.pdf', source: 'Mahkamah Konstitusi RI' },
  ],
  'mod-6-contemporary': [
    { label: 'Pengamalan Persatuan dalam Keseharian', url: 'https://bpip.go.id/berita/contoh-pengamalan-sila-ke-3-pancasila-di-lingkungan-keluarga?page=5', source: 'BPIP RI' },
    { label: 'UU No. 24 Tahun 2009 (JDIH BPK)', url: 'https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009', source: 'JDIH BPK RI' },
  ],
  'mod-7-critical': [
    { label: 'Rumusan Pancasila dan Perubahan Konstitusi', url: 'https://id.wikipedia.org/wiki/Rumusan-rumusan_Pancasila', source: 'Wikipedia Indonesia' },
    { label: 'Naskah UUD NRI Tahun 1945 (PDF)', url: 'https://www.mkri.id/public/content/infoumum/regulation/pdf/UUD45%20ASLI.pdf', source: 'Mahkamah Konstitusi RI' },
  ],
};

const EXTENDED_HISTORY_TIMELINE = [
  { date: '1 Maret 1945', text: 'BPUPKI dibentuk dengan ketua Dr. K.R.T. Radjiman Wedyodiningrat untuk merumuskan dasar negara Indonesia merdeka.' },
  { date: '29 Mei 1945', text: 'Mohammad Yamin menyampaikan lima gagasan awal tentang dasar kebangsaan, kemanusiaan, ketuhanan, kerakyatan, dan kesejahteraan.' },
  { date: '1 Juni 1945', text: 'Ir. Soekarno berpidato dan memperkenalkan nama Pancasila sebagai lima asas dasar bernegara.' },
  { date: '22 Juni 1945', text: 'Panitia Sembilan menyepakati Piagam Jakarta sebagai rancangan pembukaan hukum dasar.' },
  { date: '7 Agustus 1945', text: 'BPUPKI dibubarkan dan dibentuk PPKI beranggotakan 21 orang yang mewakili berbagai daerah.' },
  { date: '18 Agustus 1945', text: 'Sehari setelah proklamasi, PPKI mengesahkan UUD 1945 beserta rumusan resmi lima sila Pancasila di alinea keempat.' },
  { date: '5 Juli 1959', text: 'Dekrit Presiden menegaskan kembalinya UUD 1945 dan kedudukan Pancasila sebagai dasar negara.' },
  { date: '1 Juni 2016', text: 'Keppres No. 24 Tahun 2016 menetapkan 1 Juni sebagai Hari Lahir Pancasila.' },
];

export function ModuleVisualReader({
  modules,
  activeModule,
  completedSet,
  selectedQuizOption,
  wrongQuizOptions,
  quizFeedback,
  onBackToIndex,
  onSelectModule,
  onSubmitQuiz,
}: ModuleVisualReaderProps) {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [expandedDetailIds, setExpandedDetailIds] = useState<string[]>([]);
  const [showRefs, setShowRefs] = useState(false);

  // Reset internal view state whenever reader switches to another module
  useEffect(() => {
    setActiveSectionIdx(0);
    setExpandedDetailIds([]);
    setShowRefs(false);
  }, [activeModule.id]);

  const currentIdx = modules.findIndex((m) => m.id === activeModule.id);
  const prevMod = currentIdx > 0 ? modules[currentIdx - 1] : null;
  const nextMod = currentIdx < modules.length - 1 ? modules[currentIdx + 1] : null;
  const activeSection =
    activeModule.sections[activeSectionIdx] ?? activeModule.sections[0];
  const isDetailExpanded = expandedDetailIds.includes(activeSection.id);

  const isQuizCorrect =
    selectedQuizOption !== null &&
    selectedQuizOption === activeModule.miniCheck.correctIndex;

  function toggleDetail(sectionId: string) {
    setExpandedDetailIds((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  }

  return (
    <div className="space-y-9 font-sans">
      {/* Top breadcrumb & quiet metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#161616]/10">
        <button
          type="button"
          onClick={onBackToIndex}
          className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#57534E] hover:text-[#B91C1C] font-medium transition-colors rounded ${FOCUS_RING}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Semua 7 Modul</span>
        </button>

        <div className="flex items-center gap-3 text-[11px] text-[#57534E] tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#8F6B24]" aria-hidden="true" />
            {activeModule.durationMinutes} mnt baca
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#161616] font-medium">
            {activeModule.difficulty}
          </span>
          {completedSet.has(activeModule.id) && (
            <span className="inline-flex items-center gap-1 text-[#166534] font-semibold">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Tuntas
            </span>
          )}
        </div>
      </div>

      {/* 1. Tailored Concept Infographic */}
      <ModuleConceptGraphic moduleId={activeModule.id} />

      {/* 2. Scannable 3-Card Intisari */}
      <section className="space-y-3">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
          Intisari dalam 30 Detik
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeModule.keyTakeaways.map((point, idx) => (
            <div
              key={point}
              className="p-4 rounded-lg bg-[#F2EFE9]/75 border border-[#161616]/[0.08] space-y-2"
            >
              <span className="text-[11px] font-semibold text-[#8F6B24] tabular-nums block">
                0{idx + 1}
              </span>
              <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                {renderEditorialText(point)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Visual Section Stepper (1 section at a time = massive breathing room!) */}
      <section className="space-y-6 border-t border-[#161616]/[0.12] pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Bagian modul">
            {activeModule.sections.map((sec, idx) => {
              const isCurrent = idx === activeSectionIdx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setActiveSectionIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] border transition-colors ${FOCUS_RING} ${
                    isCurrent
                      ? 'bg-[#161616] border-[#161616] text-[#FFFFFF] font-medium'
                      : 'bg-[#FFFFFF] border-[#161616]/15 text-[#57534E] hover:border-[#161616] hover:text-[#161616]'
                  }`}
                >
                  <span className="tabular-nums">0{idx + 1}</span> · {sec.level}
                </button>
              );
            })}
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#8F6B24] font-semibold">
            {activeSection.epistemicLabel}
          </span>
        </div>

        {/* Active Section Visual Stage */}
        <article className="space-y-6" aria-live="polite">
          <div className="space-y-2.5">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#161616] text-balance">
              {activeSection.heading}
            </h3>
            <p className="font-serif italic text-lg text-[#57534E] leading-relaxed text-pretty border-l-2 border-[#B91C1C] pl-4">
              {renderEditorialText(activeSection.summary)}
            </p>
          </div>

          {/* Visual Comparison Pillars (if available) */}
          {activeSection.visualComparison && (
            <div className="space-y-3 p-4 sm:p-5 rounded-lg bg-[#FFFFFF] border border-[#161616]/12">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#57534E] font-semibold">
                {activeSection.visualComparison.title}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeSection.visualComparison.pillars.map((p) => (
                  <div
                    key={p.label}
                    className="p-3.5 rounded-md bg-[#F9F8F5] border border-[#161616]/[0.08] space-y-1.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-base font-bold text-[#161616]">
                        {p.label}
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#8F6B24] font-semibold pt-2 border-t border-[#161616]/[0.08]">
                      {p.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* First insight shown directly; remaining paragraphs behind clean expandable toggle */}
          <div className="space-y-3">
            {activeSection.deepAnalysis.slice(0, 1).map((para, i) => (
              <p
                key={i}
                className="text-sm text-[#161616] leading-relaxed text-pretty"
              >
                {renderEditorialText(para)}
              </p>
            ))}

            {activeSection.deepAnalysis.length > 1 && (
              <div className="space-y-3">
                {isDetailExpanded && (
                  <div className="space-y-3.5 pl-4 border-l border-[#161616]/15 pt-1">
                    {activeSection.deepAnalysis.slice(1).map((para, idx) => (
                      <div key={idx} className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#8F6B24] font-semibold tabular-nums">
                          Poin 0{idx + 2}
                        </span>
                        <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                          {renderEditorialText(para)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  aria-expanded={isDetailExpanded}
                  onClick={() => toggleDetail(activeSection.id)}
                  className={`inline-flex items-center gap-2 text-xs font-medium text-[#B91C1C] hover:text-[#991B1B] py-1 transition-colors rounded ${FOCUS_RING}`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDetailExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {isDetailExpanded
                      ? 'Ringkas uraian'
                      : `Baca ${activeSection.deepAnalysis.length - 1} poin analisis lanjutan`}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Real-World Examples Callout Tiles */}
          {activeSection.realExamples.length > 0 && (
            <div className="space-y-3 pt-1">
              <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#166534] font-semibold">
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contoh Nyata di Lapangan</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeSection.realExamples.map((ex) => (
                  <div
                    key={ex.title}
                    className="p-4 rounded-lg bg-[#FFFFFF] border border-[#161616]/10 space-y-1.5"
                  >
                    <p className="text-sm font-medium text-[#161616]">
                      {ex.title}
                    </p>
                    <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                      {ex.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dual-Column Visual Debate */}
          <div className="p-5 rounded-lg bg-[#F2EFE9]/75 border border-[#161616]/10 space-y-4">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8F6B24] font-semibold">
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sudut Pandang Kritis</span>
              </p>
              <p className="font-serif text-lg text-[#161616] text-pretty">
                {activeSection.criticalDebate.question}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#161616]/10">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#166534] font-semibold block">
                  A · {activeSection.criticalDebate.perspectiveA.label}
                </span>
                <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                  {activeSection.criticalDebate.perspectiveA.argument}
                </p>
              </div>
              <div className="space-y-1 sm:border-l sm:border-[#161616]/10 sm:pl-4">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#B91C1C] font-semibold block">
                  B · {activeSection.criticalDebate.perspectiveB.label}
                </span>
                <p className="text-xs text-[#161616] leading-relaxed text-pretty">
                  {activeSection.criticalDebate.perspectiveB.argument}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 4. Quick Reflection Cards */}
      {activeModule.reflectionPrompts.length > 0 && (
        <section className="space-y-3 border-t border-[#161616]/[0.12] pt-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#57534E] font-semibold">
            Pertanyaan untuk Direnungkan
          </p>
          <div className="space-y-2.5">
            {activeModule.reflectionPrompts.map((prompt, idx) => (
              <p
                key={idx}
                className="font-serif italic text-base text-[#161616] pl-4 border-l-2 border-[#8F6B24]/60 py-0.5 leading-relaxed"
              >
                “{prompt}”
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 5. Mini-Check Quiz */}
      <section className="border-t border-[#161616]/[0.12] pt-6 space-y-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
          Uji Pemahaman Singkat (+XP)
        </p>
        <p className="text-sm font-medium text-[#161616] text-pretty">
          {activeModule.miniCheck.question}
        </p>
        <div className="space-y-2">
          {activeModule.miniCheck.options.map((opt, idx) => {
            const isCorrectOption = idx === activeModule.miniCheck.correctIndex;
            const isTriedWrong = wrongQuizOptions.includes(idx);
            const isSolvedCorrect = isQuizCorrect && isCorrectOption;
            const optionDisabled = isTriedWrong || isQuizCorrect;
            return (
              <button
                key={opt}
                type="button"
                disabled={optionDisabled}
                aria-pressed={selectedQuizOption === idx}
                onClick={() => onSubmitQuiz(idx)}
                className={`w-full text-left px-4 py-3 rounded-lg text-xs border transition-colors flex items-center justify-between gap-3 ${FOCUS_RING} ${
                  isSolvedCorrect
                    ? 'border-[#166534] bg-[#166534]/[0.08] text-[#166534] font-medium'
                    : isTriedWrong
                      ? 'border-[#B91C1C]/40 bg-[#B91C1C]/[0.05] text-[#B91C1C]/80 line-through cursor-not-allowed'
                      : isQuizCorrect
                        ? 'border-[#161616]/10 bg-[#F9F8F5] text-[#57534E] cursor-default'
                        : 'border-[#161616]/15 bg-[#FFFFFF] hover:border-[#161616] text-[#161616]'
                }`}
              >
                <span>{opt}</span>
                {isSolvedCorrect && (
                  <Check className="w-3.5 h-3.5 text-[#166534] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          {quizFeedback && (
            <p
              className={`text-xs leading-relaxed border-l-2 pl-3 py-2 bg-[#F2EFE9]/60 rounded-r-md ${
                isQuizCorrect
                  ? 'border-[#166534] text-[#161616]'
                  : 'border-[#B91C1C] text-[#161616]'
              }`}
            >
              <strong
                className={isQuizCorrect ? 'text-[#166534]' : 'text-[#B91C1C]'}
              >
                {isQuizCorrect ? 'Tepat. ' : 'Perlu ditinjau. '}
              </strong>
              {quizFeedback}
            </p>
          )}
        </div>
      </section>

      {/* 5b. Extended History Summary (only for History module) */}
      {activeModule.id === 'mod-2-history' && (
        <section className="rounded-xl border border-[#8F6B24]/30 bg-[#F9F8F5] p-5 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8F6B24] font-semibold">
            Ringkasan Linimasa Lengkap (1945 sampai 2016)
          </p>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Perumusan Pancasila tidak lahir dalam semalam. Para pendiri bangsa melalui perdebatan panjang, kompromi besar, dan musyawarah yang mengutamakan persatuan Indonesia.
          </p>
          <ol className="space-y-2 pt-1">
            {EXTENDED_HISTORY_TIMELINE.map((item) => (
              <li key={item.date} className="text-xs leading-relaxed border-l-2 border-[#8F6B24]/45 pl-3">
                <strong className="text-[#161616] font-semibold">{item.date}:</strong>{' '}
                <span className="text-[#57534E]">{item.text}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 5c. Verified External Reading Links */}
      {MODULE_READING_LINKS[activeModule.id] && (
        <section className="rounded-xl border border-[#161616]/12 bg-white p-5 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#B91C1C] font-semibold">
            Baca Penjelasan Lengkap
          </p>
          <p className="text-xs text-[#57534E]">
            Ingin mendalami lebih jauh? Buka rujukan resmi di bawah ini:
          </p>
          <div className="space-y-2">
            {MODULE_READING_LINKS[activeModule.id].map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#161616]/12 hover:border-[#B91C1C] bg-[#F9F8F5] text-xs transition-colors"
              >
                <span className="font-medium text-[#161616]">{link.label}</span>
                <span className="text-[10px] text-[#8F6B24] shrink-0">{link.source} →</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 6. Collapsible References */}
      {activeModule.references.length > 0 && (
        <section className="border-t border-[#161616]/[0.12] pt-5">
          <button
            type="button"
            aria-expanded={showRefs}
            onClick={() => setShowRefs((s) => !s)}
            className={`w-full flex items-center justify-between text-xs font-medium text-[#57534E] hover:text-[#161616] py-1 rounded ${FOCUS_RING}`}
          >
            <span className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[10px] font-semibold">
              <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
              Sumber & Referensi ({activeModule.references.length})
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showRefs ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showRefs && (
            <ul className="mt-3 space-y-2.5 divide-y divide-[#161616]/[0.08]">
              {activeModule.references.map((ref) => (
                <li key={ref.id} className="pt-2.5 first:pt-0 text-xs space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-[#161616]">
                      {ref.title}
                    </span>
                    <span className="text-[10px] text-[#8F6B24] tabular-nums shrink-0">
                      {ref.yearOrArticle}
                    </span>
                  </div>
                  <p className="text-[#57534E]">{ref.reference}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* 7. Socratic Mentor */}
      <SocraticMentorDrawer
        contextType="knowledge"
        contextId={activeModule.id}
        contextSummary={`${activeModule.title}: ${activeModule.intro}`}
        suggestedPrompts={activeModule.reflectionPrompts.slice(0, 2)}
      />

      {/* 8. Prev / Next Module Footer Navigation */}
      <div className="border-t border-[#161616]/[0.12] pt-5 flex items-center justify-between gap-4">
        {prevMod ? (
          <button
            type="button"
            onClick={() => onSelectModule(prevMod)}
            className={`inline-flex items-center gap-2 text-xs text-[#57534E] hover:text-[#161616] transition-colors rounded ${FOCUS_RING}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{prevMod.number}</span>
            <span>Sebelumnya</span>
          </button>
        ) : (
          <span />
        )}

        {nextMod ? (
          <button
            type="button"
            onClick={() => onSelectModule(nextMod)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161616] text-[#FFFFFF] hover:bg-[#B91C1C] text-xs font-medium transition-colors ${FOCUS_RING}`}
          >
            <span>
              Lanjut {nextMod.number}
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ) : (
          <span className="text-xs text-[#166534] font-medium">
            Modul terakhir tercapai
          </span>
        )}
      </div>
    </div>
  );
}
