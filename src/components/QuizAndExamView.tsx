import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  ListChecks,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  XCircle
} from 'lucide-react';
import kuisImg from '../assets/images/ilustrasi_kuis_semangat_1796651063922.jpg';
import { SUBBABS } from '../data/curriculum';
import { QUESTION_DISTRIBUTION_SUMMARY, QUESTIONS_BANK } from '../data/questions';
import {
  ExamAttemptRecord,
  MainSection,
  QuizQuestion,
  StudentProgressState
} from '../types/mpi';
import { isQuestionAnswerCorrect, speakIndonesian } from '../utils/storage';
import { SafeImage } from './SafeImage';
import { SubbabIconBadge } from './StorybookVisuals';

interface QuizAndExamViewProps {
  progress: StudentProgressState;
  onSaveAttempt: (attempt: ExamAttemptRecord) => void;
  onNavigate: (section: MainSection) => void;
}

type QuizSubMode = 'menu' | 'latihan' | 'uas' | 'review';
type ScopeFilter = 'all' | 'bab1' | 'bab2' | string;

export const QuizAndExamView: React.FC<QuizAndExamViewProps> = ({
  progress,
  onSaveAttempt,
  onNavigate
}) => {
  const [subMode, setSubMode] = useState<QuizSubMode>('menu');
  const [scope, setScope] = useState<ScopeFilter>('all');

  // --- Adaptive Practice State ---
  const [practicePool, setPracticePool] = useState<QuizQuestion[]>([]);
  const [practiceHistory, setPracticeHistory] = useState<
    { question: QuizQuestion; answer: string | number | boolean; isCorrect: boolean }[]
  >([]);
  const [currentPracticeQ, setCurrentPracticeQ] = useState<QuizQuestion | null>(null);
  const [practiceDraft, setPracticeDraft] = useState<string | number | boolean | undefined>(undefined);
  const [practiceChecked, setPracticeChecked] = useState<boolean>(false);
  const [targetDifficulty, setTargetDifficulty] = useState<'mudah' | 'sedang' | 'sulit'>('mudah');

  // --- UAS Exam Mode State ---
  const [uasIndex, setUasIndex] = useState(0);
  const [uasAnswers, setUasAnswers] = useState<Record<string, string | number | boolean>>({});
  const [uasFlags, setUasFlags] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(48 * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [lastSubmittedAttempt, setLastSubmittedAttempt] = useState<ExamAttemptRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  // Helper to build attempt record
  const computeAndSaveAttempt = useCallback(
    (
      mode: 'latihan' | 'uas',
      questions: QuizQuestion[],
      answers: Record<string, string | number | boolean>,
      durationUsed: number
    ): ExamAttemptRecord => {
      let rawScore = 0;
      const perIktp: Record<string, { correct: number; total: number }> = {};

      for (const sub of SUBBABS) {
        perIktp[sub.iktpId] = { correct: 0, total: 0 };
      }

      for (const q of questions) {
        if (!perIktp[q.iktpId]) {
          perIktp[q.iktpId] = { correct: 0, total: 0 };
        }
        perIktp[q.iktpId].total += 1;
        if (isQuestionAnswerCorrect(q, answers[q.id])) {
          rawScore += 1;
          perIktp[q.iktpId].correct += 1;
        }
      }

      const maxRaw = questions.length;
      const percentageScore = maxRaw > 0 ? Math.round((rawScore / maxRaw) * 100) : 0;

      const record: ExamAttemptRecord = {
        id: `att_${Date.now()}`,
        dateIso: new Date().toISOString(),
        studentName: progress.studentName,
        mode,
        rawScore,
        maxRawScore: maxRaw,
        percentageScore,
        durationUsedSeconds: durationUsed,
        perIktp,
        answers
      };

      onSaveAttempt(record);
      return record;
    },
    [onSaveAttempt, progress.studentName]
  );

  // Finish UAS Exam
  const handleFinishUas = useCallback(() => {
    const used = 48 * 60 - secondsLeft;
    const record = computeAndSaveAttempt('uas', QUESTIONS_BANK, uasAnswers, Math.max(1, used));
    setLastSubmittedAttempt(record);
    setShowSubmitConfirm(false);
    setSubMode('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [computeAndSaveAttempt, secondsLeft, uasAnswers]);

  // Countdown timer in UAS mode
  useEffect(() => {
    if (subMode !== 'uas') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [subMode]);

  // Auto-submit when secondsLeft hits 0 in UAS mode
  useEffect(() => {
    if (subMode === 'uas' && secondsLeft === 0) {
      handleFinishUas();
    }
  }, [subMode, secondsLeft, handleFinishUas]);

  // Start Adaptive Practice
  const startAdaptivePractice = (selectedScope: ScopeFilter) => {
    const filtered = QUESTIONS_BANK.filter((q) => {
      if (selectedScope === 'all') return true;
      if (selectedScope === 'bab1' || selectedScope === 'bab2') return q.babId === selectedScope;
      return q.iktpId === selectedScope;
    });
    const first =
      filtered.find((q) => q.difficulty === 'mudah') ?? filtered[0] ?? QUESTIONS_BANK[0];
    setScope(selectedScope);
    setPracticePool(filtered);
    setPracticeHistory([]);
    setCurrentPracticeQ(first);
    setPracticeDraft(undefined);
    setPracticeChecked(false);
    setTargetDifficulty('mudah');
    setSubMode('latihan');
  };

  // Pick next adaptive question
  const handleNextAdaptiveQuestion = () => {
    if (!currentPracticeQ) return;
    const answeredIds = new Set(practiceHistory.map((h) => h.question.id));
    answeredIds.add(currentPracticeQ.id);

    const remaining = practicePool.filter((q) => !answeredIds.has(q.id));
    if (remaining.length === 0 || practiceHistory.length >= Math.min(12, practicePool.length)) {
      // Save practice record
      const ansMap: Record<string, string | number | boolean> = {};
      const qs: QuizQuestion[] = [];
      for (const h of practiceHistory) {
        ansMap[h.question.id] = h.answer;
        qs.push(h.question);
      }
      const record = computeAndSaveAttempt('latihan', qs, ansMap, practiceHistory.length * 25);
      setLastSubmittedAttempt(record);
      setSubMode('review');
      return;
    }

    const lastResult = practiceHistory[practiceHistory.length - 1];
    let nextQ: QuizQuestion | undefined;

    if (lastResult && !lastResult.isCorrect) {
      // Adaptive remediation: prioritize same IKTP or easier difficulty
      nextQ =
        remaining.find(
          (q) => q.iktpId === lastResult.question.iktpId && q.difficulty !== 'sulit'
        ) ??
        remaining.find((q) => q.difficulty === 'mudah') ??
        remaining[0];
    } else {
      // Adaptive progression toward targetDifficulty
      nextQ =
        remaining.find((q) => q.difficulty === targetDifficulty) ??
        remaining.find((q) => q.difficulty === 'sedang') ??
        remaining[0];
    }

    setCurrentPracticeQ(nextQ ?? remaining[0]);
    setPracticeDraft(undefined);
    setPracticeChecked(false);
  };

  const handleCheckAdaptiveAnswer = () => {
    if (!currentPracticeQ || practiceDraft === undefined || practiceDraft === '') return;
    const correct = isQuestionAnswerCorrect(currentPracticeQ, practiceDraft);
    setPracticeChecked(true);
    setPracticeHistory((prev) => [
      ...prev,
      { question: currentPracticeQ, answer: practiceDraft, isCorrect: correct }
    ]);

    if (correct) {
      setTargetDifficulty((d) => (d === 'mudah' ? 'sedang' : 'sulit'));
    } else {
      setTargetDifficulty((d) => (d === 'sulit' ? 'sedang' : 'mudah'));
    }
  };

  // Start UAS Exam Mode
  const startUasExam = () => {
    setUasIndex(0);
    setUasAnswers({});
    setUasFlags({});
    setSecondsLeft(48 * 60);
    setShowSubmitConfirm(false);
    setLastSubmittedAttempt(null);
    setSubMode('uas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentUasQuestion = QUESTIONS_BANK[uasIndex];
  const answeredUasCount = useMemo(
    () =>
      QUESTIONS_BANK.filter((q) => {
        const val = uasAnswers[q.id];
        return val !== undefined && val !== '';
      }).length,
    [uasAnswers]
  );

  // Helper renderer for question input
  const renderQuestionInput = (
    q: QuizQuestion,
    value: string | number | boolean | undefined,
    onChange: (val: string | number | boolean) => void,
    disabled = false
  ) => {
    if (q.type === 'pg' && q.options) {
      return (
        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            const selected = value === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={disabled}
                onClick={() => onChange(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-semibold transition-colors ${
                  selected
                    ? 'bg-sky-50 dark:bg-sky-950/70 border-sky-600 text-sky-950 dark:text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-400'
                } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span className="font-mono-num font-bold mr-2">
                  {String.fromCharCode(97 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      );
    }

    if (q.type === 'bs') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { val: true, label: 'Benar' },
            { val: false, label: 'Salah' }
          ].map((item) => {
            const selected = value === item.val;
            return (
              <button
                key={item.label}
                type="button"
                disabled={disabled}
                onClick={() => onChange(item.val)}
                className={`px-5 py-4 rounded-xl border text-base font-bold transition-colors ${
                  selected
                    ? 'bg-sky-50 dark:bg-sky-950/70 border-sky-600 text-sky-950 dark:text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-400'
                } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      );
    }

    if (q.type === 'jodoh' && q.matchRightOptions) {
      return (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Pernyataan Kolom A:
            </p>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              {q.matchLeft}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Pilih pasangan yang tepat di Kolom B:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.matchRightOptions.map((opt, idx) => {
                const selected = value === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={disabled}
                    onClick={() => onChange(opt)}
                    className={`text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-semibold transition-colors ${
                      selected
                        ? 'bg-sky-50 dark:bg-sky-950/70 border-sky-600 text-sky-950 dark:text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-400'
                    } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <span className="font-mono-num font-bold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Isian singkat
    return (
      <div className="space-y-2">
        <label
          htmlFor={`isian-${q.id}`}
          className="block text-xs font-bold text-slate-600 dark:text-slate-300"
        >
          Ketik jawaban singkatmu dengan ejaan yang rapi (1–2 kata):
        </label>
        <input
          id={`isian-${q.id}`}
          type="text"
          disabled={disabled}
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Tulis jawaban di sini..."
          className="w-full px-4 py-3 text-base font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-2 focus:outline-sky-600"
        />
      </div>
    );
  };

  // =========================================================
  // VIEW 1: MENU UTAMA KUIS & EVALUASI
  // =========================================================
  if (subMode === 'menu') {
    return (
      <div className="space-y-8 pb-12">
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-red-700 dark:text-red-400">
                  Pusat Asesmen · Kuis Adaptif & Evaluasi UAS
                </p>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Pilih Mode Latihan atau Evaluasi Akhir Semester
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Seluruh bank soal berjumlah <strong>48 soal</strong> yang tersebar merata pada 6 IKTP
                (8 soal per IKTP). Nilai akhir dinormalisasi menjadi skala <strong>0–100</strong> dengan
                batas ketuntasan <strong>75</strong>.
              </p>
            </div>

            <div className="lg:col-span-5">
              <SafeImage
                src={kuisImg}
                alt="Ilustrasi siswa SD kelas 3 bersemangat mengerjakan kuis Pendidikan Pancasila"
                className="w-full aspect-video object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Kartu Mode Latihan Adaptif */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-sky-700 dark:text-sky-300">
                      Mode Latihan Adaptif
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Tanpa Batas Waktu
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Latihan Bertahap dengan Pembahasan Langsung
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Soal menyesuaikan jawabanmu: jika benar tantangan naik, jika salah sistem memberi
                  penguatan di IKTP yang sama. Cocok untuk belajar mandiri atau remedial.
                </p>

                <div className="pt-2 space-y-2">
                  <label
                    htmlFor="practice-scope"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    Pilih Cakupan Materi Latihan:
                  </label>
                  <select
                    id="practice-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="all">Semua Bab (12 Soal Adaptif Lintas 6 IKTP)</option>
                    <option value="bab1">Bab 1: Aku Anak Indonesia (IKTP 1.1.1 & 1.2.1)</option>
                    <option value="bab2">Bab 2: Aku Patuh Aturan (IKTP 2.1.1 – 2.4.1)</option>
                    {SUBBABS.map((s) => (
                      <option key={s.iktpId} value={s.iktpId}>
                        Khusus {s.iktpCode}: {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startAdaptivePractice(scope)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Mulai Latihan Adaptif</span>
              </button>
            </div>

            {/* Kartu Mode Evaluasi UAS 48 Soal */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-red-700 dark:text-red-400">
                      Mode Evaluasi Ulangan Akhir Semester
                    </span>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-slate-700 dark:text-slate-200">
                    48 Soal · 48 Menit
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Simulasi Lengkap Ulangan Akhir Semester
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Mengerjakan seluruh 48 soal dengan pengatur waktu 48 menit, navigasi nomor soal,
                  penanda ragu-ragu, dan rapor analisis capaian per IKTP setelah selesai.
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  {QUESTION_DISTRIBUTION_SUMMARY.byType.map((item) => (
                    <div
                      key={item.type}
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                    >
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">
                        {item.type}
                      </span>
                      <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={startUasExam}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Mulai Evaluasi UAS (48 Menit)</span>
              </button>
            </div>
          </div>
        </section>

        {/* Tabel Distribusi Final Soal & Aturan Skor */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
              <ListChecks className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Rincian Sebaran Soal & Aturan Penskoran
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4">IKTP</th>
                  <th className="py-2.5 px-3 text-right">PG Tunggal</th>
                  <th className="py-2.5 px-3 text-right">Benar/Salah</th>
                  <th className="py-2.5 px-3 text-right">Menjodohkan</th>
                  <th className="py-2.5 px-3 text-right">Isian Singkat</th>
                  <th className="py-2.5 pl-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                {SUBBABS.map((sub) => (
                  <tr key={sub.iktpId}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                      <div className="flex items-center gap-2.5">
                        <SubbabIconBadge iktpId={sub.iktpId} size="sm" />
                        <span>{sub.iktpCode}: {sub.title}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-num">3</td>
                    <td className="py-2.5 px-3 text-right font-mono-num">2</td>
                    <td className="py-2.5 px-3 text-right font-mono-num">2</td>
                    <td className="py-2.5 px-3 text-right font-mono-num">1</td>
                    <td className="py-2.5 pl-3 text-right font-mono-num font-bold">8</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 dark:bg-slate-800/60 font-bold">
                  <td className="py-2.5 pr-4">Total Keseluruhan (6 IKTP)</td>
                  <td className="py-2.5 px-3 text-right font-mono-num">18</td>
                  <td className="py-2.5 px-3 text-right font-mono-num">12</td>
                  <td className="py-2.5 px-3 text-right font-mono-num">12</td>
                  <td className="py-2.5 px-3 text-right font-mono-num">6</td>
                  <td className="py-2.5 pl-3 text-right font-mono-num text-red-700 dark:text-red-400">
                    48
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Aturan Penskoran: Setiap jawaban benar bernilai 1 poin mentah (maksimal 48). Nilai akhir
            dinormalisasi ke skala 100 dengan rumus: (Skor Mentah ÷ 48) × 100, dibulatkan ke
            bilangan bulat terdekat.
          </p>
        </section>
      </div>
    );
  }

  // =========================================================
  // VIEW 2: MODE LATIHAN ADAPTIF
  // =========================================================
  if (subMode === 'latihan' && currentPracticeQ) {
    const isCorrectLast = practiceChecked
      ? isQuestionAnswerCorrect(currentPracticeQ, practiceDraft)
      : false;
    const totalTarget = Math.min(12, practicePool.length);
    const currentStepNum = practiceHistory.length + (practiceChecked ? 0 : 1);

    return (
      <div className="max-w-3xl mx-auto pb-12 space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <SubbabIconBadge iktpId={currentPracticeQ.iktpId} size="md" />
              <div>
                <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                  Kuis Adaptif · {currentPracticeQ.iktpCode} · {currentPracticeQ.cognitiveLevel} ({currentPracticeQ.difficulty})
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  Soal {Math.min(currentStepNum, totalTarget)} dari {totalTarget}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubMode('menu')}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Keluar Latihan
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
                {currentPracticeQ.prompt}
              </h2>
              <button
                type="button"
                onClick={() => speakIndonesian(currentPracticeQ.prompt)}
                title="Bacakan soal dengan suara"
                aria-label="Bacakan soal"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 dark:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {renderQuestionInput(
              currentPracticeQ,
              practiceDraft,
              (val) => setPracticeDraft(val),
              practiceChecked
            )}
          </div>

          {practiceChecked ? (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl text-sm flex items-start gap-2.5 ${
                  isCorrectLast
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200'
                }`}
              >
                {isCorrectLast ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold">
                    {isCorrectLast
                      ? 'Benar! Sistem adaptif menaikkan tantangan soal berikutnya.'
                      : 'Belum tepat. Sistem menyiapkan penguatan pada materi ini.'}
                  </p>
                  <p className="mt-1">
                    {isCorrectLast
                      ? currentPracticeQ.explanationCorrect
                      : currentPracticeQ.explanationWrong}
                  </p>
                  <p className="text-xs mt-1.5 opacity-80">
                    Sumber: {currentPracticeQ.sourceRef}
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextAdaptiveQuestion}
                  className="px-5 py-2.5 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
                >
                  {practiceHistory.length >= totalTarget
                    ? 'Lihat Hasil Latihan'
                    : 'Soal Berikutnya'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={practiceDraft === undefined || practiceDraft === ''}
                onClick={handleCheckAdaptiveAnswer}
                className="px-5 py-2.5 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white cursor-pointer"
              >
                Periksa Jawaban
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW 3: MODE EVALUASI UAS (48 SOAL · 48 MENIT)
  // =========================================================
  if (subMode === 'uas' && currentUasQuestion) {
    const typeLabel =
      currentUasQuestion.type === 'pg'
        ? 'Pilihan Ganda Tunggal'
        : currentUasQuestion.type === 'bs'
        ? 'Benar / Salah'
        : currentUasQuestion.type === 'jodoh'
        ? 'Menjodohkan'
        : 'Isian Singkat';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 items-start">
        {/* Main Question Area */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <SubbabIconBadge iktpId={currentUasQuestion.iktpId} size="md" />
              <div>
                <p className="text-xs font-bold text-red-700 dark:text-red-400">
                  Evaluasi UAS · {typeLabel} · {currentUasQuestion.iktpCode}
                </p>
                <h1 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  Soal Nomor {currentUasQuestion.number} dari {QUESTIONS_BANK.length}
                </h1>
              </div>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono-num text-sm font-bold ${
                secondsLeft <= 300
                  ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950 dark:border-rose-700 dark:text-rose-200'
                  : 'bg-slate-50 border-slate-200 text-slate-900 dark:bg-slate-800 dark:border-slate-700 dark:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Sisa Waktu: {formatClock(secondsLeft)}</span>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                {currentUasQuestion.prompt}
              </p>
              <button
                type="button"
                onClick={() => speakIndonesian(currentUasQuestion.prompt)}
                title="Bacakan soal"
                aria-label="Bacakan soal"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 dark:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {renderQuestionInput(
              currentUasQuestion,
              uasAnswers[currentUasQuestion.id],
              (val) =>
                setUasAnswers((prev) => ({
                  ...prev,
                  [currentUasQuestion.id]: val
                }))
            )}
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setUasFlags((prev) => ({
                  ...prev,
                  [currentUasQuestion.id]: !prev[currentUasQuestion.id]
                }))
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border cursor-pointer ${
                uasFlags[currentUasQuestion.id]
                  ? 'bg-amber-100 border-amber-400 text-amber-900 dark:bg-amber-950 dark:border-amber-600 dark:text-amber-200'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{uasFlags[currentUasQuestion.id] ? 'Ditandai Ragu' : 'Tandai Ragu-ragu'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={uasIndex === 0}
                onClick={() => setUasIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                Sebelumnya
              </button>
              {uasIndex < QUESTIONS_BANK.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setUasIndex((i) => Math.min(QUESTIONS_BANK.length - 1, i + 1))}
                  className="px-4 py-2 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
                >
                  Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="px-4 py-2 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  Kumpulkan UAS
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Navigator 48 Nomor Soal */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-900 dark:text-white">Navigasi 48 Soal</span>
            <span className="font-mono-num text-sky-700 dark:text-sky-300">
              Terjawab: {answeredUasCount}/48
            </span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5">
            {QUESTIONS_BANK.map((q, idx) => {
              const isCurrent = idx === uasIndex;
              const isFlagged = Boolean(uasFlags[q.id]);
              const isFilled =
                uasAnswers[q.id] !== undefined && uasAnswers[q.id] !== '';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setUasIndex(idx)}
                  className={`h-9 rounded-lg text-xs font-bold font-mono-num border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                      : isFlagged
                      ? 'bg-amber-100 text-amber-900 border-amber-400 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-600'
                      : isFilled
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="w-full py-2.5 px-4 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
            >
              Selesai & Kumpulkan UAS
            </button>
            <button
              type="button"
              onClick={() => setSubMode('menu')}
              className="w-full py-2 px-4 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Batalkan & Kembali ke Menu
            </button>
          </div>
        </aside>

        {/* Modal Konfirmasi Pengumpulan */}
        {showSubmitConfirm && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-uas-title"
            className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 max-w-md w-full p-6 space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h2 id="confirm-uas-title" className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Kumpulkan Jawaban UAS?
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Kamu sudah menjawab{' '}
                    <strong className="font-mono-num">{answeredUasCount} dari 48</strong> soal.
                    {answeredUasCount < 48 && ' Masih ada soal yang belum diisi.'}
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="px-4 py-2 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Periksa Lagi
                </button>
                <button
                  type="button"
                  onClick={handleFinishUas}
                  className="px-4 py-2 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  Ya, Kumpulkan Sekarang
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================
  // VIEW 4: HASIL & PEMBAHASAN LENGKAP
  // =========================================================
  if (subMode === 'review' && lastSubmittedAttempt) {
    const attemptQuestions =
      lastSubmittedAttempt.mode === 'uas'
        ? QUESTIONS_BANK
        : practiceHistory.map((h) => h.question);

    const filteredReview = attemptQuestions.filter((q) => {
      const ok = isQuestionAnswerCorrect(q, lastSubmittedAttempt.answers[q.id]);
      if (reviewFilter === 'correct') return ok;
      if (reviewFilter === 'wrong') return !ok;
      return true;
    });

    const isPassing = lastSubmittedAttempt.percentageScore >= 75;

    return (
      <div className="space-y-8 pb-12">
        {/* Ringkasan Skor */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  isPassing
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                }`}
              >
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                  Hasil {lastSubmittedAttempt.mode === 'uas' ? 'Evaluasi UAS (48 Soal)' : 'Latihan Adaptif'}
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {isPassing ? 'Selamat! Nilai Kamu Sudah Tuntas' : 'Tetap Semangat! Ayo Pelajari Pembahasannya'}
                </h1>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Nilai Akhir (Skala 100)
              </p>
              <p
                className={`font-mono-num text-4xl font-extrabold ${
                  isPassing ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {lastSubmittedAttempt.percentageScore}
              </p>
              <p className="text-xs font-mono-num text-slate-600 dark:text-slate-300">
                Skor Mentah: {lastSubmittedAttempt.rawScore}/{lastSubmittedAttempt.maxRawScore}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SUBBABS.map((sub) => {
              const stat = lastSubmittedAttempt.perIktp[sub.iktpId];
              if (!stat || stat.total === 0) return null;
              const pct = Math.round((stat.correct / stat.total) * 100);
              const tuntas = pct >= 75;
              return (
                <div
                  key={sub.iktpId}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <SubbabIconBadge iktpId={sub.iktpId} size="sm" />
                      <span className="text-slate-900 dark:text-white">{sub.iktpCode}</span>
                    </div>
                    <span className={tuntas ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}>
                      {tuntas ? 'Tuntas (Pengayaan)' : 'Perlu Remedial'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 truncate">{sub.title}</p>
                  <p className="font-mono-num text-sm font-extrabold text-slate-900 dark:text-white">
                    {stat.correct}/{stat.total} benar ({pct}%)
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSubMode('menu')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Kembali ke Menu Kuis</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hasil')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
            >
              <span>Buka Analitik & Program Remedial</span>
            </button>
          </div>
        </section>

        {/* Pembahasan Semua Soal */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Pembahasan Jawaban
              </h2>
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold">
              {[
                { id: 'all', label: `Semua (${attemptQuestions.length})` },
                { id: 'wrong', label: 'Salah Saja' },
                { id: 'correct', label: 'Benar Saja' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as 'all' | 'wrong' | 'correct')}
                  className={`px-3 py-1.5 rounded-md cursor-pointer ${
                    reviewFilter === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredReview.map((q) => {
              const userVal = lastSubmittedAttempt.answers[q.id];
              const ok = isQuestionAnswerCorrect(q, userVal);

              let userDisplay = 'Tidak dijawab';
              if (q.type === 'pg' && typeof userVal === 'number' && q.options) {
                userDisplay = `${String.fromCharCode(97 + userVal)}. ${q.options[userVal]}`;
              } else if (q.type === 'bs' && typeof userVal === 'boolean') {
                userDisplay = userVal ? 'Benar' : 'Salah';
              } else if (typeof userVal === 'string' && userVal.trim() !== '') {
                userDisplay = userVal;
              }

              let keyDisplay = '';
              if (q.type === 'pg' && q.options && q.correctIndex !== undefined) {
                keyDisplay = `${String.fromCharCode(97 + q.correctIndex)}. ${q.options[q.correctIndex]}`;
              } else if (q.type === 'bs') {
                keyDisplay = q.correctBool ? 'Benar' : 'Salah';
              } else if (q.type === 'jodoh') {
                keyDisplay = `${q.matchLeft} -> ${q.correctMatchRight}`;
              } else {
                keyDisplay = q.sampleAnswerDisplay ?? '';
              }

              return (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-slate-500 dark:text-slate-400">
                      No. {q.number} · {q.iktpCode} · {q.cognitiveLevel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {ok ? 'Benar (+1)' : 'Salah (0)'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {q.prompt}
                    {q.type === 'jodoh' && q.matchLeft ? ` (${q.matchLeft})` : ''}
                  </p>

                  <div className="text-xs sm:text-sm space-y-1">
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Jawabanmu:</strong> {userDisplay}
                    </p>
                    <p className="text-emerald-800 dark:text-emerald-300">
                      <strong>Kunci Jawaban:</strong> {keyDisplay}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 pt-1">
                      <strong>Pembahasan:</strong> {ok ? q.explanationCorrect : q.explanationWrong}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return null;
};
