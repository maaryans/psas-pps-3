import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileCheck2,
  Gamepad2,
  Award,
  CheckCircle2,
  Users,
  ShieldCheck,
  Sparkles,
  Sun
} from 'lucide-react';
import heroImg from '../assets/images/hero_anak_indonesia_1796650509172.jpg';
import bab1Img from '../assets/images/bab1_keluarga_nusantara_1796650506849.jpg';
import bab2Img from '../assets/images/bab2_aturan_sekolah_1796650509351.jpg';
import sukuImg from '../assets/images/ilustrasi_suku_nusantara_1796651064309.jpg';
import musyawarahImg from '../assets/images/ilustrasi_musyawarah_kelas_1796651062926.jpg';
import { BABS, SCHOOL_META, SUBBABS } from '../data/curriculum';
import { MainSection, StudentProgressState } from '../types/mpi';
import { SafeImage } from './SafeImage';
import { SchoolLogo } from './SchoolLogo';
import { SubbabIconBadge } from './StorybookVisuals';

interface HomeViewProps {
  progress: StudentProgressState;
  onNavigate: (section: MainSection, unitIktpId?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ progress, onNavigate }) => {
  const bestUas = progress.examHistory
    .filter((h) => h.mode === 'uas')
    .reduce((max, cur) => Math.max(max, cur.percentageScore), 0);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="space-y-5">
            {/* Identitas Satuan Pendidikan */}
            <div className="flex items-center gap-3.5">
              <SchoolLogo logoUrl={progress.schoolLogoUrl} size="md" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {SCHOOL_META.schoolName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {SCHOOL_META.teachers} · Tahun Ajaran {SCHOOL_META.academicYear}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-red-700 dark:text-red-400 inline-flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>{SCHOOL_META.subject} · {SCHOOL_META.phaseClass}</span>
              </p>
              <h1 className="headline-balance text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Siap Menghadapi Ulangan Akhir Semester dengan Gembira!
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Selamat datang, <strong>{progress.studentName}</strong>! Mari pelajari kembali{' '}
                <strong>Bab 1: Aku Anak Indonesia</strong> dan{' '}
                <strong>Bab 2: Aku Patuh Aturan</strong> lewat cerita bergambar, simulasi denah kampung,
                permainan seru, serta latihan 48 soal UAS.
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('materi', 'iktp111')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <BookOpen className="w-4 h-4" />
              <span>Mulai Belajar Bab 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('kuis')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Coba Simulasi UAS (48 Soal)</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[280px]">
          <SafeImage
            src={heroImg}
            alt="Anak-anak kelas 3 SD berseragam merah putih tersenyum bersama di halaman sekolah dengan bendera Merah Putih"
            fallbackTitle="Ilustrasi Anak Indonesia SD Negeri Pagebarang 01"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Column Ringkasan Progres & Alur Belajar */}
      <section aria-labelledby="alur-belajar-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="alur-belajar-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>Alur Belajar 4 Langkah</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Progres tersimpan otomatis di perangkat ini
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-sky-400 dark:hover:border-sky-600 transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-mono-num text-xs font-bold text-slate-500 dark:text-slate-400">
                01 · Memahami
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">6 Unit Materi & Video</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Baca ringkasan, tonton teater cerita, dan cek latihan formatif.
              </p>
            </div>
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
              Selesai {progress.completedUnits.length} dari 6 unit
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-mono-num text-xs font-bold text-slate-500 dark:text-slate-400">
                02 · Mengaplikasi
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Lab Denah, Neraca & Game</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Jelajahi denah kampung, timbangan hak-kewajiban, flowchart, dan game.
              </p>
            </div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
              Skor Game Tertinggi: {progress.gameBestScore}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('kuis')}
            className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-red-400 dark:hover:border-red-600 transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <span className="font-mono-num text-xs font-bold text-slate-500 dark:text-slate-400">
                03 · Menguji Diri
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Kuis Adaptif & UAS 48 Soal</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Latihan adaptif berpembahasan atau ujian waktu 48 menit.
              </p>
            </div>
            <p className="text-xs font-semibold text-red-700 dark:text-red-300 tabular-nums">
              Nilai UAS Terbaik: {bestUas > 0 ? `${bestUas}/100` : 'Belum dicoba'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('hasil')}
            className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-amber-400 dark:hover:border-amber-600 transition-colors cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <span className="font-mono-num text-xs font-bold text-slate-500 dark:text-slate-400">
                04 · Merefleksi
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Analitik, Rapor & Lencana</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Cek capaian per IKTP, tulis refleksi & cerita keterampilan, raih lencana.
              </p>
            </div>
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
              Lencana Terkumpul: {progress.badges.length} dari 6
            </p>
          </button>
        </div>
      </section>

      {/* Peta Bab 1 & Bab 2 */}
      <section aria-labelledby="peta-bab-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="peta-bab-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Peta Materi Semester Ganjil
          </h2>
          <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            2 Bab / CP · 6 Subbab / TP · 6 IKTP
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {BABS.map((bab) => {
            const subList = SUBBABS.filter((s) => s.babId === bab.id);
            const completedInBab = subList.filter((s) =>
              progress.completedUnits.includes(s.iktpId)
            ).length;
            const imgPrimary = bab.imageKey === 'bab1' ? bab1Img : bab2Img;
            const imgSecondary = bab.imageKey === 'bab1' ? sukuImg : musyawarahImg;

            return (
              <article
                key={bab.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
              >
                <div className="grid grid-cols-2 gap-0.5 h-52 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <SafeImage
                    src={imgPrimary}
                    alt={`${bab.number}: ${bab.title}`}
                    fallbackTitle={bab.title}
                    className="w-full h-full object-cover"
                  />
                  <SafeImage
                    src={imgSecondary}
                    alt={
                      bab.id === 'bab1'
                        ? 'Anak-anak Nusantara dari berbagai suku berpakaian adat bergandengan tangan'
                        : 'Siswa kelas 3 bermusyawarah di kelas bersama guru'
                    }
                    fallbackTitle={bab.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400 font-bold">
                        {bab.id === 'bab1' ? <Users className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                        {bab.number} · Capaian Pembelajaran
                      </span>
                      <span className="tabular-nums">
                        {completedInBab}/{subList.length} Selesai
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{bab.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {bab.summary}
                    </p>

                    <div className="pt-2 space-y-2">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        Subbab Pembelajaran:
                      </p>
                      <div className="space-y-1.5">
                        {subList.map((sub) => {
                          const isDone = progress.completedUnits.includes(sub.iktpId);
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => onNavigate('materi', sub.iktpId)}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 bg-slate-50/70 dark:bg-slate-800/60 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <SubbabIconBadge iktpId={sub.iktpId} size="sm" />
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                    {sub.code}: {sub.title}
                                  </p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {sub.iktpCode}
                                  </p>
                                </div>
                              </div>
                              {isDone ? (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Selesai
                                </span>
                              ) : (
                                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
