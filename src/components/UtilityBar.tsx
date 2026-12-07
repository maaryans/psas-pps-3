import React, { useState } from 'react';
import { Maximize2, Minimize2, Moon, Sun, Type, User, Check } from 'lucide-react';

interface UtilityBarProps {
  studentName: string;
  onChangeName: (name: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isLargeText: boolean;
  onToggleLargeText: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  xp: number;
  completedCount: number;
  totalUnits: number;
}

export const UtilityBar: React.FC<UtilityBarProps> = ({
  studentName,
  onChangeName,
  isDark,
  onToggleDark,
  isLargeText,
  onToggleLargeText,
  isFullscreen,
  onToggleFullscreen,
  xp,
  completedCount,
  totalUnits
}) => {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(studentName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (cleaned) {
      onChangeName(cleaned);
    }
    setEditing(false);
  };

  return (
    <div className="no-print bg-slate-100/80 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Identitas Murid & Progres Ringkas (tanpa pill statis) */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {editing ? (
            <form onSubmit={handleSaveName} className="flex items-center gap-2">
              <label htmlFor="student-name-input" className="sr-only">
                Nama Murid
              </label>
              <input
                id="student-name-input"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={28}
                placeholder="Tulis namamu..."
                className="px-2.5 py-1 text-xs rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-2 focus:outline-sky-600"
                autoFocus
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-600 text-white hover:bg-sky-700 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Simpan
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraftName(studentName);
                setEditing(true);
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
              title="Klik untuk mengganti nama murid (tersimpan di perangkat ini)"
            >
              <User className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>{studentName}</span>
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400 underline">
                (Ubah nama)
              </span>
            </button>
          )}

          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">
            Progres Materi: <strong className="text-slate-900 dark:text-white">{completedCount}/{totalUnits}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">
            Poin Belajar: <strong className="text-amber-700 dark:text-amber-300">{xp} XP</strong>
          </span>
        </div>

        {/* Kontrol Aksesibilitas Nyata */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={isLargeText}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isLargeText
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
            title="Perbesar ukuran huruf agar lebih mudah dibaca"
          >
            <Type className="w-3.5 h-3.5" />
            <span>{isLargeText ? 'Teks Besar' : 'Teks Normal'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Ubah tema gelap atau terang"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-pressed={isFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Aktifkan atau keluar dari layar penuh"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
