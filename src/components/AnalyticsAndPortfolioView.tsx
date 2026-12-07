import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  BookMarked,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  PenTool,
  Printer,
  RotateCcw,
  Save,
  ShieldAlert,
  Smile,
  Sparkles,
  Trophy,
  Upload
} from 'lucide-react';
import raporImg from '../assets/images/ilustrasi_rapor_prestasi_1796651065439.jpg';
import {
  BABS,
  SCHOOL_META,
  SOURCE_AUDIT,
  SUBBABS,
  TRACEABILITY_MATRIX
} from '../data/curriculum';
import {
  BADGE_DEFINITIONS,
  KARAKTER_ITEMS,
  REFLEKSI_ITEMS
} from '../data/interactiveContent';
import { MainSection, StudentProgressState } from '../types/mpi';
import { SafeImage } from './SafeImage';
import { SchoolLogo } from './SchoolLogo';
import { BadgeMedallion, SubbabIconBadge } from './StorybookVisuals';

interface AnalyticsAndPortfolioViewProps {
  progress: StudentProgressState;
  onUpdateRefleksi: (id: string, val: 'ya' | 'tidak') => void;
  onUpdateKarakter: (id: string, val: 'ya' | 'tidak') => void;
  onSavePortfolio: (title: string, babChoice: 'bab1' | 'bab2', storyText: string) => void;
  onUpdateSchoolLogo: (url: string) => void;
  onResetAllProgress: () => void;
  onNavigateToUnit: (section: MainSection, iktpId?: string) => void;
}

type HasilTab = 'analitik' | 'portofolio' | 'gamifikasi' | 'kurikulum';

export const AnalyticsAndPortfolioView: React.FC<AnalyticsAndPortfolioViewProps> = ({
  progress,
  onUpdateRefleksi,
  onUpdateKarakter,
  onSavePortfolio,
  onUpdateSchoolLogo,
  onResetAllProgress,
  onNavigateToUnit
}) => {
  const [activeTab, setActiveTab] = useState<HasilTab>('analitik');

  // Portfolio draft
  const [storyTitle, setStoryTitle] = useState(progress.portfolioStory.title);
  const [storyBab, setStoryBab] = useState<'bab1' | 'bab2'>(progress.portfolioStory.babChoice);
  const [storyText, setStoryText] = useState(progress.portfolioStory.storyText);
  const [portfolioSavedMsg, setPortfolioSavedMsg] = useState('');

  // Logo URL input
  const [logoUrlDraft, setLogoUrlDraft] = useState(progress.schoolLogoUrl);
  const [confirmReset, setConfirmReset] = useState(false);

  const latestUas =
    progress.examHistory.find((h) => h.mode === 'uas') ?? progress.examHistory[0] ?? null;

  const sentenceCount = storyText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3).length;

  const handleSaveStory = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePortfolio(storyTitle.trim() || 'Cerita Anak Pancasila', storyBab, storyText.trim());
    setPortfolioSavedMsg('Cerita portofolio berhasil disimpan di perangkat ini!');
    window.setTimeout(() => setPortfolioSavedMsg(''), 3500);
  };

  const handleUploadLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 400_000) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoUrlDraft(reader.result);
        onUpdateSchoolLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Tabs */}
      <div className="no-print bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                  Analitik, Portofolio, Gamifikasi & Dokumen Kurikulum
                </p>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Hasil Belajar & Rapor {progress.studentName}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Pantau penguasaan 6 IKTP, koleksi lencana bintang, cerita portofolio, dan cetak rapormu.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Rapor</span>
            </button>
          </div>

          <div className="lg:col-span-4">
            <SafeImage
              src={raporImg}
              alt="Ilustrasi prestasi belajar dan piala Anak Pancasila Kelas 3"
              className="w-full aspect-video object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Menu hasil belajar"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'analitik'}
            onClick={() => setActiveTab('analitik')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'analitik'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>Analitik & Remedial</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'portofolio'}
            onClick={() => setActiveTab('portofolio')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'portofolio'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Portofolio & Refleksi</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gamifikasi'}
            onClick={() => setActiveTab('gamifikasi')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'gamifikasi'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Lencana & Peringkat</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kurikulum'}
            onClick={() => setActiveTab('kurikulum')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'kurikulum'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            <span>Matriks & Info Guru</span>
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* TAB 1: ANALITIK HASIL BELAJAR & REMEDIAL / PENGAYAAN      */}
      {/* ========================================================= */}
      {activeTab === 'analitik' && (
        <div className="space-y-6">
          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Unit Materi Selesai
                </p>
                <p className="font-mono-num text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {progress.completedUnits.length} / 6
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Nilai Evaluasi Terbaru
                </p>
                <p className="font-mono-num text-2xl font-extrabold text-sky-700 dark:text-sky-400 mt-0.5">
                  {latestUas ? `${latestUas.percentageScore} / 100` : 'Belum ada'}
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Skor Game Tertinggi
                </p>
                <p className="font-mono-num text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {progress.gameBestScore}
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Total Poin XP
                </p>
                <p className="font-mono-num text-2xl font-extrabold text-amber-700 dark:text-amber-400 mt-0.5">
                  {progress.xp} XP
                </p>
              </div>
            </div>
          </div>

          {/* Per-IKTP Breakdown & Remedial/Pengayaan Routing */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Capaian per IKTP & Tindak Lanjut (Remedial / Pengayaan)
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Batas ketuntasan: 75%
              </span>
            </div>

            {!latestUas ? (
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-3">
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Kamu belum menyelesaikan Kuis Adaptif atau Evaluasi UAS 48 Soal. Ayo uji
                  kemampuanmu terlebih dahulu agar grafik analisis per IKTP muncul di sini!
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateToUnit('kuis')}
                  className="px-5 py-2.5 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  Buka Kuis & UAS
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {SUBBABS.map((sub) => {
                  const stat = latestUas.perIktp[sub.iktpId];
                  const pct =
                    stat && stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                  const tuntas = pct >= 75;
                  return (
                    <div
                      key={sub.iktpId}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <SubbabIconBadge iktpId={sub.iktpId} size="sm" />
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              {sub.iktpCode}: {sub.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {stat ? `${stat.correct}/${stat.total} soal benar` : 'Belum diuji'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono-num text-sm font-extrabold text-slate-900 dark:text-white">
                            {pct}%
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigateToUnit('materi', sub.iktpId)}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
                              tuntas
                                ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                                : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                            }`}
                          >
                            {tuntas ? 'Buka Pengayaan' : 'Buka Remedial'}
                          </button>
                        </div>
                      </div>

                      <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            tuntas ? 'bg-emerald-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Riwayat Pengerjaan */}
          {progress.examHistory.length > 0 && (
            <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Riwayat Latihan & Evaluasi (Lokal)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-4">Tanggal</th>
                      <th className="py-2 px-3">Mode</th>
                      <th className="py-2 px-3 text-right">Skor Mentah</th>
                      <th className="py-2 pl-3 text-right">Nilai (0–100)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                    {progress.examHistory.slice(0, 8).map((h) => (
                      <tr key={h.id}>
                        <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">
                          {new Date(h.dateIso).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">
                          {h.mode === 'uas' ? 'Evaluasi UAS (48 Soal)' : 'Latihan Adaptif'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-num">
                          {h.rawScore}/{h.maxRawScore}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono-num font-bold text-sky-700 dark:text-sky-300">
                          {h.percentageScore}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: PORTOFOLIO, REFLEKSI DIRI & KARAKTER               */}
      {/* ========================================================= */}
      {activeTab === 'portofolio' && (
        <div className="space-y-6">
          {/* Refleksi Diri & Proyek Penguatan Karakter (Hal. 29 & 61) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-400">
                    Merefleksi · Sumber Modul Hal. 29 & 61
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    Refleksi Diri Penguasaan Materi
                  </h2>
                </div>
              </div>

              <div className="space-y-2.5">
                {REFLEKSI_ITEMS.map((item, idx) => {
                  const val = progress.refleksiChecklist[item.id];
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                    >
                      <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                        <strong className="mr-1">{idx + 1}.</strong>
                        {item.text}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateRefleksi(item.id, 'ya')}
                          className={`px-2.5 py-1 text-xs font-bold rounded-lg border cursor-pointer ${
                            val === 'ya'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          Ya
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateRefleksi(item.id, 'tidak')}
                          className={`px-2.5 py-1 text-xs font-bold rounded-lg border cursor-pointer ${
                            val === 'tidak'
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          Belum
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    Menggembirakan · Sumber Modul Hal. 29 & 61
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    Proyek Penguatan Karakter
                  </h2>
                </div>
              </div>

              <div className="space-y-2.5">
                {KARAKTER_ITEMS.map((item, idx) => {
                  const val = progress.karakterChecklist[item.id];
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                    >
                      <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                        <strong className="mr-1">{idx + 1}.</strong>
                        {item.text}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateKarakter(item.id, 'ya')}
                          className={`px-2.5 py-1 text-xs font-bold rounded-lg border cursor-pointer ${
                            val === 'ya'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          Ya
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateKarakter(item.id, 'tidak')}
                          className={`px-2.5 py-1 text-xs font-bold rounded-lg border cursor-pointer ${
                            val === 'tidak'
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          Belum
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Asesmen Keterampilan (Hal. 28 & 60) */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 flex items-center justify-center shrink-0 mt-0.5">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-red-700 dark:text-red-400">
                  Portofolio Keterampilan · Sumber Modul Hal. 28 & 60
                </p>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  Tulis Cerita Singkat Pengalamanmu (Minimal 5 Kalimat)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Pilih tema Bab 1 (hidup rukun bersama keluarga/teman & cinta lingkungan NKRI) atau
                  Bab 2 (pengalaman mematuhi aturan, hak yang didapat, dan manfaatnya).
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveStory} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="story-bab" className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Pilih Tema Cerita
                  </label>
                  <select
                    id="story-bab"
                    value={storyBab}
                    onChange={(e) => setStoryBab(e.target.value as 'bab1' | 'bab2')}
                    className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="bab1">Bab 1: Hidup Rukun & Cinta Lingkungan NKRI</option>
                    <option value="bab2">Bab 2: Pengalamanku Mematuhi Aturan & Hak-Kewajiban</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="story-title" className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Judul Cerita
                  </label>
                  <input
                    id="story-title"
                    type="text"
                    value={storyTitle}
                    onChange={(e) => setStoryTitle(e.target.value)}
                    placeholder="Contoh: Kerja Bakti di Kampung Kenanga"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="story-text" className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Isi Cerita (Gunakan bahasa yang sopan dan akhiri tiap kalimat dengan tanda titik)
                  </label>
                  <span className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-300">
                    Jumlah kalimat: {sentenceCount} / min. 5
                  </span>
                </div>
                <textarea
                  id="story-text"
                  rows={5}
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder="Contoh: Pada hari Minggu pagi aku membantu ayah menyapu halaman. Ibu menanam bunga bersama kakak. Setelah selesai kami menyapa tetangga dengan ramah..."
                  className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white leading-relaxed"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                {portfolioSavedMsg ? (
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {portfolioSavedMsg}
                  </p>
                ) : (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Disimpan lokal di perangkatmu.
                  </span>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Cerita Portofolio</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: LENCANA GAMIFIKASI & PAPAN PERINGKAT LOKAL         */}
      {/* ========================================================= */}
      {activeTab === 'gamifikasi' && (
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Koleksi Lencana Anak Pancasila ({progress.badges.length}/{BADGE_DEFINITIONS.length})
              </h2>
              <span className="font-mono-num text-sm font-bold text-amber-700 dark:text-amber-300">
                Total Poin: {progress.xp} XP
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BADGE_DEFINITIONS.map((b) => {
                const unlocked = progress.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`p-5 rounded-xl border space-y-2 ${
                      unlocked
                        ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <BadgeMedallion badgeId={b.id} unlocked={unlocked} />
                      <span
                        className={`text-xs font-bold ${
                          unlocked
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {unlocked ? 'Terbuka' : 'Belum Terbuka'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{b.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{b.requirement}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Papan Peringkat Lokal Perangkat
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Penyimpanan lokal (tanpa server pusat)
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Catatan: Karena aplikasi ini di-hosting statis tanpa backend/database server, papan
              peringkat mencatat skor pengguna yang bermain di perangkat/browser ini saja.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4">Peringkat</th>
                    <th className="py-2 px-3">Nama Siswa</th>
                    <th className="py-2 px-3 text-right">Nilai UAS</th>
                    <th className="py-2 pl-3 text-right">XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                  {[...progress.leaderboardEntries]
                    .sort((a, b) => b.score - a.score || b.xp - a.xp)
                    .slice(0, 10)
                    .map((entry, idx) => (
                      <tr key={`${entry.name}-${idx}`}>
                        <td className="py-2.5 pr-4 font-mono-num font-bold text-slate-900 dark:text-white">
                          #{idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-100">
                          {entry.name}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-num font-bold text-sky-700 dark:text-sky-300">
                          {entry.score}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono-num text-amber-700 dark:text-amber-300">
                          {entry.xp}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: MATRIKS KURIKULUM, AUDIT SUMBER & INFO GURU        */}
      {/* ========================================================= */}
      {activeTab === 'kurikulum' && (
        <div className="space-y-6">
          {/* Pengaturan Logo Sekolah & Reset Data */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <SchoolLogo logoUrl={progress.schoolLogoUrl} size="lg" />
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {SCHOOL_META.schoolName}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {SCHOOL_META.teachers} · {SCHOOL_META.subject} · {SCHOOL_META.phaseClass} · TA{' '}
                  {SCHOOL_META.academicYear}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-2">
                <label
                  htmlFor="logo-url-input"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  Ganti Logo Sekolah (URL Gambar atau Unggah Berkas PNG/JPG)
                </label>
                <div className="flex gap-2">
                  <input
                    id="logo-url-input"
                    type="url"
                    value={logoUrlDraft}
                    onChange={(e) => setLogoUrlDraft(e.target.value)}
                    placeholder="https://.../logo-sekolah.png"
                    className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => onUpdateSchoolLogo(logoUrlDraft.trim())}
                    className="px-3 py-2 text-xs font-bold rounded-lg bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
                  >
                    Pasang
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah File Logo (&lt;400KB)</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleUploadLogoFile}
                      className="sr-only"
                    />
                  </label>
                  {progress.schoolLogoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogoUrlDraft('');
                        onUpdateSchoolLogo('');
                      }}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Kembalikan Placeholder
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Model Pedagogis Terpilih
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {SCHOOL_META.modelPedagogi} {SCHOOL_META.modelReason}
                  </p>
                </div>

                <div className="pt-2">
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Semua Progres Lokal</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onResetAllProgress();
                          setConfirmReset(false);
                        }}
                        className="px-3 py-1.5 text-xs font-bold rounded-lg bg-rose-600 text-white cursor-pointer"
                      >
                        Konfirmasi Hapus Progres
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Audit Transparansi Sumber Lampiran */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              Transparansi Sumber Materi & Kekurangan Lampiran
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Sumber utama: <strong>{SOURCE_AUDIT.moduleTitle}</strong> (20 foto halaman terlampir).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <p className="font-bold text-emerald-900 dark:text-emerald-200">
                  Halaman yang Tersedia & Terbaca Jelas:
                </p>
                <ul className="space-y-1.5 list-disc pl-4 text-slate-700 dark:text-slate-300">
                  {SOURCE_AUDIT.attachedPages.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  Bagian Belum Terlampir & Asumsi Transparan:
                </p>
                <ul className="space-y-1.5 list-disc pl-4 text-slate-700 dark:text-slate-300">
                  {SOURCE_AUDIT.missingPages.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                  {SOURCE_AUDIT.assumptions.map((a, i) => (
                    <li key={`a-${i}`}>
                      <strong>Asumsi:</strong> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Matriks Keterlacakan CP-TP-IKTP */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Matriks Keterlacakan CP – TP – IKTP
              </h2>
            </div>

            <div className="space-y-3">
              {BABS.map((bab) => (
                <div
                  key={bab.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5"
                >
                  <p className="font-bold text-red-700 dark:text-red-400">
                    {bab.number} / CP: {bab.title}
                  </p>
                  <ol className="list-decimal pl-5 text-slate-700 dark:text-slate-300 space-y-0.5">
                    {bab.cpPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="w-full text-xs text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3">IKTP & Induk</th>
                    <th className="py-2.5 px-3">Materi Inti & Contoh</th>
                    <th className="py-2.5 px-3">Memahami · Mengaplikasi · Merefleksi</th>
                    <th className="py-2.5 px-3">Nomor Soal (8/IKTP)</th>
                    <th className="py-2.5 pl-3">Remedial & Pengayaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 align-top">
                  {TRACEABILITY_MATRIX.map((row) => (
                    <tr key={row.iktpId}>
                      <td className="py-3 pr-3 space-y-1">
                        <p className="font-bold text-slate-900 dark:text-white">{row.iktpCode}</p>
                        <p className="text-slate-600 dark:text-slate-300">{row.tpInduk}</p>
                        <p className="text-slate-500 dark:text-slate-400">{row.rumusanIktp}</p>
                      </td>
                      <td className="py-3 px-3 space-y-1 text-slate-700 dark:text-slate-300">
                        <p>{row.materiInti}</p>
                        <p className="text-slate-500 dark:text-slate-400">Contoh: {row.contohKonteks}</p>
                      </td>
                      <td className="py-3 px-3 space-y-1 text-slate-700 dark:text-slate-300">
                        <p>• {row.aktivitasMemahami}</p>
                        <p>• {row.aktivitasMengaplikasi}</p>
                        <p>• {row.aktivitasMerefleksi}</p>
                      </td>
                      <td className="py-3 px-3 font-mono-num font-bold text-sky-700 dark:text-sky-300">
                        {row.questionIds.join(', ')}
                      </td>
                      <td className="py-3 pl-3 space-y-1 text-slate-700 dark:text-slate-300">
                        <p>
                          <strong>Rem:</strong> {row.remedial}
                        </p>
                        <p>
                          <strong>Peng:</strong> {row.pengayaan}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
