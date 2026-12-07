export type MainSection = 'beranda' | 'materi' | 'lab' | 'kuis' | 'hasil';

export type QuestionType = 'pg' | 'bs' | 'jodoh' | 'isian';
export type CognitiveLevel = 'C1' | 'C2' | 'C3';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface BabCP {
  id: 'bab1' | 'bab2';
  number: string;
  title: string;
  cpPoints: string[];
  summary: string;
  imageKey: 'bab1' | 'bab2';
}

export interface SubbabTP {
  id: string;
  babId: 'bab1' | 'bab2';
  code: string;
  title: string;
  tpFormulation: string;
  tpSourceNote: string;
  iktpId: string;
  iktpCode: string;
  iktpFormulation: string;
}

export interface TraceabilityRow {
  iktpId: string;
  iktpCode: string;
  cpInduk: string;
  tpInduk: string;
  rumusanIktp: string;
  prasyarat: string;
  materiInti: string;
  contohKonteks: string;
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  bentukAsesmen: string;
  questionIds: string[];
  kriteriaKeberhasilan: string;
  remedial: string;
  pengayaan: string;
}

export interface FormativeCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface LearningUnit {
  iktpId: string;
  babId: 'bab1' | 'bab2';
  subbabCode: string;
  title: string;
  iktpCode: string;
  durationMinutes: number;
  apersepsi: {
    hookQuestion: string;
    storyIntro: string;
  };
  tujuan: string[];
  prasyarat: string;
  konsepSegmen: {
    heading: string;
    body: string;
    keyPoint: string;
    sourceTag: 'Lampiran Modul' | 'Kurikulum Merdeka (Pelengkap)';
  }[];
  contohKonkret: {
    title: string;
    description: string;
    items: string[];
  };
  miskonsepsi: {
    myth: string;
    truth: string;
    why: string;
  }[];
  aktivitasMini: {
    prompt: string;
    cards: {
      label: string;
      isCorrect: boolean;
      feedback: string;
    }[];
  };
  latihanFormatif: FormativeCheck[];
  penerapanKontekstual: {
    literasiPrompt: string;
    numerasiPrompt: string;
  };
  refleksi: string[];
  rangkuman: string[];
  remedialTasks: string[];
  pengayaanTasks: string[];
}

export interface QuizQuestion {
  id: string;
  number: number;
  iktpId: string;
  iktpCode: string;
  babId: 'bab1' | 'bab2';
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctBool?: boolean;
  matchLeft?: string;
  matchRightOptions?: string[];
  correctMatchRight?: string;
  matchGroupId?: string;
  acceptedAnswers?: string[];
  sampleAnswerDisplay?: string;
  explanationCorrect: string;
  explanationWrong: string;
  sourceRef: string;
}

export interface TheaterEpisode {
  iktpId: string;
  title: string;
  durationLabel: string;
  scenes: {
    sceneNumber: number;
    heading: string;
    narration: string;
    visualCaption: string;
    accentColor: 'sky' | 'emerald' | 'amber' | 'rose';
    highlightWords: string[];
  }[];
}

export interface FlowchartNode {
  id: string;
  step: number;
  title: string;
  shortRole: string;
  description: string;
  exampleDialogue: string;
  nextIds: string[];
  outcomeType: 'proses' | 'keputusan' | 'sukses' | 'koreksi';
}

export interface GameScenario {
  id: string;
  iktpId: string;
  islandName: string;
  situation: string;
  choices: {
    text: string;
    isBest: boolean;
    points: number;
    feedback: string;
  }[];
}

export interface ExamAttemptRecord {
  id: string;
  dateIso: string;
  studentName: string;
  mode: 'latihan' | 'uas';
  rawScore: number;
  maxRawScore: number;
  percentageScore: number;
  durationUsedSeconds: number;
  perIktp: Record<string, { correct: number; total: number }>;
  answers: Record<string, string | number | boolean>;
}

export interface StudentProgressState {
  studentName: string;
  schoolLogoUrl: string;
  completedUnits: string[];
  formativeDone: Record<string, number>;
  watchedVideos: string[];
  labDenahScore: number;
  labNeracaDone: boolean;
  flowchartVisited: string[];
  gameBestScore: number;
  gameCompletedIds: string[];
  refleksiChecklist: Record<string, 'ya' | 'tidak'>;
  karakterChecklist: Record<string, 'ya' | 'tidak'>;
  portfolioStory: {
    title: string;
    babChoice: 'bab1' | 'bab2';
    storyText: string;
    updatedAt: string;
  };
  xp: number;
  badges: string[];
  examHistory: ExamAttemptRecord[];
  leaderboardEntries: {
    name: string;
    score: number;
    xp: number;
    dateLabel: string;
  }[];
}
