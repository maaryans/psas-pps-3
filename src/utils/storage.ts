import { QuizQuestion, StudentProgressState } from '../types/mpi';

const STORAGE_KEY = 'mpi_pp_k3_pagebarang01_v1';

export const DEFAULT_PROGRESS: StudentProgressState = {
  studentName: 'Siswa Kelas 3',
  schoolLogoUrl: '',
  completedUnits: [],
  formativeDone: {},
  watchedVideos: [],
  labDenahScore: 0,
  labNeracaDone: false,
  flowchartVisited: [],
  gameBestScore: 0,
  gameCompletedIds: [],
  refleksiChecklist: {},
  karakterChecklist: {},
  portfolioStory: {
    title: '',
    babChoice: 'bab1',
    storyText: '',
    updatedAt: ''
  },
  xp: 0,
  badges: [],
  examHistory: [],
  leaderboardEntries: [
    { name: 'Andi (Contoh)', score: 92, xp: 640, dateLabel: 'Semester 1' },
    { name: 'Rina (Contoh)', score: 88, xp: 580, dateLabel: 'Semester 1' },
    { name: 'Edo (Contoh)', score: 83, xp: 510, dateLabel: 'Semester 1' }
  ]
};

export function loadProgress(): StudentProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      portfolioStory: {
        ...DEFAULT_PROGRESS.portfolioStory,
        ...(parsed.portfolioStory ?? {})
      },
      leaderboardEntries:
        Array.isArray(parsed.leaderboardEntries) && parsed.leaderboardEntries.length > 0
          ? parsed.leaderboardEntries
          : DEFAULT_PROGRESS.leaderboardEntries
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: StudentProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika kuota penyimpanan browser penuh atau diblokir
  }
}

export function evaluateBadges(state: StudentProgressState): string[] {
  const badges = new Set<string>(state.badges);
  if (state.completedUnits.length >= 3) badges.add('b_pembaca');
  if (state.labDenahScore >= 3) badges.add('b_penjelajah');
  if (state.labNeracaDone) badges.add('b_seimbang');
  if (state.flowchartVisited.length >= 5) badges.add('b_musyawarah');
  if (state.gameBestScore >= 800) badges.add('b_petualang');
  if (state.examHistory.some((h) => h.mode === 'uas' && h.percentageScore >= 75)) {
    badges.add('b_uas');
  }
  return Array.from(badges);
}

export function normalizeShortAnswer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:'"()]/g, '')
    .replace(/\s+/g, ' ');
}

export function isQuestionAnswerCorrect(
  question: QuizQuestion,
  userAnswer: string | number | boolean | undefined
): boolean {
  if (userAnswer === undefined || userAnswer === null || userAnswer === '') return false;

  if (question.type === 'pg') {
    return typeof userAnswer === 'number' && userAnswer === question.correctIndex;
  }
  if (question.type === 'bs') {
    return typeof userAnswer === 'boolean' && userAnswer === question.correctBool;
  }
  if (question.type === 'jodoh') {
    return typeof userAnswer === 'string' && userAnswer === question.correctMatchRight;
  }
  if (question.type === 'isian') {
    if (typeof userAnswer !== 'string' || !question.acceptedAnswers) return false;
    const normalized = normalizeShortAnswer(userAnswer);
    return question.acceptedAnswers.some((acc) => {
      const normAcc = normalizeShortAnswer(acc);
      return normalized === normAcc || normalized.includes(normAcc);
    });
  }
  return false;
}

export function speakIndonesian(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
