import { KnowledgeModule } from '../types/platform';

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  {
    id: 'mod-1-understanding',
    number: 'MODUL 01',
    title: 'Memahami Pancasila Secara Utuh',
    englishSubtitle: 'Understanding Pancasila Beyond Memorization',
    durationMinutes: 14,
    difficulty: 'Fondasi',
    epistemicTags: ['Fakta Sejarah', 'Ketentuan Konstitusi', 'Argumen Filosofis'],
    intro:
      'Bagi jutaan warga Indonesia, Pancasila sering berhenti pada lima kalimat yang dihafal di bangku sekolah. Namun secara etimologis, yuridis, dan filosofis, Pancasila adalah arsitektur kesepakatan hidup bersama dari sebuah bangsa yang sangat majemuk.',
    keyTakeaways: [
      'Secara etimologis dari bahasa Sanskerta, pañca berarti lima dan śīla berarti batu sendi, alas, atau dasar tingkah laku yang baik dan penting.',
      'Secara konstitusional, Pancasila tercantum dalam Pembukaan UUD NRI Tahun 1945 Alinea ke-4 dan ditegaskan sebagai sumber segala sumber hukum negara dalam Pasal 2 UU No. 12 Tahun 2011.',
      'Pancasila berperan ganda: sebagai Dasar Negara (norma fundamental hukum & pemerintahan), Pandangan Hidup Bangsa (orientasi etis sehari-hari), dan Ideologi Terbuka (dialogis terhadap perkembangan zaman).',
    ],
    sections: [
      {
        id: 'm1-s1',
        level: 'Dasar',
        heading: 'Asal Kata, Makna Dasar, dan Fungsi Triadik',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Membedah arti kata Pancasila serta membedakan fungsi Pancasila sebagai Dasar Negara, Pandangan Hidup, dan Ideologi Nasional.',
        deepAnalysis: [
          'Istilah Pancasila dikenal dalam khazanah kepustakaan Nusantara jauh sebelum 1945, antara lain dalam kitab Negarakertagama karya Empu Prapanca (abad ke-14) dan kitab Sutasoma karya Empu Tantular yang juga memuat ungkapan Bhinneka Tunggal Ika. Dalam tradisi tersebut, Pancasila merujuk pada lima pantangan atau prinsip moral utama.',
          'Pada pidato 1 Juni 1945 di hadapan BPUPKI, Ir. Soekarno, atas saran ahli bahasa Muhammad Yamin, memilih nama Pancasila untuk menyebut lima dasar filosofis Indonesia merdeka (*philosophische grondslag*).',
          'Dalam tata bernegara modern, ketiga fungsi Pancasila saling melengkapi: (1) Sebagai Dasar Negara, ia mengikat seluruh pembentukan undang-undang dan kebijakan publik; (2) Sebagai Pandangan Hidup (*Weltanschauung*), ia menjadi kompas moral warga dalam relasi sosial; (3) Sebagai Ideologi Nasional, ia menyatukan cita-cita kolektif tanpa meniadakan keragaman identitas lokal.',
        ],
        realExamples: [
          {
            title: 'Uji Konstitusional Undang-Undang',
            detail:
              'Mahkamah Konstitusi menjadikan nilai-nilai dalam Pembukaan UUD 1945, yang memuat Pancasila, sebagai batu uji filosofis saat memeriksa apakah sebuah undang-undang merugikan martabat manusia atau keadilan sosial.',
          },
          {
            title: 'Gotong Royong di Ruang Warga',
            detail:
              'Ketika warga dari beragam latar belakang agama dan suku membentuk lumbung pangan darurat saat bencana, mereka mempraktikkan Pancasila sebagai pandangan hidup, bahkan tanpa menyebut istilah ideologi.',
          },
        ],
        visualComparison: {
          title: 'Tiga Dimensi Kedudukan Pancasila',
          pillars: [
            {
              label: 'Dasar Negara',
              description: 'Norma tertinggi pembentuk sistem hukum dan lembaga negara.',
              highlight: 'Mengikat Aparatur & Regulasi',
            },
            {
              label: 'Pandangan Hidup',
              description: 'Kristalisasi nilai budaya luhur Nusantara untuk kehidupan harian.',
              highlight: 'Kompas Etika Warga',
            },
            {
              label: 'Ideologi Terbuka',
              description: 'Nilai dasar tetap, namun wujud praksisnya responsif terhadap zaman.',
              highlight: 'Anti-Dogmatisme',
            },
          ],
        },
        criticalDebate: {
          question:
            'Mengapa reduksi Pancasila menjadi sekadar hafalan simbolik justru berbahaya bagi masa depan demokrasi Indonesia?',
          perspectiveA: {
            label: 'Argumen Kritis Pendidikan',
            argument:
              'Ketika Pancasila diperlakukan sebagai dogma hafalan, generasi muda mudah menganggapnya sebagai alat indoktrinasi kekuasaan, bukan pisau analisis untuk menilai ketidakadilan nyata.',
          },
          perspectiveB: {
            label: 'Argumen Stabilitas Simbolik',
            argument:
              'Simbol bersama tetap diperlukan sebagai bahasa pemersatu nasional, asalkan simbol tersebut diikuti pembuktian nyata dalam penegakan hukum dan pemerataan kesejahteraan.',
          },
        },
      },
      {
        id: 'm1-s2',
        level: 'Kritis',
        heading: 'Ideologi Terbuka vs Instrumen Legitimasi Kekuasaan',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menelaah sejarah pemaknaan Pancasila sebagai ideologi terbuka sekaligus mengkritisi risiko politisasi ideologi.',
        deepAnalysis: [
          'Pemikir politik Indonesia seperti Alfian dan Moerdiono merumuskan tiga dimensi ideologi terbuka: dimensi realitas (berakar pada nilai nyata masyarakat), dimensi idealitas (memberi harapan masa depan yang adil), dan dimensi fleksibilitas (terbuka terhadap tafsir baru yang rasional).',
          'Namun sejarah Indonesia juga mencatat bahaya penafsiran tunggal oleh kekuasaan. Ketetapan MPR No. XVIII/MPR/1998 secara resmi mencabut TAP MPR No. II/MPR/1978 (P4) karena pengalaman masa lalu menunjukkan bahaya pemaksaan satu tafsir monolitik atas nama Pancasila.',
          'Karena itu, memahami Pancasila secara utuh menuntut keberanian ganda: setia pada nilai dasarnya sekaligus waspada apabila kata "Pancasila" dipakai untuk membungkam kritik warga yang sah.',
        ],
        realExamples: [
          {
            title: 'TAP MPR No. XVIII/MPR/1998',
            detail:
              'Tonggak reformasi yang menegaskan Pancasila tetap sebagai dasar negara namun menolak penataran tunggal yang mengekang kebebasan berpikir akademik.',
          },
        ],
        criticalDebate: {
          question:
            'Jika Pancasila adalah ideologi terbuka, siapa yang berhak menentukan batas tafsir yang sah agar tidak melenceng?',
          perspectiveA: {
            label: 'Otoritas Konstitusional',
            argument:
              'Batas tafsir paling objektif adalah teks UUD 1945 dan putusan konstitusional yang menjamin HAM serta prinsip negara hukum.',
          },
          perspectiveB: {
            label: 'Diskursus Publik Rasional',
            argument:
              'Tafsir yang hidup tidak hanya datang dari lembaga negara, tetapi juga dari musyawarah masyarakat sipil, akademisi, dan kesadaran moral warga.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Pernahkah Anda menyaksikan istilah "Pancasila" digunakan dalam perdebatan publik? Apakah istilah itu dipakai untuk memperjuangkan keadilan atau justru menutup diskusi?',
      'Jika Anda diminta menjelaskan makna Pancasila kepada teman luar negeri dalam 3 kalimat tanpa menghafal urutan sila, apa inti gagasan yang akan Anda sampaikan?',
    ],
    miniCheck: {
      question:
        'Apa alasan filosofis utama Pancasila disebut sebagai "Ideologi Terbuka" alih-alih ideologi tertutup?',
      options: [
        'Karena rumusan lima silanya dapat diubah setiap lima tahun melalui pemilihan umum.',
        'Karena nilai dasarnya tetap, tetapi nilai instrumental dan praksisnya dapat berdialog dengan realitas serta tantangan zaman secara rasional.',
        'Karena Pancasila membebaskan warga negara dari seluruh kewajiban konstitusional.',
        'Karena setiap daerah diizinkan membuat dasar negara sendiri yang berbeda dengan Pembukaan UUD 1945.',
      ],
      correctIndex: 1,
      explanation:
        'Nilai dasar Pancasila bersifat tetap dalam Pembukaan UUD 1945, sedangkan penjabarannya dalam undang-undang (instrumental) dan praktik sosial (praksis) terus berkembang menjawab tantangan zaman tanpa mengubah jati diri kemanusiaan dan keadilan.',
    },
    references: [
      {
        id: 'ref-m1-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pembukaan UUD NRI Tahun 1945 Alinea Ke-4',
        reference: 'Rumusan resmi lima sila dasar Negara Republik Indonesia.',
        yearOrArticle: '1945',
      },
      {
        id: 'ref-m1-2',
        label: 'Ketentuan Konstitusi',
        title: 'UU No. 12 Tahun 2011 Pasal 2 & TAP MPR No. XVIII/MPR/1998',
        reference:
          'Pancasila sebagai sumber segala sumber hukum negara dan pencabutan penafsiran tunggal P4.',
        yearOrArticle: '1998 / 2011',
      },
      {
        id: 'ref-m1-3',
        label: 'Argumen Filosofis',
        title: 'Negara Paripurna: Historisitas, Rasionalitas, dan Aktualitas Pancasila',
        reference: 'Yudi Latif (Gramedia Pustaka Utama).',
        yearOrArticle: '2011',
      },
    ],
  },
  {
    id: 'mod-2-history',
    number: 'MODUL 02',
    title: 'Sejarah Perumusan: BPUPKI, Piagam Jakarta & PPKI',
    englishSubtitle: 'Historical Formation & Constitutional Consensus',
    durationMinutes: 18,
    difficulty: 'Analitis',
    epistemicTags: ['Fakta Sejarah', 'Ketentuan Konstitusi'],
    intro:
      'Pancasila tidak lahir dari ruang hampa atau kehendak satu orang saja. Ia ditempa melalui perdebatan sengit mengenai relasi agama, kebangsaan, kedaulatan rakyat, dan keadilan sosial antara Mei hingga Agustus 1945.',
    keyTakeaways: [
      'BPUPKI (Dokuritsu Junbi Cosakai) dibentuk 1 Maret 1945 dan mengadakan Sidang I pada 29 Mei – 1 Juni 1945 di bawah ketua dr. K.R.T. Radjiman Wedyodiningrat.',
      'Pidato Ir. Soekarno pada 1 Juni 1945 melahirkan istilah "Pancasila" serta gagasan Trisila dan Ekasila (gotong royong); diperingati sebagai Hari Lahir Pancasila (Keppres No. 24 Tahun 2016).',
      'Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, lalu pada Sidang PPKI 18 Agustus 1945 tujuh kata pada sila pertama disepakati menjadi "Ketuhanan Yang Maha Esa" demi menjaga persatuan bangsa.',
    ],
    sections: [
      {
        id: 'm2-s1',
        level: 'Dasar',
        heading: 'Sidang BPUPKI I: Dari Kebangsaan ke Gotong Royong',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Menelusuri gagasan Muhammad Yamin (29 Mei), Soepomo (31 Mei), dan Soekarno (1 Juni 1945) menjawab pertanyaan tentang dasar Indonesia merdeka.',
        deepAnalysis: [
          'Ketika Ketua BPUPKI dr. Radjiman Wedyodiningrat membuka sidang dengan pertanyaan mendasar: "Apa dasar negara Indonesia yang akan kita bentuk?", para pendiri bangsa tidak langsung menjawab dengan teknis kekuasaan, melainkan pergulatan filosofis.',
          'Pada 29 Mei 1945, Mr. Muhammad Yamin menyampaikan gagasan dasar kebangsaan, kemanusiaan, ketuhanan, kerakyatan, dan kesejahteraan rakyat. Sejarawan modern (termasuk kajian A.B. Kusuma) mencatat perlunya sikap kritis dalam membedakan transkrip pidato lisan 29 Mei dengan naskah lampiran tertulis yang diterbitkan kemudian.',
          'Pada 31 Mei 1945, Prof. Dr. Mr. Soepomo menguraikan konsep negara integralistik, negara yang bersatu dengan seluruh rakyat melampaui pertentangan golongan, meskipun belakangan dikritik oleh Mohammad Hatta yang menuntut jaminan hak warga agar negara tidak tergelincir menjadi otoriter.',
          'Pada 1 Juni 1945, Ir. Soekarno menyampaikan pidato tanpa teks yang memukau: mengajukan lima prinsip (Kebangsaan Indonesia, Internasionalisme/Peri Kemanusiaan, Mufakat/Demokrasi, Kesejahteraan Sosial, dan Ketuhanan yang Berkebudayaan) dengan nama "Pancasila".',
        ],
        realExamples: [
          {
            title: 'Debat Hatta vs Soepomo Tentang Hak Warga',
            detail:
              'Dalam sidang lanjutan BPUPKI II (Juli 1945), Mohammad Hatta memastikan hak berkumpul dan menyatakan pendapat masuk ke dalam Pasal 28 UUD 1945 sebagai pagar terhadap potensi kekuasaan negara yang absolut.',
          },
        ],
        criticalDebate: {
          question:
            'Mengapa para sejarawan menekankan pentingnya membaca risalah asli BPUPKI alih-alih hanya menerima ringkasan buku teks?',
          perspectiveA: {
            label: 'Integritas Historiografi',
            argument:
              'Membaca risalah asli memperlihatkan adanya perbedaan pendapat yang sehat antara kubu kebangsaan dan kubu Islam, serta perdebatan tentang hak asasi, membuktikan demokrasi deliberatif sudah hidup sejak awal republik.',
          },
          perspectiveB: {
            label: 'Kebutuhan Narasi Kolektif',
            argument:
              'Narasi ringkas memudahkan pengajaran umum, tetapi tetap tidak boleh menyembunyikan kontribusi nyata seluruh anggota Panitia Sembilan dan PPKI.',
          },
        },
      },
      {
        id: 'm2-s2',
        level: 'Menengah',
        heading: 'Piagam Jakarta (22 Juni 1945) & Konsensus PPKI (18 Agustus 1945)',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Mengapa kompromi 18 Agustus 1945 menjadi contoh kenegarawanan tertinggi dalam sejarah konstitusi Indonesia.',
        deepAnalysis: [
          'Selama masa reses BPUPKI, Panitia Sembilan (Ir. Soekarno, Drs. Mohammad Hatta, Mr. A.A. Maramis, Abikoesno Tjokrosoejoso, Abdulkahar Muzakir, H. Agus Salim, Mr. Achmad Soebardjo, K.H. Wachid Hasjim, dan Mr. Muhammad Yamin) merumuskan kompromi luhur bernama Piagam Jakarta pada 22 Juni 1945.',
          'Dalam Piagam Jakarta, sila pertama berbunyi: "Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya." Namun menjelang pengesahan UUD pada 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan, Mohammad Hatta menerima laporan keberatan dari perwakilan Indonesia bagian Timur yang mengkhawatirkan posisi warga non-Muslim.',
          'Dalam hitungan jam sebelum sidang PPKI dibuka, Hatta mengajak tokoh-tokoh Islam utama seperti Ki Bagoes Hadikoesoemo, K.H. Wachid Hasjim, Kasman Singodimedjo, dan Teuku Mohammad Hasan bermusyawarah. Demi menyelamatkan persatuan Indonesia yang baru berusia satu hari, mereka berbesar hati menyepakati perubahan menjadi "Ketuhanan Yang Maha Esa".',
        ],
        realExamples: [
          {
            title: 'Rumusan Sah Konstitusional 18 Agustus 1945',
            detail:
              'Melalui pengesahan Pembukaan UUD 1945 oleh PPKI, tata urutan Pancasila yang sah secara konstitusional hingga hari ini ditetapkan secara definitif.',
          },
        ],
        criticalDebate: {
          question:
            'Pelajaran etika politik apa yang paling relevan dari kompromi 18 Agustus 1945 bagi generasi hari ini?',
          perspectiveA: {
            label: 'Etika Negarawan',
            argument:
              'Pemimpin besar bersedia menunda agenda kelompoknya sendiri demi menjaga keutuhan kontrak sosial yang melindungi seluruh warga negara tanpa diskriminasi.',
          },
          perspectiveB: {
            label: 'Penghargaan Atas Sejarah',
            argument:
              'Perubahan itu tidak menghapus peran besar tokoh Islam dalam mendirikan republik; sebaliknya, Dekrit Presiden 5 Juli 1959 mengakui bahwa Piagam Jakarta menjiwai UUD 1945 sebagai rangkaian kesatuan sejarah.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Bayangkan Anda berada di ruang sidang PPKI tanggal 18 Agustus 1945 pagi. Mengapa keputusan mengubah 7 kata dalam waktu singkat itu dianggap membutuhkan keberanian moral luar biasa?',
      'Bagaimana cara membedakan fakta risalah sejarah (apa yang tercatat diucapkan) dari interpretasi politik yang muncul puluhan tahun setelahnya?',
    ],
    miniCheck: {
      question:
        'Kapan rumusan Pancasila yang sah secara hukum dan konstitusional disahkan dalam Pembukaan UUD 1945?',
      options: [
        '29 Mei 1945 oleh Sidang BPUPKI I',
        '1 Juni 1945 melalui pidato Ir. Soekarno',
        '22 Juni 1945 melalui Piagam Jakarta Panitia Sembilan',
        '18 Agustus 1945 oleh Sidang PPKI',
      ],
      correctIndex: 3,
      explanation:
        'Tanggal 1 Juni 1945 adalah Hari Lahir Pancasila (kelahiran istilah dan gagasan oleh Ir. Soekarno), Piagam Jakarta dirumuskan 22 Juni 1945, sedangkan pengesahan resmi Pembukaan UUD 1945 yang memuat rumusan konstitusional Pancasila dilakukan oleh PPKI pada 18 Agustus 1945.',
    },
    references: [
      {
        id: 'ref-m2-1',
        label: 'Fakta Sejarah',
        title: 'Risalah Sidang BPUPKI dan PPKI 28 Mei 1945 – 22 Agustus 1945',
        reference: 'Sekretariat Negara Republik Indonesia (Edisi Revisi / Arsip Nasional).',
        yearOrArticle: '1945 / 1995',
      },
      {
        id: 'ref-m2-2',
        label: 'Fakta Sejarah',
        title: 'Keputusan Presiden Republik Indonesia Nomor 24 Tahun 2016',
        reference: 'Penetapan 1 Juni 1945 sebagai Hari Lahir Pancasila.',
        yearOrArticle: '2016',
      },
      {
        id: 'ref-m2-3',
        label: 'Argumen Filosofis',
        title: 'Lahirnya Undang-Undang Dasar 1945',
        reference: 'A.B. Kusuma (Badan Penerbit FH UI).',
        yearOrArticle: '2004',
      },
    ],
  },
  {
    id: 'mod-3-principles',
    number: 'MODUL 03',
    title: 'Bedah Mendalam Lima Sila Pancasila',
    englishSubtitle: 'The Five Principles in Tension & Harmony',
    durationMinutes: 22,
    difficulty: 'Analitis',
    epistemicTags: ['Ketentuan Konstitusi', 'Argumen Filosofis', 'Refleksi Editorial'],
    intro:
      'Lima sila bukan lima kotak terpisah. Setiap sila membawa mandat etis yang menantang praktik kekuasaan, perilaku ekonomi, dan interaksi antarwarga di Indonesia masa kini.',
    keyTakeaways: [
      'Sila ke-1 menolak teokrasi diskriminatif sekaligus menolak anti-ketuhanan; ia menjamin kebebasan beragama disertai etika Ketuhanan yang berkebudayaan (Pasal 29 UUD 1945).',
      'Sila ke-2 menempatkan martabat kemanusiaan di atas status sosial, kekuasaan, dan sentimen ras/agama.',
      'Sila ke-3, ke-4, dan ke-5 membentuk kesatuan antara persatuan nasional, demokrasi berbasis hikmat kebijaksanaan (bukan tirani angka mayoritas), dan keadilan ekonomi struktural.',
    ],
    sections: [
      {
        id: 'm3-s1',
        level: 'Dasar',
        heading: 'Sila 1 & Sila 2: Spiritualitas Etis dan Martabat Kemanusiaan',
        epistemicLabel: 'Ketentuan Konstitusi',
        summary:
          'Memahami bagaimana Ketuhanan Yang Maha Esa berpasangan dengan Kemanusiaan yang Adil dan Beradab sebagai pagar moral terhadap kekerasan.',
        deepAnalysis: [
          'Sila Pertama ("Ketuhanan Yang Maha Esa") secara konstitusional diatur dalam Pasal 29 Ayat (1) dan (2) serta Pasal 28E Ayat (1)-(2) UUD 1945. Artinya, negara berlandaskan nilai moral ketuhanan yang luhur namun menjamin kemerdekaan tiap penduduk beribadah menurut agama dan kepercayaannya, tanpa memaksa atau meminggirkan kelompok minoritas keyakinan.',
          'Sila Kedua ("Kemanusiaan yang Adil dan Beradab") menuntut setiap manusia diperlakukan sebagai subjek bermartabat (*human dignity*), bukan alat ekonomi atau statistik politik. Dalam masyarakat beradab, kekerasan terhadap kelompok lemah tidak pernah bisa dibenarkan oleh sentimen mayoritas maupun atas nama efisiensi.',
          'Contoh masalah kontemporer: persekusi terhadap rumah ibadah minoritas atau perundungan berbasis identitas agama merupakan pelanggaran ganda terhadap Sila ke-1 (menodai etika ketuhanan yang penuh kasih) sekaligus Sila ke-2 (merendahkan kemanusiaan).',
        ],
        realExamples: [
          {
            title: 'Putusan MK tentang Kolom Agama Penghayat Kepercayaan',
            detail:
              'Putusan Mahkamah Konstitusi No. 97/PUU-XIV/2016 mengakui hak administratif penganut kepercayaan dalam KTP sebagai wujud perlindungan konstitusional atas Sila ke-1 dan Pasal 28I UUD 1945.',
          },
        ],
        criticalDebate: {
          question:
            'Kapan pembatasan ekspresi keagamaan atau keyakinan di ruang publik dianggap sah menurut konstitusi Indonesia?',
          perspectiveA: {
            label: 'Prinsip Ketertiban & Saling Menghormati (Pasal 28J)',
            argument:
              'Kebebasan beragama adalah hak yang tidak dapat dikurangi (*non-derogable*), namun manifestasinya di ruang publik dibatasi undang-undang bila langsung mengancam hak hidup atau kebebasan pihak lain.',
          },
          perspectiveB: {
            label: 'Pencegahan Kriminalisasi Keyakinan',
            argument:
              'Istilah "ketertiban umum" tidak boleh ditafsirkan semena-mena oleh tekanan massa untuk membungkam keyakinan minoritas yang damai.',
          },
        },
      },
      {
        id: 'm3-s2',
        level: 'Menengah',
        heading: 'Sila 3, 4 & 5: Persatuan, Hikmat Musyawarah, dan Keadilan Sosial',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menguji perbedaan antara persatuan yang menyeragamkan vs persatuan dalam kebinekaan, serta demokrasi suara terbanyak vs musyawarah berkeadaban.',
        deepAnalysis: [
          'Sila Ketiga ("Persatuan Indonesia") bukan berarti penyeragaman budaya, bahasa, atau pendapat. Sejak awal, semboyan Bhinneka Tunggal Ika menegaskan bahwa persatuan hanya kokoh apabila keadilan dan pengakuan atas keragaman daerah terpenuhi.',
          'Sila Keempat ("Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan") menolak dua ekstrem sekaligus: diktatorisme satu orang dan demokrasi transaksional yang hanya menghitung jumlah suara tanpa mempertimbangkan kebenaran moral dan hak minoritas.',
          'Sila Kelima ("Keadilan Sosial bagi Seluruh Rakyat Indonesia") adalah muara seluruh sila. Konstitusi menegaskan lewat Pasal 33 dan Pasal 34 UUD 1945 bahwa sumber daya vital tidak boleh dimonopoli demi keuntungan segelintir pihak sementara kelompok rentan dibiarkan tersisih.',
        ],
        realExamples: [
          {
            title: 'Ketegangan Pembangunan Infrastruktur vs Ruang Hidup Adat',
            detail:
              'Proyek strategis nasional dapat meningkatkan pertumbuhan ekonomi (klaim kesejahteraan), tetapi jika dilakukan dengan penggusuran tanpa musyawarah tulus dan ganti untung yang memulihkan martabat warga, ia melukai Sila ke-2, ke-4, dan ke-5.',
          },
        ],
        visualComparison: {
          title: 'Matriks Ujian Keseharian 5 Sila',
          pillars: [
            {
              label: 'Sila 1 & 2',
              description: 'Apakah keyakinanku menumbuhkan welas asih dan menghormati hak yang berbeda?',
              highlight: 'Moralitas & Martabat',
            },
            {
              label: 'Sila 3',
              description: 'Apakah aku membela persatuan yang adil, bukan persatuan yang membungkam kritik?',
              highlight: 'Kebinekaan Adil',
            },
            {
              label: 'Sila 4 & 5',
              description: 'Apakah keputusan mayoritas memperhitungkan nasib kelompok yang paling rentan?',
              highlight: 'Hikmat & Pemerataan',
            },
          ],
        },
        criticalDebate: {
          question:
            'Mengapa korupsi oleh pejabat publik bukan sekadar pelanggaran Sila ke-5, melainkan penghancuran kelima sila sekaligus?',
          perspectiveA: {
            label: 'Analisis Struktural',
            argument:
              'Korupsi mengkhianati amanah rakyat (Sila 4), merampas hak warga miskin atas layanan dasar (Sila 5), mengikis kepercayaan sosial (Sila 3), memperlakukan korban korupsi tanpa empati (Sila 2), dan mengabaikan tanggung jawab moral di hadapan Tuhan (Sila 1).',
          },
          perspectiveB: {
            label: 'Fokus Kelembagaan Hukum',
            argument:
              'Selain kesadaran moral, pemberantasan korupsi menuntut transparansi anggaran, penegakan hukum tanpa pandang bulu (Pasal 27 Ayat 1), dan perlindungan pelapor (*whistleblower*).',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Di antara lima sila, sila manakah yang paling sering diabaikan dalam lingkungan kampus atau ruang publik digital saat ini? Berikan contoh konkret.',
      'Bagaimana cara menerapkan "hikmat kebijaksanaan" ketika forum pengambilan keputusan terbelah secara emosional?',
    ],
    miniCheck: {
      question:
        'Dalam logika Sila Keempat Pancasila, mengapa "suara terbanyak (50%+1)" tidak selalu identik dengan kebenaran atau keadilan?',
      options: [
        'Karena demokrasi Pancasila menuntut pertimbangan hikmat kebijaksanaan, akal sehat, dan penghormatan terhadap martabat minoritas serta konstitusi, bukan sekadar dominasi angka.',
        'Karena Pancasila melarang sama sekali adanya mekanisme pemungutan suara dalam negara.',
        'Karena keputusan negara cukup ditentukan oleh satu tokoh yang dianggap paling senior.',
        'Karena suara mayoritas hanya berlaku untuk urusan ekonomi, bukan sosial.',
      ],
      correctIndex: 0,
      explanation:
        'Sila ke-4 memadukan kedaulatan rakyat dengan "hikmat kebijaksanaan". Jika mayoritas memilih untuk menindas hak dasar minoritas, keputusan tersebut sah secara aritmetika tetapi cacat secara moral dan konstitusional.',
    },
    references: [
      {
        id: 'ref-m3-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28E, 28I, 28J, 29, 33, dan 34 UUD NRI Tahun 1945',
        reference: 'Jaminan kebebasan beragama, HAM, pembatasan adil, dan keadilan ekonomi.',
        yearOrArticle: 'Amandemen 1999–2002',
      },
      {
        id: 'ref-m3-2',
        label: 'Fakta Sejarah',
        title: 'Putusan Mahkamah Konstitusi RI Nomor 97/PUU-XIV/2016',
        reference: 'Pengakuan administratif penganut kepercayaan dalam dokumen kependudukan.',
        yearOrArticle: '2017',
      },
    ],
  },
  {
    id: 'mod-4-philosophy',
    number: 'MODUL 04',
    title: 'Filsafat Pancasila: Ontologi, Epistemologi & Aksiologi',
    englishSubtitle: 'Pancasila as a Coherent Philosophical System',
    durationMinutes: 20,
    difficulty: 'Filosofis Kritis',
    epistemicTags: ['Argumen Filosofis', 'Fakta Sejarah'],
    intro:
      'Apakah Pancasila sekadar kompromi politik pragmatis, ataukah ia memiliki struktur filsafat yang utuh? Para pemikir seperti Prof. Notonagoro, Prof. Driyarkara, dan Prof. Kaelan mengkaji Pancasila melalui tiga cabang filsafat: ontologi, epistemologi, dan aksiologi.',
    keyTakeaways: [
      'Secara ontologis (hakikat keberadaan), Pancasila bertumpu pada konsep manusia "monopluralis" Notonagoro: satu hakikat manusia dengan susunan kodrat jasmani-rohani, sifat individu-sosial, dan kedudukan makhluk pribadi-makhluk Tuhan.',
      'Secara epistemologis (sumber dan batas pengetahuan), Pancasila memadukan rasionalitas ilmiah, pengalaman historis Nusantara, dan orientasi moral, menolak pengetahuan yang bebas nilai secara buta.',
      'Secara aksiologis (teori nilai), Pancasila mencakup nilai material, nilai vital, dan nilai kerohanian, yang operasionalisasinya tersusun dalam Nilai Dasar, Nilai Instrumental, dan Nilai Praksis.',
    ],
    sections: [
      {
        id: 'm4-s1',
        level: 'Menengah',
        heading: 'Ontologi Monopluralis & Susunan Hierarkis-Piramidal',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Memahami teori Prof. Notonagoro tentang hakikat manusia sebagai subjek pendukung sila-sila Pancasila serta kesatuan organik antar-sila.',
        deepAnalysis: [
          'Menurut Prof. Drs. Notonagoro, S.H. memahami Pancasila harus dimulai dari pertanyaan ontologis: siapakah subjek yang menjalankan Pancasila? Jawabannya adalah manusia Indonesia yang bersifat *monopluralis*, kesatuan utuh antara aspek jasmani dan rohani, antara otonomi individu dan kodrat sebagai makhluk sosial (*zoon politikon* / *homo homini socius* menurut Driyarkara), serta sebagai makhluk ciptaan Tuhan.',
          'Karena hakikat manusia itu majemuk dalam kesatuan, maka kelima sila Pancasila pun tidak berdiri lepas. Notonagoro menggambarkannya sebagai susunan **hierarkis-piramidal**: Sila Pertama mendasari dan menjiwai keempat sila di bawahnya, Sila Kedua didasari Sila Pertama dan menjiwai Sila Ketiga–Kelima, hingga Sila Kelima menjadi tujuan bersama yang dijiwai oleh keempat sila sebelumnya.',
          'Konsekuensinya: jika seseorang mengklaim menjalankan Sila Pertama (keagamaan) dengan cara yang merusak kemanusiaan (Sila Kedua) atau memecah belah bangsa (Sila Ketiga), maka secara filosofis ia telah gagal memahami kesatuan hierarkis Pancasila.',
        ],
        realExamples: [
          {
            title: 'Keseimbangan Individu dan Sosial dalam Hak Milik',
            detail:
              'Ontologi monopluralis mengakui hak milik pribadi (aspek individu), tetapi menegaskan bahwa hak milik memiliki fungsi sosial (aspek makhluk sosial) sehingga tidak boleh digunakan untuk memeras orang lain.',
          },
        ],
        criticalDebate: {
          question:
            'Apakah model "hierarkis-piramidal" masih relevan atau berisiko menomorduakan keadilan sosial dibanding ekspresi keagamaan formal?',
          perspectiveA: {
            label: 'Pembacaan Simetris (Saling Mengisi)',
            argument:
              'Setiap sila harus dibaca sejajar sebagai jaring nilai yang saling mengoreksi: ketuhanan diukur oleh kemanusiaan dan keadilan sosial, dan keadilan sosial diberi kedalaman moral oleh ketuhanan.',
          },
          perspectiveB: {
            label: 'Pembacaan Piramidal Klasik',
            argument:
              'Hierarki Notonagoro justru mencegah sekularisme ekstrem maupun ketidakadilan, karena meletakkan sila Ketuhanan yang luhur sebagai jiwa bagi kemanusiaan dan keadilan.',
          },
        },
      },
      {
        id: 'm4-s2',
        level: 'Kritis',
        heading: 'Epistemologi & Aksiologi: Nilai Dasar, Instrumental, dan Praksis',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menjelaskan bagaimana nilai filosofis yang abstrak diterjemahkan menjadi undang-undang dan keputusan moral sehari-hari.',
        deepAnalysis: [
          'Dalam epistemologi Pancasila (sebagaimana dikaji Prof. Kaelan), ilmu pengetahuan dan teknologi tidak pernah netral sepenuhnya. Riset medis, kecerdasan buatan, atau ekonomi harus diuji apakah ia memuliakan martabat manusia atau sekadar melayani akumulasi modal.',
          'Dalam aksiologi, Pancasila membagi lapis realisasi menjadi tiga tingkatan: (1) **Nilai Dasar**, prinsip universal dalam Pembukaan UUD 1945 yang bersifat tetap; (2) **Nilai Instrumental**, penjabaran konkret dalam pasal UUD, undang-undang, peraturan daerah, dan kebijakan publik; (3) **Nilai Praksis**, perwujudan nyata nilai tersebut dalam perilaku pejabat maupun warga biasa.',
          'Krisis kepercayaan publik sering terjadi bukan karena Nilai Dasarnya rusak, melainkan karena **Nilai Instrumental** dibuat timpang (pasal karet atau aturan menguntungkan oligarki) atau **Nilai Praksis** mengkhianati hukum yang sudah tertulis baik.',
        ],
        realExamples: [
          {
            title: 'Jarak antara Nilai Instrumental dan Nilai Praksis',
            detail:
              'Pasal 27 Ayat (1) UUD 1945 secara tegas menjamin persamaan di depan hukum (Nilai Instrumental). Namun praktik "hukum tajam ke bawah, tumpul ke atas" menunjukkan kegagalan pada tingkat Nilai Praksis.',
          },
        ],
        criticalDebate: {
          question:
            'Ketika sebuah undang-undang (Nilai Instrumental) bertentangan dengan rasa keadilan kemanusiaan (Nilai Dasar), apakah warga wajib taat buta atau mengujinya?',
          perspectiveA: {
            label: 'Jalur Koreksi Konstitusional',
            argument:
              'Dalam negara hukum demokratis, warga menggunakan hak uji materi (*judicial review*) ke Mahkamah Konstitusi serta kritik publik damai untuk meluruskan Nilai Instrumental agar kembali tunduk pada Nilai Dasar.',
          },
          perspectiveB: {
            label: 'Kepastian Hukum Formal',
            argument:
              'Aturan yang masih berlaku tetap mengikat aparat sampai dicabut secara sah guna menghindari kekacauan hukum, namun hakim wajib menafsirkannya secara progresif demi keadilan substantif.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Menurut Anda, di level manakah krisis Pancasila di Indonesia paling terasa saat ini: Nilai Dasar, Nilai Instrumental (regulasi), atau Nilai Praksis (perilaku)? Jelaskan alasan Anda.',
      'Bagaimana pandangan manusia sebagai "monopluralis" mengkritik budaya individualisme ekstrem di media sosial?',
    ],
    miniCheck: {
      question:
        'Sebuah peraturan daerah dibuat melalui prosedur resmi, tetapi isinya menyulitkan warga miskin mengakses bantuan kesehatan. Dalam kerangka aksiologi Pancasila, masalah tersebut paling tepat disebut...',
      options: [
        'Kegagalan Nilai Dasar karena Pembukaan UUD 1945 sudah kedaluwarsa.',
        'Bukti bahwa Nilai Praksis tidak memerlukan payung hukum.',
        'Ketimpangan Nilai Instrumental yang menyimpang dari Nilai Dasar Kemanusiaan dan Keadilan Sosial.',
        'Konsekuensi wajar dari ontologi monopluralis.',
      ],
      correctIndex: 2,
      explanation:
        'Peraturan daerah adalah bagian dari Nilai Instrumental. Jika sebuah aturan meminggirkan warga miskin, Nilai Instrumental tersebut menyimpang dari Nilai Dasar (Sila ke-2 dan Sila ke-5) dan perlu dikoreksi.',
    },
    references: [
      {
        id: 'ref-m4-1',
        label: 'Argumen Filosofis',
        title: 'Pancasila Secara Ilmiah Populer',
        reference: 'Prof. Drs. Notonagoro, S.H. (Pantjuran Tudjuh / Bumi Aksara).',
        yearOrArticle: '1975',
      },
      {
        id: 'ref-m4-2',
        label: 'Argumen Filosofis',
        title: 'Filsafat Pancasila: Pandangan Hidup Bangsa Indonesia',
        reference: 'Prof. Dr. Kaelan, M.S. (Paradigma Yogyakarta).',
        yearOrArticle: '2002 / 2013',
      },
    ],
  },
  {
    id: 'mod-5-moral',
    number: 'MODUL 05',
    title: 'Pancasila dan Filsafat Moral',
    englishSubtitle: 'Dignity, Freedom, Solidarity & Moral Responsibility',
    durationMinutes: 17,
    difficulty: 'Analitis',
    epistemicTags: ['Argumen Filosofis', 'Ketentuan Konstitusi'],
    intro:
      'Bagaimana seharusnya seseorang bertindak ketika norma kesetiaan, kebebasan pribadi, dan kewajiban terhadap sesama saling bertabrakan? Modul ini menjembatani filsafat moral klasik dengan etika publik Pancasila.',
    keyTakeaways: [
      'Martabat manusia (dignity) bersifat melekat, tidak diperoleh karena status ekonomi, kekuasaan, atau ketaatan kelompok.',
      'Kebebasan dalam Pancasila bukanlah kebebasan tanpa batas, melainkan kebebasan yang bertanggung jawab terhadap hak orang lain (Pasal 28J UUD 1945).',
      'Solidaritas menurut pemikir Indonesia seperti Driyarkara lahir dari kesadaran "homo homini socius", manusia adalah sesama bagi manusia lain, bukan serigala.',
    ],
    sections: [
      {
        id: 'm5-s1',
        level: 'Dasar',
        heading: 'Kebebasan, Hak Asasi, dan Kewajiban Moral',
        epistemicLabel: 'Ketentuan Konstitusi',
        summary:
          'Menelaah keseimbangan antara otonomi individu dan tanggung jawab kolektif dalam konstitusi Indonesia.',
        deepAnalysis: [
          'Filsafat moral modern membedakan *kebebasan negatif* (bebas dari paksaan) dan *kebebasan positif* (kemampuan mengendalikan diri demi tujuan bermakna). UUD 1945 mengakui keduanya dalam Bab XA tentang Hak Asasi Manusia (Pasal 28A–28J).',
          'Pasal 28J Ayat (1) secara eksplisit menuliskan: "Setiap orang wajib menghormati hak asasi manusia orang lain dalam tertib kehidupan bermasyarakat, berbangsa, dan bernegara." Ayat ini menegaskan bahwa hak individu tidak hidup di ruang hampa; hak saya berakhir di titik di mana martabat sesama mulai dilanggar.',
          'Di sisi lain, toleransi dalam perspektif moral Pancasila bukan sikap acuh tak acuh ("biar saja asal tidak mengganggu saya"), melainkan kesediaan aktif melindungi hak kelompok lain bahkan ketika kita tidak menyukai pandangan atau identitas mereka.',
        ],
        realExamples: [
          {
            title: 'Perlindungan Pelapor Kecurangan (Whistleblowing)',
            detail:
              'Dalam dilema moral organisasi, memilih diam demi menjaga kenyamanan tim sering keliru disebut "solidaritas". Padahal solidaritas sejati berpihak pada keselamatan publik yang dirugikan oleh kecurangan tersebut.',
          },
        ],
        criticalDebate: {
          question:
            'Bolehkah seseorang melanggar aturan kelompok atau loyalitas pertemanan demi memenuhi kewajiban moral yang lebih luas?',
          perspectiveA: {
            label: 'Etika Prinsip Universal (Sila ke-2)',
            argument:
              'Loyalitas sejati bukan menutupi kejahatan teman. Membantu sahabat berhenti melakukan penyimpangan, meski terasa pahit, lebih bermartabat daripada bersekongkol dalam kebohongan.',
          },
          perspectiveB: {
            label: 'Etika Perawatan Relasional',
            argument:
              'Sebelum melapor ke otoritas eksternal yang berpotensi menghancurkan masa depan seseorang, langkah dialog persuasif dan pemulihan kerugian perlu diupayakan terlebih dahulu apabila memungkinkan dan aman.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Di titik manakah "solidaritas" berubah menjadi "konformitas buta" atau perlindungan terhadap pelaku kesalahan?',
      'Bagaimana Anda membedakan antara empati yang menyelamatkan dan belas kasihan yang mengabaikan rasa keadilan korban?',
    ],
    miniCheck: {
      question:
        'Apa pesan moral utama dari pencantuman Pasal 28J di penghujung Bab Hak Asasi Manusia UUD 1945?',
      options: [
        'Menegaskan bahwa pelaksanaan hak dan kebebasan setiap orang terikat oleh kewajiban menghormati hak asasi orang lain secara adil dan proporsional.',
        'Menghapus seluruh hak asasi warga negara apabila negara sedang melaksanakan proyek ekonomi.',
        'Menyerahkan penentuan hak warga sepenuhnya kepada hasil jajak pendapat media sosial.',
        'Membatasi kebebasan hanya untuk warga yang memiliki jabatan struktural.',
      ],
      correctIndex: 0,
      explanation:
        'Pasal 28J menyeimbangkan hak dan kewajiban asasi: kebebasan tetap dilindungi, namun dapat dibatasi oleh undang-undang secara adil dan proporsional semata-mata demi menghormati hak orang lain dan ketertiban masyarakat demokratis.',
    },
    references: [
      {
        id: 'ref-m5-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28A – 28J UUD NRI Tahun 1945',
        reference: 'Bab XA Hak Asasi Manusia.',
        yearOrArticle: 'Perubahan Kedua (2000)',
      },
      {
        id: 'ref-m5-2',
        label: 'Argumen Filosofis',
        title: 'Karya Lengkap Driyarkara: Esai-Esai Filsafat Pemikir Indonesia',
        reference: 'N. Driyarkara, S.J. (Gramedia / Kanisius).',
        yearOrArticle: '2006',
      },
    ],
  },
  {
    id: 'mod-6-contemporary',
    number: 'MODUL 06',
    title: 'Pancasila dan Masyarakat Kontemporer',
    englishSubtitle: 'AI Ethics, Digital Polarization, Ecology & Inequality',
    durationMinutes: 21,
    difficulty: 'Analitis',
    epistemicTags: ['Argumen Filosofis', 'Ketentuan Konstitusi', 'Refleksi Editorial'],
    intro:
      'Bagaimana nilai yang dirumuskan tahun 1945 menjawab persoalan abad ke-21 seperti polarisasi algoritma media sosial, krisis iklim, ketimpangan ekonomi ekstrem, dan kecerdasan buatan (AI)?',
    keyTakeaways: [
      'Demokrasi digital terancam ketika algoritma memprioritaskan kemarahan dibanding permusyawaratan berbasis hikmat kebijaksanaan (Sila ke-4).',
      'Keadilan ekologis adalah perluasan Sila ke-2 dan ke-5: merusak lingkungan demi laba jangka pendek merampas hak hidup generasi mendatang.',
      'Dalam era AI dan otomasi, teknologi harus tunduk pada martabat manusia, mengurangi diskriminasi algoritmik dan melindungi pekerja dari eksploitasi.',
    ],
    sections: [
      {
        id: 'm6-s1',
        level: 'Menengah',
        heading: 'Etika Digital, Polarisasi Politik, dan Kebebasan Berekspresi',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menelaah batas sah kebebasan berekspresi di ruang digital serta bahaya penghakiman massa (*cancel mob*) dan ujaran kebencian.',
        deepAnalysis: [
          'Ruang digital menjanjikan demokratisasi suara, tetapi model bisnis platform sering mengamplifikasi ujaran ekstrem karena memicu interaksi tinggi. Akibatnya, perdebatan publik terfragmentasi menjadi ruang gema (*echo chambers*) yang memusuhi kelompok berbeda, ancaman langsung terhadap Sila ke-3 dan ke-4.',
          'Di sisi lain, penegakan hukum digital yang tidak cermat justru dapat mengekang kritik sah warga terhadap kebijakan publik. Ujian Pancasila di era digital adalah membedakan secara presisi antara **kritik tajam terhadap kekuasaan/gagasan** (yang wajib dilindungi oleh Pasal 28E UUD 1945) dengan **hasutan kebencian, doksing, dan penghinaan terhadap martabat manusia** yang mengancam keselamatan sesama.',
        ],
        realExamples: [
          {
            title: 'Algoritma vs Musyawarah',
            detail:
              'Mengganti budaya klarifikasi dan tabayyun dengan penyebaran potongan video di luar konteks adalah bentuk baru pelanggaran adab kemanusiaan di dunia maya.',
          },
        ],
        criticalDebate: {
          question:
            'Di mana batas yang paling adil antara kebebasan menyinggung gagasan dan larangan ujaran kebencian?',
          perspectiveA: {
            label: 'Perlindungan Kritik Gagasan',
            argument:
              'Gagasan, kebijakan, dan institusi harus terbuka terhadap kritik keras atau satir; rasa tersinggung subjektif tidak boleh otomatis menjadi dasar pemidanaan.',
          },
          perspectiveB: {
            label: 'Pencegahan Kekerasan Struktural',
            argument:
              'Ujaran yang secara langsung mendehumanisasi kelompok rentan atau menghasut kekerasan berbasis SARA melanggar batas Sila ke-2 dan Pasal 28J sehingga layak dicegah.',
          },
        },
      },
      {
        id: 'm6-s2',
        level: 'Kritis',
        heading: 'Krisis Ekologis, Ketimpangan, dan Etika Kecerdasan Buatan (AI)',
        epistemicLabel: 'Refleksi Editorial',
        summary:
          'Menghadapkan Pancasila pada tantangan disrupsi teknologi AI, privasi data, serta tanggung jawab terhadap bumi.',
        deepAnalysis: [
          'Keadilan sosial (Sila ke-5) menuntut pengakuan bahwa krisis iklim berdampak tidak merata: masyarakat pesisir dan petani kecil menanggung akibat paling parah meski menyumbang emisi paling kecil. Konstitusi melalui Pasal 28H Ayat (1) bahkan menjamin hak atas lingkungan hidup yang baik dan sehat.',
          'Sementara itu, perkembangan Kecerdasan Buatan (AI) membawa dilema etis baru: bagaimana jika sistem seleksi kerja atau penilaian kredit menggunakan algoritma bias yang merugikan kelompok tertentu tanpa transparansi? Dalam kerangka Sila ke-2 dan ke-5, manusia tidak boleh direduksi menjadi sekadar titik data yang diawasi dan dieksploitasi tanpa akuntabilitas.',
        ],
        realExamples: [
          {
            title: 'Hak atas Lingkungan Hidup (Pasal 28H Ayat 1 UUD 1945)',
            detail:
              'Setiap orang berhak hidup sejahtera lahir dan batin, bertempat tinggal, dan mendapatkan lingkungan hidup yang baik dan sehat.',
          },
        ],
        criticalDebate: {
          question:
            'Jika penggunaan AI meningkatkan efisiensi perusahaan 40% namun menggantikan ratusan pekerja tanpa program transisi adil, kebijakan apa yang dituntut Pancasila?',
          perspectiveA: {
            label: 'Prioritas Keadilan Transisional',
            argument:
              'Otomasi tetap diperbolehkan sebagai kemajuan ilmu, namun perusahaan dan negara wajib menyediakan pelatihan ulang (*reskilling*), jaminan sosial, serta audit keadilan algoritma.',
          },
          perspectiveB: {
            label: 'Regulasi Ketat Kepemilikan Data',
            argument:
              'Data dan karya warga yang melatih AI harus dihormati hak cipta dan kompensasinya agar manfaat teknologi tidak memusat pada segelintir korporasi.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Pernahkah Anda ikut menyebarkan informasi atau menghakimi seseorang di media sosial sebelum memverifikasi fakta utuhnya? Sila mana yang sedang teruji saat itu?',
      'Bagaimana seharusnya Indonesia mengatur pemanfaatan AI di kampus dan industri agar memuliakan manusia, bukan menyingkirkannya?',
    ],
    miniCheck: {
      question:
        'Dalam perspektif Sila ke-2 dan Pasal 28E/28J UUD 1945, pernyataan mana yang paling tepat terkait kebebasan berekspresi di ruang digital?',
      options: [
        'Segala bentuk kritik terhadap kebijakan publik harus dilarang karena berpotensi menimbulkan polemik.',
        'Hanya pihak mayoritas yang berhak menyampaikan pendapat di ruang publik.',
        'Kebebasan berekspresi melindungi kritik terhadap kebijakan publik, tetapi tidak melindungi hasutan kekerasan atau penghancuran martabat manusia.',
        'Etika digital hanya berlaku apabila sudah ada korban jiwa secara fisik.',
      ],
      correctIndex: 2,
      explanation:
        'Demokrasi Pancasila melindungi kritik terhadap kekuasaan dan ide, sekaligus menetapkan batas rasional terhadap ujaran kebencian, doksing, dan hasutan kekerasan yang mencederai martabat sesama.',
    },
    references: [
      {
        id: 'ref-m6-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28H Ayat (1) & Pasal 28F UUD NRI Tahun 1945',
        reference: 'Hak atas lingkungan hidup yang sehat dan hak memperoleh/menyampaikan informasi.',
        yearOrArticle: 'Amandemen Kedua (2000)',
      },
      {
        id: 'ref-m6-2',
        label: 'Publikasi BPIP & Negara',
        title: 'Materi Pembinaan Ideologi Pancasila di Era Digital',
        reference: 'Badan Pembinaan Ideologi Pancasila (BPIP) & kajian etika publik.',
        yearOrArticle: '2021–2024',
      },
    ],
  },
  {
    id: 'mod-7-critical',
    number: 'MODUL 07',
    title: 'Eksplorasi Filosofis Kritis & Dialektika Nilai',
    englishSubtitle: 'When Principles Collide: Critical Inquiry',
    durationMinutes: 19,
    difficulty: 'Filosofis Kritis',
    epistemicTags: ['Argumen Filosofis', 'Refleksi Editorial'],
    intro:
      'Ujian kedewasaan berpikir bukan terletak pada kemampuan mengulang jawaban yang aman, melainkan keberanian menghadapi pertanyaan paling sukar: mengapa nilai-nilai luhur sering berbenturan satu sama lain di dunia nyata?',
    keyTakeaways: [
      'Dilema moral sejati bukan konflik antara "baik vs jahat", melainkan konflik antara "baik vs baik" (misalnya persatuan vs kejujuran, atau kepastian hukum vs belas kasih).',
      'Pancasila membutuhkan penalar etis yang sanggup menimbang konteks, dampak jangka panjang, dan suara pihak yang paling rentan, bukan robot aturan.',
      'Mengakui adanya celah antara cita-cita konstitusi dan kenyataan lapangan bukanlah sikap anti-Pancasila, melainkan wujud cinta kritis agar republik terus memperbaiki diri.',
    ],
    sections: [
      {
        id: 'm7-s1',
        level: 'Kritis',
        heading: 'Mengapa Sila Bisa Terlihat Saling Berbenturan di Lapangan?',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menganalisis situasi ketika dua tuntutan mulia, seperti stabilitas persatuan dan kebebasan menuntut keadilan, memaksa manusia mengambil keputusan yang tidak sempurna.',
        deepAnalysis: [
          'Dalam kuliah teori etika, kasus sering tampak rapi. Di kehidupan nyata, seorang mahasiswa dihadapkan pada situasi: melaporkan kecurangan sahabat (melukai ikatan persaudaraan) atau diam (mengkhianati amanah publik). Seorang hakim dihadapkan pada pencurian kecil oleh ibu kelaparan: menerapkan pasal pidana persis bunyi hurufnya (kepastian hukum) atau menerapkan keadilan restoratif (kemanusiaan).',
          'Kesalahan berpikir paling umum adalah menyamakan "kritik terhadap ketidakadilan negara" dengan "penolakan terhadap Pancasila". Justru sebaliknya: dalam tradisi intelektual pendiri bangsa seperti Mohammad Hatta dan Tan Malaka maupun pemikir kontemporer seperti Yudi Latif, memperjuangkan perbaikan nasib rakyat miskin dan kesetaraan hukum adalah cara paling autentik menjaga Pancasila tetap hidup.',
          'Karena itu, di akhir pembelajaran ini, ukuran keberhasilan bukan seberapa cepat Anda menghafal butir-butir nilai, melainkan seberapa jujur Anda mampu menjelaskan: apa yang Anda lindungi, apa yang terpaksa Anda korbankan, dan bagaimana Anda mempertanggungjawabkan pilihan itu di hadapan nurani.',
        ],
        realExamples: [
          {
            title: 'Keadilan Restoratif vs Kepastian Pidana',
            detail:
              'Kebijakan penghentian penuntutan berbasis keadilan restoratif untuk kasus ringan tertentu menunjukkan upaya sistem hukum Indonesia menyeimbangkan ketertiban aturan dengan pemulihan kemanusiaan.',
          },
        ],
        criticalDebate: {
          question:
            'Apakah mempertahankan ketertiban nasional pernah membenarkan penundaan hak asasi warga negara?',
          perspectiveA: {
            label: 'Pembatasan Ketat Bersyarat Konstitusi',
            argument:
              'Hanya dalam keadaan darurat nyata dan dengan pembatasan yang terukur oleh hukum, proporsional, serta dapat diawasi publik, dan tetap tidak boleh menyentuh hak non-derogable seperti larangan penyiksaan.',
          },
          perspectiveB: {
            label: 'Kewaspadaan terhadap Dalih Keamanan',
            argument:
              'Sejarah menunjukkan dalih "ketertiban" sangat sering disalahgunakan untuk meredam kritik sah. Karena itu, beban pembuktian ada pada penguasa, bukan pada warga yang menuntut haknya.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Apakah ada keputusan hidup yang pernah Anda ambil di mana dua nilai baik sama-sama menuntut Anda? Bagaimana Anda memutuskannya?',
      'Setelah menelaah 7 modul ini, definisi pribadi apa yang Anda pegang tentang menjadi "manusia Indonesia yang beradab"?',
    ],
    miniCheck: {
      question:
        'Mengapa kritik berbasis bukti dan argumen filosofis terhadap praktik ketidakadilan publik sejatinya sejalan dengan Pancasila?',
      options: [
        'Karena Pancasila melarang pemerintah membuat peraturan apa pun.',
        'Karena kritik hanya boleh ditujukan kepada negara lain.',
        'Karena dalam demokrasi tidak perlu ada konsensus hukum.',
        'Karena Pancasila adalah ideologi terbuka dan kompas keadilan sosial yang menuntut praktik kekuasaan terus dikoreksi agar setia pada martabat manusia.',
      ],
      correctIndex: 3,
      explanation:
        'Pancasila bukan tameng untuk menutupi ketidakadilan. Menguji dan mengoreksi kebijakan atau perilaku sosial yang menyimpang dari kemanusiaan dan keadilan justru menjaga ruh sejati Pancasila tetap hidup.',
    },
    references: [
      {
        id: 'ref-m7-1',
        label: 'Argumen Filosofis',
        title: 'Wawasan Pancasila: Bintang Penuntun untuk Pembudayaan',
        reference: 'Yudi Latif (Mizan / BPIP).',
        yearOrArticle: '2018',
      },
      {
        id: 'ref-m7-2',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28I Ayat (1) & Pasal 28J Ayat (2) UUD NRI Tahun 1945',
        reference: 'Hak yang tidak dapat dikurangi dalam keadaan apa pun dan syarat pembatasan hukum.',
        yearOrArticle: 'Amandemen Kedua (2000)',
      },
    ],
  },
];
