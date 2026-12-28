import { CourtCase } from '../types/platform';

export const COURT_CASES: CourtCase[] = [
  {
    id: 'court-001-majority',
    docketNumber: 'PERKARA-PR-001/2026',
    title: 'Mayoritas Tidak Selalu Benar',
    englishTitle: 'The Majority Is Not Always Right',
    subtitle:
      'Gugatan mahasiswa budaya yang acara pentasnya dibatalkan gara-gara voting suara terbanyak.',
    isFictionalNote:
      'Cerita simulasi sidang fiktif untuk belajar, bukan nasihat hukum resmi. Kutipan pasal UUD 1945 diambil dari naskah resmi.',
    background:
      'Dewan Mahasiswa membatalkan pentas budaya kelompok mahasiswa minoritas di Festival Kampus setelah voting cepat menghasilkan 312 suara setuju membatalkan dan 88 suara menolak. Alasannya karena takut acara ricuh gara-gara komentar negatif dan ancaman dari beberapa akun tidak dikenal di media sosial.',
    coreConflict:
      'Apakah suara terbanyak boleh dipakai untuk membatalkan acara damai kelompok kecil yang sebenarnya tidak melanggar aturan?',
    parties: {
      applicant: 'Aliansi Mahasiswa Kebinekaan Nusantara (Pihak yang Menggugat)',
      respondent: 'Pengurus Dewan Mahasiswa (Pihak yang Membatalkan Acara)',
    },
    timeline: [
      {
        date: '12 Agustus',
        title: 'Acara Awalnya Disetujui',
        detail:
          'Proposal pentas musik dan pameran baju adat sudah disetujui resmi oleh panitia tanpa ada pelanggaran.',
      },
      {
        date: '29 Agustus',
        title: 'Muncul Hoaks di Media Sosial',
        detail:
          'Akun tidak dikenal menyebarkan kabar bohong bahwa acara tersebut akan memicu perpecahan dan menyinggung kelompok besar.',
      },
      {
        date: '2 September',
        title: 'Voting Cepat & Pembatalan',
        detail:
          'Dewan Mahasiswa langsung menggelar voting 15 menit tanpa mengajak panitia budaya bicara dulu, lalu membatalkan acara.',
      },
      {
        date: '5 September',
        title: 'Masalah Dibawa ke Sidang',
        detail:
          'Perwakilan budaya menggugat karena hak tampil mereka dicabut tanpa bukti dan tanpa diajak berdiskusi.',
      },
    ],
    evidences: [
      {
        id: 'ev-01-a',
        code: 'BUKTI P-01',
        title: 'Proposal & Daftar Isi Acara Asli',
        category: 'Dokumen',
        summary:
          'Berisi lirik lagu daerah, penjelasan tarian syukur panen, dan surat izin fakultas sejak 12 Agustus.',
        reliabilityNote: 'Asli dan bertanda tangan resmi. Membuktikan tidak ada isi yang memecah belah.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-01-b',
        code: 'BUKTI T-01',
        title: 'Catatan Hasil Voting (312 vs 88)',
        category: 'Dokumen',
        summary:
          'Hasil voting dari 400 perwakilan himpunan mahasiswa yang hadir dalam rapat darurat.',
        reliabilityNote: 'Jumlah peserta memang sah menurut aturan rapat, tapi rapat tidak memberi kesempatan membela diri.',
        supportsSide: 'Termohon',
      },
      {
        id: 'ev-01-c',
        code: 'BUKTI N-01',
        title: 'Screenshot Ancaman Akun Tanpa Nama',
        category: 'Data Lapangan',
        summary:
          'Ada sekitar 14 unggahan dari akun palsu yang mengancam akan membubarkan acara kalau tetap diadakan.',
        reliabilityNote: 'Memang ada ancaman ribut, tapi belum terbukti apakah pengancamnya benar-benar mahasiswa kampus ini.',
        supportsSide: 'Netral / Kontekstual',
      },
    ],
    witnesses: [
      {
        id: 'w-01-1',
        name: 'Maria Wenda',
        role: 'Koordinator Pentas Budaya (Saksi Penggugat)',
        side: 'Pemohon / Korban',
        statement:
          'Kami menyiapkan tarian ini empat bulan pakai uang patungan sendiri. Pas rapat voting, mikrofon kami dimatikan dan tidak dikasih waktu 3 menit pun untuk menunjukkan isi acara aslinya.',
        crossExamQuestion:
          'Kalau memang ada bagian acara yang bikin salah paham, apakah kalian mau menyesuaikannya?',
        crossExamAnswer:
          'Kami terbuka banget untuk diskusi kalau ada bukti jelas. Masalahnya tidak ada yang mau mengecek isi acara kami, kami langsung dihukum gara-gara gosip di medsos.',
        tensionPoint: 'Menunjukkan kelompok kecil tidak diberi kesempatan bicara sama sekali.',
      },
      {
        id: 'w-01-2',
        name: 'Bagus Prakoso',
        role: 'Ketua Dewan Mahasiswa (Saksi Tergugat)',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Saya pribadi tidak benci budaya mereka. Tapi saya harus mengikuti hasil voting 78% anggota rapat dan menjaga supaya tidak terjadi keributan fisik di kampus.',
        crossExamQuestion:
          'Kenapa memilih membatalkan acara yang tidak salah, bukan mengamankan acara dan mencari siapa yang mengancam?',
        crossExamAnswer:
          'Waktunya mepet banget dan sebagian besar peserta rapat memilih jalan paling aman supaya seluruh festival tidak dibubarkan rektorat.',
        tensionPoint: 'Memperlihatkan kebiasaan mengorbankan pihak yang tidak bersalah hanya karena takut pada pengancam.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Suara terbanyak tidak boleh dipakai untuk menghapus hak orang lain menampilkan budaya secara damai (Pasal 28E & 28I UUD 1945).',
        'Membatalkan acara tanpa memberi kesempatan menjelaskan melanggar semangat musyawarah (Sila ke-4).',
        'Kalau ancaman akun palsu selalu dituruti, nanti siapa pun bisa membubarkan acara orang cukup dengan mengancam ribut.',
      ],
      respondentThesis: [
        'Voting sudah sah sesuai aturan jumlah peserta rapat organisasi.',
        'Pasal 28J Ayat (2) UUD 1945 membolehkan pembatasan hak kalau menyangkut keamanan dan ketertiban bersama.',
        'Pengurus wajib mencegah bentrokan yang bisa membahayakan ribuan mahasiswa lain.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-01-1',
        article: 'Pasal 28E Ayat (2) & (3) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak atas kebebasan meyakini kepercayaan, menyatakan pikiran dan sikap sesuai dengan hati nuraninya, serta berserikat, berkumpul, dan mengeluarkan pendapat.',
        relevance: 'Melindungi kebebasan menampilkan budaya dan berkumpul secara damai.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
      {
        id: 'lr-01-2',
        article: 'Pasal 28I Ayat (2) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak bebas dari perlakuan yang bersifat diskriminatif atas dasar apa pun dan berhak mendapatkan perlindungan terhadap perlakuan yang bersifat diskriminatif itu.',
        relevance: 'Melarang penghapusan hak kelompok kecil hanya karena tidak disukai kelompok besar.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
      {
        id: 'lr-01-3',
        article: 'Pasal 28J Ayat (2) UUD NRI 1945',
        excerpt:
          'Pembatasan hak dengan undang-undang semata-mata untuk menjamin pengakuan serta penghormatan atas hak orang lain dan memenuhi tuntutan yang adil sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum dalam suatu masyarakat demokratis.',
        relevance: 'Membatasi hak orang harus masuk akal dan punya bukti nyata, bukan cuma gara-gara rumor.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
    ],
    philosophicalQuestions: [
      'Apakah demokrasi Pancasila membolehkan 78% orang menghapus hak dasar 22% orang yang tidak melanggar aturan?',
      'Kalau panitia melarang acara damai cuma karena takut ancaman keributan, siapa sebenarnya yang menang?',
    ],
    verdictOptions: [
      {
        id: 'v-annul-protect',
        label: 'Batalkan Larangan & Izinkan Pentas Tetap Jalan dengan Pengamanan Bersama',
        summary:
          'Voting tidak sah kalau mencabut hak dasar tanpa bukti pelanggaran. Acara tetap digelar dengan pengamanan panitia dan dialog terbuka.',
        constitutionalAlignment:
          'Cocok dengan Sila ke-2, ke-3, ke-4 serta Pasal 28E dan 28I UUD 1945.',
        dissentingRisk:
          'Panitia harus bekerja lebih siap mengamankan lokasi supaya ancaman tidak benar-benar terjadi.',
      },
      {
        id: 'v-conditional-defer',
        label: 'Tunda Acara 2 Minggu untuk Diskusi Wajib, Tapi Dijamin Tetap Tampil',
        summary:
          'Tidak dibatalkan selamanya, tapi ditunda sebentar agar semua pihak sempat mengecek isi acara bersama.',
        constitutionalAlignment:
          'Mencoba menyeimbangkan kehati-hatian keamanan (Pasal 28J) dan hak tampil budaya (Pasal 28I).',
        dissentingRisk:
          'Tetap terasa merugikan kelompok budaya kalau jadwal utama festival keburu lewat.',
      },
      {
        id: 'v-uphold-majority',
        label: 'Setujui Pembatalan Acara Demi Suara Terbanyak dan Rasa Aman',
        summary:
          'Menganggap keputusan voting terbanyak dan pencegahan keributan lebih penting.',
        constitutionalAlignment:
          'Berisiko melanggar perlindungan anti-diskriminasi (Pasal 28I Ayat 2) dan semangat musyawarah (Sila 4).',
        dissentingRisk:
          'Membuat kelompok kecil makin terpinggirkan dan ancaman akun palsu makin sering dipakai.',
      },
    ],
  },
  {
    id: 'court-002-development',
    docketNumber: 'PERKARA-PR-002/2026',
    title: 'Harga Sebuah Pembangunan',
    englishTitle: 'The Price of Development',
    subtitle:
      'Gugatan warga nelayan yang diminta pindah jauh dari laut demi proyek pelabuhan baru.',
    isFictionalNote:
      'Cerita simulasi sidang fiktif untuk belajar, bukan nasihat hukum resmi.',
    background:
      'Pemerintah Kota mau membangun pelabuhan baru di pesisir Kampung Karang. Proyek ini diperkirakan menaikkan pemasukan daerah 35% dan membuka 6.500 lowongan kerja. Masalahnya, 220 keluarga nelayan disuruh pindah dalam 30 hari dan cuma dapat ganti uang bangunan rumah, tanpa tempat baru untuk menaruh perahu dan melaut.',
    coreConflict:
      'Sejauh mana kepentingan ekonomi kota boleh mengorbankan mata pencaharian warga kecil yang tinggal di sana sejak lama?',
    parties: {
      applicant: 'Paguyuban Nelayan Kampung Karang (Pihak yang Menggugat)',
      respondent: 'Pengelola Pelabuhan & Pemerintah Kota (Pihak Pengembang)',
    },
    timeline: [
      {
        date: 'Januari',
        title: 'Lokasi Proyek Ditetapkan Sepihak',
        detail: 'Peta proyek pelabuhan terbit sebelum warga pesisir pernah diajak berdiskusi.',
      },
      {
        date: 'Maret',
        title: 'Tawaran Ganti Uang Bangunan',
        detail:
          'Warga hanya ditawari uang senilai bahan bangunan rumah, jauh dari cukup untuk beli tempat tinggal dekat laut.',
      },
      {
        date: 'April',
        title: 'Surat Peringatan Pindah 30 Hari',
        detail:
          'Warga yang menolak dipindah ke rumah susun berjarak 18 km dari pantai diberi batas waktu 30 hari.',
      },
    ],
    evidences: [
      {
        id: 'ev-02-a',
        code: 'BUKTI P-01',
        title: 'Hasil Riset Kampus Tentang Dampak ke Warga',
        category: 'Data Lapangan',
        summary:
          '84% keluarga nelayan akan kehilangan 70% penghasilan kalau dipindah 18 km jauh dari laut tanpa dermaga perahu.',
        reliabilityNote: 'Survei langsung ke seluruh 220 keluarga terdampak.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-02-b',
        code: 'BUKTI T-01',
        title: 'Rencana Manfaat Ekonomi 10 Tahun',
        category: 'Dokumen',
        summary:
          'Memperkirakan ongkos kirim barang dan pangan daerah bisa turun sampai 18% untuk 1,2 juta warga kota.',
        reliabilityNote: 'Hitungan ekonominya masuk akal, tapi belum memasukkan biaya pemulihan hidup nelayan.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-02-1',
        name: 'Pak Idris (61)',
        role: 'Nelayan Kampung Karang',
        side: 'Pemohon / Korban',
        statement:
          'Kami nggak menolak kota makin maju. Tapi kalau kami dipindah jauh dari laut dengan uang cuma cukup makan 6 bulan, kami mau kerja apa? Masa pembangunan malah bikin warga miskin?',
        crossExamQuestion:
          'Kalau pemerintah bikinkan dermaga nelayan khusus dan pelatihan kerja di dekat pelabuhan, apakah warga mau diajak berunding?',
        crossExamAnswer:
          'Dari awal kami cuma minta diajak bicara baik-baik seperti manusia, bukan langsung disuruh tanda tangan surat pindah.',
        tensionPoint: 'Menjelaskan beda antara sekadar "bayar harga rumah" dan "memastikan warga tetap bisa hidup layak".',
      },
      {
        id: 'w-02-2',
        name: 'Ir. Nadia Kusuma',
        role: 'Direktur Perencanaan Kota',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Uang daerah terbatas dan investor punya target waktu ketat. Kalau semua tambahan permintaan warga dituruti, pembangunan bisa macet.',
        crossExamQuestion:
          'Sebenarnya butuh tambahan biaya berapa persen untuk bikin dermaga nelayan dan hunian dekat pantai?',
        crossExamAnswer:
          'Sekitar 3,8% dari total biaya proyek, tapi desainnya harus diubah dulu sekitar 4 bulan.',
        tensionPoint: 'Terungkap bahwa solusi buat nelayan sebenarnya sangat terjangkau (cuma 3,8% anggaran).',
      },
    ],
    arguments: {
      applicantThesis: [
        'Pasal 27 Ayat (2) dan Pasal 33 UUD 1945 mengharuskan pembangunan untuk kesejahteraan rakyat, bukan bikin warga kecil tambah miskin.',
        'Memindahkan warga tanpa mengajak bicara melanggar Sila ke-2 dan ke-4.',
      ],
      respondentThesis: [
        'Kebutuhan 1,2 juta warga kota butuh pelabuhan modern supaya ekonomi dan barang lancar.',
        'Pemerintah sudah menyiapkan rumah susun sewa dan ganti uang bangunan sesuai hitungan.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-02-1',
        article: 'Pasal 27 Ayat (2) & Pasal 28H Ayat (1) UUD NRI 1945',
        excerpt:
          'Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan serta berhak hidup sejahtera lahir dan batin.',
        relevance: 'Uang ganti rugi tidak boleh memutus sumber penghidupan utama warga.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-02-2',
        article: 'Pasal 33 Ayat (3) UUD NRI 1945',
        excerpt:
          'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.',
        relevance: 'Pembangunan harus mensejahterakan rakyat, termasuk nelayan pesisir.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Apakah adil membuat 220 keluarga nelayan sengsara demi menguntungkan ekonomi warga kota yang sudah lebih mapan?',
      'Apa beda antara membayar harga tembok rumah dengan memulihkan mata pencaharian orang?',
    ],
    verdictOptions: [
      {
        id: 'v-suspend-redesign',
        label: 'Tunda Penggusuran & Wajibkan Desain Ulang dengan Dermaga Nelayan (+3,8% Biaya)',
        summary:
          'Tidak boleh ada penggusuran paksa sampai pemerintah menyiapkan tempat tinggal dekat pantai dan dermaga khusus agar nelayan tetap bisa bekerja.',
        constitutionalAlignment: 'Selaras penuh dengan Pasal 33, Pasal 27(2), serta Sila ke-2, ke-4, dan ke-5.',
        dissentingRisk: 'Jadwal mulai proyek pelabuhan mundur sekitar 4 bulan.',
      },
      {
        id: 'v-allow-strict-comp',
        label: 'Lanjutkan Proyek dengan Syarat Uang Ganti Rugi Dinaikkan untuk Modal Pindah Profesi',
        summary: 'Proyek tetap cepat jalan, tapi warga dapat uang tunai lebih besar dan bantuan biaya hidup 2 tahun.',
        constitutionalAlignment: 'Membantu secara uang, meski nelayan tetap terpisah jauh dari laut.',
        dissentingRisk: 'Uang tunai rawan habis sebelum warga berhasil menemukan pekerjaan baru.',
      },
      {
        id: 'v-reject-applicant',
        label: 'Tolak Gugatan Nelayan Demi Kemajuan Ekonomi Kota',
        summary: 'Menyetujui jadwal pengosongan sesuai rencana awal pemerintah.',
        constitutionalAlignment: 'Lemah pada Sila ke-2 dan ke-5 karena membiarkan warga kecil terpinggirkan.',
        dissentingRisk: 'Ratusan keluarga berisiko jatuh miskin dan makin tidak percaya pada pemerintah.',
      },
    ],
  },
  {
    id: 'court-003-equality',
    docketNumber: 'PERKARA-PR-003/2026',
    title: 'Kesetaraan di Hadapan Hukum',
    englishTitle: 'Equality Before the Law',
    subtitle:
      'Perbandingan perlakuan hukum antara kurir harian biasa dan direktur perusahaan kaya.',
    isFictionalNote:
      'Cerita simulasi sidang fiktif untuk belajar, bukan nasihat hukum resmi.',
    background:
      'Di kota yang sama, Dimas (kurir harian, 22 tahun) ditahan 90 hari dan dituntut 2 tahun penjara karena membawa surat jalan palsu senilai Rp4 juta akibat disuruh atasannya. Di saat yang sama, Surya (direktur perusahaan besar yang sering menyumbang dana daerah) terbukti menandatangani surat limbah palsu bernilai ratusan juta rupiah, tapi tidak ditahan dan hanya disuruh bayar denda ringan.',
    coreConflict:
      'Bagaimana menjaga agar hukum berlaku adil bagi semua orang (Pasal 27 & 28D UUD 1945) tanpa membedakan kaya atau miskin?',
    parties: {
      applicant: 'Tim Pendamping Warga & Pengawas Hukum (Pihak yang Menggugat)',
      respondent: 'Majelis Pemeriksa & Penuntut Daerah (Pihak Penegak Hukum)',
    },
    timeline: [
      {
        date: '5 Mei',
        title: 'Kurir Dimas Langsung Ditahan',
        detail: 'Dimas ditahan tanpa didampingi pengacara dengan alasan takut menghilangkan barang bukti.',
      },
      {
        date: '19 Mei',
        title: 'Direktur Surya Tidak Ditahan',
        detail: 'Datang bersama 4 pengacara, dianggap kooperatif, lalu cukup bayar denda tanpa masuk sel.',
      },
      {
        date: '10 Juni',
        title: 'Warga Protes Ketimpangan',
        detail: 'Masyarakat mempertanyakan kenapa kerugian yang jauh lebih besar malah dihukum jauh lebih ringan.',
      },
    ],
    evidences: [
      {
        id: 'ev-03-a',
        code: 'BUKTI P-01',
        title: 'Perbandingan Dua Kasus Secara Langsung',
        category: 'Dokumen',
        summary:
          'Membandingkan niat pelaku, besar kerugian bagi warga, dan alasan penahanan antara kasus Dimas dan kasus Surya.',
        reliabilityNote: 'Diambil dari catatan resmi pengadilan yang bisa dicek publik.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-03-b',
        code: 'BUKTI T-01',
        title: 'Surat Jaminan & Bukti Bayar Denda Perusahaan',
        category: 'Dokumen',
        summary:
          'Perusahaan Surya sudah melunasi denda dan punya alamat serta penjamin yang jelas.',
        reliabilityNote: 'Menjelaskan kenapa Surya tidak ditahan, tapi kesempatan jaminan yang sama tidak pernah ditawarkan ke Dimas.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-03-1',
        name: 'Dimas Santoso',
        role: 'Kurir Harian',
        side: 'Pemohon / Korban',
        statement:
          'Saya cuma nyetir truk barang dan takut dipecat kalau menolak surat jalan dari mandor. Saya nggak punya uang jaminan ataupun pengacara untuk membela diri.',
        crossExamQuestion: 'Kenapa tidak melapor waktu tahu surat jalannya bermasalah?',
        crossExamAnswer:
          'Anak saya baru lahir di rumah sakit. Saya baru tahu surat itu palsu waktu dicek di jalan, bukan niat menipu.',
        tensionPoint: 'Memperlihatkan betapa sulitnya orang kecil mendapat pembelaan hukum.',
      },
      {
        id: 'w-03-2',
        name: 'Jaksa R. Pratama',
        role: 'Perwakilan Penuntut Umum',
        side: 'Termohon / Pihak Berwenang',
        statement:
          'Tiap kasus dinilai terpisah sesuai pasal dan sikap kerja sama tersangka. Tidak ada niat mengistimewakan orang kaya.',
        crossExamQuestion:
          'Kalau warga miskin tidak mampu bayar pengacara dan tidak paham cara minta penangguhan tahanan, bukankah aturan jaminan otomatis merugikan mereka?',
        crossExamAnswer:
          'Jujur, layanan pengacara gratis dari negara memang belum selalu cepat tersedia saat awal pemeriksaan.',
        tensionPoint: 'Aturan yang terlihat sama di atas kertas bisa jadi tidak adil karena akses yang berbeda.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Hukum yang keras ke orang kecil tapi lunak ke orang kaya jelas melanggar Pasal 27 Ayat (1) dan Pasal 28D Ayat (1) UUD 1945.',
        'Hukuman seharusnya melihat niat jahat dan besar kerugian masyarakat, bukan siapa yang mampu bayar jaminan.',
      ],
      respondentThesis: [
        'Keputusan menahan atau tidak ditentukan penyidik berdasarkan kondisi tiap kasus.',
        'Membayar denda perusahaan dianggap lebih cepat mengembalikan uang negara daripada memenjarakan direkturnya.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-03-1',
        article: 'Pasal 27 Ayat (1) UUD NRI 1945',
        excerpt:
          'Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya.',
        relevance: 'Semua warga wajib diperlakukan sama di depan hukum tanpa melihat jabatan atau kekayaan.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-03-2',
        article: 'Pasal 28D Ayat (1) UUD NRI 1945',
        excerpt:
          'Setiap orang berhak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil serta perlakuan yang sama di hadapan hukum.',
        relevance: 'Menjamin kurir miskin maupun direktur kaya mendapat bantuan dan perlakuan hukum yang setara.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945 (Amandemen Kedua)',
      },
    ],
    philosophicalQuestions: [
      'Apakah hukum sudah bisa disebut adil kalau hanya orang kaya yang sanggup menyewa pembela terbaik?',
    ],
    verdictOptions: [
      {
        id: 'v-equalize-audit',
        label: 'Bebaskan Penahanan Dimas & Periksa Ulang Kasus Limbah Perusahaan Secara Setara',
        summary:
          'Memberi Dimas pendampingan hukum gratis dan memastikan pemalsuan izin limbah oleh perusahaan juga diperiksa tegas.',
        constitutionalAlignment: 'Menegakkan penuh Pasal 27(1), Pasal 28D(1), Sila ke-2, dan Sila ke-5.',
        dissentingRisk: 'Bisa mendapat tekanan dari pihak berpengaruh yang terbiasa beres lewat denda saja.',
      },
      {
        id: 'v-lenient-both',
        label: 'Ringankan Hukuman Dimas, Tapi Biarkan Direktur Surya Cukup Bayar Denda',
        summary: 'Menolong kurir tanpa mengubah putusan ringan terhadap pimpinan perusahaan.',
        constitutionalAlignment: 'Membantu orang kecil, tapi membiarkan perbedaan perlakuan hukum tetap terjadi.',
        dissentingRisk: 'Masyarakat tetap menganggap orang kaya lebih kebal hukum.',
      },
    ],
  },
  {
    id: 'court-004-freedom',
    docketNumber: 'PERKARA-PR-004/2026',
    title: 'Batas-Batas Kebebasan',
    englishTitle: 'The Limits of Freedom',
    subtitle:
      'Pidato tokoh terkenal yang mengkritik bantuan pemerintah, tapi ikut menghina kelompok pedagang tertentu.',
    isFictionalNote:
      'Cerita simulasi sidang fiktif untuk belajar, bukan nasihat hukum resmi.',
    background:
      'Seorang tokoh populer berpidato terbuka mengkritik pembagian bantuan pemerintah yang dianggap tidak adil. Tapi di tengah pidato, ia menyebut warga penerima bantuan dari kelompok tertentu sebagai "penumpang gelap negeri". Potongan videonya viral dan memicu aksi boikot serta perusakan kios di dua pasar lokal.',
    coreConflict:
      'Di mana batas antara bebas mengkritik pemerintah dengan ucapan yang menghina orang dan memicu keributan?',
    parties: {
      applicant: 'Kelompok Pembela Kebebasan Bicara',
      respondent: 'Perwakilan Pedagang Pasar & Warga Terdampak',
    },
    timeline: [
      {
        date: '4 Juli',
        title: 'Pidato Disiarkan Langsung',
        detail: 'Pidato 40 menit membahas anggaran pemerintah, tapi menyelipkan julukan merendahkan bagi kelompok warga tertentu.',
      },
      {
        date: '6 Juli',
        title: 'Kios Pedagang Mulai Diganggu',
        detail: 'Dua hari setelah video viral, kios pedagang dicoret-coret dan pengiriman barang diblokir sekelompok massa.',
      },
    ],
    evidences: [
      {
        id: 'ev-04-a',
        code: 'BUKTI P-01',
        title: 'Rekaman Lengkap Pidato 40 Menit',
        category: 'Rekaman',
        summary:
          '30 menit berisi kritik data anggaran yang sah, tapi 3 menit di antaranya berisi ejekan yang merendahkan kelompok warga.',
        reliabilityNote: 'Membuktikan pidatonya bercampur antara kritik pemerintah yang sah dan hinaan ke warga.',
        supportsSide: 'Netral / Kontekstual',
      },
      {
        id: 'ev-04-b',
        code: 'BUKTI T-01',
        title: 'Laporan Kerusakan Kios Pasar',
        category: 'Data Lapangan',
        summary: 'Foto dan laporan aksi perusakan serta intimidasi 2 hari setelah video viral.',
        reliabilityNote: 'Menunjukkan ada dampak nyata di lapangan, meski pelaku perusakan bertindak sendiri.',
        supportsSide: 'Termohon',
      },
    ],
    witnesses: [
      {
        id: 'w-04-1',
        name: 'Darmawan (Pembicara)',
        role: 'Tokoh Publik',
        side: 'Pemohon / Korban',
        statement:
          'Saya mengkritik pembagian bantuan pemerintah yang nggak adil, bukan menyuruh orang merusak pasar. Kalau setiap kritik keras dipenjara, demokrasi bisa mati.',
        crossExamQuestion:
          'Kenapa Anda menyebut warga miskin sebagai "penumpang gelap negeri" dan tidak mengkritik pejabatnya saja?',
        crossExamAnswer:
          'Itu memang bahasa yang keras untuk menarik perhatian publik. Saya akui pilihan kata ke warga kurang tepat.',
        tensionPoint: 'Harus bisa memisahkan mana kritik untuk pejabat, mana hinaan ke sesama warga.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Mengkritik kebijakan pemerintah adalah hak warga yang dilindungi Pasal 28E Ayat (3) UUD 1945.',
        'Pembicara tidak otomatis bersalah atas perusakan yang dilakukan orang lain selama ia tidak menyuruh merusak.',
      ],
      respondentThesis: [
        'Pasal 28J Ayat (2) memberi batas agar kebebasan bicara tidak merusak rasa aman dan harga diri orang lain.',
        'Ucapan menghina dari tokoh terkenal mudah memicu konflik di tengah masyarakat (Sila 2 & 3).',
      ],
    },
    legalRefs: [
      {
        id: 'lr-04-1',
        article: 'Pasal 28E Ayat (3) UUD NRI 1945',
        excerpt: 'Setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.',
        relevance: 'Melindungi hak warga untuk mengkritik kebijakan dan anggaran pemerintah.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-04-2',
        article: 'Pasal 28G Ayat (1) & Pasal 28J Ayat (1) UUD NRI 1945',
        excerpt: 'Setiap orang berhak atas perlindungan diri pribadi, kehormatan, martabat, serta wajib menghormati hak asasi orang lain.',
        relevance: 'Melarang ucapan yang merendahkan harga diri warga dan membahayakan keselamatan pedagang.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Bagaimana menghindari dua kesalahan sekaligus: membiarkan hinaan ke warga atau membungkam kritik ke pemerintah?',
    ],
    verdictOptions: [
      {
        id: 'v-proportionate-remedy',
        label: 'Jangan Penjarakan Kritik Anggaran, Tapi Wajibkan Permintaan Maaf & Hukum Pelaku Perusakan',
        summary:
          'Hak mengkritik pemerintah tetap dijaga, tapi pembicara wajib meminta maaf atas hinaannya dan perusak kios tetap ditindak hukum.',
        constitutionalAlignment: 'Menyeimbangkan Pasal 28E, Pasal 28J, serta Sila ke-2, ke-3, dan ke-4.',
        dissentingRisk: 'Hakim harus jeli agar tidak membatasi kritik yang sah namun tetap menjaga rasa aman warga.',
      },
      {
        id: 'v-criminalize-speech',
        label: 'Jatuhkan Hukuman Penjara Atas Seluruh Pidato Demi Ketertiban',
        summary: 'Menggunakan hukuman berat agar tokoh publik kapok bicara kontroversial.',
        constitutionalAlignment: 'Berisiko membuat orang jadi takut mengkritik kebijakan pemerintah.',
        dissentingRisk: 'Kritik yang benar soal uang negara ikut dibungkam.',
      },
    ],
  },
  {
    id: 'court-005-corruption',
    docketNumber: 'PERKARA-PR-005/2026',
    title: 'Korupsi Atas Kepercayaan',
    englishTitle: 'The Corruption of Trust',
    subtitle:
      'Pejabat memberi proyek sembako banjir ke perusahaan adik iparnya sendiri dengan harga kemahalan.',
    isFictionalNote:
      'Cerita simulasi sidang fiktif untuk belajar, bukan nasihat hukum resmi.',
    background:
      'Saat darurat banjir, seorang Kepala Dinas langsung menunjuk perusahaan milik adik iparnya untuk mengirim 20.000 paket sembako tanpa lelang terbuka. Harganya 28% lebih mahal dari harga pasar dan berasnya jelek. Pejabat itu beralasan "kondisi darurat membolehkan penunjukan cepat biar bantuan lekas sampai".',
    coreConflict:
      'Bolehkah keadaan darurat bencana dipakai sebagai alasan memberi proyek ke keluarga sendiri dengan harga lebih mahal?',
    parties: {
      applicant: 'Pengawas Publik & Perwakilan Korban Banjir',
      respondent: 'Mantan Kepala Dinas Penanganan Bencana',
    },
    timeline: [
      {
        date: '10 November',
        title: 'Status Darurat Banjir',
        detail: 'Dana darurat Rp12 miliar dibuka untuk bantuan makanan cepat bagi warga terdampak.',
      },
      {
        date: '12 November',
        title: 'Proyek Dikasih ke Perusahaan Ipar',
        detail: 'Dalam 6 jam, proyek diserahkan ke perusahaan baru milik adik ipar pejabat dengan harga 28% lebih mahal.',
      },
      {
        date: '20 November',
        title: 'Kualitas Bantuan Buruk',
        detail: 'Warga menerima beras berkutu. Ada selisih Rp2,6 miliar yang hilang dari anggaran makanan korban.',
      },
    ],
    evidences: [
      {
        id: 'ev-05-a',
        code: 'BUKTI P-01',
        title: 'Bukti Harga Pasar & Penawaran Koperasi Lokal',
        category: 'Data Lapangan',
        summary: 'Tiga koperasi lokal sebenarnya sanggup mengirim beras lebih bagus dengan harga normal dalam 24 jam.',
        reliabilityNote: 'Membantah alasan bahwa tidak ada pilihan lain selain perusahaan adik iparnya.',
        supportsSide: 'Pemohon',
      },
      {
        id: 'ev-05-b',
        code: 'BUKTI P-02',
        title: 'Bukti Kepemilikan Perusahaan & Transfer Uang',
        category: 'Dokumen',
        summary: 'Dokumen membuktikan perusahaan itu milik kerabat dekat pejabat dan ada aliran uang jasa setelah proyek dibayar.',
        reliabilityNote: 'Bukti langsung adanya permainan keluarga dan kerugian bagi korban banjir.',
        supportsSide: 'Pemohon',
      },
    ],
    witnesses: [
      {
        id: 'w-05-1',
        name: 'Ibu Suryani',
        role: 'Warga Pengungsian Banjir',
        side: 'Pemohon / Korban',
        statement:
          'Kami tinggal di tenda cuma berharap makanan layak buat anak-anak. Ternyata berasnya berkutu, sementara uang negara malah mengalir ke keluarga pejabat.',
        crossExamQuestion: 'Apakah bantuan tetap datang lebih cepat meski kualitasnya jelek?',
        crossExamAnswer:
          'Koperasi desa sebelah sebenarnya siap kirim hari itu juga dengan harga jujur, tapi nggak pernah dikasih izin masuk.',
        tensionPoint: 'Membuktikan korupsi dana bencana langsung merugikan korban yang paling kesusahan.',
      },
    ],
    arguments: {
      applicantThesis: [
        'Kondisi darurat bukan izin untuk mengambil hak korban bencana. Pejabat tetap wajib jujur dan bebas kepentingan keluarga.',
        'Korupsi bantuan bencana melanggar Sila ke-1, ke-2, ke-4, dan ke-5 sekaligus.',
      ],
      respondentThesis: [
        'Saat bencana semua keputusan harus serba cepat, jadi kesalahan prosedur tidak boleh langsung dianggap niat jahat.',
      ],
    },
    legalRefs: [
      {
        id: 'lr-05-1',
        article: 'Pasal 1 Ayat (3) & Pasal 23 Ayat (1) UUD NRI 1945',
        excerpt:
          'Negara Indonesia adalah negara hukum; pengelolaan keuangan negara dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat.',
        relevance: 'Uang negara harus dikelola jujur dan terbuka, termasuk saat kondisi darurat.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
      {
        id: 'lr-05-2',
        article: 'Pasal 34 Ayat (1) UUD NRI 1945',
        excerpt: 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara.',
        relevance: 'Mengkhianati bantuan untuk warga yang sedang kesusahan melanggar langsung kewajiban negara.',
        verifiedSource: 'Naskah UUD NRI Tahun 1945',
      },
    ],
    philosophicalQuestions: [
      'Kenapa mencuri uang bantuan bencana dianggap jauh lebih kejam dibanding pencurian biasa?',
    ],
    verdictOptions: [
      {
        id: 'v-guilty-full-recovery',
        label: 'Nyatakan Bersalah, Wajib Kembalikan Uang Penuh & Pulihkan Bantuan Korban',
        summary:
          'Menolak alasan darurat karena terbukti ada permainan keluarga padahal ada pemasok jujur lain. Uang wajib kembali untuk warga.',
        constitutionalAlignment: 'Menegakkan Pasal 1(3), Pasal 23, Pasal 34, serta Sila 2 & 5.',
        dissentingRisk: 'Tetap perlu membedakan mana korupsi sengaja dan mana kesalahan teknis tulus di lapangan.',
      },
      {
        id: 'v-admin-only',
        label: 'Cukup Copot Jabatan Saja Tanpa Pengembalian Uang atau Hukuman Pidana',
        summary: 'Menganggap kejadian itu cuma kesalahan administrasi saat darurat.',
        constitutionalAlignment: 'Mengabaikan bukti permainan keluarga dan kerugian besar para korban.',
        dissentingRisk: 'Membuat pejabat lain merasa aman menyelewengkan dana bencana.',
      },
    ],
  },
];
