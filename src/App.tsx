import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnalyticsAndPortfolioView } from './components/AnalyticsAndPortfolioView';
import { HomeView } from './components/HomeView';
import { LabAndGameView } from './components/LabAndGameView';
import { QuizAndExamView } from './components/QuizAndExamView';
import { TopBar } from './components/TopBar';
import { UnitLearningView } from './components/UnitLearningView';
import { UtilityBar } from './components/UtilityBar';
import { SCHOOL_META } from './data/curriculum';
import { ExamAttemptRecord, MainSection, StudentProgressState } from './types/mpi';
import {
  DEFAULT_PROGRESS,
  evaluateBadges,
  loadProgress,
  saveProgress
} from './utils/storage';

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>('beranda');
  const [selectedIktpId, setSelectedIktpId] = useState<string>('iktp111');
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgress());

  // Accessibility states
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mpi_pp_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [isLargeText, setIsLargeText] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('mpi_pp_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Sync large text class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('text-large', isLargeText);
  }, [isLargeText]);

  // Listen to fullscreenchange & scroll position
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 220);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Persist progress & auto-evaluate badges
  const updateProgress = useCallback(
    (updater: (prev: StudentProgressState) => StudentProgressState) => {
      setProgress((prev) => {
        const updated = updater(prev);
        const withBadges: StudentProgressState = {
          ...updated,
          badges: evaluateBadges(updated)
        };
        saveProgress(withBadges);
        return withBadges;
      });
    },
    []
  );

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback jika iframe memblokir Fullscreen API
      setIsFullscreen((prev) => !prev);
    }
  };

  const handleNavigate = (section: MainSection, unitIktpId?: string) => {
    if (unitIktpId) {
      setSelectedIktpId(unitIktpId);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteUnit = (iktpId: string) => {
    updateProgress((prev) => {
      if (prev.completedUnits.includes(iktpId)) return prev;
      return {
        ...prev,
        completedUnits: [...prev.completedUnits, iktpId],
        xp: prev.xp + 50
      };
    });
  };

  const handleRecordFormative = (iktpId: string, correctCount: number) => {
    updateProgress((prev) => {
      const hadDone = prev.formativeDone[iktpId] !== undefined;
      return {
        ...prev,
        formativeDone: { ...prev.formativeDone, [iktpId]: correctCount },
        xp: hadDone ? prev.xp : prev.xp + 25
      };
    });
  };

  const handleWatchVideo = (iktpId: string) => {
    updateProgress((prev) => {
      if (prev.watchedVideos.includes(iktpId)) return prev;
      return {
        ...prev,
        watchedVideos: [...prev.watchedVideos, iktpId],
        xp: prev.xp + 20
      };
    });
  };

  const handleUpdateDenahScore = (score: number) => {
    updateProgress((prev) => {
      const better = Math.max(prev.labDenahScore, score);
      const gained = better > prev.labDenahScore ? (better - prev.labDenahScore) * 15 : 0;
      return {
        ...prev,
        labDenahScore: better,
        xp: prev.xp + gained
      };
    });
  };

  const handleCompleteNeraca = () => {
    updateProgress((prev) => {
      if (prev.labNeracaDone) return prev;
      return {
        ...prev,
        labNeracaDone: true,
        xp: prev.xp + 40
      };
    });
  };

  const handleVisitFlowchart = (nodeIds: string[]) => {
    updateProgress((prev) => {
      const merged = Array.from(new Set([...prev.flowchartVisited, ...nodeIds]));
      const gained = merged.length > prev.flowchartVisited.length ? 10 : 0;
      return {
        ...prev,
        flowchartVisited: merged,
        xp: prev.xp + gained
      };
    });
  };

  const handleFinishGame = (score: number, completedIds: string[]) => {
    updateProgress((prev) => {
      const best = Math.max(prev.gameBestScore, score);
      const mergedIds = Array.from(new Set([...prev.gameCompletedIds, ...completedIds]));
      return {
        ...prev,
        gameBestScore: best,
        gameCompletedIds: mergedIds,
        xp: prev.xp + Math.round(score / 10)
      };
    });
  };

  const handleSaveExamAttempt = (attempt: ExamAttemptRecord) => {
    updateProgress((prev) => {
      const xpGain = attempt.mode === 'uas' ? 100 : 40;
      const newXp = prev.xp + xpGain;
      let nextLeaderboard = [...prev.leaderboardEntries];
      if (attempt.mode === 'uas') {
        nextLeaderboard = [
          ...nextLeaderboard.filter((e) => e.name !== attempt.studentName),
          {
            name: attempt.studentName,
            score: Math.max(
              attempt.percentageScore,
              prev.leaderboardEntries.find((e) => e.name === attempt.studentName)?.score ?? 0
            ),
            xp: newXp,
            dateLabel: new Date().toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short'
            })
          }
        ];
      }
      return {
        ...prev,
        xp: newXp,
        examHistory: [attempt, ...prev.examHistory],
        leaderboardEntries: nextLeaderboard
      };
    });
  };

  const handleUpdateRefleksi = (id: string, val: 'ya' | 'tidak') => {
    updateProgress((prev) => ({
      ...prev,
      refleksiChecklist: { ...prev.refleksiChecklist, [id]: val }
    }));
  };

  const handleUpdateKarakter = (id: string, val: 'ya' | 'tidak') => {
    updateProgress((prev) => ({
      ...prev,
      karakterChecklist: { ...prev.karakterChecklist, [id]: val }
    }));
  };

  const handleSavePortfolio = (title: string, babChoice: 'bab1' | 'bab2', storyText: string) => {
    updateProgress((prev) => ({
      ...prev,
      portfolioStory: {
        title,
        babChoice,
        storyText,
        updatedAt: new Date().toISOString()
      },
      xp: prev.portfolioStory.storyText ? prev.xp : prev.xp + 35
    }));
  };

  const handleResetAllProgress = () => {
    saveProgress(DEFAULT_PROGRESS);
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <TopBar
        activeSection={activeSection}
        onNavigate={(sec) => handleNavigate(sec)}
        hasStarted={progress.completedUnits.length > 0 || progress.examHistory.length > 0}
      />

      <UtilityBar
        studentName={progress.studentName}
        onChangeName={(name) =>
          updateProgress((prev) => ({ ...prev, studentName: name }))
        }
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        isLargeText={isLargeText}
        onToggleLargeText={() => setIsLargeText((l) => !l)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        xp={progress.xp}
        completedCount={progress.completedUnits.length}
        totalUnits={6}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8">
        {activeSection === 'beranda' && (
          <HomeView progress={progress} onNavigate={handleNavigate} />
        )}

        {activeSection === 'materi' && (
          <UnitLearningView
            selectedIktpId={selectedIktpId}
            onSelectIktp={setSelectedIktpId}
            progress={progress}
            onCompleteUnit={handleCompleteUnit}
            onRecordFormative={handleRecordFormative}
            onWatchVideo={handleWatchVideo}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'lab' && (
          <LabAndGameView
            progress={progress}
            onUpdateDenahScore={handleUpdateDenahScore}
            onCompleteNeraca={handleCompleteNeraca}
            onVisitFlowchart={handleVisitFlowchart}
            onFinishGame={handleFinishGame}
          />
        )}

        {activeSection === 'kuis' && (
          <QuizAndExamView
            progress={progress}
            onSaveAttempt={handleSaveExamAttempt}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'hasil' && (
          <AnalyticsAndPortfolioView
            progress={progress}
            onUpdateRefleksi={handleUpdateRefleksi}
            onUpdateKarakter={handleUpdateKarakter}
            onSavePortfolio={handleSavePortfolio}
            onUpdateSchoolLogo={(url) =>
              updateProgress((prev) => ({ ...prev, schoolLogoUrl: url }))
            }
            onResetAllProgress={handleResetAllProgress}
            onNavigateToUnit={handleNavigate}
          />
        )}
      </main>

      {/* Footer Bersih */}
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div>
            <p className="font-bold text-slate-800 dark:text-slate-200">
              {SCHOOL_META.schoolName} · {SCHOOL_META.subject} {SCHOOL_META.phaseClass}
            </p>
            <p className="mt-0.5">
              {SCHOOL_META.teachers} · Tahun Ajaran {SCHOOL_META.academicYear} · Penyimpanan Lokal Perangkat
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <button
              type="button"
              onClick={() => handleNavigate('beranda')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('materi')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('kuis')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Ulangan Akhir Semester
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('hasil')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Matriks & Info Sekolah
            </button>
          </div>
        </div>
      </footer>

      {/* Tombol Naik ke Atas Melayang di Pojok Kanan Bawah */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Naik ke atas halaman"
          title="Naik ke atas"
          className="no-print fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
