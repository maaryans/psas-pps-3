import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Film,
  HeartHandshake,
  Lightbulb,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle
} from 'lucide-react';
import bab1Img from '../assets/images/bab1_keluarga_nusantara_1796650506849.jpg';
import denahImg from '../assets/images/bab1_denah_kampung_1796650508211.jpg';
import bab2Img from '../assets/images/bab2_aturan_sekolah_1796650509351.jpg';
import hakImg from '../assets/images/bab2_hak_kewajiban_1796650509403.jpg';
import musyawarahImg from '../assets/images/ilustrasi_musyawarah_kelas_1796651062926.jpg';
import sukuImg from '../assets/images/ilustrasi_suku_nusantara_1796651064309.jpg';
import { LEARNING_UNITS, SUBBABS } from '../data/curriculum';
import { THEATER_EPISODES } from '../data/interactiveContent';
import { MainSection, StudentProgressState } from '../types/mpi';
import { speakIndonesian, stopSpeaking } from '../utils/storage';
import { SafeImage } from './SafeImage';
import { SubbabIconBadge, TheaterSceneIllustration } from './StorybookVisuals';

interface UnitLearningViewProps {
  selectedIktpId: string;
  onSelectIktp: (id: string) => void;
  progress: StudentProgressState;
  onCompleteUnit: (iktpId: string) => void;
  onRecordFormative: (iktpId: string, correctCount: number) => void;
  onWatchVideo: (iktpId: string) => void;
  onNavigate: (section: MainSection) => void;
}

const UNIT_IMAGES: Record<string, { src: string; alt: string }> = {
  iktp111: {
    src: bab1Img,
    alt: 'Keluarga dan tetangga bergotong royong dengan rukun'
  },
  iktp121: {
    src: sukuImg,
    alt: 'Anak-anak Nusantara berpakaian adat dari berbagai daerah Indonesia'
  },
  iktp211: {
    src: bab2Img,
    alt: 'Siswa berbaris rapi saat upacara dan belajar tertib di kelas'
  },
  iktp221: {
    src: musyawarahImg,
    alt: 'Siswa kelas 3 mengangkat tangan dengan sopan saat bermusyawarah bersama guru'
  },
  iktp231: {
    src: hakImg,
    alt: 'Anak membantu orang tua merapikan buku di rumah dan membaca di perpustakaan'
  },
  iktp241: {
    src: denahImg,
    alt: 'Lingkungan sekolah, tempat ibadah, taman, dan kampung yang tertib'
  }
};

export const UnitLearningView: React.FC<UnitLearningViewProps> = ({
  selectedIktpId,
  onSelectIktp,
  progress,
  onCompleteUnit,
  onRecordFormative,
  onWatchVideo,
  onNavigate
}) => {
  const unit = LEARNING_UNITS.find((u) => u.iktpId === selectedIktpId) ?? LEARNING_UNITS[0];
  const episode =
    THEATER_EPISODES.find((e) => e.iktpId === unit.iktpId) ?? THEATER_EPISODES[0];
  const subMeta = SUBBABS.find((s) => s.iktpId === unit.iktpId) ?? SUBBABS[0];
  const unitImage = UNIT_IMAGES[unit.iktpId] ?? UNIT_IMAGES.iktp111;

  // Interactive Theater state
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Concept segment tab state
  const [activeSegIdx, setActiveSegIdx] = useState(0);

  // Mini activity state
  const [clickedMiniCards, setClickedMiniCards] = useState<Record<number, boolean>>({});

  // Formative quiz state
  const [formativeAnswers, setFormativeAnswers] = useState<Record<string, number>>({});

  // Reset local interaction state when switching units
  useEffect(() => {
    setSceneIdx(0);
    setIsPlaying(false);
    setIsSpeaking(false);
    stopSpeaking();
    setActiveSegIdx(0);
    setClickedMiniCards({});
    setFormativeAnswers({});
  }, [unit.iktpId]);

  // Auto-advance theater when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => {
        if (prev >= episode.scenes.length - 1) {
          setIsPlaying(false);
          onWatchVideo(unit.iktpId);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, episode.scenes.length, onWatchVideo, unit.iktpId]);

  const currentScene = episode.scenes[sceneIdx] ?? episode.scenes[0];

  const handleToggleSpeech = (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      const ok = speakIndonesian(text);
      setIsSpeaking(ok);
    }
  };

  const handleSelectFormative = (qId: string, optIdx: number) => {
    const next = { ...formativeAnswers, [qId]: optIdx };
    setFormativeAnswers(next);
    if (Object.keys(next).length === unit.latihanFormatif.length) {
      const correctCount = unit.latihanFormatif.filter(
        (q) => next[q.id] === q.correctIndex
      ).length;
      onRecordFormative(unit.iktpId, correctCount);
    }
  };

  const currentUnitIndex = LEARNING_UNITS.findIndex((u) => u.iktpId === unit.iktpId);
  const prevUnit = currentUnitIndex > 0 ? LEARNING_UNITS[currentUnitIndex - 1] : null;
  const nextUnit =
    currentUnitIndex < LEARNING_UNITS.length - 1
      ? LEARNING_UNITS[currentUnitIndex + 1]
      : null;
  const isCompleted = progress.completedUnits.includes(unit.iktpId);

  const sceneAccentClasses: Record<string, string> = {
    sky: 'from-sky-50 to-indigo-50 border-sky-200 dark:from-sky-950/60 dark:to-slate-900 dark:border-sky-800',
    emerald:
      'from-emerald-50 to-teal-50 border-emerald-200 dark:from-emerald-950/60 dark:to-slate-900 dark:border-emerald-800',
    amber:
      'from-amber-50 to-orange-50 border-amber-200 dark:from-amber-950/60 dark:to-slate-900 dark:border-amber-800',
    rose: 'from-rose-50 to-red-50 border-rose-200 dark:from-rose-950/60 dark:to-slate-900 dark:border-rose-800'
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 items-start">
      {/* Sidebar Daftar 6 Unit Materi */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Daftar Unit Belajar</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Pilih subbab yang ingin dipelajari
          </p>
        </div>

        <div className="space-y-4">
          {(['bab1', 'bab2'] as const).map((babKey) => {
            const babLabel = babKey === 'bab1' ? 'Bab 1: Aku Anak Indonesia' : 'Bab 2: Aku Patuh Aturan';
            const unitsInBab = LEARNING_UNITS.filter((u) => u.babId === babKey);
            return (
              <div key={babKey} className="space-y-1.5">
                <p className="text-xs font-bold text-red-700 dark:text-red-400 px-1">{babLabel}</p>
                {unitsInBab.map((u) => {
                  const active = u.iktpId === unit.iktpId;
                  const done = progress.completedUnits.includes(u.iktpId);
                  return (
                    <button
                      key={u.iktpId}
                      type="button"
                      onClick={() => {
                        onSelectIktp(u.iktpId);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2.5 ${
                        active
                          ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-950 dark:text-white'
                          : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SubbabIconBadge iktpId={u.iktpId} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {u.subbabCode} · {u.iktpCode}
                          </p>
                          <p className="text-sm font-bold leading-snug truncate">{u.title}</p>
                        </div>
                      </div>
                      {done && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                          aria-label="Sudah selesai"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Konten Utama Unit Belajar */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        {/* Header Unit & Apersepsi */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <SubbabIconBadge iktpId={unit.iktpId} size="md" />
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span className="text-red-700 dark:text-red-400 font-bold">{unit.subbabCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{unit.iktpCode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Estimasi {unit.durationMinutes} menit</span>
                </div>
              </div>

              <h1 className="headline-balance text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {unit.title}
              </h1>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Rumusan TP:</strong> {subMeta.tpFormulation}
              </p>

              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 space-y-1.5">
                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  Pertanyaan Pemantik (Apersepsi)
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {unit.apersepsi.hookQuestion}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {unit.apersepsi.storyIntro}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-slate-100 dark:bg-slate-800 min-h-[220px]">
              <SafeImage
                src={unitImage.src}
                alt={unitImage.alt}
                fallbackTitle={unit.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Tujuan & Prasyarat */}
          <div className="px-6 sm:px-8 py-5 bg-slate-50/80 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Tujuan Belajar Kita:</h2>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {unit.tujuan.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Pengetahuan Awal (Prasyarat):</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {unit.prasyarat}
              </p>
              <button
                type="button"
                onClick={() =>
                  handleToggleSpeech(
                    `${unit.title}. ${unit.apersepsi.hookQuestion} ${unit.apersepsi.storyIntro}`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-sky-600" />}
                <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan Pengantar (Audio)'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Video Pembelajaran Interaktif (Teater Cerita Pancasila) */}
        <section
          aria-labelledby="video-theater-heading"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Film className="w-4 h-4" />
                Video Pembelajaran Interaktif · Teater Cerita
              </p>
              <h2 id="video-theater-heading" className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {episode.title}
              </h2>
            </div>
            <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
              {episode.durationLabel}
            </span>
          </div>

          {/* Stage Teater */}
          <div
            className={`rounded-2xl border p-6 sm:p-8 bg-gradient-to-br transition-colors ${
              sceneAccentClasses[currentScene.accentColor]
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 font-mono-num">
                Adegan {currentScene.sceneNumber} dari {episode.scenes.length}
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                {currentScene.highlightWords.map((word, idx) => (
                  <React.Fragment key={word}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{word}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5">
                <TheaterSceneIllustration
                  iktpId={unit.iktpId}
                  sceneNumber={currentScene.sceneNumber}
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {currentScene.heading}
                </h3>
                <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
                  {currentScene.narration}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-900/10 dark:border-white/10">
                  Catatan Visual: {currentScene.visualCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Kontrol Pemutar Teater */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying((p) => !p);
                  onWatchVideo(unit.iktpId);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleSpeech(`${currentScene.heading}. ${currentScene.narration}`)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Dengar Narasi Adegan</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setSceneIdx(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulang</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {episode.scenes.map((sc, idx) => (
                <button
                  key={sc.sceneNumber}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSceneIdx(idx);
                    onWatchVideo(unit.iktpId);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer font-mono-num ${
                    idx === sceneIdx
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {sc.sceneNumber}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Penjelasan Konsep Bersegmentasi */}
        <section
          aria-labelledby="konsep-inti-heading"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="konsep-inti-heading" className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <span>Penjelasan Konsep Inti (Langkah demi Langkah)</span>
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Klik tiap bagian untuk membaca perlahan
            </span>
          </div>

          <div className="flex flex-wrap gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {unit.konsepSegmen.map((seg, idx) => (
              <button
                key={seg.heading}
                type="button"
                onClick={() => setActiveSegIdx(idx)}
                className={`flex-1 min-w-[160px] px-3 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer text-left ${
                  activeSegIdx === idx
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {idx + 1}. {seg.heading}
              </button>
            ))}
          </div>

          {unit.konsepSegmen[activeSegIdx] && (
            <div className="space-y-4 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {unit.konsepSegmen[activeSegIdx].heading}
                </h3>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Sumber: {unit.konsepSegmen[activeSegIdx].sourceTag}
                </span>
              </div>

              <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {unit.konsepSegmen[activeSegIdx].body}
              </p>

              <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800">
                <p className="text-xs font-bold text-sky-800 dark:text-sky-300">Inti Penting untuk Diingat:</p>
                <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1">
                  {unit.konsepSegmen[activeSegIdx].keyPoint}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Contoh Konkret & Miskonsepsi Umum */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>{unit.contohKonkret.title}</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {unit.contohKonkret.description}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              {unit.contohKonkret.items.map((item, i) => (
                <li
                  key={i}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              Hati-hati Keliru! (Miskonsepsi Umum)
            </h2>
            <div className="space-y-3">
              {unit.miskonsepsi.map((m, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-sm"
                >
                  <p className="text-red-700 dark:text-red-300 font-semibold flex items-start gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Keliru: {m.myth}</span>
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-300 font-bold flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Yang Benar: {m.truth}</span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                    Alasan: {m.why}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aktivitas Mini Interaktif (Mengaplikasi) */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              Aktivitas Interaktif · Mengaplikasi
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {unit.aktivitasMini.prompt}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {unit.aktivitasMini.cards.map((card, idx) => {
              const revealed = clickedMiniCards[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setClickedMiniCards((prev) => ({ ...prev, [idx]: true }))}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    !revealed
                      ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-sky-500'
                      : card.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700'
                      : 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-700'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{card.label}</p>
                  {revealed ? (
                    <p
                      className={`text-xs font-semibold flex items-start gap-1.5 ${
                        card.isCorrect
                          ? 'text-emerald-800 dark:text-emerald-200'
                          : 'text-rose-800 dark:text-rose-200'
                      }`}
                    >
                      {card.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{card.feedback}</span>
                    </p>
                  ) : (
                    <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                      Klik untuk memeriksa pilihan ini
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Latihan Formatif (2 Soal dengan Pembahasan) */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-bold text-sky-700 dark:text-sky-400">Latihan Formatif Unit</p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Cek Pemahamanmu Sekarang
            </h2>
          </div>

          <div className="space-y-5">
            {unit.latihanFormatif.map((fq, qIdx) => {
              const chosen = formativeAnswers[fq.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === fq.correctIndex;
              return (
                <div
                  key={fq.id}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-3"
                >
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {qIdx + 1}. {fq.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {fq.options.map((opt, optIdx) => {
                      const picked = chosen === optIdx;
                      const showRight = isAnswered && optIdx === fq.correctIndex;
                      const showWrong = isAnswered && picked && !isCorrect;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectFormative(fq.id, optIdx)}
                          className={`text-left px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                            showRight
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                              : showWrong
                              ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200'
                              : picked
                              ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-100'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-400'
                          }`}
                        >
                          {String.fromCharCode(97 + optIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3.5 rounded-xl text-sm flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-bold">{isCorrect ? 'Jawaban Benar!' : 'Belum Tepat'}</p>
                        <p className="mt-0.5">
                          {isCorrect ? fq.explanationCorrect : fq.explanationWrong}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Penerapan Kontekstual (Literasi & Numerasi), Refleksi, Rangkuman, & Tindak Lanjut */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <span>Penerapan Literasi & Numerasi</span>
            </h2>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <PenTool className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>Tantangan Literasi:</span>
                </p>
                <p className="mt-1">{unit.penerapanKontekstual.literasiPrompt}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Tantangan Numerasi:</span>
                </p>
                <p className="mt-1">{unit.penerapanKontekstual.numerasiPrompt}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Rangkuman & Refleksi Diri</span>
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {unit.rangkuman.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Pertanyaan Refleksi:</p>
              {unit.refleksi.map((ref, i) => (
                <p key={i} className="text-sm text-slate-700 dark:text-slate-200 italic">
                  “{ref}”
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Remedial & Pengayaan Unit + Navigasi Bawah */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Program Remedial ({unit.iktpCode})
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {unit.remedialTasks.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Program Pengayaan ({unit.iktpCode})
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {unit.pengayaanTasks.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {prevUnit && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectIktp(prevUnit.iktpId);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onCompleteUnit(unit.iktpId)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? 'Unit Sudah Selesai' : 'Tandai Unit Selesai (+50 XP)'}</span>
              </button>

              {nextUnit ? (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteUnit(unit.iktpId);
                    onSelectIktp(nextUnit.iktpId);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
                >
                  <span>Lanjut: {nextUnit.subbabCode}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteUnit(unit.iktpId);
                    onNavigate('lab');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Lanjut ke Lab & Game</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
