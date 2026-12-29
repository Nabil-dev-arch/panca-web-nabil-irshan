import { KnowledgeModule } from '../types/platform';

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  {
    id: 'mod-1-understanding',
    number: 'MODUL 01',
    title: 'Memahami Pancasila Secara Utuh',
    englishSubtitle: 'Dari Asal Kata Sampai Peran Nyata Sehari-hari',
    durationMinutes: 12,
    difficulty: 'Fondasi',
    epistemicTags: ['Fakta Sejarah', 'Ketentuan Konstitusi', 'Argumen Filosofis'],
    intro:
      'Selama ini Pancasila sering terasa seperti lima kalimat yang cuma dihafal buat ujian. Padahal sebenarnya ia adalah kesepakatan dasar agar masyarakat Indonesia yang berbeda agama, suku, dan bahasa bisa hidup rukun bersama. Di modul ini kita bahas pelan-pelan dari asal katanya, tiga perannya, sampai kenapa disebut ideologi terbuka.',
    keyTakeaways: [
      'Asal kata Pancasila dari bahasa Sanskerta: "panca" artinya lima, dan "sila" artinya dasar atau prinsip hidup.',
      'Pancasila punya tiga peran sekaligus: aturan tertinggi negara (Dasar Negara), pedoman sikap warga (Pandangan Hidup), dan gagasan yang bisa mengikuti zaman (Ideologi Terbuka).',
      'Nilai dasarnya tetap di Pembukaan UUD 1945, tetapi cara menerapkannya boleh didiskusikan dan disesuaikan dengan masalah hari ini.',
    ],
    sections: [
      {
        id: 'm1-s1',
        level: 'Dasar',
        heading: 'Langkah 1: Dari Asal Kata Sampai Tiga Peran Utama',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Mulai dari arti sederhana kata Pancasila, lalu lihat tiga perannya dalam negara dan hidup kita.',
        deepAnalysis: [
          'Tahap awal: kata Pancasila berasal dari bahasa Sanskerta. "Panca" berarti lima, dan "sila" berarti dasar atau batu pijakan. Istilah ini sudah dipakai ratusan tahun sebelum 1945 dalam kitab lama Nusantara (seperti Negarakertagama dan Sutasoma) untuk menyebut lima prinsip moral.',
          'Tahap berikutnya: pada 1 Juni 1945, Ir. Soekarno memakai nama Pancasila untuk menyebut lima dasar negara Indonesia merdeka. Lalu pada 18 Agustus 1945, rumusan resminya ditulis di Pembukaan UUD 1945 Alinea ke-4.',
          'Kesimpulannya, Pancasila bekerja lewat tiga peran yang saling melengkapi: (1) Sebagai Dasar Negara, semua undang-undang tidak boleh melawannya; (2) Sebagai Pandangan Hidup, ia jadi panduan kita bersikap jujur, adil, dan toleran sehari-hari; (3) Sebagai Ideologi Terbuka, nilai intinya tetap tapi penerapannya terus mengikuti perkembangan zaman.',
        ],
        realExamples: [
          {
            title: 'Dasar Negara: Menguji Undang-Undang',
            detail:
              'Mahkamah Konstitusi memakai nilai Pancasila di Pembukaan UUD 1945 untuk membatalkan aturan yang merugikan hak warga.',
          },
          {
            title: 'Pandangan Hidup: Gotong Royong Saat Bencana',
            detail:
              'Saat warga beda agama dan suku patungan membantu korban banjir, mereka sedang menjalankan Pancasila tanpa perlu menyebut istilah teori.',
          },
          {
            title: 'Ideologi Terbuka: Menjawab Masalah Digital',
            detail:
              'Walau dirumuskan tahun 1945, nilai keadilan Pancasila hari ini dipakai untuk menilai etika media sosial dan kecerdasan buatan (AI).',
          },
        ],
        visualComparison: {
          title: 'Tiga Peran Pancasila',
          pillars: [
            {
              label: 'Dasar Negara',
              description: 'Fondasi tertinggi bagi semua aturan dan undang-undang Indonesia.',
              highlight: 'Sisi Hukum',
            },
            {
              label: 'Pandangan Hidup',
              description: 'Pedoman bersikap adil, jujur, dan saling menghormati antarwarga.',
              highlight: 'Sisi Moral',
            },
            {
              label: 'Ideologi Terbuka',
              description: 'Nilai dasarnya tetap, tetapi penerapannya bisa menyesuaikan zaman.',
              highlight: 'Sisi Zaman',
            },
          ],
        },
        criticalDebate: {
          question:
            'Kenapa berbahaya kalau Pancasila cuma diajarkan sebagai hafalan?',
          perspectiveA: {
            label: 'Sisi Pendidikan',
            argument:
              'Kalau cuma dihafal, anak muda menganggapnya tugas sekolah belaka, bukan alat berpikir untuk menilai mana yang adil dan mana yang tidak adil.',
          },
          perspectiveB: {
            label: 'Sisi Simbol Bersama',
            argument:
              'Teks resmi tetap penting sebagai bahasa persatuan, asalkan disertai contoh nyata dalam penegakan hukum dan keadilan sehari-hari.',
          },
        },
      },
      {
        id: 'm1-s2',
        level: 'Kritis',
        heading: 'Langkah 2: Mengapa Pancasila Disebut Ideologi Terbuka?',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Memahami beda ideologi terbuka vs tertutup agar Pancasila tidak disalahgunakan penguasa.',
        deepAnalysis: [
          'Ideologi terbuka artinya nilai-nilainya lahir dari budaya dan kehidupan rakyat sendiri, bukan dipaksakan oleh satu kelompok. Karena itu, warga boleh membahas, menguji, dan mengkritisi cara penerapannya.',
          'Sebaliknya, ideologi tertutup memaksa semua orang mengikuti satu tafsir resmi saja. Sejarah Indonesia pernah merasakan risikonya, sehingga pada tahun 1998 lahir TAP MPR No. XVIII/MPR/1998 yang mencabut pedoman tafsir tunggal P4 era Orde Baru.',
          'Kesimpulan Modul 01: memahami Pancasila secara utuh berarti setia pada lima nilai dasarnya (kemanusiaan, persatuan, musyawarah, keadilan, ketuhanan), sekaligus berani menolak kalau kata "Pancasila" dipakai untuk membungkam kritik jujur.',
        ],
        realExamples: [
          {
            title: 'TAP MPR XVIII/MPR/1998',
            detail:
              'Ketetapan MPR tahun 1998 yang menegaskan Pancasila tetap jadi dasar negara, sekaligus menghapus paksaan satu tafsir tunggal supaya warga bebas berpikir.',
          },
        ],
        criticalDebate: {
          question:
            'Kalau tafsirnya terbuka, bagaimana cara tahu sebuah tafsir tidak melenceng?',
          perspectiveA: {
            label: 'Patokan UUD 1945',
            argument:
              'Batas paling jelas adalah teks UUD 1945 yang melindungi hak asasi manusia dan kesetaraan semua warga.',
          },
          perspectiveB: {
            label: 'Diskusi Terbuka Warga',
            argument:
              'Tafsir yang sehat lahir dari diskusi jujur masyarakat, kampus, dan suara hati nurani yang masuk akal.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Pernahkah kamu melihat kata "Pancasila" dipakai dalam debat di medsos? Dipakai untuk mencari keadilan atau malah menutup diskusi?',
      'Kalau diminta menjelaskan Pancasila ke teman luar negeri dalam 2 kalimat sederhana, apa yang akan kamu katakan?',
    ],
    miniCheck: {
      question:
        'Mengapa Pancasila disebut sebagai "Ideologi Terbuka"?',
      options: [
        'Karena lima silanya boleh diganti setiap lima tahun sekali.',
        'Karena nilai dasarnya tetap, tapi cara menerapkannya bisa dibahas dan disesuaikan dengan tantangan zaman.',
        'Karena warga bebas melanggar aturan negara sesuka hati.',
        'Karena setiap daerah boleh membuat dasar negara sendiri.',
      ],
      correctIndex: 1,
      explanation:
        'Nilai dasarnya tetap di Pembukaan UUD 1945, sedangkan penerapannya dalam aturan dan kehidupan sehari-hari terus berkembang mengikuti zaman.',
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
          'Pancasila sebagai sumber segala sumber hukum dan pencabutan tafsir tunggal P4.',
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
    title: 'Sejarah Lahirnya Pancasila: Dari 1945 Sampai Sah',
    englishSubtitle: 'Alur Bertahap 29 Mei Hingga 18 Agustus 1945',
    durationMinutes: 15,
    difficulty: 'Analitis',
    epistemicTags: ['Fakta Sejarah', 'Ketentuan Konstitusi'],
    intro:
      'Pancasila tidak muncul tiba-tiba dari satu orang saja. Ia lahir lewat proses panjang selama 81 hari perdebatan dan kompromi para pendiri bangsa, mulai Mei sampai Agustus 1945. Mari kita ikuti urutannya dari awal sampai disahkan.',
    keyTakeaways: [
      'Dimulai dari Sidang BPUPKI I (29 Mei - 1 Juni 1945) yang mencari jawaban: "Di atas dasar apa Indonesia merdeka akan berdiri?"',
      'Pada 1 Juni 1945, Soekarno memperkenalkan nama "Pancasila" untuk lima dasar tersebut.',
      'Pada 22 Juni 1945 lahirlah Piagam Jakarta, lalu pada 18 Agustus 1945 disahkan rumusan resmi Pancasila yang kita pakai sampai hari ini.',
    ],
    sections: [
      {
        id: 'm2-s1',
        level: 'Dasar',
        heading: 'Tahap 1 (29 Mei - 1 Juni 1945): Mencari Dasar Negara di BPUPKI',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Dari pertanyaan pembuka ketua sidang, usulan para tokoh, sampai munculnya nama Pancasila.',
        deepAnalysis: [
          'Awal mula: Jepang membentuk BPUPKI untuk mempersiapkan kemerdekaan Indonesia. Saat sidang pertama dibuka pada 29 Mei 1945, ketuanya (dr. Radjiman Wedyodiningrat) langsung bertanya: "Apa dasar negara Indonesia merdeka yang akan kita bentuk?"',
          'Usulan bertahap: pada 29 Mei, Muhammad Yamin menyampaikan gagasan tentang kebangsaan, kemanusiaan, ketuhanan, kerakyatan, dan kesejahteraan rakyat. Lalu pada 31 Mei, Soepomo membahas negara yang menyatu dengan rakyat (meski nanti dikoreksi Mohammad Hatta agar hak warga tetap dilindungi supaya negara tidak jadi otoriter).',
          'Puncak sidang pertama (1 Juni 1945): Ir. Soekarno menyampaikan pidato tanpa teks. Ia mengusulkan lima dasar (Kebangsaan, Kemanusiaan, Demokrasi/Mufakat, Kesejahteraan Sosial, dan Ketuhanan) dan atas saran ahli bahasa memberi nama "Pancasila". Tanggal inilah yang diperingati sebagai Hari Lahir Pancasila.',
        ],
        realExamples: [
          {
            title: '29 Mei 1945: Pertanyaan Filosofis Pertama',
            detail:
              'Pendiri bangsa memulai sidang bukan dengan berebut jabatan, melainkan menyepakati nilai dasar bersama untuk Indonesia.',
          },
          {
            title: '1 Juni 1945: Hari Lahir Pancasila',
            detail:
              'Ditetapkan secara resmi oleh pemerintah melalui Keppres No. 24 Tahun 2016.',
          },
        ],
        criticalDebate: {
          question:
            'Kenapa penting membaca jalannya sidang asli, bukan cuma menghafal tanggal?',
          perspectiveA: {
            label: 'Melihat Proses Diskusi',
            argument:
              'Kita jadi tahu para pendiri bangsa berbeda pendapat secara sehat dan jujur, tapi tetap satu tujuan untuk merdeka bersama.',
          },
          perspectiveB: {
            label: 'Menghargai Semua Tokoh',
            argument:
              'Pancasila adalah karya kolektif banyak tokoh dari berbagai latar belakang, bukan kerja satu orang saja.',
          },
        },
      },
      {
        id: 'm2-s2',
        level: 'Menengah',
        heading: 'Tahap 2 (22 Juni - 18 Agustus 1945): Kompromi Besar Demi Persatuan',
        epistemicLabel: 'Fakta Sejarah',
        summary:
          'Dari rancangan Piagam Jakarta sampai pengesahan resmi Pembukaan UUD 1945 oleh PPKI.',
        deepAnalysis: [
          'Setelah sidang pertama, sembilan tokoh (Panitia Sembilan) yang mewakili kelompok kebangsaan dan kelompok Islam berunding. Pada 22 Juni 1945, mereka menghasilkan rancangan bernama Piagam Jakarta. Di sana sila pertama masih berbunyi: "Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya."',
          'Momen penentu (18 Agustus 1945): sehari setelah Proklamasi Kemerdekaan, Mohammad Hatta menerima masukan dari perwakilan Indonesia Timur. Mereka khawatir kalimat itu membuat warga non-Muslim merasa tidak setara.',
          'Kesimpulan sejarah: dalam waktu sangat singkat sebelum sidang PPKI dibuka, Hatta mengajak tokoh-tokoh Islam bermusyawarah. Demi menjaga keutuhan Indonesia yang baru merdeka sehari, mereka berbesar hati setuju mengubah tujuh kata itu menjadi "Ketuhanan Yang Maha Esa". Pada hari itulah Pancasila resmi disahkan di Pembukaan UUD 1945.',
        ],
        realExamples: [
          {
            title: 'Pengesahan Resmi 18 Agustus 1945',
            detail:
              'Sidang PPKI menetapkan UUD 1945 beserta rumusan Pancasila yang sah secara hukum hingga hari ini.',
          },
        ],
        criticalDebate: {
          question:
            'Apa pelajaran terbesar dari kompromi 18 Agustus 1945 untuk kita sekarang?',
          perspectiveA: {
            label: 'Keutuhan di Atas Ego Kelompok',
            argument:
              'Pemimpin yang hebat rela menahan keinginan kelompoknya sendiri demi menjaga persatuan semua warga negara.',
          },
          perspectiveB: {
            label: 'Peran Semua Pihak Tetap Dihargai',
            argument:
              'Perubahan itu tidak menghapus jasa tokoh Islam; justru menunjukkan besarnya jiwa mereka demi Indonesia.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Bayangkan kamu ada di sidang 18 Agustus 1945. Kenapa perubahan 7 kata dalam waktu singkat itu butuh keberanian besar?',
      'Sikap kompromi apa dari para pendiri bangsa yang paling dibutuhkan saat masyarakat sekarang gampang terbelah?',
    ],
    miniCheck: {
      question:
        'Kapan rumusan Pancasila yang sah secara hukum resmi disahkan dalam Pembukaan UUD 1945?',
      options: [
        '29 Mei 1945 pada pembukaan sidang BPUPKI',
        '1 Juni 1945 saat pidato Ir. Soekarno',
        '22 Juni 1945 saat Piagam Jakarta ditulis',
        '18 Agustus 1945 saat Sidang PPKI',
      ],
      correctIndex: 3,
      explanation:
        '1 Juni adalah hari lahir istilah Pancasila, 22 Juni adalah Piagam Jakarta, dan 18 Agustus 1945 adalah pengesahan resminya di Pembukaan UUD 1945 oleh PPKI.',
    },
    references: [
      {
        id: 'ref-m2-1',
        label: 'Fakta Sejarah',
        title: 'Risalah Sidang BPUPKI dan PPKI 28 Mei - 22 Agustus 1945',
        reference: 'Arsip Nasional / Sekretariat Negara RI.',
        yearOrArticle: '1945 / 1995',
      },
      {
        id: 'ref-m2-2',
        label: 'Fakta Sejarah',
        title: 'Keppres Nomor 24 Tahun 2016',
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
    title: 'Lima Sila & 3 Contoh Nyata Sehari-hari',
    englishSubtitle: 'Arti Tiap Sila dan Penerapan Konkretnya',
    durationMinutes: 18,
    difficulty: 'Analitis',
    epistemicTags: ['Ketentuan Konstitusi', 'Argumen Filosofis', 'Refleksi Editorial'],
    intro:
      'Lima sila Pancasila bukan lima aturan yang berdiri sendiri-sendiri. Semuanya saling terhubung: keyakinan harus melahirkan kasih sayang, kasih sayang menjaga persatuan, persatuan butuh musyawarah yang adil, dan semua itu bermuara pada kesejahteraan bersama. Di modul ini, setiap sila diberi 3 contoh nyata sehari-hari.',
    keyTakeaways: [
      'Sila 1 & 2 memastikan agama dan moral selalu menghormati martabat manusia tanpa kekerasan.',
      'Sila 3 & 4 memastikan persatuan tidak membungkam kritik, dan voting mayoritas tidak menindas hak kelompok kecil.',
      'Sila 5 menjadi tujuan akhir: keadilan dan kesejahteraan bagi seluruh warga tanpa pandang bulu.',
    ],
    sections: [
      {
        id: 'm3-s1',
        level: 'Dasar',
        heading: 'Sila 1 & Sila 2: Keyakinan dan Kemanusiaan (masing-masing 3 contoh)',
        epistemicLabel: 'Ketentuan Konstitusi',
        summary:
          'Arti Sila 1 (Ketuhanan) dan Sila 2 (Kemanusiaan) beserta 3 penerapan langsungnya di kehidupan kita.',
        deepAnalysis: [
          'Sila 1 (Ketuhanan Yang Maha Esa): negara menjamin setiap warga bebas beribadah sesuai agama dan kepercayaannya (Pasal 29 UUD 1945). Agama dipakai untuk membangun kejujuran dan kasih sayang, bukan untuk memaksa orang lain.',
          'Sila 2 (Kemanusiaan yang Adil dan Beradab): setiap manusia punya harga diri yang sama, tidak peduli kaya atau miskin, suku apa, atau agamanya apa. Kekerasan dan perundungan tidak pernah bisa dibenarkan.',
          'Kesimpulan: Sila 1 dan 2 bekerja berpasangan. Kalau ada tindakan mengatasnamakan agama tapi malah menyakiti sesama manusia, berarti itu sudah melenceng dari Pancasila.',
        ],
        realExamples: [
          {
            title: 'Sila 1 · Contoh 1: Menghormati Waktu Ibadah',
            detail: 'Menjaga ketenangan dan tidak mengganggu teman atau tetangga yang sedang beribadah.',
          },
          {
            title: 'Sila 1 · Contoh 2: Tidak Memaksakan Keyakinan',
            detail: 'Mau berteman dan bekerja sama dalam tim tanpa memilih-milih agama.',
          },
          {
            title: 'Sila 1 · Contoh 3: Jujur Walau Tidak Diawasi',
            detail: 'Tidak mencontek atau mengambil barang bukan hak kita sebagai bentuk tanggung jawab moral.',
          },
          {
            title: 'Sila 2 · Contoh 1: Membela Korban Perundungan',
            detail: 'Berani menegur atau melapor saat ada teman yang diejek atau dikucilkan.',
          },
          {
            title: 'Sila 2 · Contoh 2: Sopan ke Semua Pekerja',
            detail: 'Menghargai petugas kebersihan, kurir, dan pedagang sama sopannya seperti menghargai dosen atau atasan.',
          },
          {
            title: 'Sila 2 · Contoh 3: Menolak Menyebar Hoaks & Kebencian',
            detail: 'Mengecek kebenaran berita dulu sebelum membagikan agar tidak melukai nama baik orang lain.',
          },
        ],
        criticalDebate: {
          question:
            'Bolehkah kebebasan beragama seseorang dibatasi di ruang publik?',
          perspectiveA: {
            label: 'Prinsip Saling Menghormati',
            argument:
              'Keyakinan pribadi tidak boleh dipaksa siapa pun. Namun kegiatan di ruang umum wajib menjaga keselamatan dan hak orang lain.',
          },
          perspectiveB: {
            label: 'Waspada Tekanan Massa',
            argument:
              'Alasan ketertiban tidak boleh dipakai kelompok besar untuk melarang ibadah damai kelompok kecil.',
          },
        },
      },
      {
        id: 'm3-s2',
        level: 'Menengah',
        heading: 'Sila 3, 4 & 5: Persatuan, Musyawarah, dan Keadilan (masing-masing 3 contoh)',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Arti Sila 3, 4, dan 5 lengkap dengan masing-masing 3 contoh nyata sehari-hari.',
        deepAnalysis: [
          'Sila 3 (Persatuan Indonesia): artinya bersatu dalam perbedaan (Bhinneka Tunggal Ika), bukan memaksa semua orang seragam atau membungkam kritik jujur.',
          'Sila 4 (Kerakyatan / Musyawarah): artinya mengambil keputusan bersama dengan akal sehat dan bijaksana. Suara terbanyak dalam voting tetap tidak boleh dipakai untuk menghapus hak dasar kelompok kecil.',
          'Sila 5 (Keadilan Sosial): artinya seluruh sumber daya dan aturan bekerja untuk kesejahteraan semua warga, bukan hanya menguntungkan orang kaya atau keluarga pejabat (Pasal 33 & 34 UUD 1945).',
        ],
        realExamples: [
          {
            title: 'Sila 3 · Contoh 1: Tidak Membeda-bedakan Asal Daerah',
            detail: 'Menyambut hangat mahasiswa atau rekan kerja baru dari berbagai daerah tanpa stereotip.',
          },
          {
            title: 'Sila 3 · Contoh 2: Mendukung Produk Lokal',
            detail: 'Membeli produk UMKM Indonesia saat punya pilihan kualitas yang sama.',
          },
          {
            title: 'Sila 3 · Contoh 3: Berdebat Tanpa Memecah Belah',
            detail: 'Menyampaikan kritik dengan sopan dan data tanpa menyerang suku atau golongan lawan bicara.',
          },
          {
            title: 'Sila 4 · Contoh 1: Mendengarkan Sebelum Memutus',
            detail: 'Dalam rapat kelompok atau kelas, beri waktu semua anggota bicara sebelum menentukan keputusan.',
          },
          {
            title: 'Sila 4 · Contoh 2: Menerima Keputusan Bersama dengan Lapang',
            detail: 'Saat usulan kita kalah secara adil dan tetap menghormati hak semua orang, kita tetap ikut membantu menjalankannya.',
          },
          {
            title: 'Sila 4 · Contoh 3: Melindungi Hak Kelompok Kecil',
            detail: 'Menolak voting yang isinya mencabut hak dasar teman yang jumlahnya sedikit.',
          },
          {
            title: 'Sila 5 · Contoh 1: Antre dan Patuh Aturan Umum',
            detail: 'Tidak menyerobot antrean atau memakai jalan pintas lewat "orang dalam".',
          },
          {
            title: 'Sila 5 · Contoh 2: Membagi Tugas & Uang Secara Adil',
            detail: 'Dalam kerja kelompok atau organisasi, tugas dibagi proporsional dan laporan uang dibuka transparan.',
          },
          {
            title: 'Sila 5 · Contoh 3: Peduli pada yang Membutuhkan',
            detail: 'Ikut membantu program sosial atau berbagi kesempatan bagi warga dan pelajar yang kurang mampu.',
          },
        ],
        visualComparison: {
          title: 'Ringkasan 5 Sila dalam 1 Kalimat',
          pillars: [
            {
              label: 'Sila 1 & 2',
              description: 'Keyakinan melahirkan kasih sayang dan menghargai harga diri manusia.',
              highlight: 'Moral & Martabat',
            },
            {
              label: 'Sila 3',
              description: 'Kompak dalam perbedaan, tanpa membungkam kritik jujur.',
              highlight: 'Persatuan Adil',
            },
            {
              label: 'Sila 4 & 5',
              description: 'Musyawarah bijak demi keadilan dan kesejahteraan bersama.',
              highlight: 'Dialog & Keadilan',
            },
          ],
        },
        criticalDebate: {
          question:
            'Kenapa korupsi dianggap melanggar kelima sila sekaligus?',
          perspectiveA: {
            label: 'Dampak ke Semua Sila',
            argument:
              'Korupsi mengkhianati amanah rakyat (Sila 4), merampas hak warga miskin (Sila 5), merusak kepercayaan bersama (Sila 3), menyakiti korban tanpa empati (Sila 2), dan melanggar kejujuran di hadapan Tuhan (Sila 1).',
          },
          perspectiveB: {
            label: 'Solusi Nyata',
            argument:
              'Selain kesadaran moral, butuh laporan keuangan terbuka, hukum yang tegas ke semua orang, dan perlindungan bagi pelapor kecurangan.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Dari 15 contoh sehari-hari di atas, mana yang paling sering kamu lakukan, dan mana yang paling sulit dilakukan?',
      'Di lingkungan kampus atau pertemananmu sekarang, sila mana yang paling butuh diperkuat?',
    ],
    miniCheck: {
      question:
        'Menurut Sila ke-4, kenapa suara terbanyak dalam voting tidak selalu otomatis adil?',
      options: [
        'Karena keputusan harus mempertimbangkan akal sehat, keadilan, dan tidak boleh mencabut hak dasar kelompok kecil.',
        'Karena Pancasila melarang voting sama sekali.',
        'Karena semua keputusan harus ditentukan satu orang senior saja.',
        'Karena voting hanya boleh untuk urusan uang.',
      ],
      correctIndex: 0,
      explanation:
        'Sila ke-4 menggabungkan suara rakyat dengan kebijaksanaan. Voting yang menindas hak minoritas tetap tidak adil walau menang jumlah.',
    },
    references: [
      {
        id: 'ref-m3-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28E, 28I, 28J, 29, 33, dan 34 UUD NRI Tahun 1945',
        reference: 'Jaminan kebebasan beragama, HAM, batas adil, dan keadilan ekonomi.',
        yearOrArticle: 'Amandemen 1999-2002',
      },
      {
        id: 'ref-m3-2',
        label: 'Fakta Sejarah',
        title: 'Putusan MK RI Nomor 97/PUU-XIV/2016',
        reference: 'Pengakuan administratif penghayat kepercayaan pada dokumen KTP.',
        yearOrArticle: '2017',
      },
    ],
  },
  {
    id: 'mod-4-philosophy',
    number: 'MODUL 04',
    title: 'Filsafat Pancasila: Ontologi, Epistemologi & Aksiologi',
    englishSubtitle: 'Versi Mudah Dipahami: Siapa, Bagaimana, dan Untuk Apa',
    durationMinutes: 15,
    difficulty: 'Filosofis Kritis',
    epistemicTags: ['Argumen Filosofis', 'Fakta Sejarah'],
    intro:
      'Tiga kata ini sering terdengar bikin pusing: Ontologi, Epistemologi, dan Aksiologi. Padahal artinya sangat sederhana! Ontologi itu bertanya "siapa manusia yang menjalankan Pancasila?", Epistemologi bertanya "bagaimana ilmu dan teknologi dipakai?", dan Aksiologi bertanya "bagaimana nilai Pancasila turun menjadi aturan dan tindakan nyata?"',
    keyTakeaways: [
      'Ontologi (Hakikat Manusia): Pancasila memandang manusia secara utuh. Punya kebutuhan pribadi, tapi juga butuh hidup bersama orang lain dan berpegang pada Tuhan.',
      'Epistemologi (Cara Menggunakan Ilmu): Ilmu pengetahuan dan teknologi (termasuk AI) tidak boleh merugikan manusia, melainkan wajib membantu kesejahteraan bersama.',
      'Aksiologi (Wujud Nilai): Nilai Pancasila turun lewat 3 tangga: Nilai Dasar (prinsip tetap), Nilai Instrumental (aturan hukum), dan Nilai Praksis (tindakan sehari-hari).',
    ],
    sections: [
      {
        id: 'm4-s1',
        level: 'Menengah',
        heading: 'Bagian 1: Ontologi & Epistemologi (Manusia Utuh dan Ilmu yang Berguna)',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Memahami siapa yang menjalankan Pancasila dan untuk apa ilmu pengetahuan dikembangkan.',
        deepAnalysis: [
          'Ontologi (pertanyaan "siapa?"): Pancasila melihat manusia secara seimbang. Prof. Notonagoro menyebutnya "monopluralis" — artinya satu manusia punya banyak sisi sekaligus: punya jiwa dan raga, punya kebebasan pribadi sekaligus butuh orang lain (makhluk sosial), dan merupakan ciptaan Tuhan. Karena itu kita tidak boleh egois, tapi juga tidak boleh mematikan hak pribadi orang lain.',
          'Karena sifatnya yang saling terhubung itu, kelima sila juga tidak boleh dipisahkan. Kalau orang mengaku taat beragama (Sila 1) tapi malah menyakiti sesama (Sila 2) atau memecah belah bangsa (Sila 3), berarti pemahamannya terputus.',
          'Epistemologi (pertanyaan "bagaimana memakai ilmu?"): menurut Prof. Kaelan, ilmu pengetahuan dan teknologi tidak boleh dipakai semata-mata untuk cari untung besar. Riset, media sosial, sampai AI harus tetap diuji: apakah ini membantu manusia hidup lebih adil dan bermartabat?',
        ],
        realExamples: [
          {
            title: 'Hak Milik Pribadi Punya Fungsi Sosial',
            detail:
              'Kita berhak punya rumah atau usaha sendiri (sisi pribadi), tetapi tidak boleh membuang limbah ke sungai warga sekitar (sisi sosial).',
          },
          {
            title: 'Teknologi untuk Kemanusiaan',
            detail:
              'Aplikasi pinjaman online atau AI seleksi kerja harus adil dan transparan, bukan menjebak warga kecil.',
          },
        ],
        criticalDebate: {
          question:
            'Sebaiknya kelima sila dibaca berurutan dari atas ke bawah, atau sejajar saling mengoreksi?',
          perspectiveA: {
            label: 'Saling Mengoreksi (Sejajar)',
            argument:
              'Ketaatan beragama diukur dari kasih sayang ke sesama, dan keadilan sosial diberi arah moral oleh keyakinan.',
          },
          perspectiveB: {
            label: 'Berjenjang (Sila 1 Menjiwai)',
            argument:
              'Sila 1 menjadi dasar moral yang mengarahkan kemanusiaan, persatuan, demokrasi, dan keadilan sosial.',
          },
        },
      },
      {
        id: 'm4-s2',
        level: 'Kritis',
        heading: 'Bagian 2: Aksiologi (Tiga Tangga dari Nilai Sampai Tindakan Nyata)',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Menjelaskan bagaimana cita-cita Pancasila berubah menjadi undang-undang dan kebiasaan kita.',
        deepAnalysis: [
          'Aksiologi (pertanyaan "bagaimana nilai itu diterapkan?"): Pancasila turun menjadi kenyataan lewat tiga tangga berurutan.',
          'Tangga 1 adalah Nilai Dasar: lima prinsip utama di Pembukaan UUD 1945 yang tidak berubah. Tangga 2 adalah Nilai Instrumental: aturan tertulis seperti pasal UUD, undang-undang, dan peraturan daerah yang menerjemahkan nilai dasar sesuai zaman. Tangga 3 adalah Nilai Praksis: tindakan nyata pejabat dan warga setiap hari.',
          'Kesimpulan Modul 04: masalah di Indonesia sering terjadi bukan karena Nilai Dasarnya jelek, melainkan karena aturannya (Instrumental) berat sebelah atau praktiknya di lapangan (Praksis) melenceng dari aturan yang sudah baik.',
        ],
        realExamples: [
          {
            title: 'Jarak Antara Aturan dan Kenyataan',
            detail:
              'Pasal 27 UUD 1945 menjamin semua orang sama di depan hukum (Nilai Instrumental). Saat hukum terasa tajam ke orang kecil tapi tumpul ke orang kaya, artinya masalahnya ada di pelaksanaan (Nilai Praksis).',
          },
        ],
        criticalDebate: {
          question:
            'Apa yang harus dilakukan kalau sebuah undang-undang terasa bertentangan dengan rasa keadilan?',
          perspectiveA: {
            label: 'Uji Aturan Lewat Jalur Resmi',
            argument:
              'Warga bisa menggugat undang-undang ke Mahkamah Konstitusi dan menyampaikan kritik damai agar aturan kembali sesuai nilai dasar.',
          },
          perspectiveB: {
            label: 'Tetap Tertib Sampai Diubah',
            argument:
              'Selama belum resmi dicabut, aturan tetap dijalankan agar tidak kacau, tapi hakim perlu memutus perkara dengan hati nurani yang adil.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Menurutmu, masalah Pancasila hari ini paling banyak terjadi di tangga mana: Nilai Dasar, Aturan (Instrumental), atau Tindakan Nyata (Praksis)?',
      'Bagaimana caramu menyeimbangkan kebutuhan pribadi dan kepedulian kepada orang lain sehari-hari?',
    ],
    miniCheck: {
      question:
        'Sebuah peraturan daerah dibuat resmi, tapi isinya menyulitkan warga miskin mendapat layanan kesehatan. Dalam 3 tangga nilai Pancasila, masalah ini terjadi di bagian mana?',
      options: [
        'Nilai Dasar sudah rusak dan perlu dihapus.',
        'Nilai Praksis tidak butuh aturan hukum.',
        'Nilai Instrumental (aturan daerah) melenceng dari Nilai Dasar kemanusiaan dan keadilan.',
        'Hal wajar karena setiap manusia hanya mengurus diri sendiri.',
      ],
      correctIndex: 2,
      explanation:
        'Peraturan daerah termasuk Nilai Instrumental. Kalau merugikan warga miskin, aturan itu menyimpang dari Nilai Dasar (Sila 2 dan 5) dan perlu diperbaiki.',
    },
    references: [
      {
        id: 'ref-m4-1',
        label: 'Argumen Filosofis',
        title: 'Pancasila Secara Ilmiah Populer',
        reference: 'Prof. Drs. Notonagoro, S.H.',
        yearOrArticle: '1975',
      },
      {
        id: 'ref-m4-2',
        label: 'Argumen Filosofis',
        title: 'Filsafat Pancasila: Pandangan Hidup Bangsa Indonesia',
        reference: 'Prof. Dr. Kaelan, M.S.',
        yearOrArticle: '2002 / 2013',
      },
    ],
  },
  {
    id: 'mod-5-moral',
    number: 'MODUL 05',
    title: 'Pancasila dalam Pilihan Moral Sehari-hari',
    englishSubtitle: 'Martabat Manusia, Kebebasan, dan Tanggung Jawab',
    durationMinutes: 14,
    difficulty: 'Analitis',
    epistemicTags: ['Argumen Filosofis', 'Ketentuan Konstitusi'],
    intro:
      'Bagaimana kita harus bersikap saat kebebasan pribadi, kesetiaan pada teman, dan tanggung jawab kepada orang banyak saling bertabrakan? Modul ini membahas kompas moral Pancasila langkah demi langkah.',
    keyTakeaways: [
      'Setiap manusia punya harga diri (martabat) yang sama sejak lahir, bukan karena kaya atau punya jabatan.',
      'Kebebasan dalam Pancasila bukan bebas semena-mena: hak kita dibatasi oleh kewajiban menghormati hak orang lain (Pasal 28J UUD 1945).',
      'Setia kawan yang sejati adalah membantu teman berhenti dari kesalahan, bukan ikut menutupi kecurangannya.',
    ],
    sections: [
      {
        id: 'm5-s1',
        level: 'Dasar',
        heading: 'Langkah 1: Kebebasan yang Bertanggung Jawab & Setia Kawan yang Sehat',
        epistemicLabel: 'Ketentuan Konstitusi',
        summary:
          'Dari memahami batas hak pribadi sampai membedakan solidaritas sejati dari ikut-ikutan salah.',
        deepAnalysis: [
          'Titik awal: setiap warga Indonesia dijamin hak asasinya dalam UUD 1945 (Pasal 28A sampai 28J). Kita bebas berpendapat, berkumpul, dan memilih jalan hidup.',
          'Batas yang adil: Pasal 28J Ayat (1) mengingatkan bahwa kita semua wajib menghormati hak asasi orang lain. Artinya, kebebasan kita berhenti tepat di titik di mana hak dan keselamatan orang lain mulai terganggu.',
          'Kesimpulan moral: toleransi bukan berarti cuek ("yang penting nggak ganggu aku"), melainkan mau menjaga agar hak orang lain tetap aman. Begitu juga dalam pertemanan: menolong sahabat yang salah dengan menutup-nutupi bukti justru merusak semua orang.',
        ],
        realExamples: [
          {
            title: 'Melaporkan Kecurangan Uang Bersama',
            detail:
              'Diam saat teman memakai uang kas organisasi sering disangka "setia kawan", padahal solidaritas sejati adalah membela warga atau anggota yang dirugikan.',
          },
          {
            title: 'Menghormati Hak Istirahat Tetangga',
            detail:
              'Kita bebas memutar musik di rumah, tapi volumenya tetap harus menghormati tetangga yang sedang sakit atau tidur.',
          },
        ],
        criticalDebate: {
          question:
            'Kalau teman dekat melanggar aturan, mana yang lebih tepat: langsung lapor atau ajak bicara dulu?',
          perspectiveA: {
            label: 'Utamakan Kejujuran Publik',
            argument:
              'Kalau menyangkut uang orang banyak atau keselamatan orang lain, kejujuran tidak boleh ditunda demi rasa sungkan.',
          },
          perspectiveB: {
            label: 'Beri Ruang Bicara & Perbaikan',
            argument:
              'Kalau masih aman dan waktunya cukup, mengajak teman mengaku sendiri dan memperbaiki kerugian bisa menyelamatkan hubungan sekaligus aturan.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Di titik mana "setia kawan" berubah menjadi ikut menutupi kesalahan?',
      'Bagaimana caramu bersikap tegas menolak hal salah tanpa merendahkan orangnya?',
    ],
    miniCheck: {
      question:
        'Apa pesan utama Pasal 28J UUD 1945 tentang hak asasi manusia?',
      options: [
        'Kebebasan setiap orang tetap wajib dibarengi kewajiban menghormati hak asasi orang lain.',
        'Hak asasi warga otomatis hilang saat pemerintah membangun proyek.',
        'Hak warga ditentukan oleh komentar terbanyak di media sosial.',
        'Hanya pejabat yang berhak mendapat kebebasan berpendapat.',
      ],
      correctIndex: 0,
      explanation:
        'Pasal 28J menyeimbangkan hak dan kewajiban: kita bebas berekspresi, tetapi tetap wajib menghormati hak dan keselamatan sesama.',
    },
    references: [
      {
        id: 'ref-m5-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28A - 28J UUD NRI Tahun 1945',
        reference: 'Bab XA Hak Asasi Manusia.',
        yearOrArticle: 'Amandemen Kedua (2000)',
      },
      {
        id: 'ref-m5-2',
        label: 'Argumen Filosofis',
        title: 'Karya Lengkap Driyarkara',
        reference: 'N. Driyarkara, S.J.',
        yearOrArticle: '2006',
      },
    ],
  },
  {
    id: 'mod-6-contemporary',
    number: 'MODUL 06',
    title: 'Pancasila di Zaman Sekarang: Medsos, Lingkungan & AI',
    englishSubtitle: 'Menjawab Masalah Abad ke-21 dengan Nilai 1945',
    durationMinutes: 16,
    difficulty: 'Analitis',
    epistemicTags: ['Argumen Filosofis', 'Ketentuan Konstitusi', 'Refleksi Editorial'],
    intro:
      'Pancasila memang dirumuskan tahun 1945, saat belum ada internet, media sosial, atau AI. Tapi apakah nilainya masih relevan? Sangat relevan! Di modul ini kita lihat satu per satu bagaimana Pancasila menjawab masalah medsos yang ribut, bumi yang rusak, dan AI yang bisa berat sebelah.',
    keyTakeaways: [
      'Di media sosial, kita harus bisa membedakan kritik jujur terhadap kebijakan (dilindungi) dari ujaran kebencian atau penghinaan orang (dilarang).',
      'Merusak lingkungan demi untung cepat melanggar hak hidup sehat warga dan generasi berikutnya (Pasal 28H Ayat 1 UUD 1945).',
      'AI dan algoritma harus diawasi manusia agar tidak mendiskriminasi warga daerah tertentu atau menggusur pekerja tanpa solusi.',
    ],
    sections: [
      {
        id: 'm6-s1',
        level: 'Menengah',
        heading: 'Bagian 1: Media Sosial, Polarisasi, dan Batas Kritik',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Kenapa algoritma medsos sering bikin kita gampang marah, dan bagaimana cara mengatasinya dengan Pancasila.',
        deepAnalysis: [
          'Masalah awal: platform media sosial sering lebih banyak menyebarkan konten yang bikin emosi karena itu yang paling ramai dikomentari. Akibatnya orang gampang terbelah jadi kubu-kubuan dan enggan mendengarkan sisi lain.',
          'Ujian Pancasila: kita perlu membedakan dua hal dengan jelas. Pertama, kritik tajam berdasarkan data terhadap kebijakan pemerintah atau kampus — ini wajib dilindungi (Pasal 28E). Kedua, penyebaran hoaks, membuka data pribadi orang (doksing), dan hasutan kebencian — ini melanggar martabat manusia (Sila 2 & Pasal 28J).',
          'Kesimpulan: bermedsos ala Pancasila itu sederhana: cek fakta dulu sebelum berkomentar atau membagikan.',
        ],
        realExamples: [
          {
            title: 'Cek Utuh Sebelum Menghakimi',
            detail:
              'Tidak ikut menghujat seseorang hanya dari potongan video 15 detik tanpa tahu konteks aslinya.',
          },
        ],
        criticalDebate: {
          question:
            'Di mana batas adil antara kebebasan mengkritik dan ujaran kebencian?',
          perspectiveA: {
            label: 'Lindungi Kritik Ide',
            argument:
              'Kebijakan dan gagasan boleh dikritik keras; rasa tidak suka pribadi tidak boleh dipakai untuk membungkam kritik.',
          },
          perspectiveB: {
            label: 'Cegah Penghinaan & Kekerasan',
            argument:
              'Ucapan yang merendahkan kelompok rentan atau mengajak orang berbuat kasar melampaui batas Pasal 28J dan harus dicegah.',
          },
        },
      },
      {
        id: 'm6-s2',
        level: 'Kritis',
        heading: 'Bagian 2: Lingkungan Hidup dan Keadilan Teknologi AI',
        epistemicLabel: 'Refleksi Editorial',
        summary:
          'Menjaga bumi tetap layak huni dan memastikan teknologi AI adil bagi semua orang.',
        deepAnalysis: [
          'Krisis lingkungan: banjir, polusi udara, dan rusaknya pantai paling berat dirasakan warga kecil seperti nelayan dan petani. Padahal Pasal 28H Ayat (1) UUD 1945 menjamin setiap warga berhak atas lingkungan hidup yang baik dan sehat.',
          'Tantangan AI: sekarang banyak seleksi beasiswa, kerja, atau pinjaman dibantu komputer AI. Kalau data lama yang dipakai AI berat sebelah, warga dari daerah terpencil bisa dirugikan tanpa pernah tahu alasannya.',
          'Kesimpulan Modul 06: teknologi dan ekonomi harus melayani manusia (Sila 2 dan 5), bukan sebaliknya.',
        ],
        realExamples: [
          {
            title: 'Pasal 28H Ayat (1) UUD 1945',
            detail:
              'Setiap orang berhak hidup sejahtera dan mendapatkan lingkungan hidup yang baik dan sehat.',
          },
        ],
        criticalDebate: {
          question:
            'Kalau AI bisa membuat kerja perusahaan jauh lebih cepat tapi mengganti ratusan pekerja, apa yang harus dilakukan?',
          perspectiveA: {
            label: 'Siapkan Pelatihan Ulang',
            argument:
              'Teknologi tetap boleh maju, tapi perusahaan dan negara wajib memberi pelatihan skill baru dan perlindungan bagi pekerja terdampak.',
          },
          perspectiveB: {
            label: 'Lindungi Hak Karya & Data',
            argument:
              'Data dan karya masyarakat yang dipakai melatih AI harus dihormati hak cipta dan keamanannya.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Pernahkah kamu ikut menyebarkan kabar sebelum mengecek kebenarannya? Apa pelajaran yang kamu dapat?',
      'Aturan apa yang menurutmu paling penting diterapkan pada penggunaan AI di kampus atau dunia kerja?',
    ],
    miniCheck: {
      question:
        'Pernyataan mana yang paling tepat soal kebebasan berpendapat di media sosial menurut Pancasila?',
      options: [
        'Semua kritik terhadap pemerintah harus dilarang agar medsos tenang.',
        'Hanya kelompok mayoritas yang boleh bersuara.',
        'Kritik kebijakan berbasis fakta dilindungi, tapi hasutan kekerasan dan penghinaan martabat manusia dilarang.',
        'Etika medsos baru berlaku kalau sudah ada korban di dunia nyata.',
      ],
      correctIndex: 2,
      explanation:
        'Pasal 28E melindungi kritik yang sah, sementara Pasal 28J melarang hasutan kekerasan dan pelecehan martabat orang lain.',
    },
    references: [
      {
        id: 'ref-m6-1',
        label: 'Ketentuan Konstitusi',
        title: 'Pasal 28H Ayat (1) & Pasal 28F UUD NRI Tahun 1945',
        reference: 'Hak lingkungan sehat dan hak atas informasi.',
        yearOrArticle: 'Amandemen Kedua (2000)',
      },
      {
        id: 'ref-m6-2',
        label: 'Publikasi BPIP & Negara',
        title: 'Pembinaan Ideologi Pancasila di Era Digital',
        reference: 'BPIP.',
        yearOrArticle: '2021-2024',
      },
    ],
  },
  {
    id: 'mod-7-critical',
    number: 'MODUL 07',
    title: 'Saat Dua Nilai Baik Saling Bertabrakan',
    englishSubtitle: 'Cara Berpikir Jernih Saat Menghadapi Dilema Nyata',
    durationMinutes: 14,
    difficulty: 'Filosofis Kritis',
    epistemicTags: ['Argumen Filosofis', 'Refleksi Editorial'],
    intro:
      'Di buku pelajaran, memilih yang benar terasa gampang karena pilihannya cuma "baik" vs "jahat". Tapi di dunia nyata, dilema paling berat justru terjadi saat kita harus memilih di antara DUA HAL YANG SAMA-SAMA BAIK. Modul penutup ini merangkum cara berpikir jernih saat menghadapi situasi itu.',
    keyTakeaways: [
      'Dilema sejati sering berupa benturan "baik vs baik" (contoh: jujur vs melindungi teman, atau bangun proyek kota vs menjaga hidup nelayan).',
      'Saat memilih, tanya 3 hal: siapa yang paling dirugikan, nilai apa yang kita jaga, dan apakah masih ada jalan tengah yang lebih adil?',
      'Mengkritik ketidakadilan bukan berarti anti-Pancasila, melainkan cara nyata menjaga nilai Pancasila tetap hidup.',
    ],
    sections: [
      {
        id: 'm7-s1',
        level: 'Kritis',
        heading: 'Langkah Penutup: Cara Memutuskan Ketika Tidak Ada Pilihan Sempurna',
        epistemicLabel: 'Argumen Filosofis',
        summary:
          'Panduan praktis menimbang konteks, dampak ke orang lemah, dan tanggung jawab atas pilihan kita.',
        deepAnalysis: [
          'Langkah 1 (Kenali benturannya): sadari bahwa wajar kalau sebuah keputusan terasa sulit. Melaporkan teman yang salah menyakiti persahabatan, tapi diam merusak kepercayaan orang banyak.',
          'Langkah 2 (Lihat dampaknya ke orang paling lemah): dalam setiap keputusan, tanyakan siapa yang paling menanggung akibat terburuk kalau kita memilih jalan tersebut — dan cari cara meminimalkan lukanya.',
          'Kesimpulan Besar dari 7 Modul: keberhasilan belajar Pancasila bukan dilihat dari seberapa cepat kita menghafal lima kalimatnya, tapi dari seberapa jujur kita berani menjelaskan alasan keputusan kita, apa yang kita jaga, apa yang terpaksa kita korbankan, dan bagaimana kita memperbaikinya di dunia nyata.',
        ],
        realExamples: [
          {
            title: 'Menghukum Tapi Tetap Memulihkan',
            detail:
              'Dalam kasus ringan yang terjadi karena keterpaksaan ekonomi, pengadilan bisa tetap mencatat pelanggaran sambil memilih jalur pemulihan yang manusiawi alih-alih langsung memenjarakan.',
          },
          {
            title: 'Kritik yang Membangun',
            detail:
              'Mengkritik layanan publik atau kebijakan yang timpang dengan data yang jelas justru menjaga agar Pancasila benar-benar dijalankan.',
          },
        ],
        criticalDebate: {
          question:
            'Bolehkah negara membatasi hak warga dengan alasan menjaga ketertiban?',
          perspectiveA: {
            label: 'Hanya Jika Darurat & Jelas Aturannya',
            argument:
              'Pembatasan hanya sah saat benar-benar darurat, diatur tegas oleh hukum, tidak berlebihan, dan tetap tidak boleh membenarkan penyiksaan.',
          },
          perspectiveB: {
            label: 'Waspada Alasan Ketertiban',
            argument:
              'Alasan ketertiban sering dipakai untuk membungkam kritik. Karena itu penguasa wajib membuktikan ancamannya secara nyata di depan publik.',
          },
        },
      },
    ],
    reflectionPrompts: [
      'Pernahkah kamu mengalami pilihan sulit di mana dua hal sama-sama baik? Bagaimana akhirnya kamu memutuskan?',
      'Setelah menyelesaikan 7 modul ini, satu sikap nyata apa yang paling ingin kamu mulai ubah di keseharianmu?',
    ],
    miniCheck: {
      question:
        'Mengapa mengkritik ketidakadilan dengan bukti yang jelas justru sejalan dengan Pancasila?',
      options: [
        'Karena Pancasila melarang pemerintah membuat aturan apa pun.',
        'Karena kritik hanya boleh ditujukan ke negara lain.',
        'Karena negara tidak butuh hukum sama sekali.',
        'Karena Pancasila adalah ideologi terbuka yang menuntut kekuasaan dan aturan terus diperbaiki agar tetap adil bagi manusia.',
      ],
      correctIndex: 3,
      explanation:
        'Pancasila bukan alat untuk menutupi ketidakadilan. Mengoreksi kesalahan lewat bukti dan diskusi jujur justru menjaga Pancasila tetap hidup.',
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
        reference: 'Hak asasi yang dilindungi penuh dan syarat pembatasan hukum yang adil.',
        yearOrArticle: 'Amandemen Kedua (2000)',
      },
    ],
  },
];
