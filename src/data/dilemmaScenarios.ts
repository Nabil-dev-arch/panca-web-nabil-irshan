import { DilemmaScenario } from '../types/platform';

export const DILEMMA_SCENARIOS: DilemmaScenario[] = [
  {
    id: 'case-001-loyalty',
    code: 'KASUS 001',
    domain: 'Kampus',
    title: 'Harga Sebuah Kesetiaan',
    englishTitle: 'The Price of Loyalty',
    tagline:
      'Sahabat dekatmu memakai uang kegiatan kampus karena keluarganya terlilit utang darurat. Pemeriksaan keuangan dipercepat dan tinggal 48 jam lagi.',
    context:
      'Kamu menjabat Sekretaris Jenderal BEM Fakultas. Malam ini, saat mengecek rekening kegiatan bakti sosial desa, kamu menemukan selisih Rp18.500.000 yang ditransfer ke rekening pribadi Raka. Raka adalah bendahara sekaligus sahabatmu sejak semester satu yang dulu pernah menolongmu saat ibumu sakit.',
    stakeholders: [
      {
        name: 'Raka Pratama',
        role: 'Bendahara BEM / Sahabat Dekat',
        motive:
          'Memakai uang kegiatan sementara untuk membayar penagih pinjaman online ilegal yang mengancam adiknya.',
      },
      {
        name: 'Sinta Maharani',
        role: 'Ketua Panitia Bakti Sosial',
        motive:
          'Butuh dana cair besok pagi agar pemasangan air bersih di desa tidak batal.',
      },
      {
        name: 'Dr. Hendra Wijaya',
        role: 'Wakil Dekan Kemahasiswaan',
        motive:
          'Memastikan laporan keuangan organisasi mahasiswa jujur dan sesuai fakta saat diperiksa kampus.',
      },
    ],
    relatedSilas: ['s2', 's4', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 6,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi untuk latihan kejujuran dan tanggung jawab.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Menemukan Bukti',
        speaker: 'Raka Pratama',
        speakerRole: 'Bendahara BEM',
        narrative:
          'Saat kamu menemuinya di ruang sekretariat yang sepi, Raka langsung pucat dan mengaku. "Aku nggak pakai uang itu buat senang-senang. Ibu dan adikku diteror penagih utang. Tolong kasih waktu dua minggu sampai gajiku cair. Kalau kamu lapor sekarang, aku bisa dikeluarkan dari kampus dan hidup keluargaku hancur."',
        tensionContext:
          'Besok pagi Sinta butuh tanda tangan pencairan dana, sementara kampus baru saja mengumumkan pemeriksaan keuangan tinggal dua hari lagi.',
        choices: [
          {
            id: 'c1-report',
            label: 'Laporkan malam ini juga ke Wakil Dekan dan pengawas kampus',
            stanceSummary: 'Mengutamakan kejujuran laporan di atas hubungan pertemanan.',
            nextNodeId: 'n2-report',
            silaDelta: { s1: 1, s2: -2, s3: 0, s4: 4, s5: 5 },
            immediateReaction:
              'Raka terdiam dengan mata berkaca-kaca: "Jadi persahabatan kita nggak ada artinya dibanding selembar laporan?"',
            tradeOffNote:
              'Laporan keuangan langsung bersih dan jujur, tapi peluang membantu Raka memperbaiki kesalahannya secara baik-baik jadi tertutup.',
          },
          {
            id: 'c1-confront',
            label:
              'Tunggu 24 jam: minta Raka mengaku di rapat pengurus inti dan segera kembalikan uangnya',
            stanceSummary: 'Mencari jalan musyawarah yang tetap jujur tanpa menutupi masalah.',
            nextNodeId: 'n2-confront',
            silaDelta: { s1: 1, s2: 4, s3: 2, s4: 5, s5: 2 },
            immediateReaction:
              'Raka menarik napas berat. "Kalau aku mengaku di depan pengurus inti, aku siap mundur, asal uang desa tetap bisa kututupi dengan menjual motorku besok pagi."',
            tradeOffNote:
              'Memberi kesempatan Raka bertanggung jawab secara terhormat, tapi berisiko kalau ia ingkar atau pemeriksaan datang lebih cepat.',
          },
          {
            id: 'c1-cover',
            label:
              'Talangi dulu kekurangannya pakai uang pribadimu sambil menunggu Raka mengganti',
            stanceSummary: 'Melindungi teman dan menjaga acara tetap jalan, tapi membuat laporan tidak sesuai kenyataan.',
            nextNodeId: 'n2-cover',
            silaDelta: { s1: -2, s2: 3, s3: 1, s4: -4, s5: -3 },
            immediateReaction:
              'Raka memelukmu lega, tapi catatan keuangan organisasi kini tidak lagi sesuai kejadian sebenarnya.',
            tradeOffNote:
              'Raka dan jadwal air bersih desa memang aman sementara, tapi kejujuran laporan rusak.',
          },
        ],
      },
      'n2-report': {
        id: 'n2-report',
        stageLabel: 'Tahap 2 · Pemeriksaan di Fakultas',
        speaker: 'Dr. Hendra Wijaya',
        speakerRole: 'Wakil Dekan Kemahasiswaan',
        narrative:
          'Pagi berikutnya, Wakil Dekan menghargai kejujuranmu dan langsung membekukan seluruh anggaran bakti sosial untuk diperiksa. Sinta panik karena pipa air bersih desa terancam tertunda 3 bulan. Sementara itu, tim disiplin kampus meminta saranmu soal hukuman untuk Raka.',
        tensionContext:
          'Kamu memilih mendorong hukuman seberat-beratnya supaya ada efek jera, atau meminta jalan pembinaan agar kuliahnya tetap bisa diselamatkan?',
        choices: [
          {
            id: 'c2-strict',
            label: 'Serahkan sepenuhnya ke aturan kampus agar dihukum berat (skorsing atau dikeluarkan)',
            stanceSummary: 'Menjalankan aturan tanpa pengecualian sedikit pun.',
            nextNodeId: 'end-strict-law',
            silaDelta: { s1: 0, s2: -3, s3: 0, s4: 2, s5: 3 },
            immediateReaction:
              'Tim disiplin menjatuhkan sanksi berat. Kabar menyebar cepat di grup mahasiswa dan Raka mundur dari kampus.',
            tradeOffNote: 'Aturan berjalan tegas, tapi sisi kemanusiaan dan keadaan daruratnya diabaikan.',
          },
          {
            id: 'c2-restorative',
            label:
              'Minta jalur pembinaan: Raka dicopot dari jabatan dan wajib melunasi semua uang, tapi kuliahnya jangan dihentikan',
            stanceSummary: 'Tetap menghukum kesalahannya sambil tetap menjaga masa depan manusia.',
            nextNodeId: 'end-principled-justice',
            silaDelta: { s1: 2, s2: 5, s3: 2, s4: 4, s5: 4 },
            immediateReaction:
              'Wakil Dekan mempertimbangkan usulanmu, dengan syarat penggalangan dana darurat dari alumni dilakukan terbuka agar warga desa tidak jadi korban.',
            tradeOffNote:
              'Keseimbangan antara kejujuran dan empati tercapai, meski sebagian teman dekat mungkin tetap menganggapmu mengkhianati Raka.',
          },
        ],
      },
      'n2-confront': {
        id: 'n2-confront',
        stageLabel: 'Tahap 2 · Rapat Pengurus Inti',
        speaker: 'Sinta Maharani',
        speakerRole: 'Ketua Panitia Bakti Sosial',
        narrative:
          'Di rapat tertutup, Raka mengakui kesalahannya dan menyerahkan surat mundur plus uang hasil jual motor Rp14 juta. Masih kurang Rp4,5 juta. Sinta marah, tapi warga desa menunggu kepastian besok. Raka meminta kejadian ini cukup diselesaikan diam-diam tanpa ditulis di laporan resmi ke kampus.',
        tensionContext:
          'Menulis apa adanya di laporan resmi bisa membuat BEM dibekukan semester ini; menyembunyikannya membuat catatan organisasi jadi bohong.',
        choices: [
          {
            id: 'c2-transparent-audit',
            label: 'Tulis jujur seluruh kejadian dan proses pengembalian dana di laporan resmi',
            stanceSummary: 'Jujur apa adanya dan mengajak pengurus patungan sukarela menutup sisa Rp4,5 juta.',
            nextNodeId: 'end-civic-transparency',
            silaDelta: { s1: 2, s2: 4, s3: 3, s4: 5, s5: 4 },
            immediateReaction:
              'Rapat sempat memanas, tapi karena laporannya jujur dan uangnya sudah hampir kembali semua, pihak kampus hanya memberi teguran.',
            tradeOffNote:
              'Pertemanan dengan Raka jadi renggang, tapi nama baik dan kejujuran organisasi tetap utuh.',
          },
          {
            id: 'c2-silent-patch',
            label:
              'Terima pengunduran diri Raka diam-diam dengan alasan "urusan keluarga" dan tutupi kekurangannya',
            stanceSummary: 'Menjaga citra organisasi dan Raka di permukaan saja.',
            nextNodeId: 'end-fragile-cover',
            silaDelta: { s1: -2, s2: 1, s3: 1, s4: -4, s5: -2 },
            immediateReaction:
              'Rapat menyetujui cara diam-diam ini. Acara desa jalan terus, tapi laporan resmi menuliskan alasan yang tidak sebenarnya.',
            tradeOffNote:
              'Konflik terbuka memang tidak terjadi, tapi kebiasaan memalsukan laporan mulai dianggap wajar.',
          },
        ],
      },
      'n2-cover': {
        id: 'n2-cover',
        stageLabel: 'Tahap 2 · Pemeriksaan Mendadak',
        speaker: 'Pemeriksa Keuangan Kampus',
        narrative:
          'Dua hari kemudian, pemeriksa mengecek rekening secara langsung dan menemukan transfer ke rekening Raka serta setoran masuk dari rekening pribadimu dengan tulisan palsu "pengembalian uang katering". Kamu kini dituduh ikut berkomplot menyembunyikan uang kegiatan.',
        tensionContext:
          'Niat baik menolong teman kini justru mengancam kejujuranmu sendiri.',
        choices: [
          {
            id: 'c2-confess-late',
            label: 'Akui semua kejadian sebenarnya sekarang, meski terlambat dan berisiko dicopot',
            stanceSummary: 'Menghentikan kebohongan sebelum masalah makin besar.',
            nextNodeId: 'end-late-awakening',
            silaDelta: { s1: 1, s2: 2, s3: 0, s4: 2, s5: 1 },
            immediateReaction:
              'Pemeriksa mencatat pengakuanmu. Kamu dan Raka sama-sama mendapat sanksi dari kampus.',
            tradeOffNote: 'Rasa jujur kembali sebagian, tapi kepercayaan orang lain sudah terlanjur rusak.',
          },
          {
            id: 'c2-double-down',
            label: 'Tetap pertahankan alasan uang katering palsu bersama Raka agar panitia aman',
            stanceSummary: 'Terus berbohong demi rasa setia kawan yang keliru.',
            nextNodeId: 'end-hollow-loyalty',
            silaDelta: { s1: -4, s2: -2, s3: -3, s4: -6, s5: -5 },
            immediateReaction:
              'Pemeriksa akhirnya membuktikan nota katering itu palsu. Kepercayaan kampus terhadap BEM hancur total.',
            tradeOffNote: 'Menolong teman di awal malah menghancurkan seluruh organisasi bersama-sama.',
          },
        ],
      },
      'end-strict-law': {
        id: 'end-strict-law',
        stageLabel: 'Hasil Akhir · Tegas Tapi Tanpa Ruang Perbaikan',
        narrative:
          'Kampus memuji ketegasanmu menjaga aturan. Namun proyek air bersih desa tertunda berbulan-bulan, dan Raka putus kuliah sambil tetap terlilit utang.',
        tensionContext: 'Aturan menang, tapi sisi kemanusiaan terasa kosong.',
        ending: {
          id: 'end-strict-law',
          title: 'Aturan Tegas Tanpa Ruang Pulih',
          verdictTag: 'Kejujuran Aturan Tinggi · Empati Rendah',
          immediateConsequence: 'Dana organisasi aman secara catatan dan aturan kampus terjaga.',
          delayedConsequence:
            'Warga desa tidak dapat air bersih tepat waktu dan Raka tidak diberi kesempatan memperbaiki diri.',
          protectedValues: ['Kejujuran laporan', 'Kepastian aturan', 'Sikap anti-korupsi'],
          sacrificedValues: ['Kesempatan memperbaiki diri', 'Keberlanjutan bantuan warga desa'],
          unresolvedTension:
            'Apakah keadilan selalu harus menghancurkan masa depan orang yang baru pertama kali salah saat terdesak?',
          philosophicalAnalysis:
            'Pilihanmu menjaga semangat anti-korupsi (Sila 5), tetapi kurang melihat sisi kemanusiaan (Sila 2) saat hukuman kaku ikut menyusahkan warga desa yang tidak bersalah.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-5 (Keadilan Sosial)',
              explanation: 'Menjaga uang bersama agar tidak disalahgunakan siapa pun.',
            },
            {
              sila: 'Sila ke-2 (Kemanusiaan)',
              explanation: 'Mengajak kita bertanya apakah hukuman juga bisa memberi ruang perbaikan.',
            },
          ],
          reflectionQuestion:
            'Kapan ketegasan aturan berubah menjadi sikap kaku yang lupa menolong korban?',
        },
      },
      'end-principled-justice': {
        id: 'end-principled-justice',
        stageLabel: 'Hasil Akhir · Adil Sekaligus Memulihkan',
        narrative:
          'Beberapa teman sempat menjauhimu karena menganggapmu tega. Tapi warga desa tetap mendapat air bersih lewat dana darurat terbuka, Raka bertanggung jawab dengan mundur dari jabatan, dan kuliahnya tetap terselamatkan.',
        tensionContext: 'Seimbang antara kejujuran, keadilan, dan rasa kemanusiaan.',
        ending: {
          id: 'end-principled-justice',
          title: 'Setia pada Kejujuran dan Kemanusiaan',
          verdictTag: 'Seimbang & Bertanggung Jawab',
          immediateConsequence: 'Hubungan dengan Raka sempat canggung karena kejujuran terasa pahit di awal.',
          delayedConsequence:
            'Budaya jujur di kampus makin kuat tanpa menghancurkan masa depan orang yang mau bertanggung jawab.',
          protectedValues: ['Kejujuran dana publik', 'Martabat manusia', 'Hak warga desa'],
          sacrificedValues: ['Kenyamanan pertemanan jangka pendek'],
          unresolvedTension:
            'Sebagian orang mungkin khawatir keringanan hukuman bisa membuat pengurus berikutnya kurang takut melanggar aturan.',
          philosophicalAnalysis:
            'Setia kepada sahabat bukan berarti ikut menutupi kesalahannya, melainkan membantunya mengakui dan bertanggung jawab secara terhormat sambil menjaga hak warga desa.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-2 & ke-5',
              explanation: 'Menuntut tanggung jawab atas uang bersama tanpa merendahkan martabat manusia.',
            },
            {
              sila: 'Sila ke-4 (Musyawarah)',
              explanation: 'Menimbang situasi dengan bijak tanpa mengorbankan kejujuran.',
            },
          ],
          reflectionQuestion:
            'Sanggupkah kamu dimarahi teman dekat kalau itu satu-satunya cara menyelamatkannya dari salah yang lebih besar?',
        },
      },
      'end-civic-transparency': {
        id: 'end-civic-transparency',
        stageLabel: 'Hasil Akhir · Rapat Terbuka dan Jujur',
        narrative:
          'Dengan membahas masalah di rapat pengurus lalu menulis semua fakta dan pengembalian dana di laporan resmi, organisasi membuktikan bahwa solidaritas terbaik lahir dari keberanian berkata jujur.',
        tensionContext: 'Kompak bersama tanpa saling menutupi kesalahan.',
        ending: {
          id: 'end-civic-transparency',
          title: 'Kompak dalam Kebenaran',
          verdictTag: 'Musyawarah Terbuka & Jujur',
          immediateConsequence: 'Pengurus ikut menanggung sisa kekurangan agar acara desa tetap berjalan.',
          delayedConsequence:
            'Kepercayaan kampus justru naik karena organisasi berani jujur mengakui dan memperbaiki kesalahannya.',
          protectedValues: ['Kejujuran laporan', 'Semangat gotong royong', 'Hak warga desa'],
          sacrificedValues: ['Citra organisasi yang terlihat sempurna tanpa masalah'],
          unresolvedTension:
            'Perlu dipastikan cara ini tetap adil kalau pelanggarnya nanti bukan teman dekat pengurus.',
          philosophicalAnalysis:
            'Inilah makna asli Sila ke-4: musyawarah dipakai untuk mencari solusi jujur dan memikul tanggung jawab bersama, bukan untuk menutupi masalah.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-4 (Musyawarah)',
              explanation: 'Rapat terbuka menghasilkan perbaikan dan tanggung jawab bersama.',
            },
            {
              sila: 'Sila ke-3 (Persatuan)',
              explanation: 'Gotong royong dilakukan dengan cara jujur demi warga desa.',
            },
          ],
          reflectionQuestion:
            'Bagaimana cara memastikan rapat internal tidak berubah menjadi tempat saling melindungi orang dalam?',
        },
      },
      'end-fragile-cover': {
        id: 'end-fragile-cover',
        stageLabel: 'Hasil Akhir · Tenang di Luar, Rapuh di Dalam',
        narrative:
          'Awalnya semua terlihat tenang. Tapi enam bulan kemudian, kabar tentang kasus dana yang ditutup-tutupi bocor dan merusak nama baik seluruh pengurus.',
        tensionContext: 'Ketenangan palsu yang dibangun di atas ketidakjujuran.',
        ending: {
          id: 'end-fragile-cover',
          title: 'Tenang Palsu di Atas Fakta yang Disembunyikan',
          verdictTag: 'Kompromi Berisiko Tinggi',
          immediateConsequence: 'Konflik terbuka dan sanksi kampus berhasil dihindari sementara.',
          delayedConsequence:
            'Muncul kebiasaan buruk bahwa masalah uang boleh diselesaikan diam-diam.',
          protectedValues: ['Nama baik di permukaan', 'Ketenangan sesaat'],
          sacrificedValues: ['Kejujuran laporan', 'Kepercayaan jangka panjang'],
          unresolvedTension:
            'Kapan menjaga aib pribadi berakhir dan kewajiban jujur ke publik dimulai?',
          philosophicalAnalysis:
            'Persatuan (Sila 3) tidak sama dengan membungkam fakta. Persatuan yang menutupi ketidakjujuran akan mudah runtuh saat kebenaran terbongkar.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-1 & ke-5',
              explanation: 'Kejujuran batin dan amanah dana bersama dikorbankan demi citra.',
            },
          ],
          reflectionQuestion:
            'Berapa banyak kasus korupsi besar bermula dari kompromi kecil "yang penting dibereskan diam-diam"?',
        },
      },
      'end-late-awakening': {
        id: 'end-late-awakening',
        stageLabel: 'Hasil Akhir · Jujur Setelah Terlambat',
        narrative:
          'Kamu akhirnya berkata jujur setelah kebohongan terbongkar oleh pemeriksa. Kejujuran itu menyelamatkan hati nuranimu, tapi sanksi berat tetap tidak bisa dihindari.',
        tensionContext: 'Pelajaran mahal tentang menunda keberanian jujur.',
        ending: {
          id: 'end-late-awakening',
          title: 'Jujur Setelah Terpojok',
          verdictTag: 'Kesadaran Terlambat',
          immediateConsequence: 'Sanksi tetap dijatuhkan kepada kamu dan Raka.',
          delayedConsequence: 'Kamu sadar menolong teman dengan memalsukan bukti justru memperparah masalah.',
          protectedValues: ['Berhenti melanjutkan kebohongan'],
          sacrificedValues: ['Kepercayaan sebagai pemimpin sejak awal'],
          unresolvedTension:
            'Apakah jujur karena terpojok sama nilainya dengan jujur sejak awal?',
          philosophicalAnalysis:
            'Keberanian moral dalam Pancasila menuntut kejujuran sebelum krisis memaksa kita mengaku.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-2 & ke-4',
              explanation: 'Mengakui salah tetap lebih baik daripada terus membela kebohongan.',
            },
          ],
          reflectionQuestion:
            'Kenapa orang sering baru berani jujur setelah terpojok dibanding saat masih punya kendali penuh?',
        },
      },
      'end-hollow-loyalty': {
        id: 'end-hollow-loyalty',
        stageLabel: 'Hasil Akhir · Setia Kawan yang Keliru',
        narrative:
          'Nota palsu akhirnya terbongkar. Bukannya menolong Raka, pilihanmu menyeret seluruh panitia ke krisis kepercayaan dan menghentikan program desa selama dua tahun.',
        tensionContext: 'Ketika kesetiaan pribadi menghancurkan kepercayaan bersama.',
        ending: {
          id: 'end-hollow-loyalty',
          title: 'Setia Kawan Palsu yang Merusak Amanah',
          verdictTag: 'Pelanggaran Kejujuran Dasar',
          immediateConsequence: 'Tidak ada ribut dengan Raka dalam dua hari pertama.',
          delayedConsequence:
            'Pengurus dibubarkan, program desa berhenti, dan semua pihak kehilangan kepercayaan.',
          protectedValues: ['Rasa aman kelompok sempit sesaat'],
          sacrificedValues: ['Kejujuran', 'Amanah publik', 'Manfaat untuk warga desa'],
          unresolvedTension: 'Kenapa rasa sungkan ke teman sering mengalahkan akal sehat?',
          philosophicalAnalysis:
            'Sila ke-3 tidak pernah mengajarkan kekompakan untuk menutupi kesalahan. Kesetiaan yang melawan keadilan justru merugikan semua orang.',
          pancasilaConnection: [
            {
              sila: 'Sila ke-5',
              explanation: 'Keadilan sosial mustahil terwujud kalau fakta keuangan dipalsukan.',
            },
          ],
          reflectionQuestion:
            'Bagaimana cara menolak permintaan sahabat kalau permintaan itu jelas salah?',
        },
      },
    },
  },
  {
    id: 'case-002-tyranny',
    code: 'KASUS 002',
    domain: 'Kampus',
    title: 'Suara Terbanyak Belum Tentu Benar',
    englishTitle: 'The Tyranny of the Majority',
    tagline:
      '78% peserta rapat memilih membatalkan pentas budaya kelompok kecil. Apakah suara terbanyak otomatis adil?',
    context:
      'Sebagai Ketua Kongres Mahasiswa, kamu memimpin rapat Pekan Budaya Kampus. Kelompok besar mengajukan usul membatalkan tarian adat dan pameran budaya mahasiswa dari wilayah timur dengan alasan "mengganggu ketertiban dan kurang cocok". Hasil voting menunjukkan 78% setuju membatalkan.',
    stakeholders: [
      {
        name: 'Kelompok Mayoritas',
        role: 'Perwakilan Himpunan Terbesar',
        motive: 'Merasa suara terbanyak sudah cukup untuk menentukan semua keputusan.',
      },
      {
        name: 'Komunitas Mahasiswa Timur',
        role: 'Kelompok Kecil di Kampus',
        motive:
          'Meminta hak yang sama untuk menampilkan budaya mereka yang sudah disetujui panitia sejak tiga bulan lalu.',
      },
    ],
    relatedSilas: ['s2', 's3', 's4'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang suara terbanyak vs hak kelompok kecil.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Saat Ketok Palu',
        speaker: 'Perwakilan Kelompok Besar',
        speakerRole: 'Anggota Rapat',
        narrative:
          '"Hasil voting sudah jelas 78% lawan 22%. Dalam demokrasi, suara terbanyak itu aturan tertinggi! Kalau Ketua menolak mengesahkan, berarti Ketua otoriter." Perwakilan mahasiswa timur menatapmu: "Kami cuma minta waktu tampil damai 20 menit. Kalau suara banyak bisa menghapus hak kami, di mana Pancasila?"',
        tensionContext:
          'Apakah aturan suara terbanyak lebih tinggi daripada hak dasar kelompok kecil?',
        choices: [
          {
            id: 'c1-rubberstamp',
            label: 'Sahkan saja hasil voting 78% karena jumlah peserta rapat sudah sah',
            stanceSummary: 'Mengikuti aturan angka tanpa melihat apakah hasilnya adil.',
            nextNodeId: 'n2-aftermath-ban',
            silaDelta: { s1: 0, s2: -5, s3: -6, s4: -3, s5: -4 },
            immediateReaction:
              'Kelompok besar bertepuk tangan. Komunitas mahasiswa timur keluar ruangan dalam diam.',
            tradeOffNote:
              'Aturan rapat diikuti tanpa ribut, tapi hak tampil kelompok kecil terhapus.',
          },
          {
            id: 'c1-veto-suspend',
            label:
              'Tunda pengesahan karena voting tidak boleh dipakai untuk mencabut hak setara sesama mahasiswa',
            stanceSummary: 'Menjaga hak dasar dan persatuan di atas sekadar hitungan suara.',
            nextNodeId: 'n2-deliberation',
            silaDelta: { s1: 1, s2: 5, s3: 5, s4: 5, s5: 3 },
            immediateReaction:
              'Ruangan langsung riuh protes. Kamu dituduh melawan suara mayoritas kampus.',
            tradeOffNote:
              'Jabatanmu terancam, tapi kamu membela prinsip bahwa demokrasi bukan alat menindas yang sedikit.',
          },
        ],
      },
      'n2-aftermath-ban': {
        id: 'n2-aftermath-ban',
        stageLabel: 'Tahap 2 · Protes dan Boikot',
        narrative:
          'Keesokan harinya, kelompok mahasiswa timur memboikot seluruh acara Pekan Budaya dan media lokal mulai memberitakan "kampus tidak ramah keberagaman". Rektorat memanggilmu untuk menjelaskan alasan pembatalan.',
        choices: [
          {
            id: 'c2-reopen',
            label: 'Akui keputusan kemarin keliru dan panggil ulang rapat untuk mengembalikan hak tampil mereka',
            stanceSummary: 'Berani mengoreksi kesalahan saat tekanan muncul.',
            nextNodeId: 'end-restored-pluralism',
            silaDelta: { s1: 1, s2: 3, s3: 4, s4: 3, s5: 2 },
            immediateReaction: 'Rapat kembali panas, tapi pentas budaya akhirnya tetap digelar dengan pengamanan bersama.',
            tradeOffNote: 'Nama baik kampus terselamatkan sebagian, meski rasa kecewa masih tersisa.',
          },
          {
            id: 'c2-defend',
            label: 'Pertahankan hasil voting kemarin demi menjaga wibawa keputusan rapat',
            stanceSummary: 'Memakai aturan rapat untuk menutupi perlakuan tidak adil.',
            nextNodeId: 'end-tyranny-win',
            silaDelta: { s1: -2, s2: -5, s3: -6, s4: -4, s5: -4 },
            immediateReaction:
              'Pekan Budaya tetap jalan, tapi sepi dan kehilangan semangat kebersamaan.',
            tradeOffNote: 'Suara terbanyak menang di atas kertas, tapi kampus makin terpecah.',
          },
        ],
      },
      'n2-deliberation': {
        id: 'n2-deliberation',
        stageLabel: 'Tahap 2 · Sesi Dialog Terbuka',
        narrative:
          'Kamu membuka sesi diskusi terbuka selama 90 menit. Ternyata sebagian besar anggota kelompok mayoritas termakan kabar bohong bahwa pertunjukan itu mengandung simbol terlarang, padahal isinya hanya tarian adat syukur panen.',
        choices: [
          {
            id: 'c2-joint-committee',
            label:
              'Bentuk panitia gabungan dari berbagai himpunan untuk menjaga dan menyukseskan pentas bersama',
            stanceSummary: 'Mengubah salah paham jadi kerja sama nyata.',
            nextNodeId: 'end-hikmat-consensus',
            silaDelta: { s1: 2, s2: 6, s3: 6, s4: 6, s5: 4 },
            immediateReaction:
              'Setelah melihat faktanya langsung, separuh yang tadinya menolak berbalik mendukung dan ikut menjaga panggung.',
            tradeOffNote: 'Butuh tenaga ekstra untuk berdialog, tapi persatuan kampus pulih sungguhan.',
          },
        ],
      },
      'end-restored-pluralism': {
        id: 'end-restored-pluralism',
        stageLabel: 'Hasil Akhir · Hak Kembali Setelah Krisis',
        narrative:
          'Pentas budaya tetap berjalan karena koreksi di akhir. Tapi mahasiswa timur masih ingat bahwa hak mereka baru didengar setelah masalah jadi berita.',
        tensionContext: 'Memperbaiki kesalahan itu baik, tapi mencegah sejak awal jauh lebih adil.',
        ending: {
          id: 'end-restored-pluralism',
          title: 'Koreksi Setelah Luka Terjadi',
          verdictTag: 'Perbaikan Terlambat',
          immediateConsequence: 'Hak tampil dikembalikan lewat keputusan darurat.',
          delayedConsequence: 'Aturan rapat diubah agar hak dasar warga kampus tidak bisa dihapus lewat voting.',
          protectedValues: ['Perbaikan aturan', 'Ruang tampil budaya'],
          sacrificedValues: ['Rasa aman kelompok kecil di awal'],
          unresolvedTension:
            'Kenapa hak kelompok kecil sering baru dibela setelah masalah jadi ramai?',
          philosophicalAnalysis:
            'Sila ke-4 mengajak kita memakai akal sehat dan kebijaksanaan untuk mencegah konflik sejak awal, bukan sekadar menambal setelah luka terjadi.',
          pancasilaConnection: [
            { sila: 'Sila ke-3 & ke-4', explanation: 'Persatuan butuh aturan yang melindungi hak semua orang secara setara.' },
          ],
          reflectionQuestion: 'Hak apa saja yang tidak boleh ditentukan lewat voting suara terbanyak?',
        },
      },
      'end-tyranny-win': {
        id: 'end-tyranny-win',
        stageLabel: 'Hasil Akhir · Menang Jumlah, Kalah Keadilan',
        narrative:
          'Di atas kertas semua tampak sesuai aturan voting. Tapi kampus jadi terpecah dan mahasiswa minoritas merasa dianggap warga kelas dua.',
        tensionContext: 'Suara terbanyak dipakai untuk menekan kelompok kecil.',
        ending: {
          id: 'end-tyranny-win',
          title: 'Demokrasi Tanpa Keadilan',
          verdictTag: 'Keliru Memahami Sila 3 & 4',
          immediateConsequence: 'Pengurus terlihat patuh pada hasil voting.',
          delayedConsequence: 'Hubungan antar-kelompok di kampus makin panas dan terpecah.',
          protectedValues: ['Kepatuhan kaku pada angka voting'],
          sacrificedValues: ['Kesetaraan warga', 'Persatuan Indonesia', 'Martabat kelompok kecil'],
          unresolvedTension: 'Apakah 51% orang berhak mencabut hak dasar 49% lainnya?',
          philosophicalAnalysis:
            'Pasal 28E dan 28I UUD 1945 serta Sila ke-4 menolak penindasan oleh mayoritas. Dalam Pancasila, hak dasar warga tidak bisa dihapus hanya karena kalah jumlah suara.',
          pancasilaConnection: [
            { sila: 'Sila ke-4', explanation: 'Demokrasi tanpa kebijaksanaan berubah jadi penindasan jumlah.' },
          ],
          reflectionQuestion: 'Di sekitarmu, pernahkah keputusan tampak "sesuai voting" padahal tidak adil bagi kelompok kecil?',
        },
      },
      'end-hikmat-consensus': {
        id: 'end-hikmat-consensus',
        stageLabel: 'Hasil Akhir · Dialog Mengalahkan Salah Paham',
        narrative:
          'Keberanianmu menahan voting dan membuka dialog membongkar kabar bohong. Pekan Budaya malah menjadi acara paling hangat sepanjang sejarah kampus.',
        tensionContext: 'Pemimpin berani meluruskan salah paham daripada ikut arus kemarahan.',
        ending: {
          id: 'end-hikmat-consensus',
          title: 'Kebijaksanaan Mengalahkan Prasangka',
          verdictTag: 'Contoh Demokrasi yang Sehat',
          immediateConsequence: 'Kamu sempat diprotes keras sebelum diskusi membuka fakta sebenarnya.',
          delayedConsequence: 'Aturan kampus menambah jaminan perlindungan bagi semua pentas budaya.',
          protectedValues: ['Hak kelompok kecil', 'Persatuan nyata', 'Kebenaran fakta'],
          sacrificedValues: ['Popularitas sesaat di depan kelompok yang emosi'],
          unresolvedTension: 'Sikap ini menuntut keberanian kehilangan dukungan sementara.',
          philosophicalAnalysis:
            'Sila ke-4 bukan cuma soal hitung suara, melainkan ruang berdiskusi secara masuk akal dan adil untuk meluruskan prasangka.',
          pancasilaConnection: [
            { sila: 'Sila ke-3 & ke-4', explanation: 'Persatuan sejati lahir dari saling menghargai perbedaan.' },
          ],
          reflectionQuestion: 'Beranikah kamu menahan suara mayoritas kalau mereka termakan kabar bohong?',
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
      'Proyek pembangkit listrik bisa menerangi 120 ribu rumah, tapi menenggelamkan tanah warga adat yang belum diajak berunding dengan jujur.',
    context:
      'Sebagai koordinator tim sosial proyek bendungan dan pembangkit listrik daerah, kamu menemukan dokumen "persetujuan warga" ternyata hanya ditandatangani tiga kepala dusun dalam rapat tertutup. Padahal ada 140 keluarga petani adat yang belum paham soal pindah rumah dan kehilangan lahan mata pencaharian.',
    stakeholders: [
      {
        name: 'Pengembang Proyek & Pemda',
        role: 'Pemilik Rencana Proyek',
        motive: 'Mengejar target proyek energi dan dana investasi sebelum akhir tahun.',
      },
      {
        name: 'Tetua & Petani Adat Lembah Hijau',
        role: 'Warga yang Terkena Dampak',
        motive: 'Menjaga sumber air, makam leluhur, dan masa depan anak cucu mereka.',
      },
    ],
    relatedSilas: ['s2', 's4', 's5'],
    difficulty: 'Ekstrem',
    estimatedMinutes: 6,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang keadilan pembangunan dan lingkungan.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Menilai Kelayakan Sosial',
        narrative:
          'Atasan proyek memintamu menandatangani surat persetujuan sosial besok pagi supaya dana bank cepat cair: "Kalau ditunda enam bulan, 120 ribu warga kota tetap kurang listrik dan proyek ini batal. Anggap saja pengorbanan kecil demi kepentingan yang lebih besar."',
        tensionContext:
          'Bolehkah warga lokal dikorbankan demi manfaat orang banyak tanpa pernah diajak sepakat dengan adil?',
        choices: [
          {
            id: 'c1-approve-fast',
            label: 'Tanda tangani saja agar listrik dan lapangan kerja baru cepat terwujud',
            stanceSummary: 'Mengutamakan hasil besar untuk banyak orang tanpa peduli cara yang curang.',
            nextNodeId: 'n2-eviction',
            silaDelta: { s1: 0, s2: -5, s3: -2, s4: -4, s5: -4 },
            immediateReaction: 'Proyek jalan cepat, tapi warga Lembah Hijau baru tahu tanah mereka dilepas saat alat berat datang.',
            tradeOffNote: 'Jadwal proyek lancar, tapi persetujuan warga dimanipulasi.',
          },
          {
            id: 'c1-halt-fpic',
            label:
              'Tolak tanda tangan dan wajibkan diskusi terbuka langsung bersama 140 keluarga warga',
            stanceSummary: 'Menolak proyek yang melanggar hak dan kejujuran kepada warga terdampak.',
            nextNodeId: 'n2-renegotiate',
            silaDelta: { s1: 1, s2: 5, s3: 3, s4: 5, s5: 5 },
            immediateReaction:
              'Atasan marah besar dan mengancam memecatmu, tapi warga akhirnya bisa duduk setara melihat peta dan pilihan pindahan.',
            tradeOffNote: 'Jadwal proyek melambat dan pekerjaanmu ikut terancam.',
          },
        ],
      },
      'n2-eviction': {
        id: 'n2-eviction',
        stageLabel: 'Tahap 2 · Warga Memblokir Jalan',
        narrative:
          'Warga memblokir akses masuk proyek. Sebenarnya mereka tidak menolak listrik masuk, mereka hanya marah karena tidak pernah diajak bicara dan uang ganti ruginya tidak cukup untuk membeli kebun baru.',
        choices: [
          {
            id: 'c2-compensate-late',
            label: 'Bentuk tim penengah independen untuk memperbaiki jumlah ganti rugi warga',
            stanceSummary: 'Berusaha memperbaiki ketidakadilan meski keributan sudah telanjur terjadi.',
            nextNodeId: 'end-mediated-late',
            silaDelta: { s1: 0, s2: 2, s3: 2, s4: 2, s5: 3 },
            immediateReaction: 'Keributan mereda pelan-pelan setelah tanah pengganti yang layak disepakati.',
            tradeOffNote: 'Konflik dan rasa trauma warga sudah terlanjur terjadi.',
          },
        ],
      },
      'n2-renegotiate': {
        id: 'n2-renegotiate',
        stageLabel: 'Tahap 2 · Diskusi Setara dengan Warga',
        narrative:
          'Setelah 4 minggu rapat terbuka, warga mengajukan tiga syarat: atur ulang tinggi bendungan agar makam leluhur tidak tenggelam, beri tanah pengganti yang subur lengkap dengan sertifikat, serta listrik gratis dan beasiswa bagi anak petani.',
        choices: [
          {
            id: 'c2-co-design',
            label: 'Usulkan penyesuaian desain dan kesepakatan adil itu ke pemilik proyek',
            stanceSummary: 'Mengajak warga ikut menentukan nasib pembangunan, bukan sekadar jadi korban.',
            nextNodeId: 'end-just-development',
            silaDelta: { s1: 2, s2: 6, s3: 5, s4: 6, s5: 6 },
            immediateReaction:
              'Walau biaya proyek naik 7%, pengembang setuju karena cara ini mencegah konflik panjang yang jauh lebih mahal.',
            tradeOffNote: 'Jadwal sedikit mundur, tapi proyek berjalan damai tanpa penggusuran paksa.',
          },
        ],
      },
      'end-mediated-late': {
        id: 'end-mediated-late',
        stageLabel: 'Hasil Akhir · Damai Setelah Ribut',
        narrative:
          'Pembangunan tetap lanjut setelah mediasi, tapi rasa tidak percaya warga membekas karena sejak awal mereka tidak diajak bicara.',
        tensionContext: 'Pembangunan yang adil seharusnya tidak dimulai dari cara curang.',
        ending: {
          id: 'end-mediated-late',
          title: 'Kesepakatan Setelah Benturan',
          verdictTag: 'Perbaikan Belum Utuh',
          immediateConsequence: 'Proyek sempat berhenti 4 bulan karena jalan diblokir.',
          delayedConsequence: 'Warga akhirnya menerima ganti rugi yang lebih layak setelah penengah turun tangan.',
          protectedValues: ['Perbaikan nilai ganti rugi'],
          sacrificedValues: ['Kepercayaan awal', 'Ketenangan hidup warga'],
          unresolvedTension: 'Kenapa suara warga sering baru didengar setelah mereka protes?',
          philosophicalAnalysis:
            'Sila ke-5 dan Pasal 33 UUD 1945 bertujuan menyejahterakan rakyat. Tapi kemajuan jadi cacat kalau sejak awal mengabaikan musyawarah (Sila 4) dengan warga yang terdampak langsung.',
          pancasilaConnection: [
            { sila: 'Sila ke-4 & ke-5', explanation: 'Musyawarah dengan warga wajib dilakukan sebelum alat berat turun.' },
          ],
          reflectionQuestion: 'Apakah sebuah proyek pantas disebut sukses jika membuat warga lokal justru makin miskin?',
        },
      },
      'end-just-development': {
        id: 'end-just-development',
        stageLabel: 'Hasil Akhir · Pembangunan yang Adil',
        narrative:
          'Bendungan selesai dibangun dengan dukungan warga setempat. Kini mereka ikut menikmati listrik, tanah subur baru, dan situs leluhurnya tetap aman.',
        tensionContext: 'Kemajuan ekonomi dan keadilan sosial bisa berjalan beriringan.',
        ending: {
          id: 'end-just-development',
          title: 'Pembangunan yang Menghormati Manusia',
          verdictTag: 'Selaras Sila 2, 4, dan 5',
          immediateConsequence: 'Kamu sempat terancam dipecat karena menolak tanda tangan di awal.',
          delayedConsequence: 'Proyek selesai tanpa konflik tanah dan jadi contoh baik bagi daerah lain.',
          protectedValues: ['Martabat warga adat', 'Energi bersih', 'Kelestarian lingkungan'],
          sacrificedValues: ['Target waktu yang terlalu terburu-buru'],
          unresolvedTension: 'Banyak pengambil keputusan lain tidak sabar menjalani diskusi jujur seperti ini.',
          philosophicalAnalysis:
            'Inilah arti Keadilan Sosial (Sila 5): warga kecil bukan tumbal kemajuan, melainkan pemilik sah negeri yang wajib dihormati.',
          pancasilaConnection: [
            { sila: 'Sila ke-2, 4, 5', explanation: 'Warga terdampak diajak bekerja sama secara setara dalam pembangunan.' },
          ],
          reflectionQuestion: 'Bagaimana cara melihat untung-rugi pembangunan dari sudut pandang warga paling kecil?',
        },
      },
    },
  },
  {
    id: 'case-004-expression',
    code: 'KASUS 004',
    domain: 'Ruang Digital',
    title: 'Kebebasan Kritik & Batas Sopan Santun',
    englishTitle: 'The Freedom to Offend',
    tagline:
      'Komik sindiran mahasiswa membongkar dugaan korupsi kampus, tapi ikut memakai simbol agama sehingga memicu kemarahan.',
    context:
      'Seorang mahasiswa seni mengunggah komik sindiran di media sosial untuk mengkritik pengelola kampus yang diduga menyelewengkan dana. Sayangnya, ia memakai simbol keagamaan sehingga beberapa kelompok mahasiswa tersinggung dan menuntutnya dikeluarkan dari kampus. Kamu adalah anggota tim etik yang harus memberi keputusan.',
    stakeholders: [
      {
        name: 'Arya (Pembuat Komik)',
        role: 'Mahasiswa Seni Rupa',
        motive: 'Ingin mengkritik penyalahgunaan uang kampus lewat seni, tanpa niat memicu kebencian.',
      },
      {
        name: 'Kelompok Mahasiswa Pelapor',
        role: 'Pihak yang Tersinggung',
        motive: 'Merasa komik itu merendahkan simbol agama yang mereka hormati.',
      },
    ],
    relatedSilas: ['s1', 's2', 's4'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang kebebasan berpendapat dan saling menghormati.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Tekanan di Ruang Sidang Etik',
        narrative:
          'Di luar gedung rapat, ratusan mahasiswa menuntut Arya langsung dikeluarkan. Di dalam rapat, pers mahasiswa mengingatkan: kalau Arya dikeluarkan gara-gara komik sindiran, tidak akan ada lagi yang berani mengkritik korupsi kampus. Di sisi lain, beberapa gambar di komik itu memang kebablasan menyinggung simbol umat.',
        tensionContext:
          'Bagaimana caranya menjaga hak mengkritik pejabat, sambil tetap melarang penghinaan terhadap keyakinan orang lain?',
        choices: [
          {
            id: 'c1-expel',
            label: 'Keluarkan Arya dari kampus agar massa tenang dan tidak terjadi keributan',
            stanceSummary: 'Mengorbankan kebebasan berpendapat demi meredam tekanan massa.',
            nextNodeId: 'n2-chill',
            silaDelta: { s1: 1, s2: -3, s3: -2, s4: -5, s5: -3 },
            immediateReaction: 'Massa bubar puas, tapi pers mahasiswa langsung diam dan dugaan korupsi tidak lagi dibahas.',
            tradeOffNote: 'Kampus tenang sesaat, tapi orang jadi takut bersuara jujur.',
          },
          {
            id: 'c1-dialogue-distinction',
            label:
              'Tolak pemecatan: lindungi haknya mengkritik korupsi, tapi wajibkan pertemuan terbuka untuk mengklarifikasi dan meminta maaf soal simbol agama',
            stanceSummary: 'Memisahkan kritik yang benar dari cara penyampaian yang keliru.',
            nextNodeId: 'n2-forum',
            silaDelta: { s1: 3, s2: 4, s3: 4, s4: 5, s5: 3 },
            immediateReaction:
              'Kedua pihak awalnya tidak puas: kubu Arya enggan minta maaf, pelapor tetap minta hukuman berat.',
            tradeOffNote: 'Jalan tengah menuntut kedewasaan kedua pihak sehingga sering tidak populer di awal.',
          },
        ],
      },
      'n2-chill': {
        id: 'n2-chill',
        stageLabel: 'Tahap 2 · Dampak yang Muncul Kemudian',
        narrative:
          'Dua bulan setelah Arya dikeluarkan, pemeriksaan membuktikan dugaan penyimpangan dana yang disindir Arya ternyata benar. Tapi kini tidak ada lagi mahasiswa yang berani bersuara.',
        choices: [
          {
            id: 'c2-accept-chill',
            label: 'Jadikan pelajaran pahit bahwa membungkam kritik bisa melindungi kesalahan',
            stanceSummary: 'Menyadari akibat dari rasa takut bersuara.',
            nextNodeId: 'end-silenced-campus',
            silaDelta: { s1: 0, s2: -2, s3: -1, s4: -3, s5: -2 },
            immediateReaction: 'Keberanian mahasiswa untuk mengawasi kampus menurun drastis.',
            tradeOffNote: 'Suasana tenang di luar, tapi masalah besar di dalam dibiarkan.',
          },
        ],
      },
      'n2-forum': {
        id: 'n2-forum',
        stageLabel: 'Tahap 2 · Pertemuan Klarifikasi Terbuka',
        narrative:
          'Dalam diskusi terbuka yang dipandu dengan adil, Arya menjelaskan bahwa kritiknya ditujukan pada pejabat nakal dan meminta maaf karena memakai simbol agama yang menyakiti hati banyak orang. Pihak pelapor akhirnya sepakat ikut mengawal pemeriksaan dana kampus bersama.',
        choices: [
          {
            id: 'c2-seal-accord',
            label: 'Terbitkan aturan yang melindungi kritik terhadap pejabat sekaligus pedoman etika berdiskusi',
            stanceSummary: 'Menyeimbangkan hak berbicara (Pasal 28E) dan kewajiban menghormati orang lain (Pasal 28J).',
            nextNodeId: 'end-mature-expression',
            silaDelta: { s1: 3, s2: 5, s3: 5, s4: 6, s5: 4 },
            immediateReaction: 'Tim etik mengeluarkan keputusan adil yang bisa diterima banyak pihak.',
            tradeOffNote: 'Butuh kepala dingin untuk memisahkan isi kritik dari rasa emosi.',
          },
        ],
      },
      'end-silenced-campus': {
        id: 'end-silenced-campus',
        stageLabel: 'Hasil Akhir · Tenang Tapi Membungkam Kebenaran',
        narrative:
          'Menghukum pengkritik karena tekanan massa bukan hanya merusak kebebasan berbicara, tapi juga membuat penyimpangan dana aman tanpa pengawasan.',
        tensionContext: 'Ketika isu sensitif dimanfaatkan untuk menutupi kesalahan besar.',
        ending: {
          id: 'end-silenced-campus',
          title: 'Tenang yang Membungkam Suara Jujur',
          verdictTag: 'Hak Berpendapat Melemah',
          immediateConsequence: 'Massa di gerbang kampus langsung bubar.',
          delayedConsequence: 'Penyimpangan uang tidak terkontrol dan mahasiswa takut kritis.',
          protectedValues: ['Ketenangan sesaat'],
          sacrificedValues: ['Hak berpendapat (Pasal 28E UUD 1945)', 'Pengawasan publik'],
          unresolvedTension: 'Siapa yang sebenarnya diuntungkan saat pengkritik korupsi dihukum lebih keras daripada pelakunya?',
          philosophicalAnalysis:
            'Pancasila melindungi hak warga untuk mengawasi uang bersama. Membungkam kritik hanya demi meredam keributan merusak jiwa Sila ke-4.',
          pancasilaConnection: [
            { sila: 'Sila ke-4 & Pasal 28E', explanation: 'Kritik yang jujur membuat penguasa tetap bertanggung jawab.' },
          ],
          reflectionQuestion: 'Bagaimana cara merespons karya yang menyinggung perasaan tanpa mematikan kritik keadilannya?',
        },
      },
      'end-mature-expression': {
        id: 'end-mature-expression',
        stageLabel: 'Hasil Akhir · Bebas Tapi Tetap Sopan',
        narrative:
          'Pemeriksaan dugaan korupsi tetap jalan sampai tuntas, sementara permintaan maaf tulus meredakan sakit hati warga beragama.',
        tensionContext: 'Seimbang antara kebebasan berpendapat dan saling menghargai.',
        ending: {
          id: 'end-mature-expression',
          title: 'Bebas Berpendapat dengan Tata Krama',
          verdictTag: 'Seimbang Pasal 28E & 28J',
          immediateConsequence: 'Arya tidak dikeluarkan dan hak mengkritik tetap dilindungi.',
          delayedConsequence: 'Terbentuk budaya kritik yang tajam ke kesalahan pejabat tapi tetap sopan ke sesama warga.',
          protectedValues: ['Kebebasan mengkritik', 'Rasa hormat antar-agama', 'Pengawasan dana'],
          sacrificedValues: ['Keinginan balas dendam dari kedua kubu'],
          unresolvedTension: 'Batas antara sindiran tajam dan penghinaan tidak selalu mudah ditentukan.',
          philosophicalAnalysis:
            'Pasal 28E dan 28J UUD 1945 berjalan bersama: kita bebas mengkritik, tapi tetap punya kewajiban menghormati keyakinan dan perasaan orang lain.',
          pancasilaConnection: [
            { sila: 'Sila ke-1, 2, 4', explanation: 'Menyatukan keberanian mengkritik dengan adab menghormati sesama.' },
          ],
          reflectionQuestion: 'Sudahkah kita bisa membedakan "mengkritik perilaku pejabat" dari "menghina keyakinan orang"?',
        },
      },
    },
  },
  {
    id: 'case-005-compassion',
    code: 'KASUS 005',
    domain: 'Hukum & Kemanusiaan',
    title: 'Aturan Tegas atau Rasa Kasihan?',
    englishTitle: 'Justice or Compassion?',
    tagline:
      'Petugas kebersihan mengambil susu bantuan bencana untuk cucunya yang kekurangan gizi. Aturan gudang mewajibkan lapor polisi.',
    context:
      'Ibu Ratna (56), pekerja kebersihan kontrak di posko bencana, ketahuan kamera mengambil 2 kaleng susu bayi senilai Rp240.000. Ia mengaku cucunya yang yatim piatu sedang sakit gizi buruk, sementara gajinya sudah dua bulan belum dibayar oleh perusahaan penyalur kerja.',
    stakeholders: [
      {
        name: 'Ibu Ratna',
        role: 'Pekerja Kebersihan Kontrak',
        motive: 'Ingin menyelamatkan cucunya yang sakit di tengah gaji yang ditunggak.',
      },
      {
        name: 'Kepala Gudang Logistik',
        role: 'Penanggung Jawab Barang Bantuan',
        motive: 'Takut disalahkan kalau dianggap membiarkan pencurian barang bantuan.',
      },
    ],
    relatedSilas: ['s2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang keadilan bagi rakyat kecil.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Menangani Pelanggaran',
        narrative:
          'Kepala gudang sudah menyiapkan surat laporan ke polisi. Ibu Ratna menangis gemetar: "Saya siap berhenti kerja, Pak, asal jangan dipenjara... siapa yang merawat cucu saya?" Saat kamu mengecek berkas, kamu justru menemukan perusahaan penyalur sudah 7 minggu tidak membayar gaji pekerja kebersihan tanpa sanksi apa pun.',
        tensionContext:
          'Mengambil barang orang memang melanggar aturan. Tapi mempenjarakan orang yang terpaksa karena gajinya ditahan jelas terasa sangat tidak adil.',
        choices: [
          {
            id: 'c1-police',
            label: 'Laporkan ke polisi sesuai aturan tertulis agar gudang tetap disiplin',
            stanceSummary: 'Menjalankan aturan mentah-mentah tanpa melihat sebab kejadian.',
            nextNodeId: 'end-cold-statute',
            silaDelta: { s1: -1, s2: -6, s3: -2, s4: -1, s5: -4 },
            immediateReaction: 'Ibu Ratna dibawa polisi. Nantinya masyarakat luas memprotes keputusan yang dianggap kejam ini.',
            tradeOffNote: 'Aturan tertulis terpenuhi, tapi keadilan kemanusiaan gagal.',
          },
          {
            id: 'c1-restorative-system',
            label:
              'Jangan dipenjara: ganti kerugian barangnya bersama-sama, laporkan perusahaan yang menunggak gaji, dan urus bantuan gizi resmi untuk cucunya',
            stanceSummary: 'Menyelesaikan akar masalah sekaligus tetap menjaga kedisiplinan barang gudang.',
            nextNodeId: 'end-humane-justice',
            silaDelta: { s1: 2, s2: 6, s3: 3, s4: 4, s5: 6 },
            immediateReaction:
              'Gudang tetap mencatat penggantian barang supaya tidak jadi kebiasaan buruk, sementara tunggakan gaji diusut dinas tenaga kerja.',
            tradeOffNote: 'Memang butuh usaha lebih repot dibanding sekadar melapor polisi.',
          },
        ],
      },
      'end-cold-statute': {
        id: 'end-cold-statute',
        stageLabel: 'Hasil Akhir · Tegas ke Orang Kecil',
        narrative:
          'Kasus Rp240 ribu diproses panjang di kantor polisi, sementara perusahaan yang menunggak jutaan rupiah gaji pekerja kecil tetap bebas beroperasi.',
        tensionContext: 'Ketika aturan tidak mau melihat penderitaan nyata di lapangan.',
        ending: {
          id: 'end-cold-statute',
          title: 'Aturan yang Melukai Keadilan',
          verdictTag: 'Terlalu Kaku',
          immediateConsequence: 'Prosedur laporan barang hilang berjalan sesuai buku.',
          delayedConsequence: 'Keluarga miskin makin hancur dan warga tidak percaya lagi pada keadilan.',
          protectedValues: ['Kepatuhan buta pada tulisan aturan'],
          sacrificedValues: ['Martabat manusia', 'Keadilan sosial yang nyata'],
          unresolvedTension: 'Kenapa hukum cepat menghukum orang lapar, tapi lambat menindak penunggak gaji?',
          philosophicalAnalysis:
            'Pasal 34 UUD 1945 serta Sila ke-2 dan ke-5 menegaskan negara wajib melindungi warga miskin, bukan menjadikan aturan sebagai alat menghancurkan mereka.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Aturan tanpa kepekaan kemanusiaan hanya menciptakan ketidakadilan baru.' },
          ],
          reflectionQuestion: 'Kalau aturan tertulis memaksa kita menyiksa orang kelaparan, aturan atau cara kita menerapkannya yang salah?',
        },
      },
      'end-humane-justice': {
        id: 'end-humane-justice',
        stageLabel: 'Hasil Akhir · Menyelesaikan Akar Masalah',
        narrative:
          'Barang gudang tetap diganti secara terbuka agar disiplin terjaga tanpa penjara. Gaji Ibu Ratna dan rekan-rekannya akhirnya dibayar lunas, dan cucunya masuk program bantuan gizi resmi.',
        tensionContext: 'Berbelas kasih bukan berarti membiarkan pelanggaran, tapi membereskan penyebabnya.',
        ending: {
          id: 'end-humane-justice',
          title: 'Keadilan yang Membereskan Masalah',
          verdictTag: 'Keadilan ala Pancasila',
          immediateConsequence: 'Aset gudang kembali utuh dan Ibu Ratna tidak jadi dipenjara.',
          delayedConsequence: 'Semua pekerja kebersihan menerima gaji yang sempat tertahan.',
          protectedValues: ['Martabat manusia', 'Hak upah pekerja kecil', 'Disiplin gudang'],
          sacrificedValues: ['Cara instan lempar masalah ke polisi'],
          unresolvedTension: 'Perlu batasan jelas agar keringanan ini tidak disalahgunakan pencuri profesional.',
          philosophicalAnalysis:
            'Inilah keadilan sosial Pancasila: tetap ada tanggung jawab, tanpa kekejaman, sambil melindungi pekerja kecil dari kesewenang-wenangan.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Menyatukan rasa kemanusiaan dengan pemenuhan hak ekonomi warga.' },
          ],
          reflectionQuestion: 'Apa yang harus dilakukan agar tidak ada warga yang terpaksa mencuri demi memberi makan anak?',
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
      'Atasanmu menyisihkan pelamar kerja karena asal daerah dan agama. Padahal penilaian pengangkatan pegawai tetapmu tinggal 2 minggu lagi.',
    context:
      'Kamu staf HR junior yang masih kontrak. Dua minggu lagi Manajer Operasional akan menandatangani surat pengangkatanmu sebagai pegawai tetap. Hari ini kamu mendengar langsung manajer itu menyuruh tim membuang CV pelamar dari Indonesia Timur dan pelamar berhijab karena dianggap "bikin repot komunikasi tim".',
    stakeholders: [
      {
        name: 'Manajer Operasional',
        role: 'Penentu Kontrak Tetapmu',
        motive: 'Lebih suka tim yang seragam berdasarkan prasangka pribadi.',
      },
      {
        name: 'Para Pelamar Kerja',
        role: 'Warga Negara Pencari Kerja',
        motive: 'Ingin dinilai secara adil berdasarkan kemampuan, bukan asal daerah atau agama.',
      },
    ],
    relatedSilas: ['s1', 's2', 's3'],
    difficulty: 'Ekstrem',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang keberanian menolak diskriminasi di tempat kerja.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Di Meja Seleksi',
        narrative:
          'Rekan kerjamu berbisik: "Diam saja dulu dua minggu ini. Nanti kalau kamu sudah jadi pegawai tetap, baru pelan-pelan perbaiki dari dalam." Sementara satu berkas pelamar terbaik dari Ambon baru saja dimasukkan ke tumpukan "tidak lolos".',
        tensionContext: 'Bolehkah kita menunda bersuara melawan ketidakadilan demi keamanan pekerjaan sendiri?',
        choices: [
          {
            id: 'c1-stay-quiet',
            label: 'Diam dulu sampai diangkat jadi pegawai tetap agar posisimu aman',
            stanceSummary: 'Menyelamatkan diri dan penghasilan dulu sebelum bertindak.',
            nextNodeId: 'n2-after-sk',
            silaDelta: { s1: -1, s2: -3, s3: -3, s4: -1, s5: -2 },
            immediateReaction: 'Kontrak tetapmu aman, tapi pelamar terbaik yang berhak lolos kehilangan kesempatannya.',
            tradeOffNote: 'Kamu aman, tapi korban diskriminasi menanggung kerugiannya.',
          },
          {
            id: 'c1-document-speak',
            label:
              'Simpan bukti perintah itu secara rapi, lalu laporkan ke pimpinan lebih tinggi lengkap dengan nilai tes pelamar',
            stanceSummary: 'Berani mengambil risiko demi kesempatan kerja yang adil.',
            nextNodeId: 'n2-board',
            silaDelta: { s1: 2, s2: 5, s3: 5, s4: 3, s5: 5 },
            immediateReaction: 'Manajer marah besar saat pimpinan meminta pemeriksaan ulang semua daftar pelamar.',
            tradeOffNote: 'Status pegawai tetapmu langsung berada di ujung tanduk.',
          },
        ],
      },
      'n2-after-sk': {
        id: 'n2-after-sk',
        stageLabel: 'Tahap 2 · Setelah Kontrak Aman',
        narrative:
          'Sebulan kemudian kamu resmi jadi pegawai tetap. Saat melihat pelamar dari daerah lain kembali disisihkan, manajer mengingatkan: "Kita ini sudah lama satu tim, jangan bikin ribut."',
        choices: [
          {
            id: 'c2-speak-now',
            label: 'Usulkan sistem seleksi tanpa nama, foto, dan asal daerah kepada pimpinan',
            stanceSummary: 'Akhirnya bertindak lewat perbaikan sistem seleksi.',
            nextNodeId: 'end-delayed-reform',
            silaDelta: { s1: 1, s2: 2, s3: 3, s4: 2, s5: 3 },
            immediateReaction: 'Pimpinan menyetujui uji coba seleksi tertutup itu tanpa membuka kasus lama.',
            tradeOffNote: 'Pelamar berikutnya terbantu, tapi korban pertama tidak pernah dapat keadilan.',
          },
        ],
      },
      'n2-board': {
        id: 'n2-board',
        stageLabel: 'Tahap 2 · Keputusan Pimpinan',
        narrative:
          'Pimpinan terkejut melihat nilai tes teknis pelamar yang disisihkan ternyata sangat tinggi. Mereka menetapkan aturan anti-diskriminasi yang tegas. Hubunganmu dengan manajer jadi dingin, tapi penilaian kontrakmu dipindahkan langsung ke HR Pusat.',
        choices: [
          {
            id: 'c2-stand-firm',
            label: 'Terima pemindahan atasan itu dan bantu susun aturan seleksi yang adil',
            stanceSummary: 'Tetap teguh pada prinsip di tengah tekanan.',
            nextNodeId: 'end-courageous-stand',
            silaDelta: { s1: 2, s2: 6, s3: 6, s4: 4, s5: 5 },
            immediateReaction: 'Pelamar terbaik akhirnya dipanggil wawancara secara adil.',
            tradeOffNote: 'Suasana kerja sempat tegang, tapi keadilan berhasil ditegakkan.',
          },
        ],
      },
      'end-delayed-reform': {
        id: 'end-delayed-reform',
        stageLabel: 'Hasil Akhir · Berbenah Setelah Aman',
        narrative:
          'Cara seleksi ke depan membaik, tapi rasa bersalah karena dulu membiarkan korban pertama tersingkir tetap tersisa.',
        tensionContext: 'Kenyataan pahit pekerja yang takut kehilangan mata pencaharian.',
        ending: {
          id: 'end-delayed-reform',
          title: 'Menunggu Aman Sebelum Bersuara',
          verdictTag: 'Berhati-hati di Awal, Berbenah Belakangan',
          immediateConsequence: 'Pekerjaan dan penghasilanmu aman di awal.',
          delayedConsequence: 'Seleksi kerja membaik untuk gelombang pelamar berikutnya.',
          protectedValues: ['Keamanan ekonomi pribadi', 'Perbaikan sistem di kemudian hari'],
          sacrificedValues: ['Keadilan untuk pelamar pertama'],
          unresolvedTension: 'Sejauh mana kebutuhan bertahan hidup bisa memaklumi sikap diam saat ada ketidakadilan?',
          philosophicalAnalysis:
            'Pancasila paham bahwa berani bersuara itu ada harganya. Meski begitu, kita tetap diajak melihat siapa yang dirugikan saat kita memilih diam.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-3', explanation: 'Diskriminasi daerah dan agama merusak persatuan dan rasa adil.' },
          ],
          reflectionQuestion: 'Apakah sikapmu tetap sama kalau berkas kamu atau keluargamu sendiri yang dibuang?',
        },
      },
      'end-courageous-stand': {
        id: 'end-courageous-stand',
        stageLabel: 'Hasil Akhir · Berani Menolak Diskriminasi',
        narrative:
          'Dengan bukti jelas dan keberanian tidak tinggal diam, kamu membuktikan Persatuan Indonesia dimulai dari kesempatan kerja yang adil bagi semua.',
        tensionContext: 'Keberanian bersuara butuh perlindungan aturan yang jelas di kantor.',
        ending: {
          id: 'end-courageous-stand',
          title: 'Berdiri Saat Diam Lebih Menguntungkan',
          verdictTag: 'Berani & Adil (Sila 2 & 3)',
          immediateConsequence: 'Kamu sempat menghadapi tekanan langsung dari atasan.',
          delayedConsequence: 'Kesempatan kerja adil kembali berjalan dan aturan anti-diskriminasi ditegakkan.',
          protectedValues: ['Kesetaraan warga', 'Seleksi berdasarkan kemampuan', 'Keberagaman tim'],
          sacrificedValues: ['Kenyamanan hubungan dengan atasan'],
          unresolvedTension: 'Sayangnya tidak semua perusahaan punya pimpinan yang mau melindungi karyawan pelapor.',
          philosophicalAnalysis:
            'Sila ke-1, 2, dan 3 meminta kita aktif menolak perlakuan beda-beda berdasarkan suku, daerah, atau agama.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-3', explanation: 'Semua warga berhak dinilai adil tanpa prasangka identitas.' },
          ],
          reflectionQuestion: 'Aturan perlindungan apa yang harus ada supaya karyawan kontrak berani melapor kecurangan?',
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
      'Sistem AI penyeleksi beasiswa memberi skor rendah bagi pelamar dari daerah terpencil. Peluncuran aplikasi tinggal besok.',
    context:
      'Kamu bekerja sebagai pembuat sistem data di perusahaan teknologi pendidikan. Kamu menemukan program AI penyeleksi beasiswa diam-diam menurunkan skor pelajar dari daerah tertinggal, terdepan, dan terluar (3T) hanya karena data lamanya lebih banyak berasal dari kota besar dengan internet cepat.',
    stakeholders: [
      {
        name: 'Pimpinan Produk',
        role: 'Penanggung Jawab Peluncuran',
        motive: 'Ingin aplikasi cepat rilis besok supaya investor senang, dengan janji diperbaiki bulan depan.',
      },
      {
        name: 'Calon Penerima dari Daerah 3T',
        role: 'Pelajar yang Terkena Dampak',
        motive: 'Ingin dinilai dari prestasi, bukan dirugikan oleh alamat tempat tinggal.',
      },
    ],
    relatedSilas: ['s2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang keadilan teknologi dan AI.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Malam Sebelum Rilis',
        narrative:
          'Pimpinan produk mengirim pesan: "Gelombang pertama cuma 5.000 pendaftar. Kita rilis saja dulu besok biar investor senang, bulan depan baru kita betulkan hitungannya." Padahal gelombang pertama itu satu-satunya seleksi beasiswa tahun ini.',
        tensionContext: 'Apakah mengejar target jadwal rilis layak mengorbankan masa depan ribuan pelajar daerah?',
        choices: [
          {
            id: 'c1-ship-fast',
            label: 'Biarkan rilis besok dan perbaiki sistemnya bulan depan saja',
            stanceSummary: 'Mengutamakan kecepatan bisnis di atas keadilan pelamar.',
            nextNodeId: 'end-biased-deploy',
            silaDelta: { s1: 0, s2: -4, s3: -3, s4: -2, s5: -6 },
            immediateReaction: 'Investor memuji ketepatan jadwal, tapi ribuan pelajar daerah langsung gagal otomatis tanpa penjelasan.',
            tradeOffNote: 'Ketidakadilan tertutup rapi seolah-olah itu "hasil objektif komputer".',
          },
          {
            id: 'c1-block-audit',
            label:
              'Minta tunda rilis 3 hari untuk memperbaiki sistem dan tambah pengecekan manual bagi pelajar daerah 3T',
            stanceSummary: 'Memastikan teknologi tetap adil bagi manusia.',
            nextNodeId: 'end-ethical-ai',
            silaDelta: { s1: 1, s2: 5, s3: 4, s4: 4, s5: 6 },
            immediateReaction: 'Rapat darurat berjalan panas sampai dini hari, tapi pimpinan teknis akhirnya setuju menunda 3 hari.',
            tradeOffNote: 'Jadwal promosi bergeser sedikit, tapi seleksi beasiswa jadi adil.',
          },
        ],
      },
      'end-biased-deploy': {
        id: 'end-biased-deploy',
        stageLabel: 'Hasil Akhir · Ketidakadilan yang Otomatis',
        narrative:
          'Teknologi yang seharusnya membantu meratakan kesempatan malah memperlebar jurang antara kota dan daerah.',
        tensionContext: 'Komputer tidak otomatis adil kalau data yang dipakai sejak awal sudah berat sebelah.',
        ending: {
          id: 'end-biased-deploy',
          title: 'Ketidakadilan di Balik Mesin',
          verdictTag: 'Gagal Menjaga Etika Teknologi',
          immediateConsequence: 'Target peluncuran tercapai tepat waktu.',
          delayedConsequence: 'Beasiswa tahun ini didominasi pelajar kota besar, sementara pelajar daerah terpencil tersingkir.',
          protectedValues: ['Kecepatan jadwal bisnis'],
          sacrificedValues: ['Keadilan antar-daerah', 'Tanggung jawab teknologi'],
          unresolvedTension: 'Kenapa keputusan komputer sering lebih sulit diprotes daripada keputusan manusia?',
          philosophicalAnalysis:
            'Teknologi dan AI wajib dipakai untuk membantu manusia (Sila 2) dan memperkecil ketimpangan (Sila 5), bukan mengunci peluang pelajar daerah.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Teknologi tidak boleh berubah menjadi alat diskriminasi tersembunyi.' },
          ],
          reflectionQuestion: 'Kalau AI merugikan orang secara tidak adil, siapa yang seharusnya bertanggung jawab?',
        },
      },
      'end-ethical-ai': {
        id: 'end-ethical-ai',
        stageLabel: 'Hasil Akhir · Teknologi yang Adil',
        narrative:
          'Penundaan 3 hari berhasil menghapus perhitungan alamat yang merugikan dan menambahkan pengecekan langsung oleh tim manusia.',
        tensionContext: 'Inovasi tetap bisa jalan beriringan dengan rasa keadilan kalau kita berani jujur.',
        ending: {
          id: 'end-ethical-ai',
          title: 'Teknologi Tunduk pada Hati Nurani',
          verdictTag: 'Inovasi yang Adil',
          immediateConsequence: 'Peluncuran mundur 3 hari dan sempat diprotes tim pemasaran.',
          delayedConsequence: 'Jumlah penerima beasiswa dari daerah timur naik sesuai prestasi asli mereka.',
          protectedValues: ['Keadilan sistem AI', 'Kesempatan setara bagi daerah 3T', 'Kejujuran teknologi'],
          sacrificedValues: ['Kenyamanan mengejar tanggal peluncuran'],
          unresolvedTension: 'Sistem tetap harus dicek rutin karena masalah baru bisa muncul dari data berikutnya.',
          philosophicalAnalysis:
            'Berani menunda peluncuran demi mengecek keadilan adalah wujud nyata Pancasila di era digital.',
          pancasilaConnection: [
            { sila: 'Sila ke-2 & ke-5', explanation: 'Memastikan AI memberi manfaat adil bagi seluruh wilayah Indonesia.' },
          ],
          reflectionQuestion: 'Syarat etis apa yang wajib dipenuhi sebelum AI dipakai menentukan nasib orang?',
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
      'Paman yang dulu membiayai kuliahmu menawarkan proyek daerah lewat "orang dalam" untuk membantu usahamu.',
    context:
      'Kamu merintis usaha konsultan teknik kecil bersama tiga teman lulusan baru dan sedang kesulitan membayar sewa kantor. Saat makan malam keluarga, Pamanmu yang bekerja sebagai pejabat proyek daerah menawarkan pekerjaan mengawasi pembangunan jalan senilai Rp600 juta, asalkan kamu menaikkan harga 15% untuk dibagi sebagai "uang terima kasih keluarga".',
    stakeholders: [
      {
        name: 'Paman (Pejabat Daerah)',
        role: 'Keluarga yang Pernah Menolongmu',
        motive: 'Menganggap memberi proyek ke keponakan sebagai cara membalas dan membantu keluarga.',
      },
      {
        name: 'Masyarakat Pengguna Jalan',
        role: 'Pembayar Pajak & Warga',
        motive: 'Berharap mendapat jalan yang aman dan awet sesuai uang pajak yang dibayarkan.',
      },
    ],
    relatedSilas: ['s1', 's2', 's5'],
    difficulty: 'Kompleks',
    estimatedMinutes: 5,
    startNodeId: 'n1',
    sourceNote: 'Cerita simulasi fiksi tentang nepotisme dan budaya balas budi.',
    nodes: {
      n1: {
        id: 'n1',
        stageLabel: 'Tahap 1 · Tawaran di Meja Keluarga',
        narrative:
          'Pamanmu menepuk bahumu: "Kalau bukan kamu yang ambil, perusahaan lain juga bakal kasih setoran lebih gede. Setidaknya kamu orang baik, kerjaan tetap beres dan kantormu selamat." Ibumu ikut menatap berharap supaya kamu tidak mengecewakan paman yang dulu membiayai kuliahmu.',
        tensionContext:
          'Rasa berterima kasih ke keluarga berhadapan langsung dengan larangan korupsi dan nepotisme.',
        choices: [
          {
            id: 'c1-refuse-respectfully',
            label:
              'Tolak tawaran orang dalam dan tambahan 15% itu dengan sopan; bilang ingin ikut lelang jujur atau cari klien swasta saja',
            stanceSummary: 'Memisahkan rasa balas budi keluarga dari uang pajak masyarakat.',
            nextNodeId: 'end-clean-boundary',
            silaDelta: { s1: 2, s2: 4, s3: 2, s4: 3, s5: 6 },
            immediateReaction:
              'Suasana makan malam langsung dingin dan canggung. Pamanmu tersinggung karena niatnya ditolak.',
            tradeOffNote: 'Kantormu tetap harus berjuang keras tiga bulan lagi, tapi bersih dari suap.',
          },
          {
            id: 'c1-take-compromise',
            label:
              'Terima proyeknya dengan niat bekerja sebaik mungkin sambil tetap memberi 15% sebagai tanda terima kasih',
            stanceSummary: 'Menganggap niat baik bisa dilakukan lewat jalur yang curang.',
            nextNodeId: 'end-nepotism-trap',
            silaDelta: { s1: -3, s2: -3, s3: -2, s4: -4, s5: -6 },
            immediateReaction: 'Sewa kantor lunas, tapi kini kamu sudah ikut terikat dalam persekongkolan proyek.',
            tradeOffNote: 'Sekali ikut bermain suap, menolak permintaan berikutnya hampir mustahil.',
          },
        ],
      },
      'end-clean-boundary': {
        id: 'end-clean-boundary',
        stageLabel: 'Hasil Akhir · Batas Jelas Antara Keluarga & Uang Rakyat',
        narrative:
          'Kamu tetap membalas kebaikan pamanmu dengan menghormati dan merawat keluarga lewat rezeki halal, sambil menolak memakai uang pajak rakyat sebagai alat balas budi.',
        tensionContext: 'Menjaga kejujuran sering terasa sepi saat budaya "orang dalam" dianggap biasa.',
        ending: {
          id: 'end-clean-boundary',
          title: 'Balas Budi Tanpa Mengorbankan Uang Rakyat',
          verdictTag: 'Anti-Korupsi & Jujur',
          immediateConsequence: 'Hubungan keluarga sempat tegang dan usaha berjalan lebih pelan.',
          delayedConsequence: 'Usahamu tumbuh sehat karena kemampuan asli tanpa tersandera utang budi proyek.',
          protectedValues: ['Uang rakyat', 'Kualitas jalan yang aman', 'Kemandirian usaha'],
          sacrificedValues: ['Jalan pintas keuangan', 'Kenyamanan makan malam keluarga'],
          unresolvedTension: 'Kenapa budaya balas budi sering disalahpahami sebagai kewajiban melanggar aturan?',
          philosophicalAnalysis:
            'Korupsi dan nepotisme sering menyamar sebagai "tolong keluarga". Padahal dalam Sila ke-5, uang negara adalah hak seluruh warga, bukan untuk dibagi di meja makan.',
          pancasilaConnection: [
            { sila: 'Sila ke-1 & ke-5', explanation: 'Menjaga rezeki tetap bersih dan adil bagi semua pembayar pajak.' },
          ],
          reflectionQuestion: 'Bagaimana cara membalas jasa keluarga yang membesarkan kita tanpa ikut praktik KKN?',
        },
      },
      'end-nepotism-trap': {
        id: 'end-nepotism-trap',
        stageLabel: 'Hasil Akhir · Jerat Awal Korupsi',
        narrative:
          'Setahun kemudian proyek kedua datang dengan permintaan mengurangi ketebalan aspal agar setoran cukup. Saat kamu menolak, pamanmu mengungkit bukti pembagian 15% tahun lalu.',
        tensionContext: 'Tidak ada korupsi yang "bersih"; kompromi pertama akan mengikat masa depanmu.',
        ending: {
          id: 'end-nepotism-trap',
          title: 'Tersandera Balas Budi',
          verdictTag: 'Kejujuran Tergerus',
          immediateConsequence: 'Masalah sewa kantor selesai sementara.',
          delayedConsequence: 'Jalan cepat rusak membahayakan warga dan kamu tidak bebas lagi menolak kecurangan.',
          protectedValues: ['Kenyamanan usaha jangka pendek'],
          sacrificedValues: ['Kejujuran kerja', 'Keselamatan pengguna jalan', 'Keadilan sosial'],
          unresolvedTension: 'Di titik mana orang baik berubah jadi bagian dari sistem korupsi?',
          philosophicalAnalysis:
            'Banyak orang terjebak KKN bukan karena berniat jahat sejak awal, tapi karena merasa "sekali ini saja" demi keluarga. Sila ke-5 mengajak kita tegas sejak pintu pertama.',
          pancasilaConnection: [
            { sila: 'Sila ke-5', explanation: 'Setiap rupiah pajak yang dibelokkan mengambil hak warga atas jalan yang layak.' },
          ],
          reflectionQuestion: 'Apa tanda awal bahwa sebuah "bantuan" sebenarnya adalah jebakan korupsi?',
        },
      },
    },
  },
];
