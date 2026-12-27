export type PlatformSection =
  | 'awakening'
  | 'knowledge'
  | 'simulator'
  | 'court'
  | 'arena'
  | 'journey'
  | 'archive';

export type SilaId = 's1' | 's2' | 's3' | 's4' | 's5';

export type EpistemicLabel =
  | 'Fakta Sejarah'
  | 'Ketentuan Konstitusi'
  | 'Interpretasi Hukum'
  | 'Argumen Filosofis'
  | 'Publikasi BPIP & Negara'
  | 'Kajian Akademik'
  | 'Studi Kasus Nyata'
  | 'Skenario Simulasi Fiksi'
  | 'Refleksi Editorial';

export interface SilaProfile {
  s1: number;
  s2: number;
  s3: number;
  s4: number;
  s5: number;
}

export interface CitationSource {
  id: string;
  label: EpistemicLabel;
  title: string;
  reference: string;
  yearOrArticle: string;
  url?: string;
}

export interface AwakeningWorld {
  id: string;
  silaCode: string;
  watermark: string;
  themeMode: 'charcoal' | 'ivory' | 'bronze' | 'crimson';
  gradient: string;
  textColor: string;
  accentColor: string;
  particleColors: string[];
  questionTag: string;
  headline: string;
  subtitle: string;
  provocation: string;
  imagePath?: string;
  imageAlt?: string;
  useThreeMonument?: boolean;
  primaryTarget: { label: string; section: PlatformSection; itemId?: string };
  secondaryTarget: { label: string; section: PlatformSection; itemId?: string };
}

export interface KnowledgeSectionBlock {
  id: string;
  level: 'Dasar' | 'Menengah' | 'Kritis';
  heading: string;
  epistemicLabel: EpistemicLabel;
  summary: string;
  deepAnalysis: string[];
  realExamples: { title: string; detail: string }[];
  visualComparison?: {
    title: string;
    pillars: { label: string; description: string; highlight: string }[];
  };
  criticalDebate: {
    question: string;
    perspectiveA: { label: string; argument: string };
    perspectiveB: { label: string; argument: string };
  };
}

export interface ModuleMiniCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KnowledgeModule {
  id: string;
  number: string;
  title: string;
  englishSubtitle: string;
  durationMinutes: number;
  difficulty: 'Fondasi' | 'Analitis' | 'Filosofis Kritis';
  epistemicTags: EpistemicLabel[];
  intro: string;
  keyTakeaways: string[];
  sections: KnowledgeSectionBlock[];
  reflectionPrompts: string[];
  miniCheck: ModuleMiniCheck;
  references: CitationSource[];
}

export interface DilemmaChoice {
  id: string;
  label: string;
  stanceSummary: string;
  nextNodeId: string;
  silaDelta: SilaProfile;
  immediateReaction: string;
  tradeOffNote: string;
}

export interface DilemmaNode {
  id: string;
  stageLabel: string;
  speaker?: string;
  speakerRole?: string;
  narrative: string;
  tensionContext?: string;
  choices?: DilemmaChoice[];
  ending?: {
    id: string;
    title: string;
    verdictTag: string;
    immediateConsequence: string;
    delayedConsequence: string;
    protectedValues: string[];
    sacrificedValues: string[];
    unresolvedTension: string;
    philosophicalAnalysis: string;
    pancasilaConnection: { sila: string; explanation: string }[];
    reflectionQuestion: string;
  };
}

export interface DilemmaScenario {
  id: string;
  code: string;
  domain:
    | 'Kampus'
    | 'Kebijakan Publik'
    | 'Ruang Digital'
    | 'Hukum & Kemanusiaan'
    | 'Lingkungan & Adat'
    | 'Komunitas & Kerja';
  title: string;
  englishTitle: string;
  tagline: string;
  context: string;
  stakeholders: { name: string; role: string; motive: string }[];
  relatedSilas: SilaId[];
  difficulty: 'Menengah' | 'Kompleks' | 'Ekstrem';
  estimatedMinutes: number;
  startNodeId: string;
  nodes: Record<string, DilemmaNode>;
  sourceNote: string;
}

export interface CourtEvidence {
  id: string;
  code: string;
  title: string;
  category: 'Dokumen' | 'Rekaman' | 'Kesaksian' | 'Data Lapangan';
  summary: string;
  reliabilityNote: string;
  supportsSide: 'Pemohon' | 'Termohon' | 'Netral / Kontekstual';
}

export interface CourtWitness {
  id: string;
  name: string;
  role: string;
  side: 'Pemohon / Korban' | 'Termohon / Pihak Berwenang' | 'Ahli Independen';
  statement: string;
  crossExamQuestion: string;
  crossExamAnswer: string;
  tensionPoint: string;
}

export interface CourtTimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface CourtLegalRef {
  id: string;
  article: string;
  excerpt: string;
  relevance: string;
  verifiedSource: string;
}

export interface CourtVerdictOption {
  id: string;
  label: string;
  summary: string;
  constitutionalAlignment: string;
  dissentingRisk: string;
}

export interface CourtCase {
  id: string;
  docketNumber: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  isFictionalNote: string;
  background: string;
  coreConflict: string;
  parties: {
    applicant: string;
    respondent: string;
  };
  timeline: CourtTimelineEvent[];
  evidences: CourtEvidence[];
  witnesses: CourtWitness[];
  arguments: {
    applicantThesis: string[];
    respondentThesis: string[];
  };
  legalRefs: CourtLegalRef[];
  philosophicalQuestions: string[];
  verdictOptions: CourtVerdictOption[];
}

export type QuizQuestionType =
  | 'multiple-choice'
  | 'scenario'
  | 'true-false'
  | 'matching'
  | 'argument-eval'
  | 'written-reflection';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  difficulty: 'Dasar' | 'Menengah' | 'Tinggi';
  topic: string;
  prompt: string;
  contextSnippet?: string;
  options?: string[];
  correctIndex?: number;
  matchingPairs?: { left: string; right: string }[];
  rubricKeywords?: string[];
  sampleStrongAnswer?: string;
  explanation: string;
  whyDebatableNote?: string;
  sourceRef: string;
}

export interface AssessmentPack {
  id: string;
  title: string;
  englishSubtitle: string;
  description: string;
  isTimed: boolean;
  timeLimitSeconds?: number;
  difficulty: 'Dasar' | 'Menengah' | 'Tinggi';
  questions: QuizQuestion[];
}

export interface ArchiveDocument {
  id: string;
  code: string;
  category:
    | 'Konstitusi & Regulasi'
    | 'Naskah Sejarah'
    | 'Publikasi BPIP & Negara'
    | 'Kajian Akademik'
    | 'Studi Kasus Nyata';
  epistemicLabel: EpistemicLabel;
  title: string;
  authorOrInstitution: string;
  year: string;
  summary: string;
  keyExcerpts: string[];
  criticalContext: string;
  citation: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteria: string;
  xpReward: number;
}
