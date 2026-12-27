import { CourtCase, CourtEvidence, CourtLegalRef, CourtVerdictOption, CourtWitness } from '../types/platform';

export type VerdictAlignment = 'pemohon' | 'netral' | 'termohon';

export interface WitnessQuestionOption {
  id: string;
  angle: 'tajam' | 'permukaan';
  question: string;
  answer: string;
  insight: string;
}

export interface JudicialEvaluationItem {
  id: 'evidence' | 'witness' | 'legal' | 'verdict';
  label: string;
  score: number;
  max: 25;
  chosenLabel: string;
  reason: string;
}

export interface CourtEvaluationResult {
  score: number;
  grade: 'Putusan Tajam' | 'Putusan Berimbang' | 'Putusan Ragu' | 'Preseden Lemah';
  breakdown: {
    coherence: number;
    legalBasis: number;
    humanityBalance: number;
    multiperspective: number;
  };
  items: JudicialEvaluationItem[];
  verdictLabel: string;
  constitutionalAlignment: string;
  dissentingRisk: string;
  feedbackSummary: string;
}

interface EvidenceRule {
  score: number;
  note: string;
  tilt: number; // -1 favors Pemohon, 0 balanced, +1 favors Termohon
}

const EVIDENCE_RULES: Record<string, EvidenceRule> = {
  // Case 001
  'ev-01-a': {
    score: 25,
    note: 'Bukti langsung yang membantah tuduhan separatisme dan membuktikan izin awal sah.',
    tilt: -1,
  },
  'ev-01-b': {
    score: 14,
    note: 'Hanya menunjukkan prosedur voting kuorum sah, tetapi mengabaikan ketiadaan hak jawab.',
    tilt: 1,
  },
  'ev-01-c': {
    score: 20,
    note: 'Mengungkap asal ketegangan dari akun anonim, meski belum menjawab sah tidaknya pembatalan.',
    tilt: 0,
  },
  // Case 002
  'ev-02-a': {
    score: 25,
    note: 'Data lapangan independen yang membuktikan 84% nelayan kehilangan mata pencaharian jika dipindah.',
    tilt: -1,
  },
  'ev-02-b': {
    score: 15,
    note: 'Menunjukkan manfaat makro kota, namun belum memulihkan kerugian warga terdampak langsung.',
    tilt: 1,
  },
  // Case 003
  'ev-03-a': {
    score: 25,
    note: 'Perbandingan berdampingan yang menelanjangi ketimpangan perlakuan hukum dua berkas serupa.',
    tilt: -1,
  },
  'ev-03-b': {
    score: 15,
    note: 'Menjelaskan alasan administratif pelepasan Surya, namun tidak menjawab akses hukum bagi Dimas.',
    tilt: 1,
  },
  // Case 004
  'ev-04-a': {
    score: 25,
    note: 'Transkrip utuh memisahkan kritik anggaran yang sah dari bagian stigmatisasi kelompok warga.',
    tilt: 0,
  },
  'ev-04-b': {
    score: 16,
    note: 'Membuktikan dampak kerusuhan pasar, tetapi belum membedakan ucapan orator dari aksi pihak ketiga.',
    tilt: 1,
  },
  // Case 005
  'ev-05-a': {
    score: 21,
    note: 'Membantah dalih darurat karena koperasi lokal siap memasok lebih murah dan lebih baik.',
    tilt: -1,
  },
  'ev-05-b': {
    score: 25,
    note: 'Bukti tak terbantahkan mengenai konflik kepentingan keluarga dan aliran dana pasca-pembayaran.',
    tilt: -1,
  },
};

const SURFACE_WITNESS_PROMPTS: Record<
  string,
  { question: string; answer: string; insight: string; sharpFirst: boolean }
> = {
  'w-01-1': {
    question: 'Apakah panitia pentas budaya sudah memiliki izin tertulis sebelum acara dibatalkan?',
    answer:
      'Sudah sejak 12 Agustus, lengkap dengan tanda tangan pimpinan fakultas. Namun saat rapat darurat, izin itu tidak dibahas sama sekali.',
    insight: 'Fakta izin awal terkonfirmasi, tetapi alasan Dewan mengabaikannya belum tergali.',
    sharpFirst: true,
  },
  'w-01-2': {
    question: 'Apakah voting 312 lawan 88 berlangsung sesuai kuorum tata tertib organisasi?',
    answer:
      'Betul, seluruh 400 perwakilan hadir sah secara administratif dan hasil suara terhitung resmi.',
    insight: 'Keabsahan prosedur voting terjawab, namun celah hak minoritas belum diuji.',
    sharpFirst: false,
  },
  'w-02-1': {
    question: 'Berapa nilai kompensasi bangunan yang ditawarkan pemerintah kepada warga?',
    answer:
      'Hanya setara harga kayu dan seng rumah lama, tidak cukup untuk membeli tempat tinggal baru dekat pantai.',
    insight: 'Nilai ganti rugi fisik tercatat, tetapi aspirasi solusi bermartabat belum tergali.',
    sharpFirst: false,
  },
  'w-02-2': {
    question: 'Berapa lama target jadwal proyek pelabuhan harus diselesaikan?',
    answer:
      'Sesuai kontrak awal investor, pembersihan lahan ditargetkan selesai dalam satu bulan agar konstruksi dimulai.',
    insight: 'Tekanan jadwal proyek terlihat, tetapi peluang solusi teknis 3,8% anggaran tidak terungkap.',
    sharpFirst: true,
  },
  'w-03-1': {
    question: 'Berapa lama Anda ditahan sejak pemeriksaan pertama berlangsung?',
    answer:
      'Sudah 90 hari di rumah tahanan sebelum sidang pokok perkara dibuka.',
    insight: 'Fakta lamanya penahanan tercatat, namun kondisi tekanan kerja belum terbuka penuh.',
    sharpFirst: true,
  },
  'w-03-2': {
    question: 'Apakah berkas Dimas dan berkas Surya ditangani oleh tim penyidik yang berbeda?',
    answer:
      'Benar, kedua perkara didaftarkan terpisah sehingga masing-masing dinilai per pasalnya.',
    insight: 'Penjelasan administratif diterima begitu saja tanpa menantang ketimpangan akses.',
    sharpFirst: false,
  },
  'w-04-1': {
    question: 'Apakah dalam orasi tersebut Anda secara langsung memerintahkan massa merusak kios pasar?',
    answer:
      'Tidak pernah. Sepanjang 40 menit saya hanya menyoroti kebijakan subsidi pemerintah di panggung terbuka.',
    insight: 'Terlepas dari tidak adanya perintah fisik, tanggung jawab atas diksi merendahkan luput diuji.',
    sharpFirst: false,
  },
  'w-05-1': {
    question: 'Kapan paket bantuan sembako itu pertama kali dibagikan ke tenda pengungsian?',
    answer:
      'Datang empat hari setelah banjir surut, tetapi sebagian besar berasnya sudah apek dan berkutu.',
    insight: 'Kualitas buruk terkonfirmasi, namun adanya alternatif koperasi jujur tidak sempat terungkap.',
    sharpFirst: true,
  },
};

const LEGAL_RULES: Record<string, { score: number; note: string }> = {
  // Case 001
  'lr-01-1': {
    score: 23,
    note: 'Melindungi hak berekspresi budaya sebagai kebebasan konstitusional warga.',
  },
  'lr-01-2': {
    score: 25,
    note: 'Pasal kunci anti-diskriminasi: mayoritas tidak boleh menghapus hak identitas minoritas.',
  },
  'lr-01-3': {
    score: 17,
    note: 'Mengatur syarat pembatasan hak; berisiko membenarkan pelarangan bila tidak diawasi ketat.',
  },
  // Case 002
  'lr-02-1': {
    score: 25,
    note: 'Menempatkan penghidupan yang layak di atas sekadar ganti rugi material rumah.',
  },
  'lr-02-2': {
    score: 24,
    note: 'Menegaskan pengelolaan ruang negara wajib memakmurkan rakyat terdampak.',
  },
  // Case 003
  'lr-03-1': {
    score: 25,
    note: 'Pasal dasar persamaan kedudukan di dalam hukum tanpa pengecualian status.',
  },
  'lr-03-2': {
    score: 25,
    note: 'Menjamin perlakuan dan akses bantuan hukum yang adil bagi si miskin maupun pemodal.',
  },
  // Case 004
  'lr-04-1': {
    score: 22,
    note: 'Melindungi kebebasan mengkritik anggaran, walau perlu diseimbangkan dengan martabat warga.',
  },
  'lr-04-2': {
    score: 25,
    note: 'Menarik garis jelas antara kritik kebijakan publik yang sah dan penghormatan martabat sesama.',
  },
  // Case 005
  'lr-05-1': {
    score: 25,
    note: 'Menutup penyalahgunaan diskresi anggaran darurat di atas asas negara hukum.',
  },
  'lr-05-2': {
    score: 24,
    note: 'Menegaskan perlindungan warga terdampak paling rentan sebagai mandat langsung negara.',
  },
};

const VERDICT_RULES: Record<
  string,
  { score: number; alignment: VerdictAlignment; note: string }
> = {
  // Case 001
  'v-annul-protect': {
    score: 25,
    alignment: 'pemohon',
    note: 'Menolak tirani mayoritas dan memulihkan hak budaya dengan jaminan pengamanan.',
  },
  'v-conditional-defer': {
    score: 19,
    alignment: 'netral',
    note: 'Kompromi hati-hati, meski penundaan masih berisiko merugikan jadwal tampil minoritas.',
  },
  'v-uphold-majority': {
    score: 10,
    alignment: 'termohon',
    note: 'Membiarkan ancaman anonim dan suara terbanyak mengalahkan hak konstitusional warga.',
  },
  // Case 002
  'v-suspend-redesign': {
    score: 25,
    alignment: 'pemohon',
    note: 'Menyeimbangkan pembangunan logistik dengan pemulihan martabat hidup nelayan (3,8% anggaran).',
  },
  'v-allow-strict-comp': {
    score: 18,
    alignment: 'netral',
    note: 'Menaikkan santunan tunai, tetapi belum memulihkan akses laut yang menjadi sumber nafkah.',
  },
  'v-reject-applicant': {
    score: 10,
    alignment: 'termohon',
    note: 'Mendorong pertumbuhan ekonomi dengan mengorbankan ratusan keluarga ke kemiskinan struktural.',
  },
  // Case 003
  'v-equalize-audit': {
    score: 25,
    alignment: 'pemohon',
    note: 'Menegakkan kesetaraan hukum substantif dengan membela pekerja rentan sekaligus mengaudit pejabat korporasi.',
  },
  'v-lenient-both': {
    score: 15,
    alignment: 'netral',
    note: 'Membantu Dimas, tetapi membiarkan perlakuan lunak bagi pelanggaran besar tetap bertahan.',
  },
  // Case 004
  'v-proportionate-remedy': {
    score: 25,
    alignment: 'netral',
    note: 'Menjaga dua hal sekaligus: melindungi hak kritik kebijakan dan memulihkan martabat pedagang pasar.',
  },
  'v-criminalize-speech': {
    score: 11,
    alignment: 'termohon',
    note: 'Berisiko membungkam kritik anggaran yang sah akibat hukuman menyeluruh atas pidato.',
  },
  // Case 005
  'v-guilty-full-recovery': {
    score: 25,
    alignment: 'pemohon',
    note: 'Menegakkan akuntabilitas penuh dan menolak dalih darurat untuk konflik kepentingan keluarga.',
  },
  'v-admin-only': {
    score: 11,
    alignment: 'termohon',
    note: 'Sanksi administratif semata gagal memulihkan kerugian penyintas dan membuka celah impunitas.',
  },
};

export function getWitnessQuestionOptions(witness: CourtWitness): WitnessQuestionOption[] {
  const alt = SURFACE_WITNESS_PROMPTS[witness.id];
  const sharp: WitnessQuestionOption = {
    id: `${witness.id}-sharp`,
    angle: 'tajam',
    question: witness.crossExamQuestion,
    answer: witness.crossExamAnswer,
    insight: witness.tensionPoint,
  };

  if (!alt) return [sharp];

  const surface: WitnessQuestionOption = {
    id: `${witness.id}-surface`,
    angle: 'permukaan',
    question: alt.question,
    answer: alt.answer,
    insight: alt.insight,
  };

  return alt.sharpFirst ? [sharp, surface] : [surface, sharp];
}

export function getEvidenceInsight(evidence: CourtEvidence): EvidenceRule {
  return (
    EVIDENCE_RULES[evidence.id] ?? {
      score: 18,
      note: evidence.reliabilityNote,
      tilt: evidence.supportsSide === 'Pemohon' ? -1 : evidence.supportsSide === 'Termohon' ? 1 : 0,
    }
  );
}

export function computeCourtTiltFromChoices(
  evidence: CourtEvidence | null,
  witnessAnswers: Record<string, WitnessQuestionOption>
): VerdictAlignment {
  let balance = 0;
  if (evidence) {
    balance += getEvidenceInsight(evidence).tilt * 2;
  }
  for (const ans of Object.values(witnessAnswers)) {
    if (ans.angle === 'tajam') {
      balance -= 1;
    } else {
      balance += 1;
    }
  }
  if (balance <= -1) return 'pemohon';
  if (balance >= 2) return 'termohon';
  return 'netral';
}

export function getLegalInsight(ref: CourtLegalRef): { score: number; note: string } {
  return LEGAL_RULES[ref.id] ?? { score: 20, note: ref.relevance };
}

export function evaluateTrial(params: {
  courtCase: CourtCase;
  selectedEvidence: CourtEvidence;
  witnessAnswers: Record<string, WitnessQuestionOption>;
  selectedLegal: CourtLegalRef;
  verdict: CourtVerdictOption;
}): CourtEvaluationResult {
  const { courtCase, selectedEvidence, witnessAnswers, selectedLegal, verdict } = params;

  const evRule = getEvidenceInsight(selectedEvidence);
  const evidenceScore = evRule.score;

  const witnessList = courtCase.witnesses;
  const sharpCount = witnessList.filter(
    (w) => witnessAnswers[w.id]?.angle === 'tajam'
  ).length;
  const witnessScore =
    witnessList.length > 0
      ? Math.round(
          witnessList.reduce(
            (sum, w) =>
              sum + (witnessAnswers[w.id]?.angle === 'tajam' ? 25 : 13),
            0
          ) / witnessList.length
        )
      : 25;

  const legalRule = getLegalInsight(selectedLegal);
  const legalScore = legalRule.score;

  const verdictRule = VERDICT_RULES[verdict.id] ?? {
    score: 18,
    alignment: 'netral',
    note: verdict.constitutionalAlignment,
  };
  const verdictScore = verdictRule.score;

  const score = evidenceScore + witnessScore + legalScore + verdictScore;
  const grade: CourtEvaluationResult['grade'] =
    score >= 90
      ? 'Putusan Tajam'
      : score >= 75
        ? 'Putusan Berimbang'
        : score >= 58
          ? 'Putusan Ragu'
          : 'Preseden Lemah';

  const items: JudicialEvaluationItem[] = [
    {
      id: 'evidence',
      label: 'Bukti Kunci',
      score: evidenceScore,
      max: 25,
      chosenLabel: `${selectedEvidence.code} · ${selectedEvidence.title}`,
      reason: evRule.note,
    },
    {
      id: 'witness',
      label: 'Uji Saksi',
      score: witnessScore,
      max: 25,
      chosenLabel: `${sharpCount}/${witnessList.length} pertanyaan tajam`,
      reason:
        sharpCount === witnessList.length
          ? 'Seluruh saksi diuji pada titik kontradiksi utama hingga fakta tersembunyi terbuka.'
          : sharpCount > 0
            ? 'Sebagian saksi digali mendalam, sementara saksi lain baru ditanya pada lapisan prosedur.'
            : 'Pertanyaan masih menyentuh permukaan prosedur sehingga celah keterangan saksi belum terbuka.',
    },
    {
      id: 'legal',
      label: 'Pijakan UUD 1945',
      score: legalScore,
      max: 25,
      chosenLabel: selectedLegal.article,
      reason: legalRule.note,
    },
    {
      id: 'verdict',
      label: 'Substansi Vonis',
      score: verdictScore,
      max: 25,
      chosenLabel: verdict.label,
      reason: verdictRule.note,
    },
  ];

  return {
    score,
    grade,
    breakdown: {
      humanityBalance: evidenceScore,
      multiperspective: witnessScore,
      legalBasis: legalScore,
      coherence: verdictScore,
    },
    items,
    verdictLabel: verdict.label,
    constitutionalAlignment: verdict.constitutionalAlignment,
    dissentingRisk: verdict.dissentingRisk,
    feedbackSummary: `${verdictRule.note} ${verdict.constitutionalAlignment}`,
  };
}
