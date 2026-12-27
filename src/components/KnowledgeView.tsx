import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, Clock } from 'lucide-react';
import { KNOWLEDGE_MODULES } from '../data/knowledgeModules';
import { usePlatform } from '../context/PlatformContext';
import { KnowledgeModule } from '../types/platform';
import { ReadingDrawer } from './ui/ReadingDrawer';
import {
  EtymologyDiagram,
  HistoryArcBar,
  IdeologyContrastTable,
  LifeDomainMatrix,
  PanitiaSembilanDiagram,
  SilaHierarchyFlow,
  ValuePyramidSvg,
} from './knowledge/KnowledgeInfographics';
import { ModuleVisualReader } from './knowledge/ModuleVisualReader';

type ChapterId = 'definisi' | 'sejarah' | 'sila' | 'implementasi';

const CHAPTERS: ReadonlyArray<{ id: ChapterId; num: string; label: string }> = [
  { id: 'definisi', num: '01', label: 'Definisi' },
  { id: 'sejarah', num: '02', label: 'Sejarah 1945' },
  { id: 'sila', num: '03', label: 'Lima Sila' },
  { id: 'implementasi', num: '04', label: 'Implementasi' },
];

const DEFINITION_PILLARS = [
  {
    tag: '01 · Yuridis',
    title: 'Dasar Negara',
    line: 'Fondasi tertinggi yang mengikat pembentukan hukum dan kebijakan publik Indonesia.',
    ref: 'Pembukaan UUD 1945 Alinea Ke-4',
  },
  {
    tag: '02 · Etis',
    title: 'Pandangan Hidup',
    line: 'Kompas moral warga dalam bersikap adil, bertoleransi, dan bergotong royong.',
    ref: 'Weltanschauung Bangsa',
  },
  {
    tag: '03 · Dinamis',
    title: 'Ideologi Terbuka',
    line: 'Nilai dasarnya tetap, tetapi penerapannya selalu berdialog dengan tantangan zaman.',
    ref: 'TAP MPR XVIII/MPR/1998',
  },
];

const TIMELINE_1945 = [
  {
    date: '29 Mei 1945',
    title: 'Sidang BPUPKI Dibuka',
    figure: 'dr. Radjiman & Moh. Yamin',
    brief:
      'Pendiri bangsa memulai sidang dengan satu pertanyaan mendasar: di atas fondasi moral apa Indonesia merdeka akan berdiri?',
    whyItMatters:
      'Sejak hari pertama, negara dirancang dari diskusi filosofis, bukan sekadar aturan kekuasaan.',
    moduleId: 'mod-2-history',
  },
  {
    date: '1 Juni 1945',
    title: 'Lahirnya Istilah Pancasila',
    figure: 'Ir. Soekarno',
    brief:
      'Soekarno memperkenalkan lima prinsip dasar dengan semangat gotong royong sebagai saripati kebersamaan bangsa.',
    whyItMatters:
      'Diperingati setiap tahun sebagai Hari Lahir Pancasila melalui Keppres No. 24 Tahun 2016.',
    moduleId: 'mod-2-history',
  },
  {
    date: '22 Juni 1945',
    title: 'Piagam Jakarta',
    figure: 'Panitia Sembilan',
    brief:
      'Sembilan tokoh dari aliran kebangsaan dan Islam merumuskan kompromi awal untuk menyatukan cita-cita kemerdekaan.',
    whyItMatters:
      'Membuktikan dialog lintas identitas dapat melahirkan dokumen kesepakatan bersama.',
    moduleId: 'mod-2-history',
  },
  {
    date: '18 Agustus 1945',
    title: 'Konsensus Konstitusi PPKI',
    figure: 'Moh. Hatta & Tokoh Islam',
    brief:
      'Tujuh kata pada sila pertama disepakati berubah menjadi “Ketuhanan Yang Maha Esa” agar seluruh warga setara sejak hari pertama.',
    whyItMatters:
      'Menjadi rumusan sah Pancasila dalam Pembukaan UUD 1945 yang berlaku hingga hari ini.',
    moduleId: 'mod-2-history',
  },
];

const SILA_NODES = [
  {
    id: 's1',
    num: 'I',
    title: 'Ketuhanan Yang Maha Esa',
    essence: 'Spiritualitas etis yang menjamin kebebasan beribadah tanpa paksaan.',
    anchor: 'Pasal 29 & 28E UUD 1945',
    example: 'Menjaga ruang aman bagi warga berkeyakinan berbeda untuk menjalankan ibadahnya.',
    misread: 'Bukan alat untuk memaksakan satu keyakinan kepada kelompok lain.',
    moduleId: 'mod-3-principles',
    cx: 200,
    cy: 48,
  },
  {
    id: 's2',
    num: 'II',
    title: 'Kemanusiaan yang Adil & Beradab',
    essence: 'Martabat setiap manusia berdiri di atas status sosial dan kekuasaan.',
    anchor: 'Bab XA HAM UUD 1945',
    example: 'Membela korban perundungan atau diskriminasi meski tidak menguntungkan posisi pribadi.',
    misread: 'Bukan empati selektif yang hanya peduli kepada kelompok sendiri.',
    moduleId: 'mod-5-moral',
    cx: 344,
    cy: 152,
  },
  {
    id: 's3',
    num: 'III',
    title: 'Persatuan Indonesia',
    essence: 'Kebersamaan yang adil dalam keberagaman, bukan penyeragaman.',
    anchor: 'Bhinneka Tunggal Ika',
    example: 'Merayakan tradisi daerah lain dan mengutamakan kepentingan bersama di atas fanatisme.',
    misread: 'Bukan alasan membungkam kritik berbasis data atas nama “kerukunan”.',
    moduleId: 'mod-2-history',
    cx: 289,
    cy: 320,
  },
  {
    id: 's4',
    num: 'IV',
    title: 'Kerakyatan Berhikmat',
    essence: 'Demokrasi musyawarah yang adil, bukan tirani suara terbanyak.',
    anchor: 'Pasal 1(2) & 28E(3) UUD 1945',
    example: 'Mendengarkan pihak terdampak secara setara sebelum memutus kebijakan publik.',
    misread: 'Bukan pembenaran bahwa suara mayoritas boleh mencabut hak dasar minoritas.',
    moduleId: 'mod-7-critical',
    cx: 111,
    cy: 320,
  },
  {
    id: 's5',
    num: 'V',
    title: 'Keadilan Sosial',
    essence: 'Sumber daya negeri bekerja memuliakan kesejahteraan bersama.',
    anchor: 'Pasal 33 & 34 UUD 1945',
    example: 'Memastikan akses layanan dasar dan kesempatan kerja terbuka bagi kelompok rentan.',
    misread: 'Bukan membiarkan ketimpangan makin lebar hanya demi mengejar angka pertumbuhan.',
    moduleId: 'mod-6-contemporary',
    cx: 56,
    cy: 152,
  },
];

const IMPLEMENTATION_BRIDGES = [
  {
    index: '01',
    tag: 'Kampus & Organisasi',
    title: 'Transparansi di Tengah Kesetiaan',
    desc: 'Menolak manipulasi laporan dana kegiatan meski pelakunya sahabat dekat.',
    actionLabel: 'Uji di Dilema Kasus 001',
    target: 'simulator' as const,
    itemId: 'case-001-loyalty',
  },
  {
    index: '02',
    tag: 'Demokrasi & Warga',
    title: 'Melindungi Hak Minoritas',
    desc: 'Memastikan suara mayoritas tidak mencabut hak ekspresi dan ibadah warga lain.',
    actionLabel: 'Sidangkan di Pengadilan',
    target: 'court' as const,
    itemId: 'court-001-majority',
  },
  {
    index: '03',
    tag: 'Ruang Digital',
    title: 'Kritik Berbasis Data, Bukan Fitnah',
    desc: 'Menggunakan kebebasan berpendapat untuk mengoreksi kebijakan secara bertanggung jawab.',
    actionLabel: 'Mainkan Spektrum Nilai',
    target: 'arena' as const,
    itemId: undefined,
  },
];

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

/**
 * Connected 4-Chapter Editorial Guide ("Peta Pengetahuan"):
 * Scroll-linked vertical journey with infographics, generous negative space,
 * interactive diagrams, narrative bridges, and a visual 7-module slide-over reader.
 */
export function KnowledgeView() {
  const {
    selectedItemId,
    moduleProgress,
    recordModuleProgress,
    navigateTo,
    reducedMotion,
  } = usePlatform();

  const [activeChapter, setActiveChapter] = useState<ChapterId>('definisi');
  const [activeSilaIdx, setActiveSilaIdx] = useState(0);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'index' | 'read'>('index');
  const [activeModule, setActiveModule] = useState<KnowledgeModule>(
    KNOWLEDGE_MODULES[0]
  );
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [wrongQuizOptions, setWrongQuizOptions] = useState<number[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);

  const sectionRefs = useRef<Partial<Record<ChapterId, HTMLElement | null>>>({});

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Track active chapter deterministically while scrolling through the 4-part story
  useEffect(() => {
    let rafId = 0;

    const updateActiveChapter = () => {
      rafId = 0;
      if (window.scrollY < 80) {
        setActiveChapter('definisi');
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY >= maxScroll - 80) {
        setActiveChapter('implementasi');
        return;
      }

      const triggerY = 185;
      let current: ChapterId = 'definisi';
      for (const { id } of CHAPTERS) {
        const el = sectionRefs.current[id];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveChapter(current);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!selectedItemId) return;
    const match = KNOWLEDGE_MODULES.find((m) => m.id === selectedItemId);
    if (match) {
      setActiveModule(match);
      setDrawerTab('read');
      setDrawerOpen(true);
      setSelectedQuizOption(null);
      setWrongQuizOptions([]);
      setQuizFeedback(null);
    }
  }, [selectedItemId]);

  const completedSet = useMemo(() => {
    return new Set(
      moduleProgress.filter((m) => m.completedAt).map((m) => m.moduleId)
    );
  }, [moduleProgress]);

  function scrollToChapter(id: ChapterId) {
    setActiveChapter(id);
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  function openModule(mod: KnowledgeModule) {
    setActiveModule(mod);
    setSelectedQuizOption(null);
    setWrongQuizOptions([]);
    setQuizFeedback(null);
    setDrawerTab('read');
    setDrawerOpen(true);
  }

  async function submitModuleCheck(optionIdx: number) {
    if (selectedQuizOption === activeModule.miniCheck.correctIndex) return;
    setSelectedQuizOption(optionIdx);
    const isCorrect = optionIdx === activeModule.miniCheck.correctIndex;

    if (!isCorrect) {
      setWrongQuizOptions((prev) =>
        prev.includes(optionIdx) ? prev : [...prev, optionIdx]
      );
      setQuizFeedback(
        'Belum tepat, tinjau kembali poin Intisari atau bagian materi di atas, lalu pilih jawaban lain.'
      );
      return;
    }

    const wrongCount = wrongQuizOptions.length;
    const mastery = wrongCount === 0 ? 100 : wrongCount === 1 ? 85 : 75;
    setQuizFeedback(activeModule.miniCheck.explanation);
    await recordModuleProgress({
      moduleId: activeModule.id,
      completedSections: activeModule.sections.map((s) => s.id),
      masteryScore: mastery,
      completed: true,
    });
  }

  const currentSila = SILA_NODES[activeSilaIdx];
  const currentEvent = TIMELINE_1945[activeTimelineIdx];
  const completionPct = Math.round(
    (completedSet.size / KNOWLEDGE_MODULES.length) * 100
  );

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-[4.75rem] sm:pt-20 font-sans">
      {/* Sticky Chapter Navigation + Reading Progress Hairline */}
      <nav
        aria-label="Navigasi bab Peta Pengetahuan"
        className="sticky top-[4.5rem] sm:top-20 z-30 bg-[#F9F8F5]/98 backdrop-blur-md border-b border-[#161616]/[0.12] shadow-[0_2px_10px_rgba(22,22,22,0.04)]"
      >
        <div className="max-w-5xl mx-auto px-6 py-1 flex items-center justify-between gap-5">
          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto -mb-px">
            {CHAPTERS.map((chap) => {
              const active = activeChapter === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => scrollToChapter(chap.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`whitespace-nowrap py-3.5 text-[11px] uppercase tracking-[0.15em] border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C] ${
                    active
                      ? 'border-[#B91C1C] text-[#161616] font-semibold'
                      : 'border-transparent text-[#57534E] hover:text-[#161616] font-medium'
                  }`}
                >
                  <span className="tabular-nums text-[#8F6B24] mr-1.5">
                    {chap.num}
                  </span>
                  {chap.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setDrawerTab('index');
              setDrawerOpen(true);
            }}
            className={`my-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] hover:border-[#B91C1C] text-[11px] uppercase tracking-[0.14em] font-medium text-[#161616] transition-colors shrink-0 ${FOCUS_RING}`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
            <span className="hidden sm:inline">7 Modul</span>
            <span className="tabular-nums text-[#57534E]">
              ({completedSet.size}/7)
            </span>
          </button>
        </div>

        {/* Whisper-thin reading progress bar */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothScaleX, transformOrigin: '0% 50%' }}
            className="h-[2px] w-full bg-[#B91C1C]/80"
          />
        )}
      </nav>

      {/* ================================================================ */}
      {/* CHAPTER 01 · DEFINISI & LAPISAN NILAI                            */}
      {/* ================================================================ */}
      <section
        id="bab-definisi"
        data-chapter="definisi"
        ref={(el) => {
          sectionRefs.current.definisi = el;
        }}
        className="scroll-mt-40 py-20 sm:py-28 px-6"
      >
        <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20">
          {/* Beat 1: Editorial Intro */}
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#B91C1C]">
              Bab 01 · Definisi &amp; Fondasi
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#161616] text-balance">
              Lima batu sendi kesepakatan hidup bersama bangsa Indonesia.
            </h1>
            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl text-pretty">
              Bukan sekadar teks upacara. Pancasila dirancang sebagai fondasi hukum, kompas etika harian, dan ruang dialog yang tetap hidup menjawab zaman.
            </p>
          </div>

          {/* Beat 2: Etymology Visual Infographic */}
          <EtymologyDiagram />

          {/* Beat 3: 3 Functions Open Hairline Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {DEFINITION_PILLARS.map((item) => (
              <article
                key={item.tag}
                className="border-t border-[#161616]/15 pt-5 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F6B24] font-medium tabular-nums">
                    {item.tag}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#161616]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed text-pretty">
                    {item.line}
                  </p>
                </div>
                <p className="text-xs text-[#161616] border-t border-[#161616]/10 pt-3">
                  {item.ref}
                </p>
              </article>
            ))}
          </div>

          {/* Beat 4: Value Pyramid + Open vs Closed Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <ValuePyramidSvg />
            </div>
            <div className="lg:col-span-6">
              <IdeologyContrastTable />
            </div>
          </div>

          {/* Narrative Bridge to Chapter 02 */}
          <div className="pt-4 border-t border-[#161616]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif italic text-lg sm:text-xl text-[#57534E] max-w-xl">
              “Dari gagasan lima dasar itu, muncul ujian nyata pada musim panas 1945: bagaimana menyatukan bangsa yang sangat majemuk?”
            </p>
            <button
              type="button"
              onClick={() => scrollToChapter('sejarah')}
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#161616] hover:text-[#B91C1C] py-2 transition-colors rounded ${FOCUS_RING}`}
            >
              <span>Bab 02 · Sejarah 1945</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 02 · SEJARAH PERUMUSAN 1945                              */}
      {/* ================================================================ */}
      <section
        id="bab-sejarah"
        data-chapter="sejarah"
        ref={(el) => {
          sectionRefs.current.sejarah = el;
        }}
        className="scroll-mt-40 bg-[#F2EFE9]/65 border-t border-[#161616]/10 py-20 sm:py-28 px-6"
      >
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B91C1C] font-semibold">
              Bab 02 · Sejarah Perumusan 1945
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#161616] text-balance">
              Lahir dari 81 hari perdebatan jujur dan kompromi kebangsaan.
            </h2>
          </div>

          {/* Interactive Timeline & Illustrated Hall */}
          <div className="space-y-8">
            <HistoryArcBar activeIndex={activeTimelineIdx} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
              <figure className="lg:col-span-5 space-y-2.5 min-w-0">
                <div className="rounded-lg overflow-hidden border border-[#161616]/[0.12] bg-[#FFFFFF]">
                  <img
                    src="/images/scene-bpupki.webp"
                    alt="Ilustrasi Sidang BPUPKI 1945"
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[16/9] object-cover block"
                  />
                </div>
                <figcaption className="text-xs text-[#57534E]">
                  Ilustrasi ruang sidang BPUPKI–PPKI, Mei hingga Agustus 1945.
                </figcaption>
              </figure>

              <div className="lg:col-span-7 space-y-6 min-w-0">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 border-t border-[#161616]/[0.12]">
                  {TIMELINE_1945.map((ev, idx) => {
                    const active = idx === activeTimelineIdx;
                    return (
                      <button
                        key={ev.date}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveTimelineIdx(idx)}
                        className={`text-left pt-3 pb-2 -mt-px border-t-2 transition-colors ${FOCUS_RING} ${
                          active
                            ? 'border-[#B91C1C] text-[#161616] font-semibold'
                            : 'border-transparent text-[#57534E] hover:text-[#161616]'
                        }`}
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] tabular-nums block">
                          {ev.date}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3" aria-live="polite">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F6B24] font-medium tabular-nums">
                    {currentEvent.date} · {currentEvent.figure}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.15] text-[#161616] text-balance">
                    {currentEvent.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#161616] leading-relaxed text-pretty">
                    {currentEvent.brief}
                  </p>
                  <p className="text-xs text-[#57534E] border-l-2 border-[#8F6B24] pl-3.5 py-0.5 leading-relaxed">
                    <strong className="text-[#161616]">Mengapa penting: </strong>
                    {currentEvent.whyItMatters}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#161616]/[0.12]">
                  <div className="flex items-center gap-2 pt-3">
                    <button
                      type="button"
                      disabled={activeTimelineIdx === 0}
                      onClick={() => setActiveTimelineIdx((i) => Math.max(0, i - 1))}
                      aria-label="Peristiwa sebelumnya"
                      className={`p-2 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] text-[#161616] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#161616] transition-colors ${FOCUS_RING}`}
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={activeTimelineIdx === TIMELINE_1945.length - 1}
                      onClick={() =>
                        setActiveTimelineIdx((i) =>
                          Math.min(TIMELINE_1945.length - 1, i + 1)
                        )
                      }
                      aria-label="Peristiwa berikutnya"
                      className={`p-2 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] text-[#161616] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#161616] transition-colors ${FOCUS_RING}`}
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="ml-2 text-xs text-[#57534E] tabular-nums">
                      {String(activeTimelineIdx + 1).padStart(2, '0')} /{' '}
                      {String(TIMELINE_1945.length).padStart(2, '0')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const mod =
                        KNOWLEDGE_MODULES.find((m) => m.id === currentEvent.moduleId) ??
                        KNOWLEDGE_MODULES[1];
                      openModule(mod);
                    }}
                    className={`mt-3 text-xs uppercase tracking-[0.16em] text-[#B91C1C] hover:text-[#991B1B] font-medium underline underline-offset-4 transition-colors rounded ${FOCUS_RING}`}
                  >
                    Buka Modul 02 Lengkap
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Panitia Sembilan 9-Seat Composition + Visual Diff */}
          <PanitiaSembilanDiagram />

          {/* Narrative Bridge to Chapter 03 */}
          <div className="pt-4 border-t border-[#161616]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif italic text-lg sm:text-xl text-[#57534E] max-w-xl">
              “Konsensus 18 Agustus melahirkan lima sila yang saling menopang, mari bedah satu per satu.”
            </p>
            <button
              type="button"
              onClick={() => scrollToChapter('sila')}
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#161616] hover:text-[#B91C1C] py-2 transition-colors rounded ${FOCUS_RING}`}
            >
              <span>Bab 03 · Lima Sila</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 03 · KONSTELASI LIMA SILA                                */}
      {/* ================================================================ */}
      <section
        id="bab-sila"
        data-chapter="sila"
        ref={(el) => {
          sectionRefs.current.sila = el;
        }}
        className="scroll-mt-40 border-t border-[#161616]/10 py-20 sm:py-28 px-6"
      >
        <div className="max-w-5xl mx-auto space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B91C1C] font-semibold">
              Bab 03 · Anatomi Lima Sila
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#161616] text-balance">
              Lima sila yang bekerja sebagai satu sistem nilai utuh.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Accessible Pentagon Constellation */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] aspect-[400/370]">
                <svg
                  viewBox="0 0 400 370"
                  className="w-full h-full select-none block"
                  aria-hidden="true"
                >
                  <polygon
                    points={SILA_NODES.map((n) => `${n.cx},${n.cy}`).join(' ')}
                    fill="none"
                    stroke="#161616"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                  />
                  {SILA_NODES.map((n) => {
                    const isActive = n.id === currentSila.id;
                    return (
                      <line
                        key={`spoke-${n.id}`}
                        x1="200"
                        y1="196"
                        x2={n.cx}
                        y2={n.cy}
                        stroke={isActive ? '#B91C1C' : '#161616'}
                        strokeOpacity={isActive ? 0.65 : 0.1}
                        strokeWidth={isActive ? 1.5 : 1}
                      />
                    );
                  })}
                  <circle
                    cx="200"
                    cy="196"
                    r="26"
                    fill="#F2EFE9"
                    stroke="#161616"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                  />
                  <text
                    x="200"
                    y="199"
                    textAnchor="middle"
                    fontSize="9"
                    letterSpacing="2"
                    fill="#57534E"
                    fontWeight="600"
                  >
                    UTUH
                  </text>
                </svg>

                {SILA_NODES.map((node, idx) => {
                  const active = idx === activeSilaIdx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      aria-label={`Sila ${node.num}: ${node.title}`}
                      aria-pressed={active}
                      onClick={() => setActiveSilaIdx(idx)}
                      style={{
                        left: `${(node.cx / 400) * 100}%`,
                        top: `${(node.cy / 370) * 100}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border font-serif text-sm font-medium flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ${FOCUS_RING} ${
                        active
                          ? 'bg-[#B91C1C] border-[#B91C1C] text-[#FFFFFF] scale-110'
                          : 'bg-[#FFFFFF] border-[#161616]/25 text-[#161616] hover:border-[#B91C1C] hover:text-[#B91C1C]'
                      }`}
                    >
                      {node.num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Sila Spotlight Panel */}
            <div className="md:col-span-7 space-y-6 min-w-0" aria-live="polite">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
                  Sila {currentSila.num} dari V · Ketuk simpul untuk berpindah
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.15] text-[#161616] text-balance">
                  {currentSila.title}
                </h3>
                <p className="font-serif italic text-xl text-[#57534E] leading-relaxed text-pretty">
                  “{currentSila.essence}”
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#161616]/10 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#166534] font-semibold block">
                    Contoh Penerapan
                  </span>
                  <p className="text-xs text-[#161616] leading-relaxed">
                    {currentSila.example}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#161616]/10 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#B91C1C] font-semibold block">
                    Hindari Salah Tafsir
                  </span>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {currentSila.misread}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#161616]/[0.12] pt-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                <span className="text-[#57534E]">
                  Jangkar Konstitusi:{' '}
                  <strong className="text-[#161616] font-medium">
                    {currentSila.anchor}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const mod =
                      KNOWLEDGE_MODULES.find((m) => m.id === currentSila.moduleId) ??
                      KNOWLEDGE_MODULES[2];
                    openModule(mod);
                  }}
                  className={`text-xs uppercase tracking-[0.16em] text-[#B91C1C] hover:text-[#991B1B] font-medium underline underline-offset-4 rounded ${FOCUS_RING}`}
                >
                  Baca Modul Terkait
                </button>
              </div>
            </div>
          </div>

          <SilaHierarchyFlow />

          {/* Narrative Bridge to Chapter 04 */}
          <div className="pt-4 border-t border-[#161616]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif italic text-lg sm:text-xl text-[#57534E] max-w-xl">
              “Nilai yang indah tidak ada artinya sampai diuji dalam keputusan sehari-hari.”
            </p>
            <button
              type="button"
              onClick={() => scrollToChapter('implementasi')}
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#161616] hover:text-[#B91C1C] py-2 transition-colors rounded ${FOCUS_RING}`}
            >
              <span>Bab 04 · Implementasi</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 04 · IMPLEMENTASI & JEMBATAN SIMULASI                    */}
      {/* ================================================================ */}
      <section
        id="bab-implementasi"
        data-chapter="implementasi"
        ref={(el) => {
          sectionRefs.current.implementasi = el;
        }}
        className="scroll-mt-40 bg-[#F2EFE9]/65 border-t border-[#161616]/10 py-20 sm:py-28 px-6"
      >
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#166534] font-semibold">
              Bab 04 · Dari Teori ke Aksi Nyata
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#161616] text-balance">
              Penerapan Pancasila dalam ruang hidup sehari-hari.
            </h2>
          </div>

          {/* 4-Domain Visual Matrix */}
          <LifeDomainMatrix />

          {/* 3 Action Bridges directly into the platform's simulations */}
          <div className="space-y-4 pt-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#57534E] font-medium">
              Uji Pemahamanmu di Dunia Nyata
            </p>
            <div className="divide-y divide-[#161616]/[0.12] border-y border-[#161616]/[0.12]">
              {IMPLEMENTATION_BRIDGES.map((item) => (
                <div
                  key={item.title}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
                >
                  <div className="md:col-span-3 flex items-baseline gap-3 min-w-0">
                    <span className="text-xs text-[#8F6B24] font-medium tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium">
                      {item.tag}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-1 min-w-0">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#161616]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed text-pretty">
                      {item.desc}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => navigateTo(item.target, item.itemId)}
                      className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] hover:border-[#B91C1C] hover:text-[#B91C1C] text-xs font-medium text-[#161616] transition-colors shrink-0 ${FOCUS_RING}`}
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Visual Module Callout */}
          <div className="p-7 sm:p-10 rounded-lg bg-[#FFFFFF] border border-[#161616]/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
                Ingin Menggali Lebih Jauh?
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161616]">
                Jelajahi 7 Modul Visual Berinfografis
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed text-pretty">
                Lengkap dengan peta konsep, perbandingan dua sudut pandang, contoh nyata, kuis singkat, dan Mitra Sokratik, dirancang ringkas tanpa dinding teks.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerTab('index');
                setDrawerOpen(true);
              }}
              className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#161616] text-[#FFFFFF] hover:bg-[#B91C1C] text-xs uppercase tracking-[0.16em] font-medium transition-colors shrink-0 ${FOCUS_RING}`}
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Buka 7 Modul ({completedSet.size}/7)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer metadata line */}
      <footer className="max-w-5xl w-full mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E]">
        <span className="tabular-nums">Modul selesai: {completedSet.size} / 7</span>
        <span>Sumber primer: Risalah BPUPKI–PPKI & UUD NRI 1945</span>
      </footer>

      {/* Visual 7-Module Slide-Over Drawer */}
      <ReadingDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        size="wide"
        eyebrow={drawerTab === 'index' ? 'Kurikulum Visual' : activeModule.number}
        title={
          drawerTab === 'index' ? '7 Modul Filsafat Pancasila' : activeModule.title
        }
        subtitle={
          drawerTab === 'index'
            ? 'Dirancang sebagai peta visual interaktif, bukan dinding teks.'
            : activeModule.intro
        }
      >
        {drawerTab === 'index' ? (
          <div className="space-y-6">
            {/* Compact visual progress bar */}
            <div className="p-4 rounded-lg bg-[#F2EFE9]/75 border border-[#161616]/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161616]">
                  Progres Kurikulum
                </span>
                <span className="tabular-nums text-[#8F6B24] font-semibold">
                  {completedSet.size} / {KNOWLEDGE_MODULES.length} tuntas ({completionPct}%)
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#161616]/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#166534] transition-[width] duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            {/* Clean Visual Module Cards */}
            <div className="grid grid-cols-1 gap-3">
              {KNOWLEDGE_MODULES.map((mod) => {
                const done = completedSet.has(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => openModule(mod)}
                    className={`w-full text-left p-5 rounded-lg border bg-[#FFFFFF] hover:border-[#B91C1C] transition-colors flex items-start justify-between gap-4 group ${FOCUS_RING} ${
                      done ? 'border-[#166534]/35' : 'border-[#161616]/12'
                    }`}
                  >
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
                        <span className="text-[#B91C1C] font-semibold tabular-nums">
                          {mod.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {mod.durationMinutes} mnt
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {mod.sections.length} bagian
                        </span>
                      </div>
                      <p className="font-display font-bold text-lg sm:text-xl text-[#161616] group-hover:text-[#B91C1C] transition-colors">
                        {mod.title}
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed line-clamp-2">
                        {mod.keyTakeaways[0]}
                      </p>
                    </div>

                    <div className="shrink-0 mt-1">
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#166534] font-semibold">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Tuntas
                        </span>
                      ) : (
                        <ArrowRight
                          className="w-4 h-4 text-[#57534E] group-hover:text-[#B91C1C] group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <ModuleVisualReader
            modules={KNOWLEDGE_MODULES}
            activeModule={activeModule}
            completedSet={completedSet}
            selectedQuizOption={selectedQuizOption}
            wrongQuizOptions={wrongQuizOptions}
            quizFeedback={quizFeedback}
            onBackToIndex={() => setDrawerTab('index')}
            onSelectModule={openModule}
            onSubmitQuiz={submitModuleCheck}
          />
        )}
      </ReadingDrawer>
    </div>
  );
}
