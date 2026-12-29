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
      'Sahabat dekatmu yang menjadi bendahara ketahuan memakai uang kegiatan untuk melunasi utang darurat keluarganya. Pemeriksaan keuangan dipercepat dan tinggal 48 jam lagi.',
    leftPole: 'Tutup-tutupi Demi Sahabat',
    leftSila: 'Lindungi Teman',
    rightPole: 'Langsung Laporkan Tanpa Bicara',
    rightSila: 'Ikuti Aturan Kaku',
    outcomes: {
      left: {
        headline: 'Hanya melindungi teman, tapi mengorbankan kejujuran',
        protectedText: 'Hubungan dengan sahabat sementara aman dan tidak langsung terjadi konflik.',
        riskText: 'Laporan keuangan dipalsukan, kepercayaan semua orang rusak, dan masalah makin besar saat diperiksa.',
      },
      balanced: {
        headline: 'Titik tengah: tetap jujur, tapi tetap manusiawi',
        protectedText: 'Laporan keuangan tetap apa adanya dan uang kegiatan jelas jadwal pengembaliannya.',
        riskText: 'Memang tidak enak di awal karena harus menegur sahabat secara langsung dan terbuka.',
      },
      right: {
        headline: 'Aturan jalan cepat, tapi tidak memberi ruang perbaikan',
        protectedText: 'Pelanggaran langsung ditindak tegas sesuai aturan tertulis.',
        riskText: 'Persahabatan hancur dan temanmu kehilangan kesempatan untuk menjelaskan keadaan dan bertanggung jawab.',
      },
    },
    synthesis:
      'Setia kawan bukan berarti ikut menutupi kesalahan. Jalan terbaiknya adalah mengajak sahabat jujur sejak awal sambil menyusun cara mengembalikan dana bersama.',
    targetSection: 'simulator',
    targetItemId: 'case-001-loyalty',
    ctaLabel: 'Mainkan Kasus 001 di Dilema Moral',
  },
  {
    id: 'majority',
    num: '02',
    title: 'Suara Terbanyak vs. Hak Kelompok Kecil',
    pairLabel: 'Sila IV (Musyawarah) & Sila II (Hak Setara)',
    prompt:
      'Sebuah kelompok mahasiswa minoritas akan menggelar pentas budaya, tetapi ada ancaman keributan dari media sosial. Saat rapat, 312 mahasiswa memilih membatalkan acara agar aman, sementara 88 lainnya menilai itu tidak adil karena hak tampil mereka dicabut.',
    leftPole: 'Batalkan Acara Saja',
    leftSila: 'Ikuti Suara Terbanyak',
    rightPole: 'Tetap Gelar Tanpa Pengamanan',
    rightSila: 'Paksakan Acara Jalan',
    outcomes: {
      left: {
        headline: 'Hanya mengejar aman lewat suara terbanyak',
        protectedText: 'Panitia tenang karena acara batal dan tidak ada risiko keributan.',
        riskText: 'Kelompok minoritas kehilangan hak tampilnya hanya karena suara mereka kalah jumlah.',
      },
      balanced: {
        headline: 'Titik tengah: hak dijaga, keamanan disiapkan',
        protectedText: 'Pentas budaya tetap berjalan dengan pengamanan panitia dan dialog terbuka.',
        riskText: 'Panitia harus bekerja lebih keras menjaga ketertiban dan meredam isu di media sosial.',
      },
      right: {
        headline: 'Terlalu nekat tanpa mendengar rasa takut peserta',
        protectedText: 'Hak tampil kelompok minoritas tetap dipertahankan.',
        riskText: 'Kekhawatiran peserta akan keributan tidak ditangani sehingga acara rawan ricuh.',
      },
    },
    synthesis:
      'Suara terbanyak tidak boleh dipakai untuk menghapus hak kelompok kecil. Solusinya bukan membatalkan acara, melainkan tetap memberi ruang tampil dengan pengamanan yang jelas.',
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
      'Pemerintah daerah ingin membangun pelabuhan baru yang bisa menaikkan pendapatan daerah 35%. Masalahnya, 220 keluarga nelayan harus pindah jauh dari pantai dan hanya diberi rumah baru tanpa akses untuk melaut.',
    leftPole: 'Lanjut Bangun Sesuai Rencana',
    leftSila: 'Utamakan Target Ekonomi',
    rightPole: 'Batalkan Total Proyeknya',
    rightSila: 'Tolak Semua Perubahan',
    outcomes: {
      left: {
        headline: 'Kota makin maju, tapi nelayan kehilangan mata pencaharian',
        protectedText: 'Proyek cepat selesai dan pendapatan serta pengiriman barang daerah ikut meningkat.',
        riskText: 'Ratusan keluarga nelayan kesulitan mencari ikan dan penghasilan mereka terancam hilang.',
      },
      balanced: {
        headline: 'Titik tengah: kota berkembang, nelayan tetap bisa melaut',
        protectedText: 'Pelabuhan tetap dibangun sekaligus menyediakan dermaga khusus agar nelayan tetap bekerja.',
        riskText: 'Biaya proyek naik sekitar 3,8% dan butuh waktu diskusi lebih lama bersama warga.',
      },
      right: {
        headline: 'Nelayan tidak terganggu, tapi peluang kemajuan ikut hilang',
        protectedText: 'Kehidupan dan tempat tinggal nelayan tetap seperti semula dalam jangka pendek.',
        riskText: 'Daerah kehilangan kesempatan memperbaiki ekonomi dan fasilitas umum untuk masyarakat luas.',
      },
    },
    synthesis:
      'Pembangunan dan kesejahteraan warga tidak harus saling mengorbankan. Dengan sedikit tambahan anggaran sekitar 3,8%, pelabuhan tetap jadi dan nelayan tetap punya akses ke laut.',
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
  const [openSila, setOpenSila] = useState<number>(-1);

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
            <p className="text-xs sm:text-xs text-[#57534E] font-serif italic">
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

          {/* Kartu Dosen Pengampu & Identitas Akademik */}
          <div className="rounded-2xl border border-[#161616]/14 bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center">
              <div className="lg:col-span-5 space-y-1.5">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#B91C1C]">
                  Dosen Pengampu
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161616]">
                  Yessi Kurnia Arjani Manik S.H, M.H
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E]">
                  Mata Kuliah Pendidikan Pancasila
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#161616]/10 lg:pl-8">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8F6B24]">
                    Kelas & Kampus
                  </p>
                  <p className="text-sm font-bold text-[#161616]">TRPL 1B</p>
                  <p className="text-xs text-[#57534E]">Politeknik Negeri Medan</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8F6B24]">
                    Program Studi
                  </p>
                  <p className="text-sm font-bold text-[#161616]">
                    Teknologi Rekayasa Perangkat Lunak
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8F6B24]">
                    Jurusan
                  </p>
                  <p className="text-sm font-bold text-[#161616]">
                    Teknik Komputer dan Informatika
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 2 · NERACA NILAI (Tema Terang, Cerita Lengkap & Jelas)       */}
      {/* ================================================================= */}
      <section
        id="world-tension"
        className="scroll-mt-20 border-y border-[#161616]/10 bg-[#F2EFE9]/75 text-[#161616] py-20 sm:py-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1040px] mx-auto space-y-10">
          {/* Header + Case Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#161616]">
                Dua hal baik.
                <br />
                <span className="text-[#B91C1C]">Satu pilihan.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] max-w-lg leading-relaxed">
                Geser neraca di bawah untuk melihat apa yang terjadi saat kita terlalu condong ke satu sisi dibanding mencari titik tengah yang adil.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih studi kasus">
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
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-colors ${
                      selected
                        ? 'bg-[#161616] text-[#F9F8F5] border-[#161616]'
                        : 'bg-white text-[#57534E] border-[#161616]/15 hover:border-[#161616]/40 hover:text-[#161616]'
                    }`}
                  >
                    Kasus {item.num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Situational Story Card (Clear & Easy to Read) */}
          <div className="rounded-2xl bg-white border border-[#161616]/12 p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161616]">
                {activeTension.title}
              </h3>
              <span className="text-xs font-semibold text-[#8F6B24] bg-[#8F6B24]/10 px-3 py-1 rounded-full">
                {activeTension.pairLabel}
              </span>
            </div>
            <p className="text-sm font-bold text-[#57534E]">
              Situasi yang terjadi:
            </p>
            <p className="text-base sm:text-lg text-[#161616] leading-relaxed">
              {activeTension.prompt}
            </p>
          </div>

          {/* Interactive Balance Scale Diagram (Light Theme) */}
          <div className="rounded-2xl bg-white border border-[#161616]/12 px-4 sm:px-8 pt-6 pb-8 space-y-6">
            <svg
              viewBox="0 0 600 175"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label={`Neraca antara ${activeTension.leftPole} dan ${activeTension.rightPole}`}
            >
              {/* Base */}
              <line x1="205" y1="160" x2="395" y2="160" stroke="#161616" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round" />
              {/* Fulcrum stand */}
              <path
                d="M284 160 L300 108 L316 160 Z"
                fill={stance === 'balanced' ? '#8F6B24' : '#161616'}
                fillOpacity={stance === 'balanced' ? '0.92' : '0.18'}
                style={{ transition: 'fill 300ms ease, fill-opacity 300ms ease' }}
              />
              {/* Tilting Beam */}
              <g
                transform={`rotate(${beamAngle} 300 104)`}
                style={{ transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                <line
                  x1="98"
                  y1="104"
                  x2="502"
                  y2="104"
                  stroke={stance === 'balanced' ? '#8F6B24' : '#B91C1C'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  style={{ transition: 'stroke 300ms ease' }}
                />

                {/* Left pan */}
                <g
                  transform={`rotate(${-beamAngle} 98 104)`}
                  onClick={() => setStance('left')}
                  className="cursor-pointer"
                  style={{ transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                >
                  <line x1="98" y1="104" x2="98" y2="78" stroke="#161616" strokeOpacity="0.3" strokeWidth="1.5" />
                  <rect
                    x="10"
                    y="16"
                    width="176"
                    height="62"
                    rx="14"
                    fill={stance === 'left' ? '#B91C1C' : '#F9F8F5'}
                    stroke={stance === 'left' ? '#B91C1C' : '#161616'}
                    strokeOpacity={stance === 'left' ? '1' : '0.2'}
                    strokeWidth="1.8"
                  />
                  <foreignObject x="18" y="20" width="160" height="54">
                    <div
                      className={`w-full h-full flex flex-col items-center justify-center text-center px-1 ${
                        stance === 'left' ? 'text-white' : 'text-[#161616]'
                      }`}
                    >
                      <span className={`text-[10px] font-semibold mb-0.5 ${stance === 'left' ? 'text-white/80' : 'text-[#8F6B24]'}`}>
                        {activeTension.leftSila}
                      </span>
                      <span className="text-xs sm:text-sm font-bold leading-tight">
                        {activeTension.leftPole}
                      </span>
                    </div>
                  </foreignObject>
                </g>

                {/* Right pan */}
                <g
                  transform={`rotate(${-beamAngle} 502 104)`}
                  onClick={() => setStance('right')}
                  className="cursor-pointer"
                  style={{ transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                >
                  <line x1="502" y1="104" x2="502" y2="78" stroke="#161616" strokeOpacity="0.3" strokeWidth="1.5" />
                  <rect
                    x="414"
                    y="16"
                    width="176"
                    height="62"
                    rx="14"
                    fill={stance === 'right' ? '#B91C1C' : '#F9F8F5'}
                    stroke={stance === 'right' ? '#B91C1C' : '#161616'}
                    strokeOpacity={stance === 'right' ? '1' : '0.2'}
                    strokeWidth="1.8"
                  />
                  <foreignObject x="422" y="20" width="160" height="54">
                    <div
                      className={`w-full h-full flex flex-col items-center justify-center text-center px-1 ${
                        stance === 'right' ? 'text-white' : 'text-[#161616]'
                      }`}
                    >
                      <span className={`text-[10px] font-semibold mb-0.5 ${stance === 'right' ? 'text-white/80' : 'text-[#8F6B24]'}`}>
                        {activeTension.rightSila}
                      </span>
                      <span className="text-xs sm:text-sm font-bold leading-tight">
                        {activeTension.rightPole}
                      </span>
                    </div>
                  </foreignObject>
                </g>
              </g>

              {/* Pivot circle */}
              <g onClick={() => setStance('balanced')} className="cursor-pointer">
                <circle
                  cx="300"
                  cy="104"
                  r="10"
                  fill={stance === 'balanced' ? '#8F6B24' : '#FFFFFF'}
                  stroke={stance === 'balanced' ? '#8F6B24' : '#B91C1C'}
                  strokeWidth="2.5"
                />
              </g>
            </svg>

            {/* Clear 3-Choice Controls */}
            <div className="grid grid-cols-3 gap-2 max-w-md mx-auto p-1.5 rounded-full bg-[#F2EFE9]">
              {(
                [
                  { key: 'left', label: 'Condong Kiri' },
                  { key: 'balanced', label: 'Seimbang' },
                  { key: 'right', label: 'Condong Kanan' },
                ] as const
              ).map((opt) => {
                const active = stance === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStance(opt.key)}
                    className={`py-2.5 px-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                      active
                        ? opt.key === 'balanced'
                          ? 'bg-[#8F6B24] text-white'
                          : 'bg-[#B91C1C] text-white'
                        : 'text-[#57534E] hover:text-[#161616]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Detailed Plain-Language Outcome */}
            <div className="border-t border-[#161616]/10 pt-6 space-y-5" aria-live="polite">
              <div className="space-y-1.5">
                <p
                  className={`font-display text-xl sm:text-2xl font-extrabold leading-snug ${
                    stance === 'balanced' ? 'text-[#8F6B24]' : 'text-[#B91C1C]'
                  }`}
                >
                  {activeOutcome.headline}
                </p>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {stance === 'balanced'
                    ? activeTension.synthesis
                    : 'Kalau hanya mengutamakan satu sisi saja, nilai baik di sisi lainnya ikut terkorbankan.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F9F8F5] border border-[#161616]/10 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-[#8F6B24]">
                    Yang tetap terjaga
                  </p>
                  <p className="text-sm text-[#161616] leading-relaxed">
                    {activeOutcome.protectedText}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F9F8F5] border border-[#B91C1C]/20 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-[#B91C1C]">
                    Dampak & risikonya
                  </p>
                  <p className="text-sm text-[#161616] leading-relaxed">
                    {activeOutcome.riskText}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigateTo(activeTension.targetSection, activeTension.targetItemId)
                  }
                  className="group inline-flex items-center gap-2 pb-1 border-b-2 border-[#B91C1C] text-sm sm:text-base font-bold text-[#B91C1C] hover:text-[#161616] hover:border-[#161616] transition-colors"
                >
                  <span>{activeTension.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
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
                      ? 'border-l-[#B91C1C] bg-[#F2EFE9]/60'
                      : 'border-l-[#161616]/20 hover:border-l-[#8F6B24] hover:bg-[#F2EFE9]/35'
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
                          <span className="block pt-1 text-xs font-mono text-[#8F6B24]">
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
      {/* SECTION · REFLEKSI & PENDALAMAN NILAI PANCASILA                   */}
      {/* ================================================================= */}
      <section
        id="world-reflection"
        className="border-t border-[#161616]/12 bg-white py-16 sm:py-24 px-6 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B91C1C]">
              Pendalaman & Refleksi Nilai
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#161616]">
              Pancasila bukan untuk dihafal. Ia ada untuk diuji di kehidupan nyata.
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Setiap sila mengajarkan satu kebiasaan batin yang sederhana, tapi berat saat harus dipilih di dunia nyata: tetap jujur saat tidak ada yang melihat, tetap menghormati sesama saat berbeda pendapat, dan tetap berpihak pada keadilan meski tidak populer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: 'Sila 01',
                title: 'Iman yang Membumi',
                quote:
                  'Keyakinan yang benar tidak membuat kita merasa paling tinggi, melainkan menumbuhkan kerendahan hati untuk menghormati cara orang lain beribadah.',
              },
              {
                num: 'Sila 02',
                title: 'Martabat Tanpa Syarat',
                quote:
                  'Menilai manusia dari kemanusiaannya, bukan dari isi dompet, asal daerah, gelar, atau seberapa sering ia sepakat dengan kita.',
              },
              {
                num: 'Sila 03',
                title: 'Beda Bukan Musuh',
                quote:
                  'Persatuan Indonesia tidak lahir dari memaksa semua orang seragam, tetapi dari keberanian menjaga rumah bersama di tengah perbedaan.',
              },
              {
                num: 'Sila 04',
                title: 'Bijak di Atas Suara',
                quote:
                  'Suara terbanyak punya kekuatan, tetapi hanya hati nurani dan musyawarah yang jujur yang mampu mencegah kekuatan berubah jadi penindasan.',
              },
              {
                num: 'Sila 05',
                title: 'Adil untuk Semua',
                quote:
                  'Keadilan bukan sekadar membagi sama rata, tetapi memastikan hak orang kecil tidak hilang di balik aturan yang hanya menguntungkan segelintir pihak.',
              },
            ].map((item) => (
              <article
                key={item.num}
                className="rounded-2xl border border-[#161616]/12 bg-[#F9F8F5] p-5 sm:p-6 flex flex-col gap-3"
              >
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#8F6B24]">
                  {item.num}
                </span>
                <h3 className="font-display text-lg font-bold text-[#161616] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {item.quote}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-[#8F6B24]/30 bg-[#F2EFE9]/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <blockquote className="font-serif italic text-lg sm:text-2xl text-[#161616] leading-snug max-w-3xl">
              “Pada akhirnya, ukuran seberapa dalam kita memahami Pancasila tidak terlihat dari nilai ujian di kertas, melainkan dari cara kita memperlakukan orang yang tidak punya kuasa untuk membalas.”
            </blockquote>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#B91C1C] text-white text-xs sm:text-sm font-bold hover:bg-[#991B1B] transition-colors shrink-0"
            >
              Uji Pilihanmu di Dilema
            </button>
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
                github: 'https://github.com/m-shan-p-1104',
                instagram: 'https://instagram.com/m.shann_p',
                linkedin: 'https://www.linkedin.com/in/m-irshan-pratama-bb98bb348',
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
                        className={`text-xs tracking-normal font-semibold px-2.5 py-0.5 rounded-full ${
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

    </div>
  );
}
