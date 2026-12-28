/**
 * Lightweight, Swiss-Nusantara editorial infographics for Peta Pengetahuan.
 * Pure semantic HTML + thin-stroke SVG matching #F9F8F5 / #161616 / #B91C1C / #8F6B24 / #166534.
 */

export function EtymologyDiagram() {
  const milestones = [
    { year: 'Abad XIV', label: 'Kitab Negarakertagama & Sutasoma', note: 'Lima pedoman moral Nusantara' },
    { year: '1 Jun 1945', label: 'Pidato Ir. Soekarno (BPUPKI)', note: 'Philosophische grondslag' },
    { year: '18 Agu 1945', label: 'Pembukaan UUD 1945', note: 'Dasar hukum negara resmi' },
  ];

  return (
    <div className="space-y-8">
      {/* PAÑCA + ŚĪLA Formula */}
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-4 items-center border-y border-[#161616]/[0.12] py-8">
        <div className="sm:col-span-4 space-y-2 text-center sm:text-left">
          <p className="text-xs tracking-normal text-[#8F6B24] font-semibold">
            Sanskerta · Akar 01
          </p>
          <p className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-tight pt-1 text-[#161616]">
            Pañca
          </p>
          <p className="text-sm text-[#57534E]">Lima asas pokok</p>
        </div>

        <div className="sm:col-span-1 flex justify-center" aria-hidden="true">
          <span className="font-serif text-3xl text-[#B91C1C]">+</span>
        </div>

        <div className="sm:col-span-3 space-y-2 text-center sm:text-left">
          <p className="text-xs tracking-normal text-[#8F6B24] font-semibold">
            Sanskerta · Akar 02
          </p>
          <p className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-tight pt-1 text-[#161616]">
            Śīla
          </p>
          <p className="text-sm text-[#57534E]">Batu sendi / dasar etis</p>
        </div>

        <div className="sm:col-span-1 flex justify-center" aria-hidden="true">
          <span className="font-serif text-3xl text-[#161616]/40">=</span>
        </div>

        <div className="sm:col-span-2 text-center sm:text-right space-y-2">
          <p className="text-xs tracking-normal text-[#B91C1C] font-semibold">
            Makna Utuh
          </p>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#B91C1C] leading-tight pt-1">
            Lima Dasar
          </p>
        </div>
      </div>

      {/* Horizontal evolution trace */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {milestones.map((m, idx) => (
          <div key={m.year} className="relative flex flex-col gap-1.5 pl-4 border-l border-[#161616]/15">
            <span
              className={`absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full ${
                idx === 2 ? 'bg-[#B91C1C]' : 'bg-[#8F6B24]'
              }`}
              aria-hidden="true"
            />
            <span className="text-xs tracking-normal text-[#8F6B24] font-medium tabular-nums">
              {m.year}
            </span>
            <p className="text-sm font-medium text-[#161616] text-pretty">
              {m.label}
            </p>
            <p className="text-xs text-[#57534E]">{m.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ValuePyramidSvg() {
  const tiers = [
    {
      num: '01',
      label: 'Nilai Dasar',
      title: 'Prinsip Tetap di Pembukaan UUD 1945',
      desc: 'Kelima nilai inti Pancasila yang tidak berubah: ketuhanan, kemanusiaan, persatuan, musyawarah, dan keadilan.',
      stepClass: 'bg-[#B91C1C] text-[#FFFFFF]',
      metaClass: 'text-[#FFFFFF]/80',
      bodyClass: 'text-[#FFFFFF]/90',
    },
    {
      num: '02',
      label: 'Nilai Instrumental',
      title: 'Aturan Hukum & Kebijakan',
      desc: 'Pasal UUD, undang-undang, dan aturan pemerintah yang menerjemahkan nilai dasar agar relevan dengan zaman.',
      stepClass: 'bg-[#FFFFFF] text-[#161616] border border-[#161616]/15',
      metaClass: 'text-[#8F6B24]',
      bodyClass: 'text-[#57534E]',
    },
    {
      num: '03',
      label: 'Nilai Praksis',
      title: 'Tindakan Nyata Warga',
      desc: 'Wujud nyata dalam keseharian: jujur, toleran, gotong royong, dan bersikap adil kepada sesama.',
      stepClass: 'bg-[#F2EFE9] text-[#161616] border border-[#161616]/12',
      metaClass: 'text-[#57534E]',
      bodyClass: 'text-[#57534E]',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161616]">
          Tiga Lapisan Nilai Pancasila
        </h3>
        <p className="text-sm sm:text-base text-[#57534E]">
          Dari prinsip dasar yang tetap hingga kebiasaan warga sehari-hari.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {tiers.map((tier) => (
          <div
            key={tier.num}
            className={`rounded-xl p-6 flex flex-col justify-between gap-4 ${tier.stepClass}`}
          >
            <div className="space-y-2.5">
              <p className={`text-xs font-bold tabular-nums tracking-wide ${tier.metaClass}`}>
                {tier.num} · {tier.label}
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                {tier.title}
              </p>
            </div>
            <p className={`text-sm leading-relaxed ${tier.bodyClass}`}>
              {tier.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IdeologyContrastTable() {
  const rows = [
    {
      aspect: 'Sumber Nilai',
      open: 'Tumbuh dari budaya, sejarah, dan kesepakatan rakyat Indonesia sendiri.',
      closed: 'Disusun dari teori satu kelompok, lalu dipaksakan ke seluruh warga.',
    },
    {
      aspect: 'Ruang Diskusi',
      open: 'Boleh dibahas, dikritik, dan disesuaikan dengan tantangan zaman.',
      closed: 'Hanya boleh ada satu tafsir resmi; perbedaan pendapat dibungkam.',
    },
    {
      aspect: 'Contoh Nyata',
      open: 'Pada 1998, TAP MPR XVIII mencabut tafsir tunggal P4 agar warga bebas berpikir.',
      closed: 'Warga dipaksa menghafal slogan resmi tanpa ruang bertanya atau menguji.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161616]">
          Mengapa Pancasila Disebut Ideologi Terbuka?
        </h3>
        <p className="text-sm sm:text-base text-[#57534E]">
          Perbandingan singkat antara ideologi yang tumbuh bersama warga dan yang dipaksakan dari atas.
        </p>
      </div>

      <div className="border-y border-[#161616]/15 divide-y divide-[#161616]/10">
        <div className="hidden md:grid md:grid-cols-12 gap-6 py-3.5 text-xs font-bold tracking-wide text-[#57534E]">
          <div className="col-span-3">Aspek</div>
          <div className="col-span-5 text-[#161616]">Ideologi Terbuka (Pancasila)</div>
          <div className="col-span-4 text-[#57534E]">Ideologi Tertutup</div>
        </div>

        {rows.map((row) => (
          <div
            key={row.aspect}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-5 text-sm sm:text-[15px] leading-relaxed"
          >
            <div className="md:col-span-3 font-bold text-[#161616]">
              {row.aspect}
            </div>
            <div className="md:col-span-5 text-[#161616]">
              <span className="md:hidden block text-xs font-bold text-[#8F6B24] mb-1">
                Ideologi Terbuka (Pancasila)
              </span>
              {row.open}
            </div>
            <div className="md:col-span-4 text-[#57534E]">
              <span className="md:hidden block text-xs font-bold text-[#57534E] mb-1">
                Ideologi Tertutup
              </span>
              {row.closed}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HistoryArcBar({ activeIndex }: { activeIndex: number }) {
  const stops = [
    { day: 'Hari 01', date: '29 Mei', x: 50 },
    { day: 'Hari 04', date: '1 Jun', x: 205 },
    { day: 'Hari 25', date: '22 Jun', x: 395 },
    { day: 'Hari 81', date: '18 Agu', x: 610 },
  ];

  const activeStop = stops[activeIndex] ?? stops[0];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs tracking-normal text-[#57534E]">
        <span>Busur 81 Hari Perumusan</span>
        <span className="tabular-nums text-[#8F6B24] font-medium">
          {activeStop.day} · {activeStop.date} 1945
        </span>
      </div>
      <svg
        viewBox="0 0 660 66"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        {/* Full baseline */}
        <line
          x1="50"
          y1="30"
          x2="610"
          y2="30"
          stroke="#161616"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
        {/* Highlighted progress line */}
        <line
          x1="50"
          y1="30"
          x2={activeStop.x}
          y2="30"
          stroke="#B91C1C"
          strokeWidth="2"
        />
        {stops.map((stop, idx) => {
          const isCurrent = idx === activeIndex;
          const isPast = idx < activeIndex;
          return (
            <g key={stop.date}>
              <circle
                cx={stop.x}
                cy="30"
                r={isCurrent ? 7 : 4.5}
                fill={isCurrent ? '#B91C1C' : isPast ? '#161616' : '#FFFFFF'}
                stroke={isCurrent || isPast ? '#B91C1C' : '#161616'}
                strokeOpacity={isCurrent || isPast ? 1 : 0.35}
                strokeWidth="1.5"
              />
              <text
                x={stop.x}
                y="54"
                textAnchor="middle"
                fontSize="11"
                fill={isCurrent ? '#161616' : '#57534E'}
                fontWeight={isCurrent ? '600' : '400'}
              >
                {stop.date}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const PANITIA_SEMBILAN = [
  { name: 'Ir. Soekarno', group: 'Nasionalis', role: 'Ketua' },
  { name: 'Mohammad Hatta', group: 'Nasionalis', role: 'Wakil' },
  { name: 'A.A. Maramis', group: 'Nasionalis', role: 'Anggota' },
  { name: 'Achmad Soebardjo', group: 'Nasionalis', role: 'Anggota' },
  { name: 'Muhammad Yamin', group: 'Nasionalis', role: 'Anggota' },
  { name: 'K.H. Wachid Hasjim', group: 'Islam', role: 'Anggota' },
  { name: 'H. Agus Salim', group: 'Islam', role: 'Anggota' },
  { name: 'Abdulkahar Muzakir', group: 'Islam', role: 'Anggota' },
  { name: 'Abikoesno Tj.', group: 'Islam', role: 'Anggota' },
];

export function PanitiaSembilanDiagram() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-[#161616]/[0.12] pt-10">
      {/* Left: 9-seat composition */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs tracking-normal text-[#57534E] font-medium">
            Komposisi Panitia Sembilan (1945)
          </p>
          <div className="flex items-center gap-3 text-xs tracking-normal text-[#57534E]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
              5 Kebangsaan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#8F6B24]" aria-hidden="true" />
              4 Islam
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {PANITIA_SEMBILAN.map((member) => {
            const isNat = member.group === 'Nasionalis';
            return (
              <div
                key={member.name}
                className="p-3 rounded-lg bg-[#FFFFFF] border border-[#161616]/10 space-y-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs tracking-normal text-[#57534E]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isNat ? 'bg-[#B91C1C]' : 'bg-[#8F6B24]'}`}
                    aria-hidden="true"
                  />
                  {member.group}
                </span>
                <p className="text-xs font-medium text-[#161616] leading-snug">
                  {member.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Visual Diff 22 Juni vs 18 Agustus */}
      <div className="lg:col-span-6 space-y-4">
        <p className="text-xs tracking-normal text-[#57534E] font-medium">
          Momen Kompromi Sila Pertama
        </p>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[#161616]/10 bg-[#FFFFFF] space-y-1">
            <span className="text-xs tracking-normal text-[#57534E] tabular-nums">
              Piagam Jakarta · 22 Juni 1945
            </span>
            <p className="font-serif text-base text-[#161616] leading-relaxed">
              “Ketuhanan,{' '}
              <span className="line-through decoration-[#B91C1C]/60 text-[#57534E]">
                dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya.
              </span>
              ”
            </p>
          </div>

          <div className="p-4 rounded-lg border-y border-r border-[#161616]/10 border-l-2 border-l-[#166534] bg-[#FFFFFF] space-y-1">
            <span className="text-xs tracking-normal text-[#166534] font-semibold tabular-nums">
              Disahkan PPKI · 18 Agustus 1945
            </span>
            <p className="font-serif text-lg font-medium text-[#161616] leading-relaxed">
              “Ketuhanan Yang Maha Esa.”
            </p>
            <p className="text-xs text-[#57534E] pt-1">
              Kesepakatan luhur lintas kelompok untuk merawat persatuan seluruh warga tanpa memandang agama.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SilaHierarchyFlow() {
  const steps = [
    { num: 'I', label: 'Ketuhanan', role: 'Menjiwai seluruh sila' },
    { num: 'II', label: 'Kemanusiaan', role: 'Menjaga martabat tiap orang' },
    { num: 'III', label: 'Persatuan', role: 'Mengikat dalam kebinekaan' },
    { num: 'IV', label: 'Kerakyatan', role: 'Musyawarah berhikmat' },
    { num: 'V', label: 'Keadilan', role: 'Tujuan akhir kesejahteraan' },
  ];

  return (
    <div className="space-y-4 border-t border-[#161616]/[0.12] pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs tracking-normal text-[#57534E] font-medium">
          Infografis · Pancasila Sebagai Satu Sistem Utuh
        </p>
        <p className="text-xs text-[#57534E]">
          Satu sila tidak boleh membatalkan sila lainnya
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {steps.map((step, idx) => (
          <div
            key={step.num}
            className="relative p-4 rounded-lg bg-[#FFFFFF] border border-[#161616]/10 flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg font-medium text-[#B91C1C]">
                Sila {step.num}
              </span>
              {idx < steps.length - 1 && (
                <span className="hidden sm:inline text-[#161616]/25 text-xs" aria-hidden="true">
                  →
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-[#161616]">{step.label}</p>
            <p className="text-xs text-[#57534E] leading-relaxed">{step.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const DOMAIN_MATRIX = [
  {
    domain: 'Kampus & Organisasi',
    sila: 'Sila II · IV · V',
    doIt: 'Transparan mengelola dana publik meski melibatkan sahabat dekat.',
    avoid: 'Menutup kesalahan teman atas nama solidaritas kelompok.',
  },
  {
    domain: 'Ruang Digital',
    sila: 'Sila II · III',
    doIt: 'Mengkritik kebijakan dengan data terverifikasi dan kepala dingin.',
    avoid: 'Menyebar hoaks, perundungan, atau memutus dialog dengan label.',
  },
  {
    domain: 'Hukum & Warga',
    sila: 'Sila I · IV',
    doIt: 'Melindungi hak beribadah dan berekspresi kelompok minoritas.',
    avoid: 'Memakai suara mayoritas untuk merampas hak dasar warga lain.',
  },
  {
    domain: 'Ekonomi & Ekologi',
    sila: 'Sila II · V',
    doIt: 'Menimbang ruang hidup warga terdampak dalam proyek pembangunan.',
    avoid: 'Mengejar keuntungan segelintir pihak dengan mengorbankan yang rentan.',
  },
];

export function LifeDomainMatrix() {
  return (
    <div className="space-y-4">
      <p className="text-xs tracking-normal text-[#57534E] font-medium">
        Peta Praktik · Lakukan vs. Hindari
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DOMAIN_MATRIX.map((item) => (
          <div
            key={item.domain}
            className="p-5 rounded-lg bg-[#FFFFFF] border border-[#161616]/12 space-y-4"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-[#161616]/10 pb-2.5">
              <h3 className="font-display text-lg font-bold text-[#161616]">
                {item.domain}
              </h3>
              <span className="text-xs tracking-normal text-[#8F6B24] font-semibold">
                {item.sila}
              </span>
            </div>

            <div className="space-y-2.5 text-xs leading-relaxed">
              <p className="flex items-start gap-2.5 text-[#161616]">
                <span className="mt-0.5 text-[#166534] font-bold shrink-0" aria-hidden="true">
                  +
                </span>
                <span>{item.doIt}</span>
              </p>
              <p className="flex items-start gap-2.5 text-[#57534E]">
                <span className="mt-0.5 text-[#B91C1C] font-bold shrink-0" aria-hidden="true">
                  −
                </span>
                <span>{item.avoid}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Tailored compact concept visual rendered at the top of each of the 7 modules
 * inside the ReadingDrawer so every module opens as an infographic, not text prose.
 */
export function ModuleConceptGraphic({ moduleId }: { moduleId: string }) {
  const configs: Record<
    string,
    { label: string; nodes: { tag: string; title: string; highlight?: boolean }[] }
  > = {
    'mod-1-understanding': {
      label: 'Tiga Peran Pancasila',
      nodes: [
        { tag: 'Hukum', title: 'Dasar Negara', highlight: true },
        { tag: 'Moral', title: 'Pandangan Hidup' },
        { tag: 'Zaman', title: 'Ideologi Terbuka' },
      ],
    },
    'mod-2-history': {
      label: 'Jejak Lahirnya 1945',
      nodes: [
        { tag: '1 Jun', title: 'Pidato BPUPKI' },
        { tag: '22 Jun', title: 'Piagam Jakarta' },
        { tag: '18 Agu', title: 'Konsensus PPKI', highlight: true },
      ],
    },
    'mod-3-principles': {
      label: 'Keterkaitan Sila I–V',
      nodes: [
        { tag: 'I–II', title: 'Nilai Dasar Etis', highlight: true },
        { tag: 'III', title: 'Ruang Bersama' },
        { tag: 'IV–V', title: 'Aksi & Keadilan' },
      ],
    },
    'mod-4-philosophy': {
      label: 'Tiga Cabang Filsafat',
      nodes: [
        { tag: 'Ontologi', title: 'Hakikat Manusia' },
        { tag: 'Epistemologi', title: 'Sumber Pengetahuan' },
        { tag: 'Aksiologi', title: 'Hierarki Nilai', highlight: true },
      ],
    },
    'mod-5-moral': {
      label: 'Kompas Etika Warga',
      nodes: [
        { tag: 'Martabat', title: 'Hak Asasi' },
        { tag: 'Tanggung Jawab', title: 'Kewajiban Adil', highlight: true },
        { tag: 'Solidaritas', title: 'Kepentingan Umum' },
      ],
    },
    'mod-6-contemporary': {
      label: 'Tantangan Abad Ke-21',
      nodes: [
        { tag: 'Demokrasi', title: 'Suara & Hak Minoritas' },
        { tag: 'Digital', title: 'Etika AI & Informasi', highlight: true },
        { tag: 'Ekologi', title: 'Keadilan Sosial' },
      ],
    },
    'mod-7-critical': {
      label: 'Uji Nalar Filosofis',
      nodes: [
        { tag: 'Tesis', title: 'Klaim Awal' },
        { tag: 'Antitesis', title: 'Argumen Tandingan' },
        { tag: 'Sintesis', title: 'Keputusan Adil', highlight: true },
      ],
    },
  };

  const config = configs[moduleId] ?? configs['mod-1-understanding'];

  return (
    <div className="p-4 sm:p-5 rounded-lg bg-[#FFFFFF] border border-[#161616]/12 space-y-3">
      <p className="text-xs tracking-normal text-[#8F6B24] font-semibold">
        Peta Konsep · {config.label}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-stretch">
        {config.nodes.map((node, idx) => (
          <div
            key={node.title}
            className={`relative px-3.5 py-3 rounded-md border flex flex-col justify-center gap-0.5 ${
              node.highlight
                ? 'bg-[#B91C1C]/[0.06] border-[#B91C1C]/40'
                : 'bg-[#F9F8F5] border-[#161616]/10'
            }`}
          >
            <span
              className={`text-xs tracking-normal font-semibold ${
                node.highlight ? 'text-[#B91C1C]' : 'text-[#57534E]'
              }`}
            >
              0{idx + 1} · {node.tag}
            </span>
            <p className="font-display text-sm sm:text-base font-bold text-[#161616] leading-snug">
              {node.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
