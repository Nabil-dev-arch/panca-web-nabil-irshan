import { CourtCase } from '../types/platform';

export const COURT_CASES: CourtCase[] = [
  {
    id: 'court-001-majority',
    docketNumber: 'PERKARA-PR-001/2026',
    title: 'Mayoritas Tidak Selalu Benar',
    englishTitle: 'The Majority Is Not Always Right',
    subtitle:
      'Gugatan Komunitas Budaya Mahasiswa terhadap Keputusan Pembatalan Festival Adat Berbasis Voting Mayoritas.',
    isFictionalNote:
      'Simulasi Peradilan Etis & Konstitusional Fiktif untuk Tujuan Edukasi, Bukan Nasihat Hukum Resmi. Rujukan pasal UUD NRI Tahun 1945 bersumber dari naskah konstitusi resmi.',
    background:
      'Dewan Mahasiswa Universitas Nusantara mengesahkan Surat Keputusan pembatalan pentas budaya komunitas mahasiswa minoritas dalam Festival Kampus Tahunan setelah pemungutan suara terbuka di auditorium menghasilkan 312 suara setuju melarang dan 88 suara menolak. Alasan resmi dalam SK adalah "menjaga ketertiban mayoritas dan mencegah keributan media sosial".',
    coreConflict:
      'Apakah legitimasi suara mayoritas dalam forum demokratis cukup untuk membatasi kebebasan berekspresi budaya warga kampus yang setara menurut konstitusi?',
    parties: {
      applicant: 'Aliansi Mahasiswa Kebinekaan Nusantara (Pemohon Hak Budaya)',
      respondent: 'Presidium Dewan Mahasiswa & Komite Ketertiban Kampus (Termohon)',
    },
    timeline: [
      {
        date: '12 Agustus',
        title: 'Persetujuan Awal Panitia',
        detail:
          'Proposal pentas musik tradisional dan pameran busana adat disetujui resmi oleh panitia acara tanpa catatan pelanggaran.',
      },
      {
        date: '29 Agustus',
        title: 'Kampanye Disinformasi di Medsos',
        detail:
          'Akun anonim menyebarkan narasi keliru bahwa pertunjukan tersebut membawa agenda separatisme dan menyinggung kelompok mayoritas.',
      },
      {
        date: '2 September',
        title: 'Voting Darurat & Pembatalan SK',
        detail:
          'Dewan Mahasiswa menggelar voting kilat 15 menit tanpa memanggil perwakilan budaya untuk klarifikasi, lalu menerbitkan SK Pembatalan.',
      },
      {
        date: '5 September',
        title: 'Permohonan Sidang Rakyat',
        detail:
          'Pemohon mengajukan keberatan atas dasar pelanggaran asas kesetaraan, kebebasan berekspresi, dan musyawarah yang adil.',
      },
    ],
    evidences: [
      {
        id: 'ev-01-a',
        code: 'BUKTI P-01',
        title: 'Proposal & Rundown Acara Terverifikasi',
        category: 'Dokumen',
        summary:
          'Dokumen lengkap berisi lirik lagu rakyat, penjelasan filosofis tarian syukur panen, serta izin tertulis pimpinan fakultas sejak 12 Agustus.',
        reliabilityNote: 'Asli & bertanda tangan panitia resmi; membantah tudingan muatan separatisme.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-01-b',
        code: 'BUKTI T-01',
        title: 'Berita Acara Voting Kuorum (312 vs 88)',
        category: 'Dokumen',
        summary:
          'Catatan kehadiran 400 perwakilan himpunan yang sah secara aturan organisasi mahasiswa dalam rapat pleno darurat.',
        reliabilityNote: 'Sah secara administratif prosedur voting, namun berlangsung tanpa sesi klarifikasi Pemohon.',
        supportsSide: 'Termohon',
      },
      {
        id: 'ev-01-c',
        code: 'BUKTI N-01',
        title: 'Tangkapan Layar Ancaman Kericuhan Anonim',
        category: 'Data Lapangan',
        summary:
          'Sekitar 14 unggahan akun anonim mengancam akan membubarkan acara secara paksa apabila pentas budaya tetap digelar.',
        reliabilityNote: 'Menunjukkan adanya potensi ketegangan, namun sumber ancaman belum teridentifikasi berasal dari kampus.',
        supportsSide: 'Netral / Kontekstual',
      },
    ],
    witnesses: [
      {
        id: 'w-01-1',
        name: 'Maria Wenda',
        role: 'Koordinator Pentas Budaya (Saksi Pemohon)',
        side: 'Pemohon / Korban',
        statement:
          'Kami menyiapkan tarian persaudaraan ini selama empat bulan dengan dana swadaya. Saat rapat voting digelar, mikrofon kami dimatikan dan tidak diberi waktu 3 menit pun untuk menunjukkan teks acara asli.',
        crossExamQuestion:
          'Apakah Pemohon bersedia mengubah bagian acara jika ditemukan simbol yang memicu salah paham?',
        crossExamAnswer:
          'Kami sangat terbuka berdialog jika ada bukti nyata. Masalahnya, tidak ada satu pun simbol kami yang diperiksa, kami dihukum oleh gosip anonim.',
        tensionPoint: 'Menyoroti ketiadaan hak jawab dan pengabaian prinsip musyawarah berkeadaban.',
      },
      {
        id: 'w-01-2',
        name: 'Bagus Prakoso',
        role: 'Ketua Presidium Dewan Mahasiswa (Saksi Termohon)',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Saya pribadi tidak membenci budaya mereka. Namun sebagai pimpinan, saya terikat hasil voting 78% anggota forum dan berkewajiban mencegah bentrokan fisik di lapangan.',
        crossExamQuestion:
          'Mengapa Dewan memilih membatalkan acara korban ancaman daripada mengamankan acara dan menyelidiki pengancam?',
        crossExamAnswer:
          'Waktu persiapan sangat mepet dan mayoritas anggota forum saat itu memilih langkah paling aman agar festival keseluruhan tidak dibubarkan rektorat.',
        tensionPoint: 'Mengungkap logika "mengorbankan minoritas demi meredam ancaman pihak lain" (*heckler’s veto*).',
      },
    ],
    arguments: {
      applicantThesis: [
        'Suara mayoritas tidak dapat mencabut hak konstitusional warga untuk mengekspresikan identitas budaya yang damai (Pasal 28E & 28I UUD 1945).',
        'Pembatalan tanpa hak jawab melanggar prinsip permusyawaratan berhikmat kebijaksanaan (Sila ke-4).',
        'Tunduk pada ancaman akun anonim menciptakan preseden berbahaya bahwa siapa pun bisa membungkam kelompok lain cukup dengan mengancam kericuhan.',
      ],
      respondentThesis: [
        'Keputusan diambil melalui kuorum demokratis sah sesuai Anggaran Dasar Organisasi.',
        'Pasal 28J Ayat (2) UUD 1945 membolehkan pembatasan hak demi keamanan dan ketertiban umum.',
        'Pengurus bertanggung jawab mencegah bentrokan fisik yang membahayakan ribuan mahasiswa lain.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-01-1',
        article: 'Pasal 28E Ayat (2) & (3) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak atas kebebasan meyakini kepercayaan, menyatakan pikiran dan sikap sesuai dengan hati nuraninya, serta berserikat, berkumpul, dan mengeluarkan pendapat.',
        relevance: 'Melindungi kebebasan ekspresi budaya dan berkumpul secara damai.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
      {
        id: 'lr-01-2',
        article: 'Pasal 28I Ayat (2) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak bebas dari perlakuan yang bersifat diskriminatif atas dasar apa pun dan berhak mendapatkan perlindungan terhadap perlakuan yang bersifat diskriminatif itu.',
        relevance: 'Melarang penghapusan hak kelompok minoritas atas dasar identitas atau ketidaksukaan mayoritas.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
      {
        id: 'lr-01-3',
        article: 'Pasal 28J Ayat (2) UUD NRI 1945',
        excerpt:
          'Pembatasan hak dengan undang-undang semata-mata untuk menjamin pengakuan serta penghormatan atas hak orang lain dan memenuhi tuntutan yang adil sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum dalam suatu masyarakat demokratis.',
        relevance: 'Menuntut syarat proporsionalitas dan bukti nyata bila membatasi hak, tidak boleh atas dasar rumor.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
    ],
    philosophicalQuestions: [
      'Apakah demokrasi Pancasila mengizinkan 78% suara menghapus hak dasar 22% warga yang tidak melakukan pelanggaran hukum?',
      'Jika aparat/otoritas melarang acara damai karena takut pada pengancam kekerasan, siapa sebenarnya yang diberi kuasa?',
    ],
    verdictOptions: [
      {
        id: 'v-annul-protect',
        label: 'Batalkan SK Dewan Mahasiswa & Pulihkan Hak Pentas dengan Pengamanan Kolektif',
        summary:
          'Menyatakan voting mayoritas tidak sah apabila mencabut hak dasar ekspresi budaya tanpa bukti pelanggaran hukum; mewajibkan dialog klarifikasi dan pengamanan acara.',
        constitutionalAlignment:
          'Selaras dengan Sila ke-2, ke-3, ke-4 serta Pasal 28E dan 28I UUD 1945.',
        dissentingRisk:
          'Menuntut kesiapan pengamanan nyata dari penyelenggara agar kekhawatiran bentrokan tidak terwujud.',
      },
      {
        id: 'v-conditional-defer',
        label: 'Tunda Acara Sementara untuk Mediasi Wajib 14 Hari dengan Jaminan Tampil',
        summary:
          'Menolak pembatalan permanen namun menunda acara selama 2 minggu untuk verifikasi terbuka lintas kelompok sebelum pentas tetap digelar.',
        constitutionalAlignment:
          'Menyeimbangkan kehati-hatian ketertiban (Pasal 28J) dan perlindungan hak budaya (Pasal 28I).',
        dissentingRisk:
          'Penundaan berpotensi tetap dianggap menyulitkan kelompok minoritas apabila jadwal festival utama sudah terlewat.',
      },
      {
        id: 'v-uphold-majority',
        label: 'Kuatkan SK Pembatalan Atas Dasar Kuorum Mayoritas dan Keamanan Umum',
        summary:
          'Menerima argumen bahwa suara terbanyak dan pencegahan potensi gesekan lebih utama.',
        constitutionalAlignment:
          'Berisiko bertentangan dengan perlindungan anti-diskriminasi (Pasal 28I Ayat 2) dan hikmat kebijaksanaan (Sila 4).',
        dissentingRisk:
          'Melegitimasi tirani mayoritas serta memberi insentif bagi ancaman anonim di masa depan.',
      },
    ],
  },
  {
    id: 'court-002-development',
    docketNumber: 'PERKARA-PR-002/2026',
    title: 'Harga Sebuah Pembangunan',
    englishTitle: 'The Price of Development',
    subtitle:
      'Uji Kebijakan Penggusuran Kawasan Pesisir Nelayan Tradisional Demi Zona Logistik & Pelabuhan Baru.',
    isFictionalNote:
      'Simulasi Peradilan Etis & Konstitusional Fiktif untuk Tujuan Edukasi, Bukan Nasihat Hukum Resmi.',
    background:
      'Pemerintah Kota menetapkan kawasan pesisir Kampung Karang sebagai Zona Strategis Pelabuhan Terpadu. Proyek ini diproyeksikan meningkatkan pendapatan daerah 35% dan menyerap 6.500 tenaga kerja baru. Namun 220 kepala keluarga nelayan tradisional menerima surat pengosongan 30 hari dengan kompensasi hanya berupa ganti bangunan kayu tanpa mengganti akses melaut dan jaminan pemulihan mata pencaharian.',
    coreConflict:
      'Bagaimana menguji batas antara kepentingan pertumbuhan ekonomi publik dengan hak atas penghidupan layak dan martabat warga rentan?',
    parties: {
      applicant: 'Paguyuban Nelayan Kampung Karang (Pemohon Hak Hidup Layak)',
      respondent: 'Otoritas Pembangunan Pelabuhan & Pemerintah Kota (Termohon)',
    },
    timeline: [
      {
        date: 'Januari',
        title: 'Penetapan Lokasi Sepihak',
        detail: 'Peta zonasi pelabuhan terbit sebelum konsultasi publik menyentuh RT pesisir.',
      },
      {
        date: 'Maret',
        title: 'Tawaran Kompensasi Bangunan',
        detail:
          'Tim penilai menawarkan kompensasi tunai setara material rumah, jauh di bawah biaya membeli hunian dekat laut.',
      },
      {
        date: 'April',
        title: 'Surat Peringatan Pengosongan',
        detail:
          'Warga yang menolak dipindahkan ke rumah susun berjarak 18 km dari pantai diberi tenggat 30 hari.',
      },
    ],
    evidences: [
      {
        id: 'ev-02-a',
        code: 'BUKTI P-01',
        title: 'Studi Dampak Sosial Independen Universitas',
        category: 'Data Lapangan',
        summary:
          'Menunjukkan 84% keluarga nelayan akan kehilangan 70% pendapatan jika dipindah 18 km ke pedalaman tanpa tambatan perahu.',
        reliabilityNote: 'Riset akademik terukur dengan survei seluruh 220 KK terdampak.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-02-b',
        code: 'BUKTI T-01',
        title: 'Proyeksi Ekonomi Regional 10 Tahun',
        category: 'Dokumen',
        summary:
          'Dokumen kelayakan ekonomi yang memproyeksikan penurunan biaya logistik pangan regional hingga 18% bagi 1,2 juta penduduk.',
        reliabilityNote: 'Proyeksi makroekonomi sah, namun belum memasukkan biaya pemulihan sosial nelayan.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-02-1',
        name: 'Pak Idris (61)',
        role: 'Nelayan Turun-Temurun Kampung Karang',
        side: 'Pemohon / Korban',
        statement:
          'Kami tidak menolak kemajuan kota. Tetapi jika kami dilempar ke rumah susun jauh dari laut dengan uang cukup untuk makan 6 bulan, ke mana kami mencari nafkah? Pembangunan kok memiskinkan warga?',
        crossExamQuestion:
          'Jika pemerintah menyiapkan dermaga nelayan khusus dan pelatihan kerja alternatif di dekat area pelabuhan, apakah warga bersedia berunding?',
        crossExamAnswer:
          'Sejak awal kami meminta diajak bicara seperti manusia, bukan disuruh tanda tangan formulir pengosongan.',
        tensionPoint: 'Menegaskan perbedaan antara "ganti rugi fisik" dan "pemulihan martabat hidup".',
      },
      {
        id: 'w-02-2',
        name: 'Ir. Nadia Kusuma',
        role: 'Direktur Perencanaan Kota (Termohon)',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Anggaran daerah terbatas dan jadwal investor memiliki tenggat ketat. Jika setiap proyek harus memenuhi seluruh tuntutan tambahan warga, pembangunan publik akan macet.',
        crossExamQuestion:
          'Berapa persen biaya tambahan yang diperlukan untuk membangun dermaga nelayan baru dan perumahan dekat pesisir dibanding total nilai proyek?',
        crossExamAnswer:
          'Sekitar 3,8% dari nilai total investasi, namun hal itu memerlukan revisi desain tata ruang yang memakan waktu 4 bulan.',
        tensionPoint: 'Terungkap bahwa pemulihan hak nelayan secara teknis mungkin dilakukan (3,8% anggaran).',
      },
    ],
    arguments: {
      applicantThesis: [
        'Pasal 27 Ayat (2) dan Pasal 33 UUD 1945 menuntut pembangunan untuk sebesar-besar kemakmuran rakyat, bukan mengorbankan warga rentan menjadi miskin baru.',
        'Penggusuran tanpa partisipasi bermakna (*meaningful participation*) melanggar Sila ke-2 dan ke-4.',
      ],
      respondentThesis: [
        'Kepentingan publik skala kota (1,2 juta warga) memerlukan infrastruktur logistik modern.',
        'Pemkot telah menyediakan unit rusun sewa dan ganti rugi bangunan sesuai ketentuan nilai aset fisik.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-02-1',
        article: 'Pasal 27 Ayat (2) & Pasal 28H Ayat (1) UUD NRI 1945',
        excerpt:
          'Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan serta berhak hidup sejahtera lahir dan batin.',
        relevance: 'Kompensasi pengadaan tanah tidak boleh menghancurkan sumber penghidupan dasar warga.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-02-2',
        article: 'Pasal 33 Ayat (3) UUD NRI 1945',
        excerpt:
          'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.',
        relevance: 'Menempatkan kesejahteraan rakyat (termasuk rakyat pesisir) sebagai tujuan utama pengelolaan ruang.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Apakah keadilan sosial (Sila 5) membenarkan penderitaan 220 keluarga miskin demi keuntungan ekonomi warga kota yang sudah lebih mapan?',
      'Apa bedanya "ganti rugi" (membayar benda mati) dengan "ganti untung bermartabat" (memulihkan masa depan manusia)?',
    ],
    verdictOptions: [
      {
        id: 'v-suspend-redesign',
        label: 'Tangguhkan Pengosongan & Wajibkan Desain Inklusif + Pemulihan Nafkah (Alokasi 3,8%)',
        summary:
          'Melarang penggusuran paksa hingga pemerintah merevisi desain yang menyertakan kampung nelayan modern/dermaga khusus serta kompensasi memulihkan penghidupan.',
        constitutionalAlignment: 'Mengintegrasikan Pasal 33, Pasal 27(2), Sila ke-2, ke-4, dan ke-5 secara utuh.',
        dissentingRisk: 'Menunda peluncuran investasi pelabuhan selama sekitar 4 bulan.',
      },
      {
        id: 'v-allow-strict-comp',
        label: 'Izinkan Proyek Lanjut dengan Syarat Kenaikan Kompensasi Tunai Tanpa Relokasi Pesisir',
        summary: 'Mempercepat proyek namun mewajibkan kenaikan santunan finansial serta dana transisi 2 tahun.',
        constitutionalAlignment: 'Mengurangi kerugian finansial, meski tetap memutus ikatan budaya laut nelayan.',
        dissentingRisk: 'Uang tunai sering habis sebelum nelayan berhasil beradaptasi dengan profesi baru.',
      },
      {
        id: 'v-reject-applicant',
        label: 'Tolak Gugatan Pemohon Demi Kepentingan Makroekonomi Kota',
        summary: 'Menyetujui pengosongan sesuai jadwal dengan paket rusun yang sudah disiapkan Pemkot.',
        constitutionalAlignment: 'Lemah pada dimensi Sila ke-2 dan ke-5 karena membiarkan kelompok rentan terpinggirkan.',
        dissentingRisk: 'Melahirkan kemiskinan struktural baru dan preseden pengabaian partisipasi rakyat.',
      },
    ],
  },
  {
    id: 'court-003-equality',
    docketNumber: 'PERKARA-PR-003/2026',
    title: 'Kesetaraan di Hadapan Hukum',
    englishTitle: 'Equality Before the Law',
    subtitle:
      'Uji Ketimpangan Penegakan Hukum Antara Warga Biasa dan Terdakwa Berstatus Pejabat/Konglomerat dalam Kasus Perbuatan Serupa.',
    isFictionalNote:
      'Simulasi Peradilan Etis & Konstitusional Fiktif untuk Tujuan Edukasi, Bukan Nasihat Hukum Resmi.',
    background:
      'Dalam dua bulan yang sama di wilayah hukum yang sama, Dimas (kurir harian, usia 22) ditahan 90 hari dan dituntut 2 tahun penjara atas tuduhan pemalsuan dokumen izin pengangkutan barang senilai Rp4 juta karena desakan atasan. Di sisi lain, Surya (direktur perusahaan besar sekaligus donor utama yayasan daerah) yang terbukti menandatangani surat izin limbah fiktif bernilai ratusan juta rupiah hanya dikenai wajib lapor dan denda administratif ringan.',
    coreConflict:
      'Bagaimana menegakkan Pasal 27 Ayat (1) dan Pasal 28D Ayat (1) UUD 1945 ketika kekuasaan ekonomi-politik memengaruhi standar perlakuan hukum?',
    parties: {
      applicant: 'Tim Advokasi Warga & Pengawas Peradilan Publik (Pemohon Kesetaraan)',
      respondent: 'Majelis Pemeriksa & Penuntut Regional (Termohon)',
    },
    timeline: [
      {
        date: '5 Mei',
        title: 'Penahanan Langsung Kurir Dimas',
        detail: 'Dimas langsung ditahan tanpa pengacara pendamping dengan alasan dikhawatirkan menghilangkan barang bukti.',
      },
      {
        date: '19 Mei',
        title: 'Pemeriksaan Direktur Surya',
        detail: 'Didampingi 4 kuasa hukum, tidak ditahan dengan jaminan "tokoh masyarakat kooperatif" dan pengembalian denda administrasi.',
      },
      {
        date: '10 Juni',
        title: 'Petisi Ketimpangan Hukum',
        detail: 'Publik mempertanyakan mengapa dampak kerusakan publik jauh lebih besar justru diperlakukan jauh lebih lunak.',
      },
    ],
    evidences: [
      {
        id: 'ev-03-a',
        code: 'BUKTI P-01',
        title: 'Matriks Perbandingan Berkas Perkara & Dampak Kerugian',
        category: 'Dokumen',
        summary:
          'Membandingkan unsur kesengajaan, nilai kerugian publik, dan alasan penahanan dua berkas perkara tersebut secara berdampingan.',
        reliabilityNote: 'Data putusan sela dan berita acara resmi yang diverifikasi publik.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-03-b',
        code: 'BUKTI T-01',
        title: 'Surat Jaminan Kooperatif & Pembayaran Pemulihan Denda',
        category: 'Dokumen',
        summary:
          'Perusahaan Surya telah menyetorkan denda administratif dan memiliki alamat serta jaminan penahanan yang jelas.',
        reliabilityNote: 'Menunjukkan syarat objektif tidak ditahan terpenuhi secara teknis bagi Surya, tetapi fasilitas jaminan yang sama tidak ditawarkan kepada Dimas.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-03-1',
        name: 'Dimas Santoso',
        role: 'Kurir Harian (Terdakwa A)',
        side: 'Pemohon / Korban',
        statement:
          'Saya hanya membawa truk barang dan takut dipecat jika menolak surat jalan dari mandor. Saya tidak punya uang jaminan maupun pengacara untuk membela diri.',
        crossExamQuestion: 'Mengapa Anda tidak melapor saat tahu surat jalan itu bermasalah?',
        crossExamAnswer:
          'Anak saya baru lahir di rumah sakit, dan saya baru sadar surat itu bermasalah di pos pemeriksaan, bukan niat menipu negara.',
        tensionPoint: 'Menunjukkan ketimpangan akses bantuan hukum dan kerentanan relasi kuasa pekerja.',
      },
      {
        id: 'w-03-2',
        name: 'Jaksa R. Pratama',
        role: 'Perwakilan Penuntut Umum (Termohon)',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Setiap berkas dinilai terpisah berdasarkan pasal masing-masing dan tingkat kerja sama tersangka. Tidak ada perlakuan istimewa berdasarkan kekayaan.',
        crossExamQuestion:
          'Jika seorang terdakwa tidak mampu menyewa pengacara dan tidak memahami hak penangguhan penahanan, bukankah penerapan "syarat jaminan" secara otomatis merugikan orang miskin?',
        crossExamAnswer:
          'Secara aturan formal memang ada celah akses bantuan hukum gratis yang belum selalu tersedia cepat di tingkat pemeriksaan awal.',
        tensionPoint: 'Mengungkap bagaimana hukum yang tampak "netral di teks" menjadi timpang dalam akses praktik.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Hukum yang tajam ke bawah dan tumpul ke atas secara telanjang melanggar Pasal 27 Ayat (1) dan Pasal 28D Ayat (1) UUD 1945.',
        'Keadilan substantif wajib melihat tingkat kesengajaan, relasi kuasa, dan dampak kerugian masyarakat, bukan kemampuan membayar jaminan.',
      ],
      respondentThesis: [
        'Diskresi penahanan bergantung pada penilaian subjektif-objektif penyidik per kasus yang berbeda.',
        'Penyelesaian administratif korporasi dipandang lebih cepat memulihkan kas negara dibanding pemenjaraan pimpinan perusahaan.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-03-1',
        article: 'Pasal 27 Ayat (1) UUD NRI 1945',
        excerpt:
          'Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya.',
        relevance: 'Menolak segala bentuk impunitas atau perlakuan istimewa berbasis status kekayaan dan jabatan.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-03-2',
        article: 'Pasal 28D Ayat (1) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil serta perlakuan yang sama di hadapan hukum.',
        relevance: 'Menjamin standar perlakuan dan bantuan hukum yang setara bagi kurir miskin maupun direktur perusahaan.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
    ],
    philosophicalQuestions: [
      'Apakah "persamaan di hadapan hukum" cukup diukur dari kesamaan teks pasal, jika hanya yang kaya mampu membeli pembelaan terbaik dan penangguhan penahanan?',
    ],
    verdictOptions: [
      {
        id: 'v-equalize-audit',
        label: 'Bebaskan Penahanan Kurir dengan Pendampingan Hukum & Buka Ulang Pemeriksaan Pidana Korporasi',
        summary:
          'Memulihkan hak kesetaraan Dimas sebagai pekerja tertekan sekaligus mewajibkan penuntutan setara atas kesengajaan pemalsuan limbah oleh pejabat perusahaan.',
        constitutionalAlignment: 'Menegakkan secara penuh Pasal 27(1), Pasal 28D(1), Sila ke-2, dan Sila ke-5.',
        dissentingRisk: 'Menimbulkan gesekan dengan kekuatan ekonomi lokal yang terbiasa berdamai secara administratif.',
      },
      {
        id: 'v-lenient-both',
        label: 'Terapkan Keadilan Restoratif untuk Dimas Namun Pertahankan Denda Administratif Korporasi',
        summary: 'Meringankan kurir tanpa mengubah putusan lunak terhadap direktur perusahaan.',
        constitutionalAlignment: 'Membantu korban lemah tetapi membiarkan standar ganda bagi pemegang kuasa tetap hidup.',
        dissentingRisk: 'Kesan hukum lunak bagi pemodal masih bertahan.',
      },
    ],
  },
  {
    id: 'court-004-freedom',
    docketNumber: 'PERKARA-PR-004/2026',
    title: 'Batas-Batas Kebebasan',
    englishTitle: 'The Limits of Freedom',
    subtitle:
      'Uji Pidato Tokoh Publik yang Memicu Ketegangan Sosial: Kritik Sah atau Penghasutan?',
    isFictionalNote:
      'Simulasi Peradilan Etis & Konstitusional Fiktif untuk Tujuan Edukasi, Bukan Nasihat Hukum Resmi.',
    background:
      'Seorang tokoh opini populer menyampaikan orasi terbuka yang menuding kebijakan alokasi subsidi daerah memihak satu kelompok etnis/sosial tertentu dan menyebut warga penerima sebagai "penumpang gelap negeri". Potongan video memicu boikot antarpedagang dan intimidasi di dua pasar lokal.',
    coreConflict:
      'Di mana garis batas antara kebebasan berpendapat yang dijamin konstitusi dengan ucapan yang mengancam martabat dan kedamaian sosial warga?',
    parties: {
      applicant: 'Koalisi Pembela Kebebasan Berekspresi (Pembela Hak Bicara)',
      respondent: 'Forum Warga Pasar Terdampak & Komisi Kerukunan (Pemohon Pembatasan Adil)',
    },
    timeline: [
      {
        date: '4 Juli',
        title: 'Orasi Publik & Siaran Langsung',
        detail: 'Orasi berdurasi 40 menit membahas ketimpangan anggaran daerah namun menyertakan label merendahkan kelompok warga.',
      },
      {
        date: '6 Juli',
        title: 'Eskalasi Intimidasi Lapangan',
        detail: 'Kios pedagang kelompok sasaran dicoret-coret dan akses pemasok diblokir sekelompok massa.',
      },
    ],
    evidences: [
      {
        id: 'ev-04-a',
        code: 'BUKTI P-01',
        title: 'Transkrip Utuh 40 Menit Orasi',
        category: 'Rekaman',
        summary:
          'Menunjukkan 30 menit berisi kritik data anggaran pemda yang sah, namun 3 menit di antaranya memuat stereotip merendahkan martabat warga tertentu.',
        reliabilityNote: 'Membuktikan ada campuran antara kritik kebijakan publik yang sah dan retorika stigmatisasi kelompok.',
        supportsSide: 'Netral / Kontekstual',
      },
      {
        id: 'ev-04-b',
        code: 'BUKTI T-01',
        title: 'Laporan Kerugian Pedagang Pasar',
        category: 'Data Lapangan',
        summary: 'Dokumentasi vandalisme dan intimidasi langsung 48 jam setelah orasi viral.',
        reliabilityNote: 'Menunjukkan dampak sosial nyata, meski pelaku lapangan juga bertindak sendiri.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-04-1',
        name: 'Darmawan (Orator)',
        role: 'Tokoh Publik',
        side: 'Pemohon / Korban',
        statement:
          'Saya mengkritik ketidakadilan alokasi subsidi pemerintah, bukan menyuruh orang merusak pasar. Jika setiap kritik pedas dipidana, demokrasi mati.',
        crossExamQuestion:
          'Mengapa Anda melabeli sesama warga miskin penerima subsidi sebagai "penumpang gelap negeri" alih-alih mengarahkan kritik hanya kepada pembuat kebijakan?',
        crossExamAnswer:
          'Itu gaya retorika keras untuk menggugah kesadaran publik, saya akui pilihan diksi terhadap warga kurang tepat.',
        tensionPoint: 'Memisahkan sasaran kritik kebijakan dari stigmatisasi manusia rentan.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Kritik kebijakan pemerintah adalah inti demokrasi yang dilindungi Pasal 28E Ayat (3) UUD 1945.',
        'Pembicara tidak bisa dipidana otomatis atas tindakan vandalisme pihak ketiga kecuali terbukti menghasut kekerasan secara langsung.',
      ],
      respondentThesis: [
        'Pasal 28J Ayat (2) memberi batas jelas agar kebebasan bicara tidak merusak hak rasa aman dan martabat kelompok lain.',
        'Retorika stigmatisasi dari tokoh berpengaruh memiliki daya picu nyata terhadap konflik horizontal (Sila 2 & 3).',
      ],
    },
    legalRefs: [
      {
        id: 'lr-04-1',
        article: 'Pasal 28E Ayat (3) UUD NRI 1945',
        excerpt: 'Setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.',
        relevance: 'Melindungi kritik terhadap alokasi anggaran negara.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-04-2',
        article: 'Pasal 28G Ayat (1) & Pasal 28J Ayat (1) UUD NRI 1945',
        excerpt: 'Setiap orang berhak atas perlindungan diri pribadi, kehormatan, martabat, serta wajib menghormati hak asasi orang lain.',
        relevance: 'Menolak ujaran yang menstigmatisasi martabat kelompok warga dan membahayakan keselamatan pasar.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Bagaimana menghindari dua jebakan sekaligus: pembiaran ujaran kebencian atau kriminalisasi kritik terhadap pemerintah?',
    ],
    verdictOptions: [
      {
        id: 'v-proportionate-remedy',
        label: 'Tolak Pemidanaan Kritik Anggaran, Namun Tetapkan Sanksi Etik & Pemulihan Publik Atas Stigmatisasi Warga',
        summary:
          'Melindungi hak mengkritik pemerintah namun mewajibkan klarifikasi pemulihan martabat bagi pedagang terdampak serta menindak tegas pelaku vandalisme.',
        constitutionalAlignment: 'Menyeimbangkan secara jernih Pasal 28E, Pasal 28J, Sila ke-2, ke-3, dan ke-4.',
        dissentingRisk: 'Menuntut kecermatan hakim agar tidak menjadi sensor politik maupun membiarkan dehumanisasi.',
      },
      {
        id: 'v-criminalize-speech',
        label: 'Jatuhkan Sanksi Pidana Penuh Atas Seluruh Orasi Demi Ketertiban',
        summary: 'Menggunakan pidana berat untuk memberi efek jera terhadap pernyataan kontroversial.',
        constitutionalAlignment: 'Berisiko menciptakan efek takut (*chilling effect*) terhadap pengkritik kebijakan publik.',
        dissentingRisk: 'Kritik anggaran yang sah ikut terbungkam.',
      },
    ],
  },
  {
    id: 'court-005-corruption',
    docketNumber: 'PERKARA-PR-005/2026',
    title: 'Korupsi Atas Kepercayaan',
    englishTitle: 'The Corruption of Trust',
    subtitle:
      'Penyalahgunaan Wewenang Dana Bantuan Sosial oleh Pejabat Publik dengan Dalih "Diskresi Darurat".',
    isFictionalNote:
      'Simulasi Peradilan Etis & Konstitusional Fiktif untuk Tujuan Edukasi, Bukan Nasihat Hukum Resmi.',
    background:
      'Di tengah krisis pangan pascabanjir, seorang Kepala Dinas menunjuk langsung perusahaan milik adik iparnya untuk memasok 20.000 paket sembako tanpa lelang terbuka, dengan harga 28% di atas harga pasar. Saat diperiksa, pejabat berdalih bahwa prosedur darurat memperbolehkan penunjukan langsung agar bantuan cepat sampai dan tidak ada niat memperkaya diri pribadi.',
    coreConflict:
      'Apakah kedaruratan krisis membenarkan penyimpangan prosedur pengadaan dan konflik kepentingan keluarga dengan dalih kecepatan pelayanan?',
    parties: {
      applicant: 'Inspektorat Rakyat & Perwakilan Penyintas Banjir (Pemohon Akuntabilitas)',
      respondent: 'Mantan Kepala Dinas Penanganan Krisis (Termohon)',
    },
    timeline: [
      {
        date: '10 November',
        title: 'Status Darurat Bencana',
        detail: 'Anggaran tak terduga Rp12 miliar dibuka untuk bantuan pangan cepat.',
      },
      {
        date: '12 November',
        title: 'Penunjukan Perusahaan Kerabat',
        detail: 'Kontrak diberikan dalam 6 jam kepada perusahaan baru milik ipar pejabat dengan selisih harga +28%.',
      },
      {
        date: '20 November',
        title: 'Temuan Selisih Kualitas & Harga',
        detail: 'Warga menerima beras berkualitas rendah; selisih Rp2,6 miliar menguap dari nilai gizi yang seharusnya diterima korban.',
      },
    ],
    evidences: [
      {
        id: 'ev-05-a',
        code: 'BUKTI P-01',
        title: 'Perbandingan Harga Pasar & Kualitas Paket',
        category: 'Data Lapangan',
        summary: 'Tiga koperasi pangan lokal sanggup memasok mutu lebih baik pada harga pasar normal dalam waktu 24 jam.',
        reliabilityNote: 'Membantah klaim bahwa tidak ada pilihan pemasok lain saat darurat.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-05-b',
        code: 'BUKTI P-02',
        title: 'Akta Kepemilikan Pemasok & Aliran Dana',
        category: 'Dokumen',
        summary: 'Menunjukkan kepemilikan perusahaan pemasok oleh keluarga dekat pejabat dan transfer fee konsultasi pasca-pembayaran.',
        reliabilityNote: 'Bukti langsung konflik kepentingan dan kerugian keuangan warga terdampak.',
        supportsSide: 'Pemohon',
      },
    ],
    witnesses: [
      {
        id: 'w-05-1',
        name: 'Ibu Suryani',
        role: 'Perwakilan Warga Penyintas Banjir',
        side: 'Pemohon / Korban',
        statement:
          'Kami bertahan di tenda pengungsian hanya berharap paket pangan layak untuk anak-anak. Ternyata berasnya berkutu sementara uang negara mengalir ke keluarga pejabat.',
        crossExamQuestion: 'Apakah bantuan tetap datang lebih cepat meski kualitasnya kurang baik?',
        crossExamAnswer:
          'Koperasi desa sebelah sebenarnya siap mengirim hari itu juga dengan harga jujur, tapi tidak pernah diberi izin masuk.',
        tensionPoint: 'Membuktikan bahwa korupsi bencana langsung merampas hak hidup layak korban paling lemah.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Kedaruratan bukan izin merampok hak korban bencana; diskresi tetap tunduk pada asas bebas konflik kepentingan dan manfaat bagi rakyat.',
        'Korupsi dana bencana merupakan pelanggaran berat Sila ke-1, ke-2, ke-4, dan ke-5 sekaligus.',
      ],
      respondentThesis: [
        'Situasi bencana menuntut keputusan sangat cepat dan risiko kesalahan administratif tidak seharusnya disamakan dengan niat jahat.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-05-1',
        article: 'Pasal 1 Ayat (3) & Pasal 23 Ayat (1) UUD NRI 1945',
        excerpt:
          'Negara Indonesia adalah negara hukum; pengelolaan keuangan negara dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat.',
        relevance: 'Menutup celah penyalahgunaan diskresi anggaran di luar kepentingan publik.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-05-2',
        article: 'Pasal 34 Ayat (1) UUD NRI 1945',
        excerpt: 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara.',
        relevance: 'Mengkhianati dana bantuan kelompok rentan adalah pelanggaran mandat langsung konstitusi.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Mengapa pengkhianatan kepercayaan publik dalam situasi bencana memiliki bobot moral jauh lebih berat daripada pencurian biasa?',
    ],
    verdictOptions: [
      {
        id: 'v-guilty-full-recovery',
        label: 'Nyatakan Bersalah Menyalahgunakan Wewenang, Wajibkan Pengembalian Penuh + Pemulihan Hak Korban',
        summary:
          'Menolak dalih kedaruratan ketika terbukti ada konflik kepentingan keluarga dan alternatif jujur tersedia; memulihkan hak bantuan penyintas.',
        constitutionalAlignment: 'Menegakkan akuntabilitas negara hukum (Pasal 1 Ayat 3, Pasal 23, Pasal 34) serta Sila 2 & 5.',
        dissentingRisk: 'Mengharuskan pemisahan tegas antara korupsi nyata dan kesalahan teknis tulus di masa depan agar pejabat tidak takut bertindak cepat secara jujur.',
      },
      {
        id: 'v-admin-only',
        label: 'Jatuhkan Sanksi Administratif Pencopotan Jabatan Tanpa Pertanggungjawaban Pidana/Pemulihan',
        summary: 'Memandang langkah pejabat sekadar maladministrasi darurat.',
        constitutionalAlignment: 'Mengabaikan bukti konflik kepentingan dan kerugian hak dasar penyintas.',
        dissentingRisk: 'Menciptakan impunitas bagi korupsi pengadaan darurat.',
      },
    ],
  },
];
