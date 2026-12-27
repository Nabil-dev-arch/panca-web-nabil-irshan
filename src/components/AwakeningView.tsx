import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowDown, ArrowRight, Minus, Plus, RotateCcw } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PlatformSection } from '../types/platform';
import { GarudaMonument3D } from './three/GarudaMonument3D';
import { SilaEmblem } from './ui/SilaEmblems';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

type BalanceStance = 'left' | 'balanced' | 'right';

interface StanceOutcome {
  headline: string;
  protectedText: string;
  riskText: string;
}

interface TensionCase {
  id: string;
  num: string;
  title: string;
  pairLabel: string;
  prompt: string;
  leftPole: string;
  leftSila: string;
  rightPole: string;
  rightSila: string;
  outcomes: Record<BalanceStance, StanceOutcome>;
  synthesis: string;
  targetSection: PlatformSection;
  targetItemId: string;
  ctaLabel: string;
}

const TENSION_CASES: TensionCase[] = [
  {
    id: 'loyalty',
    num: '01',
    title: 'Sahabat Dekat vs. Dana Bersama',
    pairLabel: 'Sila II (Empati) & Sila V (Amanah)',
    prompt:
      'Bendahara sekaligus sahabat terbaikmu memakai dana kegiatan desa karena keluarganya terdesak utang. Audit kampus maju 48 jam.',
    leftPole: 'Tutup-tutupi demi Sahabat',
    leftSila: 'Sila II (Empati)',
    rightPole: 'Lapor Kaku Tanpa Ruang Perbaikan',
    rightSila: 'Sila V (Aturan)',
    outcomes: {
      left: {
        headline: 'Terlalu berat ke perlindungan pribadi',
        protectedText: 'Reputasi sahabat sementara aman dan konflik langsung bisa dihindari.',
        riskText: 'Catatan keuangan publik dipalsukan, kepercayaan warga rusak, dan masalah makin membesar saat audit.',
      },
      balanced: {
        headline: 'Titik tengah: jujur tapi tetap manusiawi',
        protectedText: 'Laporan keuangan tetap terbuka sesuai fakta dan dana warga kembali terjamin.',
        riskText: 'Memang terasa tidak nyaman di awal karena harus menghadapi sahabat secara jujur.',
      },
      right: {
        headline: 'Terlalu berat ke sanksi kaku',
        protectedText: 'Aturan tertulis ditegakkan cepat tanpa toleransi sedikit pun.',
        riskText: 'Persahabatan hancur dan sahabat kehilangan jalan untuk memperbaiki kesalahannya secara bermartabat.',
      },
    },
    synthesis:
      'Kesetiaan sejati menuntun sahabat mengakui keadaan apa adanya dan menyusun jadwal pengembalian dana secara terbuka.',
    targetSection: 'simulator',
    targetItemId: 'case-001-loyalty',
    ctaLabel: 'Mainkan Kasus 001 di Dilema Moral',
  },
  {
    id: 'majority',
    num: '02',
    title: 'Suara Mayoritas vs. Hak Dasar',
    pairLabel: 'Sila IV (Musyawarah) & Sila II (Hak Setara)',
    prompt:
      'Rapat mahasiswa memutuskan 312 lawan 88 membatalkan pentas budaya minoritas demi mencegah keributan komentar anonim.',
    leftPole: 'Ikuti Suara 78% Saja',
    leftSila: 'Voting Kuorum',
    rightPole: 'Abaikan Kekhawatiran Warga',
    rightSila: 'Prinsip Kaku',
    outcomes: {
      left: {
        headline: 'Terlalu berat ke angka terbanyak',
        protectedText: 'Keputusan cepat selesai dan panitia merasa aman dari ancaman komentar anonim.',
        riskText: 'Suara mayoritas dipakai mencabut hak ekspresi kelompok kecil yang dijamin UUD 1945.',
      },
      balanced: {
        headline: 'Titik tengah: hak dijaga, keamanan disiapkan',
        protectedText: 'Pentas budaya tetap berjalan dengan pengamanan terbuka serta dialog bersama panitia.',
        riskText: 'Membutuhkan kerja ekstra untuk mengawal ruang aman dan meredam isu liar.',
      },
      right: {
        headline: 'Terlalu berat ke prinsip tanpa dialog',
        protectedText: 'Hak tampil kelompok minoritas tetap dipertahankan secara tegas.',
        riskText: 'Kecemasan peserta yang takut terjadi kericuhan tidak didengar sehingga ketegangan makin naik.',
      },
    },
    synthesis:
      'Demokrasi Pancasila tidak berhenti di hitungan voting: hak dasar warga tetap dilindungi sambil mengelola keamanan bersama.',
    targetSection: 'court',
    targetItemId: 'court-001-majority',
    ctaLabel: 'Sidangkan Perkara di Pengadilan Rakyat',
  },
  {
    id: 'development',
    num: '03',
    title: 'Proyek Pelabuhan vs. Hidup Nelayan',
    pairLabel: 'Kemajuan Ekonomi & Pasal 33 UUD 1945',
    prompt:
      'Pelabuhan baru menaikkan pendapatan daerah 35%, tetapi menggusur 220 keluarga nelayan jauh dari laut dengan ganti bangunan saja.',
    leftPole: 'Kebut Proyek Kota',
    leftSila: 'Pertumbuhan Cepat',
    rightPole: 'Tolak Semua Pembangunan',
    rightSila: 'Status Quo',
    outcomes: {
      left: {
        headline: 'Terlalu berat ke target ekonomi',
        protectedText: 'Jadwal proyek cepat rampung dan distribusi logistik kota menjadi lebih efisien.',
        riskText: 'Ratusan keluarga nelayan kehilangan akses laut dan jatuh ke kemiskinan baru.',
      },
      balanced: {
        headline: 'Titik tengah: pembangunan yang merangkul warga',
        protectedText: 'Pelabuhan tetap berjalan dan dermaga nelayan inklusif ikut dibangun dalam satu rencana.',
        riskText: 'Memerlukan tambahan anggaran sekitar 3,8% dan waktu musyawarah yang lebih panjang.',
      },
      right: {
        headline: 'Terlalu berat menolak perubahan',
        protectedText: 'Kehidupan lama nelayan tidak terganggu dalam jangka pendek.',
        riskText: 'Daerah kehilangan peluang perbaikan ekonomi dan akses logistik yang bermanfaat bagi masyarakat luas.',
      },
    },
    synthesis:
      'Kemajuan daerah dan nafkah rakyat tidak harus saling meniadakan. Tambahan 3,8% anggaran cukup untuk memulihkan akses laut warga.',
    targetSection: 'court',
    targetItemId: 'court-002-development',
    ctaLabel: 'Uji Bukti di Pengadilan Pembangunan',
  },
];

interface SilaLedgerItem {
  numeral: string;
  silaNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  essence: string;
  philosophy: string;
  constitution: string;
  dailyTests: string[];
  moduleId: string;
}

const SILA_LEDGER: SilaLedgerItem[] = [
  {
    numeral: 'I',
    silaNumber: 1,
    title: 'Ketuhanan Yang Maha Esa',
    essence: 'Spiritualitas etis yang menjamin ruang ibadah merdeka tanpa paksaan.',
    philosophy:
      'Keyakinan transenden menjadi sumber tanggung jawab moral sekaligus melarang penggunaan dalih agama untuk merendahkan sesama warga.',
    constitution: 'Pasal 28E Ayat (1) & Pasal 29 Ayat (1)–(2) UUD NRI 1945.',
    dailyTests: [
      'Menjaga ketenangan dan ruang aman beribadah bagi tetangga yang berbeda keyakinan.',
      'Tidak memaksakan keyakinan pribadi atau menyebarkan ujaran kebencian bernuansa agama di media sosial.',
      'Menghormati jadwal ibadah teman atau rekan kerja saat menyusun agenda kegiatan bersama.',
    ],
    moduleId: 'mod-3-principles',
  },
  {
    numeral: 'II',
    silaNumber: 2,
    title: 'Kemanusiaan yang Adil & Beradab',
    essence: 'Martabat setiap manusia berdiri di atas status sosial, kekayaan, dan kuasa.',
    philosophy:
      'Keadaban menolak perundungan, diskriminasi, serta perlakuan hukum tajam ke bawah tetapi tumpul ke pemegang kuasa.',
    constitution: 'Bab XA Hak Asasi Manusia (Pasal 28A–28J) & Pasal 27 Ayat (1) UUD 1945.',
    dailyTests: [
      'Tidak tinggal diam saat melihat teman sebaya atau pekerja dirundung atau diperlakukan tidak adil.',
      'Menggunakan bahasa yang sopan dan memanusiakan lawan bicara, bahkan ketika berbeda pendapat.',
      'Ikut membantu korban bencana atau warga yang membutuhkan tanpa membedakan latar belakang.',
    ],
    moduleId: 'mod-5-moral',
  },
  {
    numeral: 'III',
    silaNumber: 3,
    title: 'Persatuan Indonesia',
    essence: 'Kebersamaan yang adil dalam keberagaman, bukan penyeragaman atau pembungkaman.',
    philosophy:
      'Persatuan tumbuh dari rasa diperlakukan setara sebagai pemilik sah republik, bukan dari menekan kritik berbasis data.',
    constitution: 'Pasal 1 Ayat (1), Pasal 32 & Semboyan Bhinneka Tunggal Ika (Pasal 36A).',
    dailyTests: [
      'Mengkritik kebijakan publik dengan data dan fakta sambil menolak provokasi perpecahan.',
      'Bangga memakai, mendukung, dan mempromosikan produk serta karya lokal dari berbagai daerah.',
      'Berteman dan bekerja sama secara setara lintas suku, daerah, dan latar belakang budaya.',
    ],
    moduleId: 'mod-2-history',
  },
  {
    numeral: 'IV',
    silaNumber: 4,
    title: 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan',
    essence: 'Musyawarah rasional yang mendengar pihak terdampak sebelum memutus.',
    philosophy:
      'Kedaulatan rakyat dibatasi akal sehat konstitusional: suara 50%+1 tidak sah digunakan untuk merampas hak dasar minoritas.',
    constitution: 'Pasal 1 Ayat (2) & Pasal 28E Ayat (3) UUD NRI 1945.',
    dailyTests: [
      'Memberi kesempatan bicara kepada pihak yang terdampak sebelum mengambil keputusan rapat.',
      'Mengutamakan musyawarah yang tenang dan masuk akal daripada memaksakan kehendak suara terbanyak.',
      'Menerima dan menjalankan hasil keputusan bersama dengan tanggung jawab penuh.',
    ],
    moduleId: 'mod-7-critical',
  },
  {
    numeral: 'V',
    silaNumber: 5,
    title: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    essence: 'Sumber daya dan hukum bekerja memuliakan kesejahteraan bersama.',
    philosophy:
      'Menuntut keadilan distributif: hasil pembangunan dan akses layanan dasar tidak boleh hanya dinikmati segelintir elite.',
    constitution: 'Pasal 33 Ayat (1)–(3) & Pasal 34 UUD NRI 1945.',
    dailyTests: [
      'Jujur dalam mengelola kas organisasi atau anggaran publik tanpa mark-up dan manipulasi.',
      'Menghargai hasil kerja orang lain serta memberi upah atau imbalan secara adil.',
      'Menggunakan fasilitas umum dengan tertib dan menjaga agar tetap layak dipakai bersama.',
    ],
    moduleId: 'mod-6-contemporary',
  },
];

interface SpaceShowcaseItem {
  id: string;
  num: string;
  section: PlatformSection;
  title: string;
  summary: string;
  meta: string;
  imagePath?: string;
  imageAlt?: string;
  caption: string;
  ctaLabel: string;
}

const EXPERIENCE_SPACES: SpaceShowcaseItem[] = [
  {
    id: 'sp-knowledge',
    num: '01',
    section: 'knowledge',
    title: 'Peta Pengetahuan & 7 Modul',
    summary:
      'Pahami definisi, sejarah 81 hari BPUPKI–PPKI, anatomi lima sila, dan kerangka filsafat dalam sajian infografis interaktif.',
    meta: '4 Bab Terhubung · 7 Modul · Infografis',
    imagePath: '/images/scene-bpupki.webp',
    imageAlt: 'Ilustrasi Sidang BPUPKI 1945',
    caption: 'Arsip visual Sidang BPUPKI, Mei–Juni 1945',
    ctaLabel: 'Buka Peta Pengetahuan',
  },
  {
    id: 'sp-dilemma',
    num: '02',
    section: 'simulator',
    title: 'Simulator Dilema Moral',
    summary:
      'Delapan konflik nyata kampus, keluarga, algoritma AI, dan ruang digital dengan cabang keputusan serta konsekuensi jangka panjang.',
    meta: '8 Skenario · Cabang Konsekuensi · Skor Etis',
    imagePath: '/images/scene-dilemma.webp',
    imageAlt: 'Ilustrasi konflik dilema moral mahasiswa',
    caption: 'Simulasi konflik kepentingan di organisasi & ruang publik',
    ctaLabel: 'Masuk Dilema Moral',
  },
  {
    id: 'sp-court',
    num: '03',
    section: 'court',
    title: 'Pengadilan Rakyat',
    summary:
      'Tetapkan bukti kunci, uji saksi di bawah sumpah, rujuk pasal UUD 1945, lalu ketuk palu atas lima sengketa konstitusional.',
    meta: '5 Perkara · 4 Babak Wajib · Evaluasi Putusan',
    imagePath: '/images/scene-courtroom.webp',
    imageAlt: 'Ilustrasi ruang sidang Pengadilan Rakyat',
    caption: 'Ruang sidang konstitusi warga negara',
    ctaLabel: 'Buka Ruang Sidang',
  },
  {
    id: 'sp-arena',
    num: '04',
    section: 'arena',
    title: 'Arena Gim & Kalibrasi Nilai',
    summary:
      'Uji ketangkasan memisahkan mitos vs. fakta hukum, tautkan sila dengan pasal UUD 1945, dan ukur posisi kebijakan di spektrum nilai.',
    meta: '3 Mode Gim · Ulasan Langsung · Radar Sila',
    caption: 'Latihan cepat konstitusi tanpa hafalan kaku',
    ctaLabel: 'Mainkan Arena Gim',
  },
];

const FOOTER_LINKS: { label: string; section: PlatformSection }[] = [
  { label: 'Pengetahuan', section: 'knowledge' },
  { label: 'Dilema', section: 'simulator' },
  { label: 'Pengadilan', section: 'court' },
  { label: 'Arena', section: 'arena' },
  { label: 'Jejak', section: 'journey' },
  { label: 'Arsip', section: 'archive' },
];

/**
 * THE AWAKENING, Original Swiss-Nusantara editorial exhibition architecture:
 * 1) Asymmetric Hero with CSS 3D Garuda relief & masked headline typography
 * 2) High-contrast Charcoal Ink Tension Balance Studio (interactive dilemma pulse)
 * 3) Open Typographic Broadsheet of Lima Sila (CSS grid-row accordion, no neon cards)
 * 4) Shared Specimen Exhibition Directory uniting all 4 interactive worlds
 */
export function AwakeningView({
  onReplayIntro,
}: {
  onReplayIntro?: () => void;
}) {
  const { reducedMotion, navigateTo } = usePlatform();
  const { scrollYProgress } = useScroll();
  const [scrollVal, setScrollVal] = useState(0);

  // Interactive Band 2 state
  const [activeTensionIdx, setActiveTensionIdx] = useState(0);
  const [stance, setStance] = useState<BalanceStance>('balanced');

  // Interactive Band 3 state (only 1 open cleanly at a time)
  const [openSila, setOpenSila] = useState<number>(0);

  // Interactive Band 4 shared plate state
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    let last = -1;
    return scrollYProgress.on('change', (v) => {
      if (Math.abs(v - last) >= 0.01 || v === 0 || v === 1) {
        last = v;
        setScrollVal(v);
      }
    });
  }, [scrollYProgress, reducedMotion]);

  const activeTension = TENSION_CASES[activeTensionIdx];
  const activeSpace = EXPERIENCE_SPACES[activeSpaceIdx];
  const activeOutcome = activeTension.outcomes[stance];
  const beamAngle = stance === 'left' ? -10 : stance === 'right' ? 10 : 0;

  return (
    <div className="relative bg-[#F9F8F5] text-[#161616]">
      {/* ================================================================= */}
      {/* BAND 1 · GERBANG UTAMA                                            */}
      {/* ================================================================= */}
      <section
        id="world-awakening"
        className="min-h-[100svh] flex flex-col justify-between pt-[4.5rem] sm:pt-20 pb-6 px-5 sm:px-10 lg:px-14 bg-[#F9F8F5]"
      >
        <div className="my-auto max-w-[1280px] w-full mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center">
          {/* Left Editorial Display Column, sits below Garuda on mobile, left on desktop */}
          <div className="contents lg:block lg:col-span-6 lg:space-y-6 lg:text-left">
            <h1 className="order-1 lg:order-none text-center lg:text-left font-display text-[2.35rem] sm:text-5xl lg:text-[4.35rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#161616]">
              {[
                { text: 'Kamu..', delay: 0 },
                { text: 'sebenarnya', delay: 0.08 },
              ].map((line) => (
                <span key={line.text} className="block overflow-hidden pb-1.5 -mb-1.5">
                  <motion.span
                    initial={reducedMotion ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.72,
                      delay: reducedMotion ? 0 : line.delay,
                      ease: EDITORIAL_EASE,
                    }}
                    className="block"
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-2 -mb-2">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.72,
                    delay: reducedMotion ? 0 : 0.16,
                    ease: EDITORIAL_EASE,
                  }}
                  className="block font-serif italic font-medium tracking-[-0.02em] text-[#B91C1C]"
                >
                  bela apa?
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="order-3 lg:order-none text-center lg:text-left font-sans text-[0.95rem] sm:text-[1.1rem] leading-[1.62] text-[#57534E] text-pretty max-w-[44ch] mx-auto lg:mx-0"
            >
              Lima sila bukan sekadar teks upacara. Uji nilaimu saat loyalitas, suara terbanyak, dan hukum saling berhadap-hadapan.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.3,
                ease: EDITORIAL_EASE,
              }}
              className="order-4 lg:order-none pt-1 sm:pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => navigateTo('simulator', 'case-001-loyalty')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white font-sans text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <span>Uji Nurani Pertama</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#world-tension"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#161616]/20 hover:border-[#161616] text-[#161616] font-sans text-sm font-medium transition-colors hover:bg-[#F2EFE9]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <span>Lihat Lab Ketegangan</span>
              </a>
            </motion.div>
          </div>

          {/* Right Signature Relief Plate: Prominently at TOP on mobile/Android, right on desktop */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              delay: reducedMotion ? 0 : 0.1,
              ease: EDITORIAL_EASE,
            }}
            className="order-2 lg:order-none lg:col-span-6 flex flex-col items-center justify-center gap-1.5 sm:gap-2"
          >
            <GarudaMonument3D
              reducedMotion={reducedMotion}
              scrollProgress={scrollVal}
              fallbackImagePath="/images/garuda-emblem.webp"
              fallbackImageAlt="Lambang Negara Garuda Pancasila"
            />
            <p className="text-[11px] sm:text-xs text-[#57534E] font-serif italic">
              Garuda Pancasila · Bhinneka Tunggal Ika
            </p>
          </motion.div>
        </div>

        {/* Bottom Hairline Chapter Anchor Strip */}
        <div className="max-w-[1280px] w-full mx-auto mt-6 pt-4 border-t border-[#161616]/12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#world-tension"
              className="inline-flex items-center gap-2 text-xs text-[#57534E] hover:text-[#161616] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C] rounded-sm"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
              <span>Gulir ke Lab Ketegangan</span>
            </a>

            {onReplayIntro && !reducedMotion && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 text-xs text-[#8F6B24] hover:text-[#161616] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C] rounded-sm"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Putar Pembuka Garuda</span>
              </button>
            )}
          </div>

          <div className="hidden md:flex items-center gap-7 text-xs">
            {[
              { href: '#world-tension', num: '01', label: 'Benturan Nilai' },
              { href: '#world-sila', num: '02', label: 'Anatomi Lima Sila' },
              { href: '#world-spaces', num: '03', label: 'Empat Ruang Ujian' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 text-[#57534E] hover:text-[#161616] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C] rounded-sm"
              >
                <span className="tabular-nums text-[#8F6B24] font-medium">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 2 · TIMBANGAN NILAI INTERAKTIF (High-contrast Charcoal Studio) */}
      {/* ================================================================= */}
      <section
        id="world-tension"
        className="scroll-mt-20 bg-[#161616] text-[#F9F8F5] py-20 sm:py-28 px-6 sm:px-10 lg:px-14 border-t border-[#161616]"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F9F8F5]/15 pb-8">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] max-w-xl text-balance">
              Dua hal baik,{' '}
              <span className="font-serif italic font-normal text-[#E5C17B]">satu keputusan sulit.</span>
            </h2>
            <p className="text-sm text-[#F9F8F5]/70 max-w-sm leading-relaxed text-pretty">
              Pilih kasus di kiri, lalu miringkan timbangan di kanan untuk melihat akibat jika kita terlalu berat ke satu sisi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Case selector */}
            <div
              role="tablist"
              aria-label="Pilih skenario benturan nilai"
              className="lg:col-span-4 divide-y divide-[#F9F8F5]/15 border-y border-[#F9F8F5]/15"
            >
              {TENSION_CASES.map((item, idx) => {
                const selected = idx === activeTensionIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTensionIdx(idx);
                      setStance('balanced');
                    }}
                    className={`w-full text-left py-5 px-3 transition-colors flex items-start gap-4 border-l-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E5C17B] ${
                      selected
                        ? 'border-l-[#E5C17B] bg-[#F9F8F5]/[0.05]'
                        : 'border-l-transparent hover:bg-[#F9F8F5]/[0.03]'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium tabular-nums pt-1 ${
                        selected ? 'text-[#E5C17B]' : 'text-[#F9F8F5]/45'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p
                        className={`font-display text-lg font-bold leading-snug tracking-[-0.015em] ${
                          selected ? 'text-[#F9F8F5]' : 'text-[#F9F8F5]/75'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-[#F9F8F5]/55">{item.pairLabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Balance Beam Diagram + Clear Outcomes */}
            <div className="lg:col-span-8 space-y-7" aria-live="polite">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#E5C17B]">{activeTension.pairLabel}</p>
                <p className="font-serif italic text-xl sm:text-2xl leading-[1.35] text-[#F9F8F5] text-pretty">
                  “{activeTension.prompt}”
                </p>
              </div>

              {/* Interactive SVG Timbangan Nilai */}
              <div className="rounded-xl border border-[#F9F8F5]/12 bg-[#F9F8F5]/[0.03] px-4 sm:px-6 pt-5 pb-5 space-y-4">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-[#F9F8F5]/60">
                  <span className={stance === 'left' ? 'text-[#F87171]' : ''}>
                    {activeTension.leftSila}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] transition-colors ${
                      stance === 'balanced'
                        ? 'bg-[#E5C17B]/20 text-[#E5C17B]'
                        : 'bg-[#B91C1C]/25 text-[#FCA5A5]'
                    }`}
                  >
                    {stance === 'balanced' ? 'Seimbang' : 'Timbangan Miring'}
                  </span>
                  <span className={stance === 'right' ? 'text-[#F87171]' : ''}>
                    {activeTension.rightSila}
                  </span>
                </div>

                <svg
                  viewBox="0 0 600 185"
                  className="w-full h-auto overflow-visible select-none"
                  role="img"
                  aria-label={`Diagram timbangan antara ${activeTension.leftPole} dan ${activeTension.rightPole}`}
                >
                  {/* Base line */}
                  <line x1="210" y1="168" x2="390" y2="168" stroke="#F9F8F5" strokeOpacity="0.25" strokeWidth="2" />
                  {/* Fulcrum column */}
                  <path
                    d="M286 168 L300 120 L314 168 Z"
                    fill={stance === 'balanced' ? '#E5C17B' : '#F9F8F5'}
                    fillOpacity={stance === 'balanced' ? '0.95' : '0.35'}
                    style={{ transition: 'fill 350ms ease, fill-opacity 350ms ease' }}
                  />
                  {/* Tilting beam group */}
                  <g
                    transform={`rotate(${beamAngle} 300 116)`}
                    style={{ transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                  >
                    <line
                      x1="96"
                      y1="116"
                      x2="504"
                      y2="116"
                      stroke={stance === 'balanced' ? '#E5C17B' : '#F87171'}
                      strokeWidth="4"
                      strokeLinecap="round"
                      style={{ transition: 'stroke 350ms ease' }}
                    />
                    <circle
                      cx="96"
                      cy="116"
                      r="6"
                      fill={stance === 'left' ? '#B91C1C' : '#E5C17B'}
                      style={{ transition: 'fill 350ms ease' }}
                    />
                    <circle
                      cx="504"
                      cy="116"
                      r="6"
                      fill={stance === 'right' ? '#B91C1C' : '#E5C17B'}
                      style={{ transition: 'fill 350ms ease' }}
                    />

                    {/* Left Pan (clickable) */}
                    <g
                      transform={`rotate(${-beamAngle} 96 116)`}
                      onClick={() => setStance('left')}
                      className="cursor-pointer"
                      style={{ transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                    >
                      <line x1="96" y1="116" x2="96" y2="86" stroke="#F9F8F5" strokeOpacity="0.4" strokeWidth="1.5" />
                      <rect
                        x="16"
                        y="32"
                        width="160"
                        height="54"
                        rx="10"
                        fill={stance === 'left' ? '#B91C1C' : '#232326'}
                        stroke={stance === 'left' ? '#F87171' : '#F9F8F5'}
                        strokeOpacity={stance === 'left' ? '1' : '0.25'}
                        strokeWidth={stance === 'left' ? '2' : '1'}
                        style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
                      />
                      <foreignObject x="24" y="36" width="144" height="46">
                        <div className="w-full h-full flex items-center justify-center text-center text-[11px] font-semibold leading-tight text-[#F9F8F5]">
                          {activeTension.leftPole}
                        </div>
                      </foreignObject>
                    </g>

                    {/* Right Pan (clickable) */}
                    <g
                      transform={`rotate(${-beamAngle} 504 116)`}
                      onClick={() => setStance('right')}
                      className="cursor-pointer"
                      style={{ transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                    >
                      <line x1="504" y1="116" x2="504" y2="86" stroke="#F9F8F5" strokeOpacity="0.4" strokeWidth="1.5" />
                      <rect
                        x="424"
                        y="32"
                        width="160"
                        height="54"
                        rx="10"
                        fill={stance === 'right' ? '#B91C1C' : '#232326'}
                        stroke={stance === 'right' ? '#F87171' : '#F9F8F5'}
                        strokeOpacity={stance === 'right' ? '1' : '0.25'}
                        strokeWidth={stance === 'right' ? '2' : '1'}
                        style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
                      />
                      <foreignObject x="432" y="36" width="144" height="46">
                        <div className="w-full h-full flex items-center justify-center text-center text-[11px] font-semibold leading-tight text-[#F9F8F5]">
                          {activeTension.rightPole}
                        </div>
                      </foreignObject>
                    </g>
                  </g>

                  {/* Center Pivot Node (clickable) */}
                  <g onClick={() => setStance('balanced')} className="cursor-pointer">
                    <circle
                      cx="300"
                      cy="116"
                      r="10"
                      fill={stance === 'balanced' ? '#E5C17B' : '#161616'}
                      stroke="#E5C17B"
                      strokeWidth="2.5"
                      style={{ transition: 'fill 300ms ease' }}
                    />
                  </g>
                </svg>

                {/* 3-position clear control */}
                <div
                  role="group"
                  aria-label="Geser posisi timbangan nilai"
                  className="grid grid-cols-3 gap-2 pt-1"
                >
                  {(
                    [
                      { key: 'left', label: 'Berat ke Kiri' },
                      { key: 'balanced', label: 'Titik Tengah' },
                      { key: 'right', label: 'Berat ke Kanan' },
                    ] as const
                  ).map((opt) => {
                    const active = stance === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStance(opt.key)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C17B] ${
                          active
                            ? opt.key === 'balanced'
                              ? 'bg-[#E5C17B] text-[#161616]'
                              : 'bg-[#B91C1C] text-white'
                            : 'bg-[#F9F8F5]/[0.06] text-[#F9F8F5]/75 hover:text-[#F9F8F5] hover:bg-[#F9F8F5]/[0.1]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Outcome Breakdown */}
              <div className="space-y-4">
                <p
                  className={`font-display text-lg font-bold ${
                    stance === 'balanced' ? 'text-[#E5C17B]' : 'text-[#FCA5A5]'
                  }`}
                >
                  {activeOutcome.headline}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#F9F8F5]/15">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#E5C17B]">Yang terjaga</p>
                    <p className="text-sm text-[#F9F8F5]/90 leading-relaxed text-pretty">
                      {activeOutcome.protectedText}
                    </p>
                  </div>
                  <div className="space-y-1.5 sm:border-l sm:border-[#F9F8F5]/15 sm:pl-6">
                    <p className="text-xs font-semibold text-[#F87171]">Risiko yang muncul</p>
                    <p className="text-sm text-[#F9F8F5]/85 leading-relaxed text-pretty">
                      {activeOutcome.riskText}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F9F8F5]/15 space-y-1.5">
                  <p className="text-xs font-semibold text-[#F9F8F5]/60">Jalan tengah Pancasila</p>
                  <p className="text-sm text-[#F9F8F5] leading-relaxed text-pretty">
                    {activeTension.synthesis}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigateTo(activeTension.targetSection, activeTension.targetItemId)
                  }
                  className="group inline-flex items-center gap-2.5 pb-1 border-b border-[#E5C17B]/60 hover:border-[#E5C17B] text-sm font-medium text-[#E5C17B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C17B] rounded-sm"
                >
                  <span>{activeTension.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 3 · ANATOMI LIMA SILA (Open Broadsheet Accordion, No Boxes) */}
      {/* ================================================================= */}
      <section
        id="world-sila"
        className="scroll-mt-20 bg-[#F9F8F5] text-[#161616] py-20 sm:py-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] max-w-lg text-balance">
              Lima batu sendi,{' '}
              <span className="font-serif italic font-normal text-[#B91C1C]">satu sistem utuh.</span>
            </h2>
            <p className="text-sm text-[#57534E] max-w-sm leading-relaxed text-pretty">
              Ketuk setiap sila untuk melihat dasar filosofis, pasal UUD 1945, serta ujian nyatanya di tengah masyarakat.
            </p>
          </div>

          <div className="border-t border-[#161616]/15 divide-y divide-[#161616]/15 border-b">
            {SILA_LEDGER.map((item, idx) => {
              const isOpen = openSila === idx;
              return (
                <div
                  key={item.numeral}
                  className={`transition-colors border-l-2 ${
                    isOpen
                      ? 'border-l-[#B91C1C] bg-[#F2EFE9]/55'
                      : 'border-l-transparent hover:bg-[#F2EFE9]/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSila(isOpen ? -1 : idx)}
                    className="w-full text-left py-6 px-4 sm:px-6 grid grid-cols-12 items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C]"
                  >
                    <span className="col-span-2 sm:col-span-1 font-serif text-3xl sm:text-4xl font-normal text-[#B91C1C] tabular-nums">
                      {item.numeral}
                    </span>

                    <div className="col-span-8 sm:col-span-9 min-w-0 space-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#161616] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed text-pretty">
                        {item.essence}
                      </p>
                    </div>

                    <div className="col-span-2 flex items-center justify-end gap-3 text-[#57534E]">
                      <span className="hidden sm:inline-block text-[#8F6B24]">
                        <SilaEmblem
                          silaNumber={item.silaNumber}
                          className={`w-8 h-8 transition-transform duration-300 ${
                            isOpen ? 'scale-110 text-[#B91C1C]' : ''
                          }`}
                        />
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  </button>

                  <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-6 pb-7 pt-2 sm:pl-[calc(8.333%+1.5rem)] space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#161616]/10 text-sm">
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold text-[#8F6B24]">
                              Makna Filosofis
                            </p>
                            <p className="text-xs sm:text-[13px] text-[#161616] leading-relaxed text-pretty">
                              {item.philosophy}
                            </p>
                          </div>
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold text-[#8F6B24]">
                              Jangkar UUD 1945
                            </p>
                            <p className="text-xs sm:text-[13px] text-[#161616] leading-relaxed text-pretty">
                              {item.constitution}
                            </p>
                          </div>
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold text-[#B91C1C]">
                              Ujian Nyata Hari Ini
                            </p>
                            <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#161616] leading-relaxed list-disc pl-4">
                              {item.dailyTests.map((example, exIdx) => (
                                <li key={exIdx} className="text-pretty">
                                  {example}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={() => navigateTo('knowledge', item.moduleId)}
                            className="inline-flex items-center gap-2 text-xs font-medium text-[#B91C1C] hover:text-[#991B1B] underline underline-offset-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
                          >
                            <span>Pelajari lebih dalam di Peta Pengetahuan</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 4 · EMPAT RUANG UJIAN (Shared Specimen Exhibition Directory) */}
      {/* ================================================================= */}
      <section
        id="world-spaces"
        className="scroll-mt-20 bg-[#F2EFE9] text-[#161616] border-t border-[#161616]/12 py-20 sm:py-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] max-w-lg text-balance">
              Empat ruang untuk{' '}
              <span className="font-serif italic font-normal text-[#B91C1C]">menguji</span> keyakinanmu.
            </h2>
            <p className="text-sm text-[#57534E] max-w-sm leading-relaxed text-pretty">
              Tidak perlu berurutan kaku, arahkan atau pilih ruang di sebelah kiri untuk melihat pratinjaunya lalu langsung masuk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Architectural Interactive Directory */}
            <div className="lg:col-span-5 divide-y divide-[#161616]/12 border-y border-[#161616]/12">
              {EXPERIENCE_SPACES.map((space, idx) => {
                const active = idx === activeSpaceIdx;
                return (
                  <div
                    key={space.id}
                    onMouseEnter={() => setActiveSpaceIdx(idx)}
                    className={`py-5 px-3 transition-colors border-l-2 ${
                      active
                        ? 'border-l-[#B91C1C] bg-[#F9F8F5]/80'
                        : 'border-l-transparent hover:bg-[#F9F8F5]/40'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveSpaceIdx(idx)}
                        aria-current={active ? 'true' : undefined}
                        className="w-full text-left flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                      >
                        <span
                          className={`text-xs font-medium tabular-nums pt-1 ${
                            active ? 'text-[#B91C1C]' : 'text-[#8F6B24]'
                          }`}
                        >
                          {space.num}
                        </span>
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#161616] leading-snug">
                            {space.title}
                          </h3>
                          <p className="text-xs text-[#57534E] leading-relaxed text-pretty">
                            {space.summary}
                          </p>
                          <span className="block pt-1 text-[11px] font-mono text-[#8F6B24]">
                            {space.meta}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo(space.section)}
                        className="lg:hidden shrink-0 mt-1 text-xs font-medium text-[#B91C1C] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                      >
                        Masuk →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: One Shared Specimen Plate (No 3x duplicate stacked image cards!) */}
            <div className="lg:col-span-7 space-y-5">
              <figure className="rounded-xl overflow-hidden border border-[#161616]/12 bg-white">
                {activeSpace.imagePath ? (
                  <img
                    src={activeSpace.imagePath}
                    alt={activeSpace.imageAlt}
                    width={1200}
                    height={675}
                    decoding="async"
                    className="w-full aspect-[16/9] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/9] bg-[#161616] text-[#F9F8F5] p-8 sm:p-10 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-[#E5C17B] tabular-nums">
                      <span>04 · Arena Gim & Kalibrasi Nilai</span>
                      <span>3 Mode Latihan</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 border-y border-[#F9F8F5]/15 py-6">
                      <div>
                        <p className="font-serif text-lg sm:text-xl">Mitos vs Fakta</p>
                        <p className="text-xs text-[#F9F8F5]/65 mt-1">
                          Uji klaim hukum & risalah 1945
                        </p>
                      </div>
                      <div className="border-l border-[#F9F8F5]/15 pl-4">
                        <p className="font-serif text-lg sm:text-xl">Rangkai Pasal</p>
                        <p className="text-xs text-[#F9F8F5]/65 mt-1">
                          Tautkan 5 sila ke UUD 1945
                        </p>
                      </div>
                      <div className="border-l border-[#F9F8F5]/15 pl-4">
                        <p className="font-serif text-lg sm:text-xl">Spektrum Nilai</p>
                        <p className="text-xs text-[#F9F8F5]/65 mt-1">
                          Kalibrasi batas hak & ketertiban
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#F9F8F5]/60">
                      Umpan balik konstitusional langsung tiap jawaban
                    </p>
                  </div>
                )}

                <figcaption className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#161616]/10 bg-white">
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-lg font-bold text-[#161616]">
                      {activeSpace.title}
                    </p>
                    <p className="text-xs text-[#57534E]">{activeSpace.caption}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo(activeSpace.section)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#B91C1C] text-white text-xs font-medium transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <span>{activeSpace.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION · TIM PENGEMBANG WEB                                      */}
      {/* ================================================================= */}
      <section
        id="world-developers"
        className="border-t border-[#161616]/12 bg-[#F2EFE9]/55 py-16 sm:py-20 px-6 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#B91C1C]">
                Tim Pengembang
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#161616]">
                Di balik layar platform ini
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E] max-w-md leading-relaxed">
              Dirancang dan dibangun agar pembelajaran Pancasila terasa hidup, jujur, dan mudah dipahami siapa saja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: 'Nabil Abdul Muqtadir',
                role: 'Developer Utama',
                note: 'Bertanggung jawab atas arsitektur utama, desain antarmuka, animasi interaktif, dan integrasi fitur inti.',
                initials: 'NA',
                photo: '/images/dev-nabil.webp',
                isLead: true,
                github: 'https://github.com/Nabil-dev-arch',
                instagram: 'https://instagram.com/nfluxdrive',
                linkedin: 'https://linkedin.com/in/nabil-abdul-muqtadir-a61994458',
              },
              {
                name: 'M. Irshan Pratama',
                role: 'Developer Pendamping',
                note: 'Mendukung pengembangan konten edukasi, pengujian alur pengguna, dan penyempurnaan pengalaman belajar.',
                initials: 'IP',
                photo: '/images/dev-irshan.webp',
                isLead: false,
                github: 'https://github.com/irshanpratama',
                instagram: 'https://instagram.com/irshanpratama',
                linkedin: 'https://linkedin.com/in/irshanpratama',
              },
            ].map((dev) => (
              <article
                key={dev.name}
                className={`rounded-2xl border p-6 sm:p-8 bg-white flex flex-col justify-between gap-6 ${
                  dev.isLead ? 'border-[#8F6B24]/55 shadow-[0_14px_36px_rgba(143,107,36,0.1)]' : 'border-[#161616]/14'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
                  <div
                    role="img"
                    aria-label={`Foto profil ${dev.name}`}
                    className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex items-center justify-center shrink-0 ${
                      dev.isLead
                        ? 'bg-gradient-to-br from-[#1C1B18] to-[#2A2620] border-[#8F6B24]/70 text-[#E5C17B]'
                        : 'bg-gradient-to-br from-[#F2EFE9] to-[#E6E2D8] border-[#161616]/20 text-[#57534E]'
                    }`}
                  >
                    <img
                      src={dev.photo}
                      alt={`Foto ${dev.name}`}
                      width={512}
                      height={512}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161616]">
                        {dev.name}
                      </h3>
                      <span
                        className={`text-[10px] uppercase tracking-[0.14em] font-semibold px-2.5 py-0.5 rounded-full ${
                          dev.isLead
                            ? 'bg-[#8F6B24]/15 text-[#8F6B24]'
                            : 'bg-[#161616]/8 text-[#57534E]'
                        }`}
                      >
                        {dev.role}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {dev.note}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#161616]/10 text-xs font-medium">
                  <a
                    href={dev.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#161616]/15 hover:border-[#161616] hover:bg-[#161616] hover:text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                    </svg>
                    <span>GitHub</span>
                  </a>
                  <a
                    href={dev.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#161616]/15 hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                  <a
                    href={dev.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#161616]/15 hover:border-[#8F6B24] hover:bg-[#8F6B24] hover:text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FOOTER · PENUTUP EDITORIAL                                        */}
      {/* ================================================================= */}
      <footer className="border-t border-[#161616]/12 bg-[#F9F8F5] py-14 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <p className="font-serif italic text-2xl sm:text-3xl text-[#161616] leading-snug text-pretty">
              “Saya kira saya memahami Pancasila, ternyata saya belum pernah mengujinya.”
            </p>
            <p className="font-sans text-xs text-[#57534E]">
              Platform pembelajaran filsafat, simulasi moral, dan peradilan konstitusi warga.
            </p>
          </div>

          <nav aria-label="Tautan cepat platform" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.section}
                type="button"
                onClick={() => navigateTo(link.section)}
                className="font-sans text-xs font-medium text-[#57534E] hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C] rounded-sm"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
