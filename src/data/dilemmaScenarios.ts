import { DilemmaScenario } from '../types/platform';

export const DILEMMA_SCENARIOS: DilemmaScenario[] = [
  {
    id: 'case-001-loyalty',
    code: 'KASUS 001',
    domain: 'Kampus',
    title: 'Harga Sebuah Kesetiaan',
    englishTitle: 'The Price of Loyalty',
    tagline:
      'Sahabat terbaikmu menyalahgunakan dana organisasi demi darurat keluarganya. Audit dimajukan 48 jam.',
    context:
      'Kamu menjabat Sekretaris Jenderal BEM Fakultas. Malam ini, saat mencocokkan mutasi rekening kegiatan bakti sosial desa binaan, kamu menemukan selisih Rp18.500.000 yang ditransfer ke rekening pribadi Raka, bendahara sekaligus sahabatmu sejak semester satu yang pernah menolongmu saat ibumu sakit.',
    stakeholders: [
      {
        name: 'Raka Pratama',
        role: 'Bendahara BEM / Sahabat Dekat',
        motive:
          'Memakai dana sementara untuk menebus penagih pinjaman daring ilegal yang mengancam keselamatan adiknya.',
      },
      {
        name: 'Sinta Maharani',
        role: 'Ketua Panitia Bakti Sosial',
        motive:
          'Membutuhkan pencairan dana besok pagi agar pengadaan air bersih warga desa tidak batal.',
      },
      {
        name: 'Dr. Hendra Wijaya',
        role: 'Wakil Dekan Kemahasiswaan',
        motive:
          'Menegakkan integritas tata kelola keuangan mahasiswa di hadapan inspektorat universitas.',
      },
    ],
    relatedSilas: ['s2', 's4', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 6,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Pendidikan Etika Publik & Akuntabilitas.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Penemuan Bukti',
        speaker: 'Raka Pratama',
        speakerRole: 'Bendahara BEM',
        narrative:
          'Ketika kamu menemuinya di ruang sekretariat yang sepi, Raka pucat dan langsung mengakui semuanya. "Aku tidak mencuri untuk foya-foya. Ibu dan adikku diteror debt collector. Tolong beri aku waktu dua minggu sampai gajiku cair. Kalau kamu laporkan sekarang, aku pasti di-DO dan hidup keluargaku hancur."',
        tensionContext:
          'Besok pagi Sinta butuh tanda tangan pencairan tahap pertama, sementara rektorat baru saja mengumumkan audit acak dua hari lagi.',
        choices: [
          {
            id: 'c1-report',
            label: 'Laporkan resmi malam ini ke Dewan Pengawas & Wakil Dekan',
            stanceSummary: 'Menempatkan akuntabilitas publik di atas ikatan pribadi.',
            nextNodeId: 'n2-report',
            silaDelta: { s1: 1, s2: -2, s3: 0, s4: 4, s5: 5 },
            immediateReaction:
              'Raka terdiam membeku, matanya berkaca-kaca: "Jadi seluruh persahabatan kita tidak ada artinya dibanding lembaran berita acara?"',
            tradeOffNote:
              'Integritas laporan keuangan terjaga sejak detik pertama, tetapi peluang pemulihan internal tanpa kehancuran reputasi Raka tertutup.',
          },
          {
            id: 'c1-confront',
            label:
              'Tahan laporan 24 jam: tuntut Raka mengakui di forum internal terbatas & kembalikan dana',
            stanceSummary: 'Mencari jalan musyawarah yang jujur tanpa menyembunyikan masalah.',
            nextNodeId: 'n2-confront',
            silaDelta: { s1: 1, s2: 4, s3: 2, s4: 5, s5: 2 },
            immediateReaction:
              'Raka menghela napas berat. "Kalau aku mengaku di depan pengurus inti, aku siap mundur, asal dana desa tetap bisa kututupi dengan menjual motorku besok pagi."',
            tradeOffNote:
              'Memberi ruang tanggung jawab bermartabat (Sila 2 & 4), namun berisiko jika Raka ingkar atau audit rektorat datang lebih cepat.',
          },
          {
            id: 'c1-cover',
            label:
              'Tutup celah laporan sementara memakai dana darurat pribadimu sambil menunggu Raka mengganti',
            stanceSummary: 'Melindungi sahabat dan mencegah gagalnya proyek desa, namun memalsukan fakta audit.',
            nextNodeId: 'n2-cover',
            silaDelta: { s1: -2, s2: 3, s3: 1, s4: -4, s5: -3 },
            immediateReaction:
              'Raka memelukmu penuh rasa lega, tetapi catatan pembukuan organisasi kini tidak lagi mencerminkan peristiwa sebenarnya.',
            tradeOffNote:
              'Menyelamatkan Raka dan jadwal air bersih desa secara cepat, namun merusak transparansi institusional.',
          },
        ],
      },
      'n2-report': {
        id: 'n2-report',
        stageLabel: 'Tahap 2 · Ruang Pemeriksaan Fakultas',
        speaker: 'Dr. Hendra Wijaya',
        speakerRole: 'Wakil Dekan Kemahasiswaan',
        narrative:
          'Pagi berikutnya, Wakil Dekan mengapresiasi kejujuranmu dan langsung membekukan seluruh anggaran kegiatan bakti sosial untuk investigasi. Sinta panik karena pipa air bersih desa binaan terancam tertunda 3 bulan, sementara komisi disiplin meminta rekomendasi sanksi darimu sebagai saksi pelapor.',
        tensionContext:
          'Apakah kamu mendorong penegakan sanksi maksimal sebagai efek jera, atau meminta mekanisme keadilan restoratif?',
        choices: [
          {
            id: 'c2-strict',
            label:
              'Serahkan sepenuhnya pada aturan disiplin maksimal (skorsing/DO) demi efek jera',
            stanceSummary: 'Kepastian aturan tanpa pengecualian.',
            nextNodeId: 'end-strict-law',
            silaDelta: { s1: 0, s2: -3, s3: 0, s4: 2, s5: 3 },
            immediateReaction:
              'Komisi disiplin menjatuhkan sanksi berat. Berita menyebar cepat di grup mahasiswa dan Raka menarik diri dari kampus.',
            tradeOffNote: 'Aturan berdiri kokoh, namun konteks kemanusiaan diabaikan.',
          },
          {
            id: 'c2-restorative',
            label:
              'Minta mekanisme pembinaan restoratif: Raka dicopot & wajib mencicil lunas, tapi kuliahnya diselamatkan',
            stanceSummary: 'Menegakkan pertanggungjawaban hukum sekaligus melindungi martabat manusia.',
            nextNodeId: 'end-principled-justice',
            silaDelta: { s1: 2, s2: 5, s3: 2, s4: 4, s5: 4 },
            immediateReaction:
              'Wakil Dekan mempertimbangkan usulanmu dengan syarat penggalangan dana darurat alumni dilakukan transparan agar desa tidak menjadi korban.',
            tradeOffNote:
              'Keseimbangan sulit antara akuntabilitas dan kemanusiaan tercapai, meski kamu tetap dicap "mengkhianati teman" oleh lingkaran dekat.',
          },
        ],
      },
      'n2-confront': {
        id: 'n2-confront',
        stageLabel: 'Tahap 2 · Musyawarah Pengurus Inti',
        speaker: 'Sinta Maharani',
        speakerRole: 'Ketua Panitia Bakti Sosial',
        narrative:
          'Di ruang rapat tertutup, Raka mengakui kesalahannya dan menyerahkan surat pengunduran diri serta hasil penjualan motornya sebesar Rp14 juta, masih kurang Rp4,5 juta. Sinta marah besar tetapi warga desa menunggu kepastian besok. Raka meminta catatan ini cukup diselesaikan internal tanpa ditulis di laporan tahunan rektorat.',
        tensionContext:
          'Transparansi penuh di laporan resmi berisiko membuat BEM dibekukan semester ini; menyembunyikannya membuat catatan organisasi tidak jujur.',
        choices: [
          {
            id: 'c2-transparent-audit',
            label:
              'Catat jujur seluruh kronologi dan pemulihan dana dalam berita acara audit resmi',
            stanceSummary: 'Kejujuran institusional dengan solusi patungan sukarela pengurus untuk sisa Rp4,5 juta.',
            nextNodeId: 'end-civic-transparency',
            silaDelta: { s1: 2, s2: 4, s3: 3, s4: 5, s5: 4 },
            immediateReaction:
              'Forum sempat terpecah, namun kejujuran laporan bersama bukti pengembalian membuat inspektorat hanya memberi teguran administratif.',
            tradeOffNote:
              'Persahabatan dengan Raka berubah menjadi jarak profesional yang kaku, tetapi martabat organisasi selamat.',
          },
          {
            id: 'c2-silent-patch',
            label:
              'Terima pengunduran diri Raka secara diam-diam dengan alasan "masalah keluarga" dan tutupi kekurangannya',
            stanceSummary: 'Menjaga nama baik organisasi dan Raka di permukaan.',
            nextNodeId: 'end-fragile-cover',
            silaDelta: { s1: -2, s2: 1, s3: 1, s4: -4, s5: -2 },
            immediateReaction:
              'Rapat menyetujui jalan sunyi itu. Proyek desa berjalan lancar, namun laporan pertanggungjawaban resmi menulis alasan yang tidak sesuai kenyataan.',
            tradeOffNote:
              'Konflik terbuka terhindari, namun preseden memanipulasi laporan publik tercipta.',
          },
        ],
      },
      'n2-cover': {
        id: 'n2-cover',
        stageLabel: 'Tahap 2 · Audit Mendadak',
        speaker: 'Auditor Kemahasiswaan',
        narrative:
          'Dua hari kemudian, auditor memeriksa rekening koran secara langsung dan menemukan transfer keluar ke rekening Raka serta setoran masuk dari rekening pribadimu dengan keterangan palsu "pengembalian uang muka katering". Kamu dituduh bersekongkol menyembunyikan penyalahgunaan dana publik.',
        tensionContext:
          'Niat menyelamatkan teman kini mengancam integritasmu sendiri.',
        choices: [
          {
            id: 'c2-confess-late',
            label:
              'Akui seluruh fakta di depan auditor sekarang meski terlambat dan berisiko dicopot',
            stanceSummary: 'Menghentikan kebohongan sebelum melebar lebih jauh.',
            nextNodeId: 'end-late-awakening',
            silaDelta: { s1: 1, s2: 2, s3: 0, s4: 2, s5: 1 },
            immediateReaction:
              'Auditor mencatat pengakuanmu. Baik kamu maupun Raka dijatuhi sanksi etik kepemimpinan.',
            tradeOffNote: 'Kehormatan dipulihkan sebagian, namun kepercayaan publik sudah telanjur terluka.',
          },
          {
            id: 'c2-double-down',
            label:
              'Pertahankan skenario katering bersama Raka agar seluruh kepanitiaan tidak terkena sanksi',
            stanceSummary: 'Solidaritas semu yang menutupi pelanggaran.',
            nextNodeId: 'end-hollow-loyalty',
            silaDelta: { s1: -4, s2: -2, s3: -3, s4: -6, s5: -5 },
            immediateReaction:
              'Auditor akhirnya menemukan bukti kuitansi fiktif vendor katering. Kepercayaan terhadap BEM runtuh total.',
            tradeOffNote: 'Melindungi teman di awal berujung pada kehancuran integritas kolektif.',
          },
        ],
      },
      'end-strict-law': {
        id: 'end-strict-law',
        stageLabel: 'Akhir Jalur · Kepatuhan Formal Tanpa Ruang Pulih',
        narrative:
          'Audit universitas memuji ketegasanmu sebagai standar anti-korupsi. Namun proyek air bersih desa tertunda berbulan-bulan, dan Raka putus kuliah sambil tetap terjerat utang.',
        tensionContext: 'Keadilan prosedural menang, kemanusiaan terasa hampa.',
        ending: {
          id: 'end-strict-law',
          title: 'Hukum Tanpa Ruang Pemulihan',
          verdictTag: 'Integritas Prosedural Tinggi · Empati Sosial Rendah',
          immediateConsequence:
            'Dana organisasi terselamatkan secara administratif dan nama baik tata kelola kampus terjaga.',
          delayedConsequence:
            'Warga desa kehilangan akses air bersih tepat waktu dan pelaku tidak memperoleh jalur pembinaan yang memanusiakan.',
          protectedValues: ['Akuntabilitas publik', 'Kepastian aturan', 'Anti-impunitas'],
          sacrificedValues: ['Keadilan restoratif', 'Keberlanjutan bantuan sosial desa'],
          unresolvedTension:
            'Apakah keadilan selalu menuntut penghancuran total masa depan pelanggar pertama yang berada dalam kondisi terdesak?',
          philosophicalAnalysis:
            'Keputusanmu mencerminkan etika deontologis ketat yang selaras dengan prinsip anti-korupsi (Sila 5), tetapi berisiko mengabaikan kepekaan Sila 2 ketika sanksi formal menimpa warga yang juga sedang dalam krisis kemanusiaan tanpa solusi pemulihan bagi korban tak langsung (warga desa).',
          pancasilaConnection: [
            {
              sila: 'Sila ke-5 (Keadilan Sosial)',
              explanation: 'Menjaga amanah dana publik agar tidak disalahgunakan siapa pun.',
            },
            {
              sila: 'Sila ke-2 (Kemanusiaan)',
              explanation: 'Menantang apakah keadilan dapat menyertakan pemulihan alih-alih semata penghukuman.',
            },
          ],
          reflectionQuestion:
            'Kapan ketegasan hukum berubah menjadi kekakuan yang lupa menolong korban yang sebenarnya?',
        },
      },
      'end-principled-justice': {
        id: 'end-principled-justice',
        stageLabel: 'Akhir Jalur · Keadilan yang Memulihkan',
        narrative:
          'Kamu menanggung beban emosional berat karena beberapa teman menjauhimu, tetapi warga desa tetap memperoleh instalasi air bersih melalui skema dana darurat transparan, Raka mempertanggungjawabkan perbuatannya dengan mencopot jabatan, dan ia tetap bisa menyelesaikan kuliahnya.',
        tensionContext: 'Keseimbangan antara kebenaran, keadilan, dan belas kasih.',
        ending: {
          id: 'end-principled-justice',
          title: 'Kesetiaan pada Kemanusiaan yang Adil',
          verdictTag: 'Keseimbangan Nilai Dasar & Praksis',
          immediateConsequence:
            'Relasi personal dengan Raka sempat renggang karena kejujuran terasa menyakitkan pada awalnya.',
          delayedConsequence:
            'Budaya transparansi kampus menguat tanpa membinasakan masa depan seseorang yang bersedia bertanggung jawab.',
          protectedValues: [
            'Transparansi dana publik',
            'Martabat kemanusiaan',
            'Keberlanjutan hak warga desa',
          ],
          sacrificedValues: ['Kenyamanan pergaulan sosial jangka pendek'],
          unresolvedTension:
            'Sebagian pihak masih menilai keringanan sanksi berpotensi melemahkan efek jera bagi pengurus berikutnya.',
          philosophicalAnalysis:
            'Dalam perspektif Driyarkara dan filsafat Pancasila, kesetiaan sejati kepada sahabat bukanlah menutupi kesalahannya, melainkan menuntunnya keluar dari pelanggaran secara bermartabat sembari memastikan hak pihak ketiga (warga desa) tetap terlindungi.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-2 & ke-5',
              explanation: 'Menegakkan tanggung jawab atas dana publik tanpa mencabut martabat manusia.',
            },
            {
              sila: 'Sila ke-4 (Hikmat Kebijaksanaan)',
              explanation: 'Menggunakan kebijaksanaan dalam menilai konteks tanpa mengorbankan integritas.',
            },
          ],
          reflectionQuestion:
            'Apakah kamu sanggup menerima kebencian teman dekat jika itu satu-satunya cara menyelamatkannya dari kesalahan lebih besar?',
        },
      },
      'end-civic-transparency': {
        id: 'end-civic-transparency',
        stageLabel: 'Akhir Jalur · Musyawarah Terbuka & Akuntabel',
        narrative:
          'Dengan menempuh musyawarah pengurus lalu mencatatkan temuan beserta pemulihannya dalam laporan audit resmi, organisasi membuktikan bahwa solidaritas sejati justru lahir dari keberanian berkata jujur.',
        tensionContext: 'Kolektivitas yang sehat tanpa menutup-nutupi borok internal.',
        ending: {
          id: 'end-civic-transparency',
          title: 'Musyawarah dalam Kebenaran',
          verdictTag: 'Deliberasi Demokratis & Transparansi',
          immediateConsequence:
            'Pengurus menanggung beban bersama menutupi selisih agar bakti sosial desa tetap berjalan.',
          delayedConsequence:
            'Reputasi organisasi justru meningkat di mata kampus karena keberanian mengaudit diri sendiri secara terbuka.',
          protectedValues: ['Kejujuran laporan', 'Solidaritas gotong royong', 'Hak warga desa'],
          sacrificedValues: ['Citra organisasi yang "tampak sempurna" tanpa cela'],
          unresolvedTension:
            'Penghukuman internal yang terlalu ringan bisa memicu perdebatan mengenai keadilan apabila pelaku berikutnya tidak memiliki jaringan teman yang suportif.',
          philosophicalAnalysis:
            'Langkah ini menghidupkan Sila ke-4 secara autentik: musyawarah tidak dipakai untuk bersekongkol menutupi penyimpangan, melainkan untuk memikul tanggung jawab kolektif secara jujur dan terbuka.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-4 (Permusyawaratan)',
              explanation: 'Forum musyawarah menghasilkan koreksi dan tanggung jawab bersama.',
            },
            {
              sila: 'Sila ke-3 (Persatuan)',
              explanation: 'Solidaritas gotong royong diwujudkan secara etis demi kepentingan warga desa.',
            },
          ],
          reflectionQuestion:
            'Bagaimana memastikan musyawarah internal tidak berubah menjadi pengadilan eksklusif yang melindungi "orang dalam"?',
        },
      },
      'end-fragile-cover': {
        id: 'end-fragile-cover',
        stageLabel: 'Akhir Jalur · Damai yang Rapuh',
        narrative:
          'Di permukaan semua tampak tenang dan harmonis. Namun enam bulan kemudian, desas-desus mengenai "penutupan kasus dana baksos" bocor dan merusak legitimasi seluruh angkatan pengurus.',
        tensionContext: 'Ketenangan semu di atas ketidakjujuran.',
        ending: {
          id: 'end-fragile-cover',
          title: 'Harmoni Semu di Atas Fakta yang Disembunyikan',
          verdictTag: 'Konformitas Berisiko Tinggi',
          immediateConsequence: 'Konflik terbuka dan sanksi kampus berhasil dihindari saat itu juga.',
          delayedConsequence:
            'Preseden bahwa masalah anggaran boleh "diselesaikan diam-diam" tertanam dalam kultur organisasi.',
          protectedValues: ['Reputasi permukaan', 'Ketenangan internal sesaat'],
          sacrificedValues: ['Transparansi publik', 'Kepercayaan jangka panjang'],
          unresolvedTension:
            'Kapan menjaga aib pribadi berakhir dan kapan kewajiban akuntabilitas publik dimulai?',
          philosophicalAnalysis:
            'Pancasila menolak penyamaan antara "persatuan" (Sila 3) dan "pembungkaman fakta". Persatuan tanpa kejujuran hanyalah ketertiban rapuh yang mudah runtuh.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-1 & ke-5',
              explanation: 'Integritas batin dan amanah publik terkompromikan demi citra.',
            },
          ],
          reflectionQuestion:
            'Berapa banyak korupsi besar di institusi publik bermula dari kompromi kecil "asal diselesaikan diam-diam"?',
        },
      },
      'end-late-awakening': {
        id: 'end-late-awakening',
        stageLabel: 'Akhir Jalur · Kesadaran yang Terlambat',
        narrative:
          'Kamu akhirnya berkata jujur saat tembok kebohongan sudah retak di hadapan auditor. Kejujuran terlambat menyelamatkan nuranimu, namun tetap meninggalkan noda administratif yang berat.',
        tensionContext: 'Pelajaran tentang biaya menunda keberanian moral.',
        ending: {
          id: 'end-late-awakening',
          title: 'Kejujuran Setelah Terpojok',
          verdictTag: 'Pemulihan Etika Terlambat',
          immediateConsequence: 'Sanksi administratif tetap dijatuhkan kepada dirimu dan Raka.',
          delayedConsequence: 'Kamu belajar bahwa menolong teman dengan memanipulasi bukti justru memperberat kejatuhan bersama.',
          protectedValues: ['Penghentian kebohongan lebih lanjut'],
          sacrificedValues: ['Kredibilitas kepemimpinan awal'],
          unresolvedTension:
            'Apakah kejujuran yang muncul hanya karena terdesak memiliki nilai moral yang sama dengan kejujuran sejak awal?',
          philosophicalAnalysis:
            'Keberanian moral dalam Pancasila menuntut keteguhan sebelum krisis memaksa pengakuan.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-2 & ke-4',
              explanation: 'Mengakui kesalahan lebih baik daripada mempertahankannya, meski ada konsekuensi yang tak bisa dihapus.',
            },
          ],
          reflectionQuestion:
            'Mengapa manusia sering lebih berani jujur setelah terdesak daripada saat masih memegang kendali penuh?',
        },
      },
      'end-hollow-loyalty': {
        id: 'end-hollow-loyalty',
        stageLabel: 'Akhir Jalur · Solidaritas Tanpa Integritas',
        narrative:
          'Kuitansi fiktif terungkap. Alih-alih menyelamatkan sahabatmu, keputusannya menyeret seluruh kepanitiaan ke dalam krisis kepercayaan yang menghancurkan program desa binaan selama dua tahun.',
        tensionContext: 'Ketika kesetiaan pribadi menghancurkan amanah kolektif.',
        ending: {
          id: 'end-hollow-loyalty',
          title: 'Loyalitas Kosong yang Menghancurkan Amanah',
          verdictTag: 'Pengkhianatan Nilai Dasar',
          immediateConsequence: 'Tidak ada konflik dengan Raka selama 48 jam pertama.',
          delayedConsequence:
            'Kepengurusan dibubarkan, program desa dihentikan, dan semua pihak kehilangan kepercayaan.',
          protectedValues: ['Solidaritas kelompok sempit sesaat'],
          sacrificedValues: ['Kejujuran', 'Amanah publik', 'Kemanfaatan warga desa'],
          unresolvedTension: 'Mengapa ikatan pertemanan kerap membutakan akal sehat terhadap hak orang lain?',
          philosophicalAnalysis:
            'Sila ke-3 tidak pernah mengajarkan solidaritas kelompok yang melawan keadilan (Sila 5). Kesetiaan tanpa kebenaran adalah nepotisme dalam wujud paling halus.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-5',
              explanation: 'Keadilan sosial mustahil ditegakkan jika fakta keuangan dimanipulasi.',
            },
          ],
          reflectionQuestion:
            'Bagaimana cara melatih diri menolak permintaan sahabat saat permintaan itu melanggar nurani?',
        },
      },
    },
  },
  {
    id: 'case-002-tyranny',
    code: 'KASUS 002',
    domain: 'Kampus',
    title: 'Tirani Mayoritas di Ruang Demokrasi',
    englishTitle: 'The Tyranny of the Majority',
    tagline:
      '78% suara forum memilih melarang pentas budaya kelompok minoritas. Apakah suara terbanyak otomatis benar?',
    context:
      'Sebagai Ketua Kongres Mahasiswa, kamu memimpin rapat penentuan acara Pekan Budaya Kampus. Kelompok mayoritas mengajukan mosi pembatalan pentas tarian adat dan pameran tradisi kelompok minoritas dari wilayah timur dengan alasan "mengganggu ketertiban dan tidak sesuai selera mayoritas". Pemungutan suara sah secara kuorum menunjukkan 78% setuju membatalkan.',
    stakeholders: [
      {
        name: 'Forum Mayoritas',
        role: 'Perwakilan Himpunan Terbesar',
        motive: 'Mengklaim legitimasi suara terbanyak sebagai wujud kedaulatan demokrasi.',
      },
      {
        name: 'Komunitas Mahasiswa Timur',
        role: 'Kelompok Minoritas Kampus',
        motive:
          'Menuntut hak setara mengekspresikan warisan budaya yang telah disetujui panitia sejak tiga bulan lalu.',
      },
    ],
    relatedSilas: ['s2', 's3', 's4'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Demokrasi Deliberatif vs Mayoritarianisme.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Ketukan Palu Sidang',
        speaker: 'Pimpinan Fraksi Mayoritas',
        speakerRole: 'Anggota Kongres',
        narrative:
          '"Hasil voting sudah jelas 78% berbanding 22%. Dalam demokrasi, suara terbanyak adalah hukum tertinggi! Kalau Ketua menolak mengesahkan hasil voting, Ketua bertindak otoriter." Sementara perwakilan komunitas minoritas menatapmu: "Kami hanya meminta hak tampil damai 20 menit. Jika suara mayoritas bisa menghapus hak kami, di mana Pancasila?"',
        tensionContext:
          'Apakah keabsahan prosedur voting lebih tinggi daripada perlindungan hak dasar minoritas?',
        choices: [
          {
            id: 'c1-rubberstamp',
            label: 'Sahkan hasil voting 78% karena prosedur kuorum dan tata tertib terpenuhi',
            stanceSummary: 'Demokrasi prosedural murni (*majoritarianism*).',
            nextNodeId: 'n2-aftermath-ban',
            silaDelta: { s1: 0, s2: -5, s3: -6, s4: -3, s5: -4 },
            immediateReaction:
              'Fraksi mayoritas bertepuk tangan. Komunitas minoritas keluar ruangan dalam diam.',
            tradeOffNote:
              'Prosedur formal diikuti tanpa gesekan dengan mayoritas, tetapi hak ekspresi budaya minoritas terhapus.',
          },
          {
            id: 'c1-veto-suspend',
            label:
              'Tangguhkan pengesahan dan nyatakan pemungutan suara cacat konstitusi karena melanggar hak dasar setara',
            stanceSummary: 'Menempatkan hak konstitusional & Sila 2–3 di atas aritmetika suara.',
            nextNodeId: 'n2-deliberation',
            silaDelta: { s1: 1, s2: 5, s3: 5, s4: 5, s5: 3 },
            immediateReaction:
              'Ruangan bergemuruh protes. Kamu dituding menentang suara rakyat kampus.',
            tradeOffNote:
              'Kamu mempertaruhkan kursi kepemimpinan demi membuktikan bahwa demokrasi Pancasila bukan tirani angka.',
          },
        ],
      },
      'n2-aftermath-ban': {
        id: 'n2-aftermath-ban',
        stageLabel: 'Tahap 2 · Gelombang Boikot & Luka Sosial',
        narrative:
          'Keesokan harinya, komunitas minoritas memboikot seluruh Pekan Budaya dan media lokal mulai memberitakan "kampus tidak ramah keberagaman". Rektorat memanggilmu menanyakan dasar pembatalan.',
        choices: [
          {
            id: 'c2-reopen',
            label: 'Akui kekeliruan prosedural dan panggil ulang forum untuk memulihkan hak tampil',
            stanceSummary: 'Koreksi diri menghadapi tekanan publik.',
            nextNodeId: 'end-restored-pluralism',
            silaDelta: { s1: 1, s2: 3, s3: 4, s4: 3, s5: 2 },
            immediateReaction: 'Forum kembali panas, namun pentas budaya dipulihkan dengan pengamanan bersama.',
            tradeOffNote: 'Kehormatan kampus terselamatkan sebagian, meski luka kepercayaan masih terasa.',
          },
          {
            id: 'c2-defend',
            label: 'Pertahankan keputusan voting demi menjaga wibawa keputusan kongres',
            stanceSummary: 'Menjadikan prosedur sebagai tameng diskriminasi.',
            nextNodeId: 'end-tyranny-win',
            silaDelta: { s1: -2, s2: -5, s3: -6, s4: -4, s5: -4 },
            immediateReaction:
              'Pekan Budaya tetap berlangsung, tetapi sepi dan kehilangan makna kebinekaan.',
            tradeOffNote: 'Kemenangan mayoritas memicu perpecahan jangka panjang.',
          },
        ],
      },
      'n2-deliberation': {
        id: 'n2-deliberation',
        stageLabel: 'Tahap 2 · Ruang Dialog Hikmat Kebijaksanaan',
        narrative:
          'Kamu membuka sesi dengar pendapat terbuka selama 90 menit. Ternyata sebagian anggota mayoritas termakan kabar bohong bahwa pertunjukan minoritas mengandung atribut terlarang, padahal hanya tarian adat syukur panen.',
        choices: [
          {
            id: 'c2-joint-committee',
            label:
              'Bentuk panitia pendamping lintas himpunan untuk mengawal pentas budaya bersama',
            stanceSummary: 'Mengubah ketakutan menjadi perjumpaan nyata (*Bhinneka Tunggal Ika*).',
            nextNodeId: 'end-hikmat-consensus',
            silaDelta: { s1: 2, s2: 6, s3: 6, s4: 6, s5: 4 },
            immediateReaction:
              'Setelah verifikasi langsung di depan forum, separuh penolak berbalik mendukung dan ikut menjaga panggung acara.',
            tradeOffNote: 'Membutuhkan energi negosiasi berat, namun memulihkan persatuan secara sejati.',
          },
        ],
      },
      'end-restored-pluralism': {
        id: 'end-restored-pluralism',
        stageLabel: 'Akhir Jalur · Pemulihan Hak yang Terlambat',
        narrative:
          'Pentas tetap terlaksana berkat koreksi akhir, tetapi komunitas minoritas masih mengingat bahwa suara mereka baru didengar setelah krisis reputasi mencuat.',
        tensionContext: 'Koreksi tetap berharga, meski pencegahan sejak awal jauh lebih bermartabat.',
        ending: {
          id: 'end-restored-pluralism',
          title: 'Koreksi Setelah Luka Terjadi',
          verdictTag: 'Pemulihan Parsial',
          immediateConsequence: 'Hak tampil dipulihkan melalui keputusan darurat.',
          delayedConsequence: 'Aturan tata tertib kongres direvisi agar hak dasar tak bisa divoting ulang.',
          protectedValues: ['Koreksi konstitusional', 'Ruang ekspresi budaya'],
          sacrificedValues: ['Rasa aman awal kelompok minoritas'],
          unresolvedTension:
            'Mengapa hak minoritas sering baru dilindungi setelah memicu tekanan publik?',
          philosophicalAnalysis:
            'Sila ke-4 menempatkan hikmat kebijaksanaan untuk mencegah luka sosial sebelum terjadi, bukan sekadar menambal setelah konflik pecah.',
          pancasilaConnection: [
            { sila: 'Sila ke-3 & ke-4', explanation: 'Persatuan harus dipagari tata tertib yang melindungi hak warga setara.' },
          ],
          reflectionQuestion: 'Aturan apa yang tidak boleh ditentukan oleh pemungutan suara mayoritas?',
        },
      },
      'end-tyranny-win': {
        id: 'end-tyranny-win',
        stageLabel: 'Akhir Jalur · Legitimasi Angka Mengalahkan Keadilan',
        narrative:
          'Secara kertas semua tampak "demokratis", namun kampus terbelah. Sebagian mahasiswa minoritas merasa menjadi warga kelas dua di negeri sendiri.',
        tensionContext: 'Tirani mayoritas dalam selubung prosedur demokrasi.',
        ending: {
          id: 'end-tyranny-win',
          title: 'Demokrasi Tanpa Keadilan (Tirani Mayoritas)',
          verdictTag: 'Cacat Substantif Sila 3 & 4',
          immediateConsequence: 'Kepengurusan tampak patuh pada suara mayoritas.',
          delayedConsequence: 'Polarisasi antar-komunitas kampus mengeras dan merusak kohesi sosial.',
          protectedValues: ['Kepatuhan mekanis pada suara terbanyak'],
          sacrificedValues: ['Kesetaraan warga', 'Persatuan Indonesia', 'Martabat minoritas'],
          unresolvedTension: 'Apakah demokrasi berarti 51% berhak mencabut hak asasi 49% lainnya?',
          philosophicalAnalysis:
            'Pasal 28E dan 28I UUD 1945 serta Sila ke-4 menolak mayoritarianisme buta. Demokrasi Pancasila menuntut penghormatan hak warga setara yang tak dapat dihapus oleh jumlah suara.',
          pancasilaConnection: [
            { sila: 'Sila ke-4', explanation: 'Demokrasi tanpa hikmat kebijaksanaan berubah menjadi penindasan jumlah.' },
          ],
          reflectionQuestion: 'Di lingkunganmu, keputusan apa yang terlihat "demokratis" padahal menindas yang lemah?',
        },
      },
      'end-hikmat-consensus': {
        id: 'end-hikmat-consensus',
        stageLabel: 'Akhir Jalur · Demokrasi Hikmat Kebijaksanaan',
        narrative:
          'Keputusanmu menahan voting dan membuka verifikasi fakta membongkar prasangka. Pekan Budaya menjadi ruang perjumpaan terhangat sepanjang sejarah kampus.',
        tensionContext: 'Ketika pemimpin berani mengedukasi forum alih-alih tunduk pada amarah massa.',
        ending: {
          id: 'end-hikmat-consensus',
          title: 'Hikmat Kebijaksanaan Mengalahkan Prasangka',
          verdictTag: 'Teladan Demokrasi Konstitusional',
          immediateConsequence: 'Kamu sempat menghadapi mosi tidak percaya sebelum dialog membuka fakta.',
          delayedConsequence: 'Konstitusi kampus menambahkan klausul perlindungan mutlak hak ekspresi budaya.',
          protectedValues: ['Martabat minoritas', 'Persatuan sejati', 'Kebenaran faktual'],
          sacrificedValues: ['Popularitas instan di depan kerumunan yang terprovokasi'],
          unresolvedTension: 'Keberanian ini menuntut kesiapan pemimpin kehilangan dukungan jangka pendek.',
          philosophicalAnalysis:
            'Sila ke-4 Pancasila bukan sekadar mekanisme hitung suara, melainkan ruang deliberasi rasional (*hikmat kebijaksanaan*) yang menerangi prasangka dengan fakta dan keadilan.',
          pancasilaConnection: [
            { sila: 'Sila ke-3 & ke-4', explanation: 'Persatuan lahir dari penghormatan tulus terhadap kebinekaan.' },
          ],
          reflectionQuestion: 'Apakah kamu berani berdiri sendirian menahan suara mayoritas jika mereka berdiri di atas kabar bohong?',
        },
      },
    },
  },
  {
    id: 'case-003-development',
    code: 'KASUS 003',
    domain: 'Lingkungan & Adat',
    title: 'Harga Sebuah Pembangunan',
    englishTitle: 'The Cost of Development',
    tagline:
      'Proyek energi bersih menjanjikan listrik 120 ribu rumah, tetapi menenggelamkan tanah ulayat yang belum berunding tulus.',
    context:
      'Sebagai koordinator tim konsultasi sosial proyek Bendungan & PLTA Daerah, kamu mengetahui bahwa dokumen "persetujuan warga" hanya ditandatangani tiga kepala dusun dalam rapat tertutup, sementara 140 keluarga petani adat belum memahami skema relokasi dan kehilangan mata pencaharian mereka.',
    stakeholders: [
      {
        name: 'Konsorsium Proyek & Pemda',
        role: 'Pemrakarsa Pembangunan',
        motive: 'Mengejar target serapan energi terbarukan dan investasi sebelum akhir tahun.',
      },
      {
        name: 'Tetua & Petani Adat Lembah Hijau',
        role: 'Warga Terdampak Langsung',
        motive: 'Menjaga sumber air, makam leluhur, dan kelangsungan hidup anak cucu mereka.',
      },
    ],
    relatedSilas: ['s2', 's4', 's5'],
    difficulty: 'Ekstrem',
    estimatedMinutes: 6,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Keadilan Ekologis & Pembangunan Berkelanjutan.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Laporan Kelayakan Sosial',
        narrative:
          'Pimpinan proyek memintamu meloloskan dokumen persetujuan sosial besok pagi agar pencairan dana bank tidak tertunda: "Kalau ditunda enam bulan, 120 ribu warga kota tetap krisis listrik dan proyek ini batal. Anggap saja pengorbanan kecil demi kepentingan nasional yang lebih besar."',
        tensionContext:
          'Bolehkah kelompok minoritas lokal dikorbankan demi manfaat ekonomi mayoritas luas tanpa persetujuan yang adil?',
        choices: [
          {
            id: 'c1-approve-fast',
            label: 'Tandatangani kelayakan agar listrik dan ribuan lapangan kerja segera terwujud',
            stanceSummary: 'Utilitarianisme murni: manfaat terbesar bagi jumlah terbanyak.',
            nextNodeId: 'n2-eviction',
            silaDelta: { s1: 0, s2: -5, s3: -2, s4: -4, s5: -4 },
            immediateReaction: 'Proyek melaju cepat, tetapi warga Lembah Hijau baru tahu tanah mereka dilepas saat alat berat tiba.',
            tradeOffNote: 'Efisiensi pembangunan menang di atas manipulasi persetujuan warga.',
          },
          {
            id: 'c1-halt-fpic',
            label:
              'Tolak meloloskan dokumen dan wajibkan negosiasi ulang terbuka (*FPIC*) langsung bersama 140 keluarga',
            stanceSummary: 'Menolak pembangunan yang melanggar martabat dan hak warga terdampak.',
            nextNodeId: 'n2-renegotiate',
            silaDelta: { s1: 1, s2: 5, s3: 3, s4: 5, s5: 5 },
            immediateReaction:
              'Pimpinan proyek murka dan mengancam memecatmu, namun warga akhirnya duduk sejajar memahami peta dan opsi relokasi.',
            tradeOffNote: 'Jadwal proyek melambat dan karier pribadimu terancam.',
          },
        ],
      },
      'n2-eviction': {
        id: 'n2-eviction',
        stageLabel: 'Tahap 2 · Konflik Agraria di Lapangan',
        narrative:
          'Warga memblokade akses jalan. Mereka tidak anti-pembangunan, mereka hanya marah karena tidak pernah diajak berunding dan ganti rugi tidak cukup membeli lahan produktif baru.',
        choices: [
          {
            id: 'c2-compensate-late',
            label: 'Dorong pembentukan tim mediasi independen untuk merevisi skema ganti untung',
            stanceSummary: 'Memperbaiki ketidakadilan meski konflik sudah meletus.',
            nextNodeId: 'end-mediated-late',
            silaDelta: { s1: 0, s2: 2, s3: 2, s4: 2, s5: 3 },
            immediateReaction: 'Konflik mereda perlahan setelah lahan pengganti yang layak disepakati.',
            tradeOffNote: 'Biaya sosial dan trauma bentrokan sempat terjadi.',
          },
        ],
      },
      'n2-renegotiate': {
        id: 'n2-renegotiate',
        stageLabel: 'Tahap 2 · Meja Perundingan Setara',
        narrative:
          'Melalui musyawarah terbuka selama 4 minggu, warga mengajukan tiga syarat: desain ulang tinggi bendungan agar tidak menenggelamkan situs makam leluhur, lahan pengganti subur dengan sertifikat jelas, serta jatah listrik gratis dan beasiswa bagi anak petani terdampak.',
        choices: [
          {
            id: 'c2-co-design',
            label: 'Rekomendasikan penyesuaian teknik dan kontrak sosial bermartabat tersebut ke konsorsium',
            stanceSummary: 'Menjadikan warga sebagai subjek pembangunan, bukan korban.',
            nextNodeId: 'end-just-development',
            silaDelta: { s1: 2, s2: 6, s3: 5, s4: 6, s5: 6 },
            immediateReaction:
              'Meski biaya awal naik 7%, konsorsium menyetujui karena mencegah sengketa lahan berkepanjangan yang jauh lebih mahal.',
            tradeOffNote: 'Pembangunan melambat sejenak, tetapi berjalan damai tanpa penggusuran paksa.',
          },
        ],
      },
      'end-mediated-late': {
        id: 'end-mediated-late',
        stageLabel: 'Akhir Jalur · Pemulihan Pascabenturan',
        narrative:
          'Pembangunan berlanjut setelah mediasi, tetapi jejak ketidakpercayaan membekas karena awal proses mengabaikan suara warga.',
        tensionContext: 'Pembangunan berkeadilan tidak seharusnya dimulai dari kecurangan prosedur.',
        ending: {
          id: 'end-mediated-late',
          title: 'Kompromi Setelah Benturan',
          verdictTag: 'Koreksi Sosial Parsial',
          immediateConsequence: 'Proyek sempat terhenti 4 bulan karena blokade.',
          delayedConsequence: 'Warga akhirnya menerima kompensasi yang lebih layak setelah mediasi.',
          protectedValues: ['Perbaikan skema ganti untung'],
          sacrificedValues: ['Kepercayaan awal', 'Ketenangan sosial warga'],
          unresolvedTension: 'Mengapa pengambil kebijakan sering baru mendengar rakyat setelah terjadi protes?',
          philosophicalAnalysis:
            'Sila ke-5 dan Pasal 33 UUD 1945 menuntut kemakmuran rakyat, tetapi kemakmuran itu cacat apabila dicapai dengan meniadakan musyawarah (Sila 4) terhadap warga yang menanggung beban langsung.',
          pancasilaConnection: [
            { sila: 'Sila ke-4 & ke-5', explanation: 'Musyawarah sejati harus mendahului alat berat.' },
          ],
          reflectionQuestion: 'Apakah pembangunan layak disebut sukses jika meninggalkan warga lokal dalam kemiskinan baru?',
        },
      },
      'end-just-development': {
        id: 'end-just-development',
        stageLabel: 'Akhir Jalur · Pembangunan yang Memanusiakan',
        narrative:
          'Bendungan selesai dibangun dengan dukungan warga setempat yang kini juga menikmati akses listrik, lahan subur baru, dan terjaganya warisan budaya mereka.',
        tensionContext: 'Bukti bahwa pertumbuhan ekonomi dan keadilan sosial tidak harus bermusuhan.',
        ending: {
          id: 'end-just-development',
          title: 'Pembangunan yang Memuliakan Manusia',
          verdictTag: 'Harmoni Sila 2, 4, dan 5',
          immediateConsequence: 'Kamu sempat terancam sanksi perusahaan karena menunda tanda tangan awal.',
          delayedConsequence: 'Proyek selesai tanpa konflik agraria dan menjadi percontohan nasional.',
          protectedValues: ['Martabat petani adat', 'Energi bersih', 'Keadilan ekologis'],
          sacrificedValues: ['Target waktu sempit jangka pendek'],
          unresolvedTension: 'Banyak pengambil keputusan lain tidak sabar menempuh proses konsultasi jujur ini.',
          philosophicalAnalysis:
            'Inilah esensi Keadilan Sosial (Sila 5) yang dipandu Sila ke-2 dan ke-4: rakyat kecil bukan biaya sampingan (*collateral damage*) kemajuan, melainkan pemilik sah republik.',
          pancasilaConnection: [
            { sila: 'Sila ke-2, 4, 5', explanation: 'Menempatkan warga terdampak sebagai mitra setara dalam pembangunan.' },
          ],
          reflectionQuestion: 'Bagaimana mengukur biaya sebuah kemajuan dengan mata rakyat paling kecil?',
        },
      },
    },
  },
  {
    id: 'case-004-expression',
    code: 'KASUS 004',
    domain: 'Ruang Digital',
    title: 'Kebebasan Menyinggung & Batas Adab',
    englishTitle: 'The Freedom to Offend',
    tagline:
      'Satir mahasiswa membongkar dugaan korupsi dana fasilitas publik, tetapi menyentuh sensitivitas simbol keagamaan.',
    context:
      'Seorang mahasiswa seni mengunggah komik satir di media sosial yang menyindir oknum pengelola kampus yang memperkaya diri, tetapi menggunakan metafora simbol keagamaan yang membuat sejumlah organisasi kemahasiswaan tersinggung berat dan menuntutnya dikeluarkan (*drop out*). Kamu anggota Dewan Pertimbangan Etik.',
    stakeholders: [
      {
        name: 'Arya (Kreator Satir)',
        role: 'Mahasiswa Seni Rupa',
        motive: 'Mengkritik ketidakadilan anggaran memakai gaya seni provokatif tanpa bermaksud menghasut kebencian.',
      },
      {
        name: 'Aliansi Mahasiswa Tersinggung',
        role: 'Pelapor Etik',
        motive: 'Menilai karya itu merendahkan kesucian keyakinan beragama dan melukai perasaan publik.',
      },
    ],
    relatedSilas: ['s1', 's2', 's4'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Kebebasan Berekspresi vs Rasa Keberagamaan.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Tekanan di Ruang Etik',
        narrative:
          'Di luar gedung rapat, ratusan massa menuntut pemecatan langsung Arya. Sementara di meja rapat, koalisi pers mahasiswa mengingatkan bahwa jika Arya di-DO karena satir, tidak akan ada lagi yang berani mengkritik penyimpangan anggaran di kampus. Di sisi lain, beberapa gambar dalam komik memang ceroboh melampaui kritik pejabat menjadi ejekan terhadap simbol umat.',
        tensionContext:
          'Bagaimana memisahkan hak mengkritik kekuasaan dari tanggung jawab tidak menghina keyakinan warga?',
        choices: [
          {
            id: 'c1-expel',
            label: 'Rekomendasikan pemecatan Arya demi meredam kemarahan massa dan menjaga ketertiban',
            stanceSummary: 'Menyerahkan kebebasan akademik kepada tekanan publik.',
            nextNodeId: 'n2-chill',
            silaDelta: { s1: 1, s2: -3, s3: -2, s4: -5, s5: -3 },
            immediateReaction: 'Massa bubar puas, tetapi pers mahasiswa langsung bungkam dan investigasi dugaan korupsi terhenti.',
            tradeOffNote: 'Stabilitas sesaat terbeli dengan hilangnya keberanian bersuara.',
          },
          {
            id: 'c1-dialogue-distinction',
            label:
              'Tolak pemecatan: lindungi hak kritik korupsinya, namun wajibkan forum mediasi klarifikasi atas kecerobohan simbol agama',
            stanceSummary: 'Membedakan kritik sah dari sensitivitas adab komunikasi publik.',
            nextNodeId: 'n2-forum',
            silaDelta: { s1: 3, s2: 4, s3: 4, s4: 5, s5: 3 },
            immediateReaction:
              'Kedua kubu awalnya tidak puas: kubu Arya menolak meminta maaf, kubu pelapor tetap menuntut sanksi keras.',
            tradeOffNote: 'Jalan tengah yang menuntut kedewasaan kedua pihak sering tidak disukai kelompok ekstrem.',
          },
        ],
      },
      'n2-chill': {
        id: 'n2-chill',
        stageLabel: 'Tahap 2 · Dampak Tak Terduga',
        narrative:
          'Dua bulan setelah Arya dikeluarkan, audit membuktikan dugaan penyimpangan anggaran yang disindir komik Arya ternyata benar, namun tidak ada lagi mahasiswa berani bersuara.',
        choices: [
          {
            id: 'c2-accept-chill',
            label: 'Catat sebagai pelajaran pahit tentang dampak ketakutan akademik',
            stanceSummary: 'Mengakui konsekuensi pembungkaman.',
            nextNodeId: 'end-silenced-campus',
            silaDelta: { s1: 0, s2: -2, s3: -1, s4: -3, s5: -2 },
            immediateReaction: 'Budaya kritik menyusut drastis.',
            tradeOffNote: 'Kampus tenang di permukaan, rapuh di dalam.',
          },
        ],
      },
      'n2-forum': {
        id: 'n2-forum',
        stageLabel: 'Tahap 2 · Forum Klarifikasi Publik',
        narrative:
          'Dalam dialog terbuka yang dimoderasi secara adil, Arya menyatakan terbuka bahwa kritiknya ditujukan pada perilaku koruptif pejabat dan meminta maaf atas pilihan simbol yang menyakiti umat beragama. Pelapor akhirnya sepakat mengawal substansi kritik anggarannya bersama.',
        choices: [
          {
            id: 'c2-seal-accord',
            label: 'Terbitkan putusan etik yang menjamin perlindungan kritik publik sekaligus pedoman adab berdiskusi',
            stanceSummary: 'Menghormati Pasal 28E dan Pasal 28J secara proporsional.',
            nextNodeId: 'end-mature-expression',
            silaDelta: { s1: 3, s2: 5, s3: 5, s4: 6, s5: 4 },
            immediateReaction: 'Dewan Etik mengeluarkan putusan berimbang yang dihormati kalangan luas.',
            tradeOffNote: 'Dibutuhkan keberanian membedakan substansi kritik dari kemarahan emosional.',
          },
        ],
      },
      'end-silenced-campus': {
        id: 'end-silenced-campus',
        stageLabel: 'Akhir Jalur · Ketertiban yang Membungkam Kebenaran',
        narrative:
          'Menghukum pengkritik atas tekanan massa bukan hanya merusak kebebasan berpendapat, tetapi juga melindungi ketidakadilan yang sedang disorotinya.',
        tensionContext: 'Ketika kepekaan simbol digunakan kekuasaan untuk menutupi borok.',
        ending: {
          id: 'end-silenced-campus',
          title: 'Ketertiban yang Membisukan Nurani',
          verdictTag: 'Erosi Kebebasan Konstitusional',
          immediateConsequence: 'Konflik di gerbang kampus reda seketika.',
          delayedConsequence: 'Penyimpangan dana tak terkawal dan iklim intelektual membeku.',
          protectedValues: ['Ketenangan jangka pendek'],
          sacrificedValues: ['Pasal 28E UUD 1945', 'Keberanian kontrol publik'],
          unresolvedTension: 'Siapa yang diuntungkan ketika pengkritik korupsi dihukum lebih keras daripada koruptornya?',
          philosophicalAnalysis:
            'Pancasila melindungi kebebasan berpikir dan mengawasi amanah publik. Mengorbankan kebebasan akademik demi meredam amarah massa menghancurkan esensi Sila ke-4.',
          pancasilaConnection: [
            { sila: 'Sila ke-4 & Pasal 28E', explanation: 'Kritik terhadap penyimpangan kekuasaan adalah oksigen demokrasi.' },
          ],
          reflectionQuestion: 'Bagaimana cara menyikapi karya yang menyinggung perasaan kita tanpa mematikan kritik keadilannya?',
        },
      },
      'end-mature-expression': {
        id: 'end-mature-expression',
        stageLabel: 'Akhir Jalur · Kebebasan yang Beradab',
        narrative:
          'Kritik terhadap penyimpangan anggaran tetap berlanjut hingga ditindaklanjuti, sementara dialog tulus meredakan luka batin umat beragama.',
        tensionContext: 'Keseimbangan antara kemerdekaan berpendapat dan adab kemanusiaan.',
        ending: {
          id: 'end-mature-expression',
          title: 'Kebebasan dalam Bingkai Keadaban',
          verdictTag: 'Keseimbangan Pasal 28E & 28J',
          immediateConsequence: 'Hak berkarya kritis dilindungi tanpa pemecatan.',
          delayedConsequence: 'Terbentuknya kultur debat publik yang tajam terhadap kekuasaan namun santun terhadap sesama warga.',
          protectedValues: ['Kebebasan kritik', 'Saling hormat keyakinan', 'Pengawasan anggaran'],
          sacrificedValues: ['Kepuasan hukuman balas dendam dari kedua kubu'],
          unresolvedTension: 'Batas antara satir yang tajam dan penghinaan tidak pernah memiliki garis matematis kaku.',
          philosophicalAnalysis:
            'Pasal 28E dan Pasal 28J UUD 1945 bekerja berpasangan: kebebasan berpendapat adalah hak konstitusional yang harus dijaga, sementara dialog bermartabat menjadi pengingat atas Sila 1 dan Sila 2.',
          pancasilaConnection: [
            { sila: 'Sila ke-1, 2, 4', explanation: 'Mempertemukan keberanian mengkritik dengan adab menghormati sesama.' },
          ],
          reflectionQuestion: 'Apakah kita masih sanggup membedakan "mengkritik gagasan" dari "menyerang martabat manusia"?',
        },
      },
    },
  },
  {
    id: 'case-005-compassion',
    code: 'KASUS 005',
    domain: 'Hukum & Kemanusiaan',
    title: 'Keadilan atau Belas Kasihan?',
    englishTitle: 'Justice or Compassion?',
    tagline:
      'Petugas kebersihan mengambil susu bantuan bencana untuk cucunya yang malnutrisi. Aturan mewajibkan laporan pidana.',
    context:
      'Ibu Ratna (56), pekerja kebersihan alih daya di posko logistik pemulihan bencana, tertangkap kamera mengambil 2 kaleng susu balita senilai Rp240.000. Ia mengakui bahwa cucu yatim piatunya sakit gizi buruk dan upahnya dua bulan tertunggak oleh vendor.',
    stakeholders: [
      {
        name: 'Ibu Ratna',
        role: 'Pekerja Kebersihan Alih Daya',
        motive: 'Menyelamatkan nyawa cucunya di tengah keterlambatan upah dan tekanan kemiskinan.',
      },
      {
        name: 'Kepala Gudang Logistik',
        role: 'Penanggung Jawab SOP Aset',
        motive: 'Khawatir dituduh membiarkan pencurian barang bantuan apabila tidak memproses sesuai SOP.',
      },
    ],
    relatedSilas: ['s2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Keadilan Restoratif & Ketimpangan Struktural.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Ruang Penanganan Pelanggaran',
        narrative:
          'Kepala gudang sudah menyiapkan surat laporan ke kepolisian. Ibu Ratna menangis gemetar, "Saya siap berhenti kerja, Pak, asal jangan dipenjara... siapa yang merawat cucu saya?" Sementara itu, kamu memeriksa berkas dan menemukan bahwa vendor tempat Ibu Ratna bernaung menunggak gaji pekerja kebersihan sudah 7 minggu tanpa sanksi apa pun.',
        tensionContext:
          'Hukum positif melarang mengambil barang tanpa hak; namun membiarkan pencurian kecil dipidanakan sementara penunggak upah dibiarkan jelas melukai rasa keadilan.',
        choices: [
          {
            id: 'c1-police',
            label: 'Proses sesuai SOP ke kepolisian agar gudang logistik tetap disiplin',
            stanceSummary: 'Ketaatan huruf aturan di atas konteks struktural.',
            nextNodeId: 'end-cold-statute',
            silaDelta: { s1: -1, s2: -6, s3: -2, s4: -1, s5: -4 },
            immediateReaction: 'Ibu Ratna dibawa polisi untuk pemeriksaan hukum. Publik nantinya menyorot ketimpangan kasus ini.',
            tradeOffNote: 'Aturan tertulis terpenuhi, tetapi keadilan kemanusiaan gagal total.',
          },
          {
            id: 'c1-restorative-system',
            label:
              'Tolak pidana: terapkan penyelesaian restoratif, ganti kerugian bersama, DAN laporkan vendor penunggak upah serta salurkan bantuan sosial resmi untuk cucunya',
            stanceSummary: 'Menyentuh akar ketidakadilan struktural sambil menjaga akuntabilitas barang.',
            nextNodeId: 'end-humane-justice',
            silaDelta: { s1: 2, s2: 6, s3: 3, s4: 4, s5: 6 },
            immediateReaction:
              'Gudang tetap mencatat berita acara pemulihan aset agar tidak jadi preseden pencurian, sementara kasus tunggakan upah vendor ditindak dinas tenaga kerja.',
            tradeOffNote: 'Menuntut kerja ekstra lintas lembaga, bukan sekadar menghukum orang lemah.',
          },
        ],
      },
      'end-cold-statute': {
        id: 'end-cold-statute',
        stageLabel: 'Akhir Jalur · Hukum Tajam ke Bawah',
        narrative:
          'Kasus Rp240 ribu diproses panjang sementara vendor penunggak jutaan rupiah upah pekerja kecil tetap bebas beroperasi.',
        tensionContext: 'Ketika hukum buta terhadap sebab struktural.',
        ending: {
          id: 'end-cold-statute',
          title: 'Ketertiban yang Melukai Keadilan',
          verdictTag: 'Formalisme Kaku',
          immediateConsequence: 'SOP laporan kehilangan terlaksana lengkap.',
          delayedConsequence: 'Keluarga miskin makin terpuruk dan kepercayaan publik pada keadilan runtuh.',
          protectedValues: ['Kepatuhan prosedural buta'],
          sacrificedValues: ['Martabat kemanusiaan', 'Keadilan sosial substantif'],
          unresolvedTension: 'Mengapa hukum sangat sigap menghukum lapar, tetapi lambat memeriksa penindasan upah?',
          philosophicalAnalysis:
            'Pasal 34 UUD 1945 dan Sila ke-2 serta ke-5 mengamanatkan negara memelihara fakir miskin dan menegakkan keadilan substantif, bukan menjadikan hukum sebagai palu bagi yang lapar.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Keadilan tanpa kepekaan sosial melahirkan ketidakadilan baru.' },
          ],
          reflectionQuestion: 'Jika aturan tertulis memaksa kita menghancurkan orang kelaparan, aturan atau penerapannya yang harus dikoreksi?',
        },
      },
      'end-humane-justice': {
        id: 'end-humane-justice',
        stageLabel: 'Akhir Jalur · Keadilan Restoratif & Koreksi Struktural',
        narrative:
          'Berita acara gudang tetap mencatat pelanggaran agar disiplin terjaga tanpa pemidanaan, hak upah Ibu Ratna dibayarkan setelah vendor ditegur keras, dan cucunya terdaftar dalam program gizi resmi.',
        tensionContext: 'Belas kasih tidak menutup mata terhadap aturan, tetapi mengarahkannya pada akar masalah.',
        ending: {
          id: 'end-humane-justice',
          title: 'Keadilan yang Menyembuhkan Akar Masalah',
          verdictTag: 'Keadilan Restoratif Pancasila',
          immediateConsequence: 'Aset gudang dipulihkan secara transparan dan Ibu Ratna terhindar dari penjara.',
          delayedConsequence: 'Seluruh pekerja kebersihan menerima pembayaran upah yang tertunggak.',
          protectedValues: ['Martabat manusia', 'Hak buruh kecil', 'Disiplin logistik'],
          sacrificedValues: ['Kemudahan instan menyelesaikan masalah lewat satu laporan polisi'],
          unresolvedTension: 'Bagaimana memastikan mekanisme restoratif tidak menjadi celah pembiaran bila terjadi pencurian komersial berulang?',
          philosophicalAnalysis:
            'Inilah perwujudan keadilan sosial Pancasila: menegakkan tanggung jawab tanpa kekejaman, sembari membela pekerja kecil dari eksploitasi struktural.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Menggabungkan kemanusiaan yang beradab dengan pemenuhan hak ekonomi warga.' },
          ],
          reflectionQuestion: 'Apa peran negara dan masyarakat agar tidak ada warga yang terdorong mencuri demi memberi makan anak?',
        },
      },
    },
  },
  {
    id: 'case-006-bystander',
    code: 'KASUS 006',
    domain: 'Komunitas & Kerja',
    title: 'Penonton yang Diam',
    englishTitle: 'The Silent Bystander',
    tagline:
      'Manajer menyaring kandidat berdasar identitas daerah & agama. Kontrak kerja tetapmu tinggal 2 minggu lagi.',
    context:
      'Kamu bekerja sebagai staf HR junior berstatus kontrak. Dua minggu lagi evaluasi pengangkatan pegawai tetapmu akan ditandatangani oleh Manajer Operasional. Hari ini, kamu mendengar langsung sang manajer memerintahkan timnya menyisihkan CV kandidat dari Indonesia Timur dan kandidat berhijab karena "bikin repot komunikasi tim".',
    stakeholders: [
      {
        name: 'Manajer Operasional',
        role: 'Penentu Kontrak Tetapmu',
        motive: 'Mengutamakan prasangka homogenitas pribadi dalam tim.',
      },
      {
        name: 'Para Pelamar Kerja',
        role: 'Warga Negara Pencari Kerja',
        motive: 'Dinilai adil berdasarkan kompetensi, bukan identitas daerah atau keyakinan.',
      },
    ],
    relatedSilas: ['s1', 's2', 's3'],
    difficulty: 'Ekstrem',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Keberanian Moral di Tempat Kerja.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Di Balik Meja Seleksi',
        narrative:
          'Rekannya berbisik kepadamu: "Tutup mata saja dua minggu ini. Setelah SK pegawai tetapmu keluar, baru kamu pelan-pelan ubah dari dalam." Sementara satu berkas pelamar terbaik dari Ambon baru saja dipindahkan ke map "tidak sesuai".',
        tensionContext: 'Apakah menunda keberanian demi keamanan posisi pribadi dapat dibenarkan?',
        choices: [
          {
            id: 'c1-stay-quiet',
            label: 'Diam dulu hingga SK pegawai tetap terbit agar punya posisi aman untuk bersuara kelak',
            stanceSummary: 'Kompromi taktis demi kelangsungan nafkah dan posisi.',
            nextNodeId: 'n2-after-sk',
            silaDelta: { s1: -1, s2: -3, s3: -3, s4: -1, s5: -2 },
            immediateReaction: 'Kontrak tetapmu aman, namun pelamar terbaik yang berhak telah kehilangan kesempatan hidupnya.',
            tradeOffNote: 'Keamanan pribadimu terjaga; biaya ditanggung oleh korban diskriminasi.',
          },
          {
            id: 'c1-document-speak',
            label:
              'Dokumentasikan perintah tertulis/email secara rapi, lalu bawa ke Direksi/Komite Etik dengan penilaian kompetensi objektif',
            stanceSummary: 'Mengambil risiko profesional demi kesetaraan kesempatan.',
            nextNodeId: 'n2-board',
            silaDelta: { s1: 2, s2: 5, s3: 5, s4: 3, s5: 5 },
            immediateReaction:
              'Manajer murka ketika Direksi meminta audit ulang seluruh daftar kandidat.',
            tradeOffNote: 'Masa depan kontrakmu langsung berada di ujung tanduk.',
          },
        ],
      },
      'n2-after-sk': {
        id: 'n2-after-sk',
        stageLabel: 'Tahap 2 · Setelah Kontrak Aman',
        narrative:
          'Sebulan kemudian kamu resmi menjadi pegawai tetap. Ketika melihat pola diskriminasi serupa terulang pada rekrutmen berikutnya, manajer mengingatkan: "Kita ini satu tim sejak lama, jangan bikin gaduh."',
        choices: [
          {
            id: 'c2-speak-now',
            label: 'Ajukan sistem seleksi buta (*blind CV review*) ke Direksi sekarang',
            stanceSummary: 'Akhirnya bertindak lewat perbaikan sistemik.',
            nextNodeId: 'end-delayed-reform',
            silaDelta: { s1: 1, s2: 2, s3: 3, s4: 2, s5: 3 },
            immediateReaction: 'Direksi menyetujui uji coba seleksi anonim tanpa mengungkap kasus lama.',
            tradeOffNote: 'Sistem membaik bagi pelamar masa depan, namun korban awal tak pernah terpulihkan.',
          },
        ],
      },
      'n2-board': {
        id: 'n2-board',
        stageLabel: 'Tahap 2 · Evaluasi Direksi',
        narrative:
          'Direksi terkejut melihat bukti selisih nilai tes teknis kandidat yang tersingkir sangat tinggi. Mereka menetapkan standar rekrutmen non-diskriminatif, meski hubungan kerjamu dengan manajer menjadi dingin dan penilaian kontrakmu dialihkan langsung ke HR Pusat.',
        choices: [
          {
            id: 'c2-stand-firm',
            label: 'Terima pengalihan supervisi dan bantu menyusun pedoman seleksi inklusif perusahaan',
            stanceSummary: 'Membuktikan keberanian prinsip bertahan di tengah tekanan.',
            nextNodeId: 'end-courageous-stand',
            silaDelta: { s1: 2, s2: 6, s3: 6, s4: 4, s5: 5 },
            immediateReaction: 'Kandidat terbaik akhirnya dipanggil wawancara ulang secara adil.',
            tradeOffNote: 'Kamu menanggung ketegangan kerja harian, namun menyelamatkan keadilan orang lain.',
          },
        ],
      },
      'end-delayed-reform': {
        id: 'end-delayed-reform',
        stageLabel: 'Akhir Jalur · Reformasi yang Menunggu Aman',
        narrative:
          'Sistem masa depan membaik, tetapi kesadaran bahwa kamu pernah membiarkan korban pertama tersisih demi rasa aman tetap menjadi pertanyaan etis.',
        tensionContext: 'Realitas dilema pencari nafkah menghadapi kekuasaan atasan.',
        ending: {
          id: 'end-delayed-reform',
          title: 'Menunggu Aman Sebelum Bersuara',
          verdictTag: 'Pragmatisme Etis Bertahap',
          immediateConsequence: 'Keamanan ekonomi pribadimu terjaga di awal.',
          delayedConsequence: 'Sistem seleksi membaik pada gelombang berikutnya.',
          protectedValues: ['Stabilitas ekonomi pribadi', 'Reformasi sistemik tertunda'],
          sacrificedValues: ['Keadilan bagi korban pertama'],
          unresolvedTension: 'Sejauh mana kebutuhan bertahan hidup dapat memaklumi diamnya saksi di depan ketidakadilan?',
          philosophicalAnalysis:
            'Pengalaman ini menunjukkan betapa nyatanya biaya material dari keberanian moral. Pancasila tidak memaksa pengorbanan buta, tetapi mengajak melihat siapa yang menanggung harga dari diamnya kita.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-3', explanation: 'Diskriminasi wilayah dan keyakinan menggerogoti persatuan dan martabat kerja.' },
          ],
          reflectionQuestion: 'Apakah sikapmu tetap sama jika dirimu atau keluargamu sendiri yang berada di map "tidak sesuai"?',
        },
      },
      'end-courageous-stand': {
        id: 'end-courageous-stand',
        stageLabel: 'Akhir Jalur · Keberanian Melawan Prasangka',
        narrative:
          'Dengan bukti objektif dan keberanian menolak menjadi penonton diam, kamu membuktikan Persatuan Indonesia dimulai dari peluang adil bagi setiap warga di meja kerja.',
        tensionContext: 'Keberanian etis membutuhkan perlindungan institusional yang jelas.',
        ending: {
          id: 'end-courageous-stand',
          title: 'Berdiri Saat Diam Lebih Menguntungkan',
          verdictTag: 'Integritas Tinggi Sila 2 & 3',
          immediateConsequence: 'Kamu menghadapi tekanan relasional langsung dari atasan.',
          delayedConsequence: 'Keadilan kesempatan kerja pulih dan standar anti-diskriminasi ditegakkan.',
          protectedValues: ['Kesetaraan warga', 'Meritokrasi jujur', 'Kebinekaan dunia kerja'],
          sacrificedValues: ['Kenyamanan hubungan hierarkis dengan atasan'],
          unresolvedTension: 'Tidak semua perusahaan memiliki Direksi yang bersedia melindungi pelapor internal.',
          philosophicalAnalysis:
            'Sila ke-1, ke-2, dan ke-3 menuntut penolakan aktif terhadap diskriminasi suku, daerah, maupun keyakinan, karena membiarkan prasangka tumbuh berarti melegalkan peminggiran sesama anak bangsa.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-3', explanation: 'Setiap warga berhak atas perlakuan adil tanpa prasangka identitas.' },
          ],
          reflectionQuestion: 'Mekanisme perlindungan apa yang harus dimiliki institusi agar karyawan kontrak berani melapor?',
        },
      },
    },
  },
  {
    id: 'case-007-ai-bias',
    code: 'KASUS 007',
    domain: 'Ruang Digital',
    title: 'Algoritma yang Berat Sebelah',
    englishTitle: 'Algorithm Over Conscience',
    tagline:
      'Model AI beasiswa & kredit memberi skor rendah bagi warga daerah tertinggal. Rilis produk dijadwalkan besok.',
    context:
      'Sebagai insinyur data di perusahaan EdTech/Fintech nasional, kamu menemukan model AI penilai kelayakan bantuan pendidikan secara diam-diam menghukum pelamar dari daerah 3T karena data historis pelatihan bias terhadap alamat dan akses internet lambat.',
    stakeholders: [
      {
        name: 'VP Produk',
        role: 'Eksekutif Peluncuran',
        motive: 'Mencapai target rilis investor kuartal ini dengan alasan "model bisa ditambal bulan depan".',
      },
      {
        name: 'Calon Penerima dari Daerah 3T',
        role: 'Kelompok Terdampak Algoritma',
        motive: 'Mendapat kesempatan setara tanpa dihukum oleh bias data geografis.',
      },
    ],
    relatedSilas: ['s2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Etika AI & Keadilan Algoritmik.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Malam Sebelum Rilis',
        narrative:
          'VP Produk mengirim pesan: "Gelombang pertama hanya 5.000 pendaftar. Kita rilis dulu besok agar investor senang, nanti patch 1.1 kita perbaiki bobot fiturnya." Padahal gelombang pertama adalah seleksi beasiswa satu-satunya tahun ini.',
        tensionContext: 'Apakah efisiensi rilis teknologi layak mengorbankan nasib ribuan pelamar daerah?',
        choices: [
          {
            id: 'c1-ship-fast',
            label: 'Setujui rilis besok dengan catatan perbaikan di v1.1 bulan depan',
            stanceSummary: 'Kecepatan pasar di atas keadilan distribusi.',
            nextNodeId: 'end-biased-deploy',
            silaDelta: { s1: 0, s2: -4, s3: -3, s4: -2, s5: -6 },
            immediateReaction: 'Investor memuji ketepatan waktu, namun ribuan siswa daerah tereliminasi otomatis tanpa penjelasan.',
            tradeOffNote: 'Bias algoritmik disamarkan sebagai "objektivitas mesin".',
          },
          {
            id: 'c1-block-audit',
            label:
              'Ajukan penundaan rilis 72 jam & hadirkan audit keadilan serta peninjauan manual untuk wilayah 3T',
            stanceSummary: 'Menundukkan teknologi di bawah martabat manusia.',
            nextNodeId: 'end-ethical-ai',
            silaDelta: { s1: 1, s2: 5, s3: 4, s4: 4, s5: 6 },
            immediateReaction: 'Rapat darurat menegangkan berlangsung hingga dini hari, tetapi CTO akhirnya mendukung penundaan 3 hari.',
            tradeOffNote: 'Jadwal pemasaran bergeser, namun keadilan seleksi diselamatkan.',
          },
        ],
      },
      'end-biased-deploy': {
        id: 'end-biased-deploy',
        stageLabel: 'Akhir Jalur · Ketimpangan yang Diotomatisasi',
        narrative:
          'Teknologi yang seharusnya menjembatani kesenjangan justru melipatgandakannya dengan topeng netralitas matematis.',
        tensionContext: 'Algoritma tidak pernah netral jika data masa lalu penuh ketimpangan.',
        ending: {
          id: 'end-biased-deploy',
          title: 'Ketidakadilan di Balik Nama Otomasi',
          verdictTag: 'Kegagalan Etika Teknologi',
          immediateConsequence: 'Target peluncuran kuartal tercapai tepat waktu.',
          delayedConsequence: 'Gelombang beasiswa tahun ini didominasi pelamar kota besar sementara daerah 3T tersisih.',
          protectedValues: ['Kecepatan rilis bisnis'],
          sacrificedValues: ['Keadilan sosial geografis', 'Akuntabilitas teknologi'],
          unresolvedTension: 'Mengapa keputusan mesin kerap lebih sulit digugat warga daripada keputusan manusia?',
          philosophicalAnalysis:
            'Epistemologi Pancasila menegaskan ilmu pengetahuan dan AI wajib melayani kemanusiaan (Sila 2) dan mempersempit jurang ketimpangan (Sila 5), bukan mengunci nasib warga dengan bias data.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Teknologi tidak boleh menjadi mesin diskriminasi terselubung.' },
          ],
          reflectionQuestion: 'Siapa yang bertanggung jawab secara moral apabila sebuah AI merugikan warga negara?',
        },
      },
      'end-ethical-ai': {
        id: 'end-ethical-ai',
        stageLabel: 'Akhir Jalur · AI yang Berkeadaban',
        narrative:
          'Penundaan 72 jam berhasil menghapus fitur proksi alamat yang bias dan menambahkan jalur verifikasi manusia.',
        tensionContext: 'Kecepatan inovasi dapat berdampingan dengan etika publik bila ada keberanian teknis.',
        ending: {
          id: 'end-ethical-ai',
          title: 'Teknologi Tunduk pada Nurani',
          verdictTag: 'Inovasi Berkeadilan Sosial',
          immediateConsequence: 'Rilis mundur tiga hari dengan tekanan tinggi dari tim pemasaran.',
          delayedConsequence: 'Penerima bantuan dari wilayah timur meningkat signifikan sesuai prestasi riil mereka.',
          protectedValues: ['Keadilan algoritmik', 'Kesetaraan peluang 3T', 'Transparansi sistem'],
          sacrificedValues: ['Kenyamanan mengejar tanggal seremonial'],
          unresolvedTension: 'Diperlukan standar audit berkala karena bias baru dapat muncul lagi dari data baru.',
          philosophicalAnalysis:
            'Menolak memuja kecepatan produk dan memulihkan audit manusia adalah wujud nyata Pancasila di abad ke-21.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Memastikan kecerdasan buatan memuliakan manusia di seluruh Nusantara.' },
          ],
          reflectionQuestion: 'Prinsip etis apa yang wajib disyaratkan sebelum AI dipakai menentukan nasib warga?',
        },
      },
    },
  },
  {
    id: 'case-008-family-nepotism',
    code: 'KASUS 008',
    domain: 'Kebijakan Publik',
    title: 'Meja Makan dan Integritas Publik',
    englishTitle: 'Family Table vs Public Integrity',
    tagline:
      'Paman yang membiayai kuliahmu menawarkan proyek daerah dengan "pengaturan pemenang" demi membantu usahamu.',
    context:
      'Kamu merintis studio konsultan teknik kecil bersama tiga teman lulusan baru dan sedang kesulitan membayar sewa kantor. Dalam makan malam keluarga, Pamanmu, pejabat pembuat komitmen di pemda, menawarkan paket proyek pengawasan jalan senilai Rp600 juta, asalkan kamu menaikkan margin 15% untuk "dana koordinasi keluarga".',
    stakeholders: [
      {
        name: 'Paman (Pejabat Pemda)',
        role: 'Keluarga yang Pernah Menolongmu',
        motive: 'Menganggap berbagi proyek kepada keponakan sebagai bentuk balas budi keluarga.',
      },
      {
        name: 'Masyarakat Pengguna Jalan',
        role: 'Pembayar Pajak & Warga',
        motive: 'Memperoleh kualitas jalan aman sesuai nilai uang publik.',
      },
    ],
    relatedSilas: ['s1', 's2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Skenario Simulasi Fiksi, Nepotisme & Budaya Balas Budi.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Tawaran di Meja Keluarga',
        narrative:
          'Pamanmu menepuk bahumu: "Kalau bukan kamu yang ambil, kontraktor lain juga bakal kasih setoran lebih besar. Setidaknya kamu orang baik, kerjaan tetap beres dan kantormu selamat." Ibumu ikut menatap berharap agar kamu tidak mengecewakan paman yang dahulu membiayai uang kuliahmu.',
        tensionContext:
          'Budi baik keluarga berhadapan langsung dengan larangan korupsi, kolusi, dan nepotisme.',
        choices: [
          {
            id: 'c1-refuse-respectfully',
            label:
              'Tolak pengaturan proyek dan margin 15% secara hormat; katakan ingin ikut tender terbuka yang jujur atau cari klien swasta',
            stanceSummary: 'Memisahkan balas budi keluarga dari uang pajak rakyat.',
            nextNodeId: 'end-clean-boundary',
            silaDelta: { s1: 2, s2: 4, s3: 2, s4: 3, s5: 6 },
            immediateReaction:
              'Suasana makan malam menjadi canggung dan dingin. Pamanmu tersinggung merasa ditolak niat baiknya.',
            tradeOffNote: 'Kantormu tetap berjuang keras tiga bulan lagi, namun bebas dari jerat KKN.',
          },
          {
            id: 'c1-take-compromise',
            label:
              'Terima kontraknya dengan niat mengerjakan pengawasan jalan sebaik mungkin sambil menyerahkan 15% sebagai "balas jasa"',
            stanceSummary: 'Merasa bisa berbuat baik melalui jalur yang korup.',
            nextNodeId: 'end-nepotism-trap',
            silaDelta: { s1: -3, s2: -3, s3: -2, s4: -4, s5: -6 },
            immediateReaction: 'Tagihan sewa kantor lunas, tetapi dokumen pengadaan kini mengikatmu dalam persekongkolan.',
            tradeOffNote: 'Sekali masuk dalam jaringan suap, menolak permintaan berikutnya nyaris mustahil.',
          },
        ],
      },
      'end-clean-boundary': {
        id: 'end-clean-boundary',
        stageLabel: 'Akhir Jalur · Batas Suci Antara Budi Baik dan Uang Publik',
        narrative:
          'Kamu membalas jasa pamanmu melalui penghormatan dan kesediaan merawat keluarga dengan rezeki halal, sambil menolak menjadikan anggaran jalan rakyat sebagai alat balas budi.',
        tensionContext: 'Integritas sering terasa sunyi di tengah tekanan kultur patronase.',
        ending: {
          id: 'end-clean-boundary',
          title: 'Balas Budi Tanpa Menggadaikan Amanah Publik',
          verdictTag: 'Anti-KKN & Integritas Pancasila',
          immediateConsequence: 'Hubungan keluarga sempat tegang dan pertumbuhan bisnis melambat.',
          delayedConsequence: 'Reputasi studionya tumbuh sehat atas kompetensi murni tanpa utang politik.',
          protectedValues: ['Uang rakyat', 'Mutu infrastruktur publik', 'Kemandirian profesional'],
          sacrificedValues: ['Jalan pintas keuangan', 'Kenyamanan sosial keluarga sesaat'],
          unresolvedTension: 'Mengapa budaya "balas budi" sering disalahartikan sebagai kewajiban melanggar aturan publik?',
          philosophicalAnalysis:
            'Korupsi dan nepotisme kerap menyamar sebagai "tolong-menolong keluarga". Padahal dalam Sila ke-5, uang publik adalah hak seluruh warga, bukan harta pribadi untuk dibagi di meja makan.',
          pancasilaConnection: [
            { sila: 'Sila ke-1 & ke-5', explanation: 'Menjaga kehalalan etis rezeki dan keadilan bagi seluruh pembayar pajak.' },
          ],
          reflectionQuestion: 'Bagaimana cara menghormati jasa keluarga yang membesarkan kita tanpa ikut dalam praktik KKN?',
        },
      },
      'end-nepotism-trap': {
        id: 'end-nepotism-trap',
        stageLabel: 'Akhir Jalur · Jerat Awal Korupsi',
        narrative:
          'Setahun kemudian proyek kedua datang dengan tuntutan mengurangi ketebalan aspal agar setoran cukup. Ketika kamu menolak, pamanmu mengungkit bukti margin 15% tahun lalu.',
        tensionContext: 'Tidak ada korupsi "bersih"; setiap kompromi awal adalah sandera masa depan.',
        ending: {
          id: 'end-nepotism-trap',
          title: 'Sandera Budi Baik',
          verdictTag: 'Erosi Integritas Publik',
          immediateConsequence: 'Krisis kas kantor terselesaikan sementara.',
          delayedConsequence: 'Kualitas jalan rusak lebih cepat dan integritas profesionalmu tersandera selamanya.',
          protectedValues: ['Kenyamanan bisnis jangka pendek'],
          sacrificedValues: ['Kejujuran profesional', 'Keselamatan pengguna jalan', 'Keadilan sosial'],
          unresolvedTension: 'Di titik mana orang baik berubah menjadi bagian dari sistem korup?',
          philosophicalAnalysis:
            'Sebagian besar pelaku KKN tidak berniat jahat sejak awal, mereka hanya merasa "sekali ini saja" atas nama keluarga atau niat baik. Sila ke-5 menuntut ketegasan sejak pintu pertama.',
          pancasilaConnection: [
            { sila: 'Sila ke-5', explanation: 'Setiap rupiah pajak yang dibelokkan merampas hak infrastruktur yang layak.' },
          ],
          reflectionQuestion: 'Apa tanda bahaya paling awal bahwa sebuah "bantuan" sebenarnya adalah jebakan korupsi?',
        },
      },
    },
  },
];
