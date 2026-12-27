import { AwakeningWorld } from '../types/platform';

export const AWAKENING_WORLDS: AwakeningWorld[] = [
  {
    id: 'awakening-hero',
    silaCode: 'EXHIBITION 01 · UJIAN KEMANUSIAAN',
    watermark: 'PANCASILA',
    themeMode: 'ivory',
    gradient:
      'radial-gradient(circle at 32% 50%, #FFFFFF 0%, #F7F4EE 56%, #EAE4D7 100%)',
    textColor: '#111111',
    accentColor: '#B81D1D',
    particleColors: ['#B81D1D', '#7D5A36', '#111111'],
    questionTag: 'THE HUMANITY TEST',
    headline: 'LIMA SILA. APA YANG BENAR-BENAR KAU BELA?',
    subtitle:
      'Jangan sekadar menghafal teksnya, uji nilai yang kau yakini di hadapan dilema nyata.',
    provocation: '',
    imagePath: '/images/pancasila-totem.webp',
    imageAlt: 'Monumen 3D Basalt dan Perunggu Garuda Pancasila',
    useThreeMonument: true,
    primaryTarget: {
      label: 'Uji Dilema Moral',
      section: 'simulator',
      itemId: 'case-001-loyalty',
    },
    secondaryTarget: {
      label: 'Peta Pengetahuan',
      section: 'knowledge',
      itemId: 'mod-1-understanding',
    },
  },
  {
    id: 'awakening-dilemma',
    silaCode: 'EXHIBITION 02 · SIMULATOR DILEMA',
    watermark: 'NURANI',
    themeMode: 'bronze',
    gradient:
      'radial-gradient(circle at 35% 50%, #F7F4EE 0%, #EAE4D7 58%, #DDD4C1 100%)',
    textColor: '#111111',
    accentColor: '#B81D1D',
    particleColors: ['#7D5A36', '#B81D1D', '#111111'],
    questionTag: 'MORAL DILEMMA SIMULATOR',
    headline: 'KETIKA KESETIAAN DAN KEJUJURAN SALING MEMBUNUH.',
    subtitle:
      '8 skenario bercabang tanpa jawaban hitam-putih. Setiap keputusan meninggalkan harga yang harus dibayar.',
    provocation: '',
    imagePath: '/images/dilemma-scale.webp',
    imageAlt: 'Neraca Perunggu Dilema Moral',
    primaryTarget: {
      label: 'Masuk Ruang Dilema',
      section: 'simulator',
    },
    secondaryTarget: {
      label: 'Kasus 001: Kesetiaan',
      section: 'simulator',
      itemId: 'case-001-loyalty',
    },
  },
  {
    id: 'awakening-court',
    silaCode: 'EXHIBITION 03 · PENGADILAN RAKYAT',
    watermark: 'ADIL',
    themeMode: 'charcoal',
    gradient:
      'radial-gradient(circle at 35% 50%, #241F1C 0%, #141210 55%, #0B0A09 100%)',
    textColor: '#F7F4EE',
    accentColor: '#D94343',
    particleColors: ['#D94343', '#C8A252', '#F7F4EE'],
    questionTag: "THE PEOPLE'S COURT",
    headline: 'SAAT HUKUM SAH SECARA PROSEDUR, TETAPI MELUKAI KEADILAN.',
    subtitle:
      'Timbang bukti, uji silang saksi, rujuk UUD 1945, lalu ketuk palu vonismu sendiri.',
    provocation: '',
    imagePath: '/images/court-gavel.webp',
    imageAlt: 'Palu Sidang Eboni dan Prasasti Keadilan',
    primaryTarget: {
      label: 'Pimpin Sidang Rakyat',
      section: 'court',
    },
    secondaryTarget: {
      label: 'Perkara 001',
      section: 'court',
      itemId: 'court-001-majority',
    },
  },
  {
    id: 'awakening-archive',
    silaCode: 'EXHIBITION 04 · ARSIP & ARENA',
    watermark: '1945',
    themeMode: 'ivory',
    gradient:
      'radial-gradient(circle at 35% 50%, #FFFFFF 0%, #F7F4EE 56%, #EAE4D7 100%)',
    textColor: '#111111',
    accentColor: '#B81D1D',
    particleColors: ['#7D5A36', '#B81D1D', '#111111'],
    questionTag: 'THE ARCHIVE · THE ARENA',
    headline: 'SETIAP KLAIM SEJARAH HARUS DAPAT DIVERIFIKASI.',
    subtitle:
      'Jelajahi risalah asli 1945, diagram interaktif lima sila, dan uji penalaran tanpa hafalan dangkal.',
    provocation: '',
    imagePath: '/images/archive-codex.webp',
    imageAlt: 'Kodeks Arsip Konstitusi Indonesia 1945',
    primaryTarget: {
      label: 'Masuk Arena Ujian',
      section: 'arena',
    },
    secondaryTarget: {
      label: 'Buka Arsip 1945',
      section: 'archive',
    },
  },
];
