import { AssessmentPack } from '../types/platform';

export const ARENA_ASSESSMENTS: AssessmentPack[] = [
  {
    id: 'arena-foundation',
    title: 'Uji Fondasi Sejarah & Konstitusi',
    englishSubtitle: 'Historical & Constitutional Precision',
    description:
      'Menguji ketelitian fakta sejarah BPUPKI–PPKI, status hukum Pancasila, dan pasal-pasal kunci UUD NRI Tahun 1945, bukan hafalan kosong.',
    isTimed: false,
    difficulty: 'Dasar',
    questions: [
      {
        id: 'q-f-1',
        type: 'multiple-choice',
        difficulty: 'Dasar',
        topic: 'Sejarah Perumusan',
        prompt:
          'Manakah pasangan tanggal dan peristiwa sejarah perumusan Pancasila yang TEPAT berdasarkan risalah resmi?',
        options: [
          '1 Juni 1945 adalah hari pengesahan UUD 1945 oleh PPKI.',
          '22 Juni 1945 adalah perumusan Piagam Jakarta oleh Panitia Sembilan; 18 Agustus 1945 adalah pengesahan Pembukaan UUD 1945 oleh PPKI.',
          '29 Mei 1945 adalah hari dibubarkannya BPUPKI setelah menyepakati lima sila.',
          '17 Agustus 1945 adalah tanggal perubahan tujuh kata Piagam Jakarta dalam sidang BPUPKI II.',
        ],
        correctIndex: 1,
        explanation:
          'Pidato Ir. Soekarno yang memperkenalkan nama Pancasila terjadi pada 1 Juni 1945 (Sidang BPUPKI I), Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, dan PPKI mengesahkan Pembukaan UUD 1945 pada 18 Agustus 1945.',
        sourceRef: 'Risalah Sidang BPUPKI–PPKI & Keppres No. 24 Tahun 2016',
      },
      {
        id: 'q-f-2',
        type: 'true-false',
        difficulty: 'Dasar',
        topic: 'Ideologi & Tafsir',
        prompt:
          'BENAR atau SALAH: TAP MPR No. XVIII/MPR/1998 mencabut status Pancasila sebagai dasar negara Republik Indonesia.',
        options: [
          'INI FAKTA, TAP MPR tersebut menghapus Pancasila sebagai dasar negara.',
          'INI MITOS, TAP MPR No. XVIII/MPR/1998 mencabut pedoman penafsiran tunggal P4 (TAP MPR No. II/MPR/1978), namun menegaskan kembali Pancasila sebagai dasar negara.',
        ],
        correctIndex: 1,
        explanation:
          'TAP MPR No. XVIII/MPR/1998 justru menyelamatkan Pancasila dari monopoli penafsiran tunggal era Orde Baru (P4) sembari menegaskan kedudukan Pancasila dalam Pembukaan UUD 1945 sebagai dasar negara.',
        sourceRef: 'Ketetapan MPR RI Nomor XVIII/MPR/1998',
      },
      {
        id: 'q-f-3',
        type: 'matching',
        difficulty: 'Menengah',
        topic: 'Pemetaan Pasal Konstitusi',
        prompt:
          'Pasangkan setiap sila atau prinsip dengan pasal UUD NRI Tahun 1945 yang paling tepat menjadi penopang konstitusionalnya:',
        matchingPairs: [
          {
            left: 'Sila 1 · Jaminan Kebebasan Beragama',
            right: 'Pasal 29 Ayat (1) & (2) UUD 1945',
          },
          {
            left: 'Sila 2 & 4 · Batas Adil Kebebasan atas Hak Orang Lain',
            right: 'Pasal 28J Ayat (1) & (2) UUD 1945',
          },
          {
            left: 'Sila 5 · Persamaan Kedudukan di Hadapan Hukum',
            right: 'Pasal 27 Ayat (1) UUD 1945',
          },
          {
            left: 'Sila 5 · Perekonomian Berasas Kekeluargaan & Kekayaan Alam',
            right: 'Pasal 33 Ayat (1)-(3) UUD 1945',
          },
        ],
        explanation:
          'Setiap sila tidak melayang sebagai slogan; konstitusi menerjemahkannya menjadi hak dan batas hukum yang mengikat penyelenggara negara.',
        sourceRef: 'UUD NRI Tahun 1945',
      },
      {
        id: 'q-f-4',
        type: 'written-reflection',
        difficulty: 'Menengah',
        topic: 'Pemaknaan Historis',
        prompt:
          'Tuliskan argumen singkat (2–4 kalimat): Mengapa perubahan 7 kata pada sila pertama Piagam Jakarta pada pagi hari 18 Agustus 1945 sering disebut sebagai pelajaran persatuan bagi Indonesia masa kini?',
        rubricKeywords: [
          'persatuan',
          'minoritas',
          'musyawarah',
          'majemuk',
          'kompromi',
          'hatta',
          'agama',
          'kesetaraan',
        ],
        sampleStrongAnswer:
          'Karena para pendiri bangsa dari kelompok Islam berbesar hati mengutamakan keutuhan negara yang majemuk melalui musyawarah bersama Mohammad Hatta, sehingga seluruh warga tanpa memandang agama memiliki posisi konstitusional yang setara sejak hari pertama kemerdekaan.',
        explanation:
          'Jawaban dinilai berdasarkan pemahaman atas konteks konsensus kebangsaan, kerelaan mengutamakan keutuhan bangsa majemuk, dan kesetaraan warga negara.',
        sourceRef: 'Risalah Sidang PPKI 18 Agustus 1945 & Yudi Latif (2011)',
      },
    ],
  },
  {
    id: 'arena-reasoning',
    title: 'Uji Penalaran Moral & Evaluasi Argumen',
    englishSubtitle: 'Scenario Analysis & Argument Critique',
    description:
      'Menguji kejelian membongkar sesat pikir dalam argumen publik, menafsirkan kasus etis, dan mempertanggungjawabkan pilihan nilai.',
    isTimed: false,
    difficulty: 'Tinggi',
    questions: [
      {
        id: 'q-r-1',
        type: 'argument-eval',
        difficulty: 'Tinggi',
        topic: 'Kritik Mayoritarianisme',
        prompt: 'Evaluasi argumen berikut dalam konteks Sila ke-4:',
        contextSnippet:
          '"Karena 82% warga di lingkungan ini sepakat menolak pembangunan fasilitas ibadah kelompok minoritas, maka penolakan itu mutlak sah dan Pancasilais karena mencerminkan demokrasi dari rakyat."',
        options: [
          'Argumen ini benar sepenuhnya karena demokrasi berarti suara terbanyak selalu mengalahkan hak siapa pun.',
          'Argumen ini keliru karena mencampuradukkan demokrasi prosedural mayoritas dengan demokrasi konstitusional berhikmat kebijaksanaan; suara mayoritas tidak sah mencabut hak beribadah yang dijamin Pasal 29 UUD 1945.',
          'Argumen ini benar jika penolakan disampaikan secara sopan melalui surat resmi.',
          'Argumen ini keliru hanya karena persentasenya belum mencapai 90%.',
        ],
        correctIndex: 1,
        explanation:
          'Sila ke-4 menuntut "hikmat kebijaksanaan" yang tunduk pada Sila ke-1, ke-2, ke-3, serta konstitusi (Pasal 28E dan 29 UUD 1945). Hak beragama dan kemanusiaan bukanlah komoditas yang boleh dihapus lewat pemungutan suara lingkungan.',
        whyDebatableNote:
          'Catatan diskusi: Bila ada keberatan teknis seperti izin bangunan atau kemacetan lalu lintas, solusinya adalah pengaturan tata ruang secara adil dan objektif, bukan penghapusan hak beribadah berbasis sentimen mayoritas.',
        sourceRef: 'Pasal 28E, 28I, 29 UUD 1945 & Sila ke-4 Pancasila',
      },
      {
        id: 'q-r-2',
        type: 'scenario',
        difficulty: 'Menengah',
        topic: 'Filsafat Aksiologi',
        prompt:
          'Sebuah perusahaan teknologi memakai AI untuk menyeleksi pelamar kerja secara otomatis, namun tanpa sengaja menyingkirkan 70% pelamar lulusan kampus daerah karena data historis perusahaan mayoritas berasal dari kampus ibu kota. Dalam aksiologi Pancasila, masalah utama terletak pada...',
        options: [
          'Nilai Dasar kemanusiaan yang tidak cocok dengan industri teknologi modern.',
          'Nilai Instrumental & Nilai Praksis: alat seleksi (AI) mereproduksi ketimpangan geografis yang bertentangan dengan keadilan sosial (Sila 5) dan kesetaraan martabat manusia (Sila 2).',
          'Pelanggaran Sila 1 karena komputer tidak memiliki keyakinan agama.',
          'Tidak ada masalah apa pun karena perusahaan swasta bebas melakukan apa saja tanpa pertimbangan keadilan.',
        ],
        correctIndex: 1,
        explanation:
          'Dalam filsafat Pancasila (Kaelan / Notonagoro), instrumen kebijakan maupun teknologi harus tunduk pada Nilai Dasar kemanusiaan dan keadilan kesempatan, sehingga bias data wajib diaudit dan dikoreksi.',
        sourceRef: 'Modul 04 & Modul 06 · Filsafat Nilai dan Etika AI',
      },
      {
        id: 'q-r-3',
        type: 'argument-eval',
        difficulty: 'Tinggi',
        topic: 'Kebebasan vs Ketertiban',
        prompt:
          'Seorang mahasiswa mengkritik tajam kebijakan kenaikan biaya kuliah dengan data terbuka di media sosial. Pihak tertentu menuduhnya "memecah belah Persatuan Indonesia (Sila 3)". Penilaian yang paling jernih secara filosofis adalah...',
        options: [
          'Kritik atas kebijakan publik yang didukung data bukanlah pemecah belah persatuan, melainkan pelaksanaan hak konstitusional warga untuk memperbaiki keadilan.',
          'Semua kritik yang membuat pejabat tidak nyaman otomatis melanggar Sila ke-3.',
          'Mahasiswa hanya boleh mengkritik melalui surat tertutup yang tidak boleh diketahui publik.',
          'Persatuan Indonesia menuntut semua mahasiswa sepakat dengan seluruh kebijakan biaya tanpa pertanyaan.',
        ],
        correctIndex: 0,
        explanation:
          'Persatuan Indonesia (Sila 3) dibangun di atas keadilan dan kejujuran, bukan pembungkaman kritik yang berbasis fakta dan data.',
        whyDebatableNote:
          'Tentu cara penyampaian perlu menghindari fitnah tanpa bukti atau serangan pribadi; namun mengkritik kebijakan publik dengan data adalah pilar negara demokratis.',
        sourceRef: 'Pasal 28E Ayat (3) UUD 1945 & Modul 01',
      },
      {
        id: 'q-r-4',
        type: 'written-reflection',
        difficulty: 'Tinggi',
        topic: 'Sintesis Pribadi',
        prompt:
          'Kasus Interpretasi: Jika Anda diminta membela posisi bahwa "keadilan sosial (Sila 5) dan kemanusiaan (Sila 2) terkadang menuntut pembatasan kepentingan ekonomi segelintir pihak", bagaimana Anda merumuskan argumen yang menghormati hak milik pribadi sekaligus fungsi sosialnya?',
        rubricKeywords: [
          'fungsi sosial',
          'pasal 33',
          'monopluralis',
          'keseimbangan',
          'adil',
          'martabat',
          'rentan',
          'umum',
        ],
        sampleStrongAnswer:
          'Hak milik individu diakui dalam ontologi monopluralis Pancasila sebagai bagian otonomi manusia, namun tidak bersifat absolut apabila akumulasi itu merampas ruang hidup dan kebutuhan dasar masyarakat luas, sejalan dengan fungsi sosial hak milik serta mandat Pasal 33 UUD 1945.',
        explanation:
          'Penilai mencari kesadaran atas keseimbangan antara hak individu dan kepentingan publik tanpa terjatuh pada perampasan sewenang-wenang maupun ketimpangan bebas batas.',
        sourceRef: 'Ontologi Monopluralis Notonagoro & Pasal 33 UUD 1945',
      },
    ],
  },
  {
    id: 'arena-timed-blitz',
    title: 'Tantangan Cepat Ketajaman Nilai (120 Detik)',
    englishSubtitle: 'Timed Ethical & Constitutional Sprint',
    description:
      'Uji ketangkasan membedakan fakta konstitusi, sesat pikir logika, dan prinsip filsafat di bawah tekanan waktu 2 menit.',
    isTimed: true,
    timeLimitSeconds: 120,
    difficulty: 'Tinggi',
    questions: [
      {
        id: 'q-t-1',
        type: 'multiple-choice',
        difficulty: 'Menengah',
        topic: 'Filsafat Notonagoro',
        prompt:
          'Istilah "monopluralis" menurut Prof. Notonagoro dalam kajian ontologi Pancasila berarti...',
        options: [
          'Satu partai politik yang menaungi beragam organisasi.',
          'Kesatuan utuh hakikat manusia yang memiliki susunan jasmani-rohani, sifat individu-sosial, dan kedudukan sebagai pribadi mandiri sekaligus makhluk Tuhan.',
          'Penyeragaman seluruh bahasa daerah menjadi satu logat.',
          'Sistem ekonomi campuran antara kapitalisme bebas dan barter.',
        ],
        correctIndex: 1,
        explanation:
          'Notonagoro menegaskan manusia pendukung Pancasila bersifat majemuk-tunggal (*monopluralis*): tidak dapat direduksi semata-mata menjadi atom individu egois maupun sekadar alat negara.',
        sourceRef: 'Notonagoro, Pancasila Secara Ilmiah Populer (1975)',
      },
      {
        id: 'q-t-2',
        type: 'true-false',
        difficulty: 'Menengah',
        topic: 'Sumber Hukum',
        prompt:
          'BENAR atau SALAH: Pasal 2 UU Nomor 12 Tahun 2011 menetapkan Pancasila sebagai sumber segala sumber hukum negara.',
        options: [
          'INI FAKTA, Tercantum eksplisit dalam Pasal 2 UU Pembentukan Peraturan Perundang-undangan.',
          'INI MITOS, Kedudukan Pancasila hanya diatur dalam peraturan sekolah dasar.',
        ],
        correctIndex: 0,
        explanation:
          'Pasal 2 UU No. 12 Tahun 2011 (yang juga tetap berlaku setelah perubahan UU No. 13 Tahun 2022) menyatakan tegas: "Pancasila merupakan sumber segala sumber hukum negara."',
        sourceRef: 'UU No. 12 Tahun 2011 Pasal 2',
      },
      {
        id: 'q-t-3',
        type: 'scenario',
        difficulty: 'Tinggi',
        topic: 'Etika Penyelenggara Negara',
        prompt:
          'Seorang pejabat meminta staf menaikkan harga pengadaan proyek 10% agar keuntungannya disumbangkan untuk acara amal lingkungan. Tindakan ini...',
        options: [
          'Dapat dibenarkan karena tujuan akhirnya membantu masyarakat miskin.',
          'Tetap menyalahi etika publik dan hukum karena menggunakan dana publik secara tidak sah; niat amal tidak membenarkan manipulasi anggaran.',
          'Sah menurut Sila 1 apabila sumbangan diserahkan ke rumah ibadah.',
          'Diterima sepanjang keluarga pejabat tidak menerima bagian uang tersebut.',
        ],
        correctIndex: 1,
        explanation:
          'Dalam etika publik Pancasila, cara dan sumber daya harus bersih dan akuntabel. Korupsi atau mark-up yang dibungkus filantropi tetap merusak integritas sistem keuangan negara.',
        sourceRef: 'Prinsip Negara Hukum Pasal 1(3) & Pasal 23 UUD 1945',
      },
      {
        id: 'q-t-4',
        type: 'multiple-choice',
        difficulty: 'Menengah',
        topic: 'Kelembagaan BPIP',
        prompt:
          'Peraturan Presiden yang menjadi dasar pembentukan Badan Pembinaan Ideologi Pancasila (BPIP) adalah...',
        options: [
          'Perpres Nomor 7 Tahun 2018',
          'Keppres Nomor 55 Tahun 1998',
          'UU Nomor 1 Tahun 1945',
          'TAP MPR Nomor II/MPR/1978',
        ],
        correctIndex: 0,
        explanation:
          'BPIP dibentuk berdasarkan Peraturan Presiden Nomor 7 Tahun 2018 (menyempurnakan UKP-PIP sebelumnya) untuk merumuskan arah kebijakan pembinaan ideologi Pancasila.',
        sourceRef: 'Peraturan Presiden RI Nomor 7 Tahun 2018',
      },
    ],
  },
];
