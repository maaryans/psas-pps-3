import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Gamepad2,
  GitBranch,
  Heart,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  RotateCcw,
  Scale,
  School,
  Sparkles,
  Trophy,
  XCircle
} from 'lucide-react';
import denahImg from '../assets/images/bab1_denah_kampung_1796650508211.jpg';
import hakImg from '../assets/images/bab2_hak_kewajiban_1796650509403.jpg';
import musyawarahImg from '../assets/images/ilustrasi_musyawarah_kelas_1796651062926.jpg';
import gameNusantaraImg from '../assets/images/ilustrasi_game_nusantara_1796651064134.jpg';
import {
  DENAH_BUILDINGS,
  FLOWCHART_NODES,
  GAME_SCENARIOS
} from '../data/interactiveContent';
import { StudentProgressState } from '../types/mpi';
import { SafeImage } from './SafeImage';

interface LabAndGameViewProps {
  progress: StudentProgressState;
  onUpdateDenahScore: (score: number) => void;
  onCompleteNeraca: () => void;
  onVisitFlowchart: (nodeIds: string[]) => void;
  onFinishGame: (score: number, completedIds: string[]) => void;
}

type LabTab = 'denah' | 'neraca' | 'flowchart' | 'game';

const DENAH_MISSIONS = [
  {
    id: 'm1',
    prompt: 'Klik bangunan Masjid pada denah di samping untuk memeriksa letaknya!',
    targetBuildingId: 'masjid',
    hint: 'Masjid terletak di Jalan Kenanga dekat persimpangan tengah.'
  },
  {
    id: 'm2',
    prompt: 'Temukan bangunan tempat belajar siswa: klik SD Nusantara!',
    targetBuildingId: 'sd_nusantara',
    hint: 'Lihat sisi selatan Jalan Kenanga di sebelah kanan Taman Kenanga.'
  },
  {
    id: 'm3',
    prompt: 'Di sisi timur dekat Jalan Dahlia berdiri tempat ibadah Gereja. Klik Gereja!',
    targetBuildingId: 'gereja',
    hint: 'Cari bangunan di sebelah timur laut (kanan atas) dekat Jalan Dahlia.'
  },
  {
    id: 'm4',
    prompt: 'Warga bergotong royong menjaga keamanan di Pos Ronda. Klik Pos Ronda!',
    targetBuildingId: 'pos_ronda',
    hint: 'Berada di sebelah tenggara dekat SD Nusantara.'
  }
];

const NERACA_DATA = {
  rumah: {
    kewajiban: [
      { id: 'rk1', label: 'Membantu orang tua menyapu/merapikan rumah' },
      { id: 'rk2', label: 'Belajar sesuai jadwal di rumah' },
      { id: 'rk3', label: 'Menghormati dan patuh kepada ayah & ibu' }
    ],
    hak: [
      { id: 'rh1', label: 'Mendapatkan kasih sayang & perhatian' },
      { id: 'rh2', label: 'Memperoleh makan, minum, & perlindungan' },
      { id: 'rh3', label: 'Mendapat waktu bermain yang wajar' }
    ]
  },
  sekolah: {
    kewajiban: [
      { id: 'sk1', label: 'Belajar dengan rajin dan menyimak guru' },
      { id: 'sk2', label: 'Membuang sampah di tempat sampah & menjaga kebersihan' },
      { id: 'sk3', label: 'Menaati tata tertib & bersikap sopan kepada guru' }
    ],
    hak: [
      { id: 'sh1', label: 'Belajar dengan nyaman dan mendapat bimbingan guru' },
      { id: 'sh2', label: 'Menggunakan fasilitas sekolah (perpustakaan/taman)' },
      { id: 'sh3', label: 'Menggunakan jam istirahat & bantuan fasilitas belajar' }
    ]
  }
};

export const LabAndGameView: React.FC<LabAndGameViewProps> = ({
  progress,
  onUpdateDenahScore,
  onCompleteNeraca,
  onVisitFlowchart,
  onFinishGame
}) => {
  const [activeTab, setActiveTab] = useState<LabTab>('denah');

  // --- State Lab 1: Denah ---
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('masjid');
  const [missionIdx, setMissionIdx] = useState(0);
  const [missionFeedback, setMissionFeedback] = useState<string>('');
  const [solvedMissions, setSolvedMissions] = useState<string[]>([]);
  const [myHouseSpot, setMyHouseSpot] = useState<'barat' | 'timur' | 'utara'>('utara');

  // --- State Lab 2: Neraca ---
  const [neracaMode, setNeracaMode] = useState<'rumah' | 'sekolah'>('rumah');
  const [checkedKewajiban, setCheckedKewajiban] = useState<string[]>(['rk1', 'sk1']);
  const [checkedHak, setCheckedHak] = useState<string[]>(['rh1', 'sh1']);

  // --- State Tab 3: Flowchart ---
  const [activeNodeId, setActiveNodeId] = useState<string>('n1');
  const [visitedFlowNodes, setVisitedFlowNodes] = useState<string[]>(
    progress.flowchartVisited.length > 0 ? progress.flowchartVisited : ['n1']
  );

  // --- State Tab 4: Game ---
  const [gameIdx, setGameIdx] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameLives, setGameLives] = useState(3);
  const [gameChosenIdx, setGameChosenIdx] = useState<number | null>(null);
  const [gameDoneIds, setGameDoneIds] = useState<string[]>([]);
  const [gameEnded, setGameEnded] = useState(false);

  const selectedBuilding =
    DENAH_BUILDINGS.find((b) => b.id === selectedBuildingId) ?? DENAH_BUILDINGS[2];
  const activeMission = DENAH_MISSIONS[missionIdx];

  const handleClickMapBuilding = (buildingId: string) => {
    setSelectedBuildingId(buildingId);
    if (activeMission && buildingId === activeMission.targetBuildingId) {
      const nextSolved = Array.from(new Set([...solvedMissions, activeMission.id]));
      setSolvedMissions(nextSolved);
      onUpdateDenahScore(nextSolved.length);
      setMissionFeedback('Hebat! Kamu menemukan lokasi yang tepat pada denah.');
    } else if (activeMission) {
      setMissionFeedback(`Kamu memilih ${DENAH_BUILDINGS.find((b) => b.id === buildingId)?.name}. Coba cari: ${activeMission.hint}`);
    }
  };

  // Neraca calculations
  const activeNeracaList = NERACA_DATA[neracaMode];
  const kewCount = activeNeracaList.kewajiban.filter((k) => checkedKewajiban.includes(k.id)).length;
  const hakCount = activeNeracaList.hak.filter((h) => checkedHak.includes(h.id)).length;
  const diffBalance = hakCount - kewCount; // >0 heavier on right (hak), <0 heavier on left (kewajiban)
  const tiltDeg = Math.max(-14, Math.min(14, diffBalance * 6));

  const toggleKew = (id: string) => {
    const next = checkedKewajiban.includes(id)
      ? checkedKewajiban.filter((x) => x !== id)
      : [...checkedKewajiban, id];
    setCheckedKewajiban(next);
    const nextKCount = activeNeracaList.kewajiban.filter((k) => next.includes(k.id)).length;
    if (nextKCount === 3 && hakCount === 3) {
      onCompleteNeraca();
    }
  };

  const toggleHak = (id: string) => {
    const next = checkedHak.includes(id)
      ? checkedHak.filter((x) => x !== id)
      : [...checkedHak, id];
    setCheckedHak(next);
    const nextHCount = activeNeracaList.hak.filter((h) => next.includes(h.id)).length;
    if (kewCount === 3 && nextHCount === 3) {
      onCompleteNeraca();
    }
  };

  // Flowchart handlers
  const activeFlowNode =
    FLOWCHART_NODES.find((n) => n.id === activeNodeId) ?? FLOWCHART_NODES[0];

  const handleSelectFlowNode = (id: string) => {
    setActiveNodeId(id);
    const next = Array.from(new Set([...visitedFlowNodes, id]));
    setVisitedFlowNodes(next);
    onVisitFlowchart(next);
  };

  // Game handlers
  const currentScenario = GAME_SCENARIOS[gameIdx];
  const handleChooseGameOption = (choiceIdx: number) => {
    if (gameChosenIdx !== null) return;
    setGameChosenIdx(choiceIdx);
    const picked = currentScenario.choices[choiceIdx];
    const nextScore = gameScore + picked.points;
    setGameScore(nextScore);
    if (!picked.isBest) {
      setGameLives((l) => Math.max(0, l - 1));
    }
    const nextDone = Array.from(new Set([...gameDoneIds, currentScenario.id]));
    setGameDoneIds(nextDone);
  };

  const handleNextGameStep = () => {
    if (gameLives <= 0 || gameIdx >= GAME_SCENARIOS.length - 1) {
      setGameEnded(true);
      onFinishGame(gameScore, gameDoneIds);
      return;
    }
    setGameIdx((i) => i + 1);
    setGameChosenIdx(null);
  };

  const handleRestartGame = () => {
    setGameIdx(0);
    setGameScore(0);
    setGameLives(3);
    setGameChosenIdx(null);
    setGameDoneIds([]);
    setGameEnded(false);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Tab Switcher */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              Laboratorium Virtual, Flowchart & Game Edukasi
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Belajar Sambil Mencoba dan Bermain
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Pengalaman Belajar Mengaplikasi · Deep Learning
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih aktivitas lab dan game"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'denah'}
            onClick={() => setActiveTab('denah')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'denah'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>Lab Denah NKRI</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'neraca'}
            onClick={() => setActiveTab('neraca')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'neraca'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Scale className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Neraca Hak & Kewajiban</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'flowchart'}
            onClick={() => setActiveTab('flowchart')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'flowchart'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GitBranch className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>Flowchart Musyawarah</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'game'}
            onClick={() => setActiveTab('game')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'game'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Gamepad2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            <span>Game Petualangan</span>
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* TAB 1: LAB DENAH INTERAKTIF KAMPUNG KENANGA               */}
      {/* ========================================================= */}
      {activeTab === 'denah' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Stage (Left 7/12) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Denah Interaktif Kampung Kenanga (Modul Hal. 27)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Klik bangunan pada denah untuk melihat nama jalan, arah kompas, dan nilai Pancasila
                </p>
              </div>
              <span className="font-mono-num text-xs font-bold text-emerald-700 dark:text-emerald-300">
                Misi Selesai: {solvedMissions.length}/{DENAH_MISSIONS.length}
              </span>
            </div>

            {/* Interactive SVG Denah mirroring page 27 */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-emerald-50/50 dark:bg-slate-950 p-3 overflow-x-auto">
              <svg
                viewBox="0 0 640 420"
                className="w-full min-w-[460px] h-auto select-none"
                role="img"
                aria-label="Denah Interaktif Kampung Kenanga dengan Jalan Melati, Jalan Kenanga, Jalan Anggrek, Jalan Dahlia, Masjid, Gereja, Taman Kenanga, SD Nusantara, dan Pos Ronda"
              >
                {/* Latar area hijau */}
                <rect x="0" y="0" width="640" height="420" rx="14" className="fill-emerald-50 dark:fill-slate-900" />

                {/* Jalan Vertikal: Anggrek (Barat) & Dahlia (Timur) */}
                <rect x="35" y="45" width="38" height="330" rx="6" className="fill-slate-300 dark:fill-slate-700" />
                <text x="54" y="210" textAnchor="middle" transform="rotate(-90 54 210)" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
                  Jalan Anggrek (Barat)
                </text>

                <rect x="415" y="45" width="38" height="260" rx="6" className="fill-slate-300 dark:fill-slate-700" />
                <text x="434" y="175" textAnchor="middle" transform="rotate(-90 434 175)" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
                  Jalan Dahlia (Timur)
                </text>

                {/* Jalan Horizontal: Melati (Utara) & Kenanga (Selatan) */}
                <rect x="35" y="88" width="418" height="34" rx="6" className="fill-slate-300 dark:fill-slate-700" />
                <text x="245" y="109" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
                  Jalan Melati (Utara)
                </text>

                <rect x="35" y="242" width="418" height="36" rx="6" className="fill-slate-300 dark:fill-slate-700" />
                <text x="245" y="264" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
                  Jalan Kenanga
                </text>

                {/* Deretan Rumah Utara (Jalan Melati) */}
                <g
                  onClick={() => handleClickMapBuilding('jalan_melati_houses')}
                  className="cursor-pointer group"
                >
                  <rect
                    x="90"
                    y="24"
                    width="305"
                    height="56"
                    rx="8"
                    className={`transition-colors ${
                      selectedBuildingId === 'jalan_melati_houses'
                        ? 'fill-sky-200 stroke-sky-600 dark:fill-sky-900 dark:stroke-sky-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                    }`}
                    strokeWidth="2"
                  />
                  {[110, 180, 250, 320].map((hx, idx) => (
                    <g key={hx}>
                      <polygon points={`${hx},46 ${hx + 24},30 ${hx + 48},46`} className="fill-amber-600" />
                      <rect x={hx + 6} y="46" width="36" height="26" className="fill-amber-100 stroke-amber-700" strokeWidth="1.5" />
                      {myHouseSpot === 'utara' && idx === 0 && (
                        <circle cx={hx + 24} cy="59" r="6" className="fill-red-600" />
                      )}
                    </g>
                  ))}
                  <text x="242" y="18" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
                    Deretan Rumah Warga
                  </text>
                </g>

                {/* Rumah samping Masjid + Masjid di Jalan Kenanga */}
                {[95, 165].map((hx, idx) => (
                  <g key={hx}>
                    <polygon points={`${hx},185 ${hx + 25},165 ${hx + 50},185`} className="fill-amber-600" />
                    <rect x={hx + 5} y="185" width="40" height="44" className="fill-amber-100 stroke-amber-700" strokeWidth="1.5" />
                    {myHouseSpot === 'barat' && idx === 0 && (
                      <text x={hx + 25} y="212" textAnchor="middle" className="fill-red-700 text-[10px] font-extrabold">
                        Rumahku
                      </text>
                    )}
                  </g>
                ))}

                {/* Masjid */}
                <g onClick={() => handleClickMapBuilding('masjid')} className="cursor-pointer">
                  <rect
                    x="245"
                    y="148"
                    width="140"
                    height="84"
                    rx="10"
                    className={`transition-colors ${
                      selectedBuildingId === 'masjid'
                        ? 'fill-emerald-200 stroke-emerald-600 dark:fill-emerald-900 dark:stroke-emerald-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                    }`}
                    strokeWidth="2.5"
                  />
                  <path d="M292 182 C292 162, 338 162, 338 182 Z" className="fill-emerald-600" />
                  <rect x="285" y="182" width="60" height="32" className="fill-emerald-50 stroke-emerald-700" strokeWidth="1.5" />
                  <text x="315" y="226" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    Masjid
                  </text>
                </g>

                {/* Gereja (Timur Laut dekat Jalan Dahlia) */}
                <g onClick={() => handleClickMapBuilding('gereja')} className="cursor-pointer">
                  <rect
                    x="475"
                    y="45"
                    width="135"
                    height="92"
                    rx="10"
                    className={`transition-colors ${
                      selectedBuildingId === 'gereja'
                        ? 'fill-sky-200 stroke-sky-600 dark:fill-sky-900 dark:stroke-sky-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                    }`}
                    strokeWidth="2.5"
                  />
                  <polygon points="518,86 542,60 566,86" className="fill-sky-600" />
                  <rect x="524" y="86" width="36" height="30" className="fill-sky-50 stroke-sky-700" strokeWidth="1.5" />
                  <path d="M542 52 V64 M537 57 H547" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <text x="542" y="130" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    Gereja
                  </text>
                </g>

                {/* Taman Kenanga */}
                <g onClick={() => handleClickMapBuilding('taman')} className="cursor-pointer">
                  <rect
                    x="90"
                    y="294"
                    width="110"
                    height="98"
                    rx="10"
                    className={`transition-colors ${
                      selectedBuildingId === 'taman'
                        ? 'fill-emerald-200 stroke-emerald-600 dark:fill-emerald-900 dark:stroke-emerald-400'
                        : 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950 dark:stroke-emerald-700'
                    }`}
                    strokeWidth="2.5"
                  />
                  <circle cx="120" cy="322" r="14" className="fill-emerald-500" />
                  <circle cx="170" cy="325" r="12" className="fill-emerald-600" />
                  <text x="145" y="365" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    Taman
                  </text>
                  <text x="145" y="380" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    Kenanga
                  </text>
                </g>

                {/* SD Nusantara */}
                <g onClick={() => handleClickMapBuilding('sd_nusantara')} className="cursor-pointer">
                  <rect
                    x="220"
                    y="294"
                    width="155"
                    height="98"
                    rx="10"
                    className={`transition-colors ${
                      selectedBuildingId === 'sd_nusantara'
                        ? 'fill-red-100 stroke-red-600 dark:fill-red-950 dark:stroke-red-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                    }`}
                    strokeWidth="2.5"
                  />
                  <rect x="242" y="324" width="110" height="38" className="fill-red-500" rx="4" />
                  <rect x="255" y="332" width="20" height="18" className="fill-white" />
                  <rect x="288" y="332" width="18" height="30" className="fill-amber-200" />
                  <rect x="320" y="332" width="20" height="18" className="fill-white" />
                  <text x="297" y="381" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    SD Nusantara
                  </text>
                </g>

                {/* Pos Ronda */}
                <g onClick={() => handleClickMapBuilding('pos_ronda')} className="cursor-pointer">
                  <rect
                    x="395"
                    y="294"
                    width="110"
                    height="98"
                    rx="10"
                    className={`transition-colors ${
                      selectedBuildingId === 'pos_ronda'
                        ? 'fill-amber-200 stroke-amber-600 dark:fill-amber-900 dark:stroke-amber-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                    }`}
                    strokeWidth="2.5"
                  />
                  <polygon points="424,334 450,312 476,334" className="fill-amber-700" />
                  <rect x="432" y="334" width="36" height="28" className="fill-amber-100 stroke-amber-700" strokeWidth="1.5" />
                  <text x="450" y="381" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-extrabold">
                    Pos Ronda
                  </text>
                </g>

                {/* Penanda Rumahku di sisi timur jika dipilih */}
                {myHouseSpot === 'timur' && (
                  <g>
                    <rect x="475" y="210" width="90" height="54" rx="8" className="fill-red-100 stroke-red-600" strokeWidth="2" />
                    <text x="520" y="241" textAnchor="middle" className="fill-red-800 text-[12px] font-extrabold">
                      Rumahku
                    </text>
                  </g>
                )}

                {/* Kompas Arah Mata Angin */}
                <g transform="translate(550, 200)">
                  <circle cx="0" cy="0" r="44" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="2" />
                  <polygon points="0,-34 6,-6 0,-12 -6,-6" className="fill-red-600" />
                  <polygon points="0,34 6,6 0,12 -6,6" className="fill-slate-400" />
                  <polygon points="34,0 6,6 12,0 6,-6" className="fill-sky-600" />
                  <polygon points="-34,0 -6,6 -12,0 -6,-6" className="fill-slate-400" />
                  <text x="0" y="-36" textAnchor="middle" className="fill-red-700 dark:fill-red-400 text-[11px] font-extrabold">U</text>
                  <text x="0" y="45" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">S</text>
                  <text x="39" y="4" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-bold">T</text>
                  <text x="-39" y="4" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">B</text>
                </g>
              </svg>
            </div>

            {/* Tempatkan Rumahku control */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Tandai posisi Rumahku di denah:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'utara', label: 'Jalan Melati (Utara)' },
                  { id: 'barat', label: 'Samping Masjid (Barat)' },
                  { id: 'timur', label: 'Jalan Dahlia (Timur)' }
                ].map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setMyHouseSpot(spot.id as 'utara' | 'barat' | 'timur')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                      myHouseSpot === spot.id
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {spot.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Control & Mission Deck (Right 5/12) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                  Misi Kompas {missionIdx + 1} dari {DENAH_MISSIONS.length}
                </span>
                <div className="flex gap-1.5">
                  {DENAH_MISSIONS.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setMissionIdx(idx);
                        setMissionFeedback('');
                      }}
                      className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer font-mono-num ${
                        idx === missionIdx
                          ? 'bg-sky-600 text-white'
                          : solvedMissions.includes(m.id)
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-base font-bold text-slate-900 dark:text-white">
                {activeMission.prompt}
              </p>

              {missionFeedback && (
                <div
                  className={`p-3.5 rounded-xl text-sm flex items-start gap-2 ${
                    missionFeedback.startsWith('Hebat!')
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  {missionFeedback.startsWith('Hebat!') ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <Compass className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <span>{missionFeedback}</span>
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Info Lokasi Terpilih
              </p>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {selectedBuilding.name}
              </h3>
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                Letak: {selectedBuilding.street} · Arah {selectedBuilding.directionFromCenter}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedBuilding.description}
              </p>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
                <strong className="text-slate-900 dark:text-white">Sikap Pancasila: </strong>
                <span className="text-slate-700 dark:text-slate-300">
                  {selectedBuilding.pancasilaValue}
                </span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 h-40">
              <SafeImage
                src={denahImg}
                alt="Ilustrasi kampung asri dengan masjid, gereja, sekolah, dan taman"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: NERACA KESEIMBANGAN HAK & KEWAJIBAN                */}
      {/* ========================================================= */}
      {activeTab === 'neraca' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Balance Scale Stage (Left 6/12) */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Simulasi Timbangan Hak & Kewajiban
              </h2>
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => setNeracaMode('rumah')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                    neracaMode === 'rumah'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Di Rumah</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNeracaMode('sekolah')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                    neracaMode === 'sekolah'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <School className="w-3.5 h-3.5" />
                  <span>Di Sekolah</span>
                </button>
              </div>
            </div>

            {/* SVG Dynamic Scale */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Timbangan visual keseimbangan hak dan kewajiban">
                {/* Base pillar */}
                <rect x="140" y="206" width="120" height="16" rx="6" className="fill-slate-700 dark:fill-slate-600" />
                <rect x="193" y="66" width="14" height="142" className="fill-slate-600 dark:fill-slate-500" />
                <circle cx="200" cy="68" r="10" className="fill-amber-500" />

                {/* Tilting beam */}
                <g
                  style={{
                    transform: `rotate(${tiltDeg}deg)`,
                    transformOrigin: '200px 68px',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <rect x="65" y="63" width="270" height="10" rx="5" className="fill-sky-600 dark:fill-sky-500" />

                  {/* Left Pan: Kewajiban */}
                  <line x1="85" y1="70" x2="65" y2="140" stroke="#64748B" strokeWidth="2" />
                  <line x1="85" y1="70" x2="105" y2="140" stroke="#64748B" strokeWidth="2" />
                  <rect x="42" y="140" width="86" height="18" rx="9" className="fill-emerald-600" />
                  <text x="85" y="176" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
                    Kewajiban ({kewCount}/3)
                  </text>

                  {/* Right Pan: Hak */}
                  <line x1="315" y1="70" x2="295" y2="140" stroke="#64748B" strokeWidth="2" />
                  <line x1="315" y1="70" x2="335" y2="140" stroke="#64748B" strokeWidth="2" />
                  <rect x="272" y="140" width="86" height="18" rx="9" className="fill-amber-500" />
                  <text x="315" y="176" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
                    Hak ({hakCount}/3)
                  </text>
                </g>
              </svg>
            </div>

            {/* Status Keseimbangan Ganda (Teks + Ikon) */}
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                kewCount === hakCount && kewCount > 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
              }`}
            >
              {kewCount === hakCount && kewCount > 0 ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <Scale className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="text-sm">
                <p className="font-extrabold">
                  {kewCount === 0 && hakCount === 0
                    ? 'BELUM TERISI · Pilih kewajiban dan hak di sebelah kanan'
                    : kewCount === hakCount
                    ? kewCount === 3
                      ? 'SEIMBANG PENUH · Suasana Harmonis & Nyaman!'
                      : 'SEIMBANG · Lengkapi hingga 3 kewajiban & 3 hak!'
                    : hakCount > kewCount
                    ? 'MIRING KE HAK · Tambahkan pelaksanaan kewajiban agar adil!'
                    : 'MIRING KE KEWAJIBAN · Kamu berhak menerima hak yang seimbang!'}
                </p>
                <p className="text-xs mt-1 opacity-90">
                  Ingat konsep modul: hak dan kewajiban saling berkaitan, saling melengkapi, dan harus dilaksanakan secara seimbang.
                </p>
              </div>
            </div>
          </div>

          {/* Checklist Controls (Right 6/12) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="text-base font-bold text-emerald-700 dark:text-emerald-300">
                1. Pilih Kewajiban yang Kamu Lakukan ({neracaMode === 'rumah' ? 'Rumah' : 'Sekolah'})
              </h3>
              <div className="space-y-2.5">
                {activeNeracaList.kewajiban.map((item) => {
                  const active = checkedKewajiban.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleKew(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        active
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-bold shrink-0">
                        {active ? 'Aktif' : 'Pilih'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="text-base font-bold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4" />
                <span>2. Pilih Hak yang Kamu Terima ({neracaMode === 'rumah' ? 'Rumah' : 'Sekolah'})</span>
              </h3>
              <div className="space-y-2.5">
                {activeNeracaList.hak.map((item) => {
                  const active = checkedHak.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleHak(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        active
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-100'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-bold shrink-0">
                        {active ? 'Aktif' : 'Pilih'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 h-44">
              <SafeImage
                src={hakImg}
                alt="Ilustrasi anak membantu orang tua di rumah dan membaca buku di perpustakaan sekolah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: FLOWCHART INTERAKTIF MUSYAWARAH & ATURAN           */}
      {/* ========================================================= */}
      {activeTab === 'flowchart' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Flowchart Diagram */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Alur Musyawarah & Penyelesaian Masalah Aturan
              </h2>
              <span className="font-mono-num text-xs font-bold text-indigo-700 dark:text-indigo-300">
                Langkah Dikunjungi: {visitedFlowNodes.length}/{FLOWCHART_NODES.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FLOWCHART_NODES.map((node) => {
                const isActive = node.id === activeNodeId;
                const isVisited = visitedFlowNodes.includes(node.id);
                const badgeStyle =
                  node.outcomeType === 'sukses'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : node.outcomeType === 'koreksi'
                    ? 'text-amber-700 dark:text-amber-300'
                    : node.outcomeType === 'keputusan'
                    ? 'text-indigo-700 dark:text-indigo-300'
                    : 'text-sky-700 dark:text-sky-300';

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectFlowNode(node.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                      isActive
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-600'
                        : isVisited
                        ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-300 dark:border-slate-600 hover:border-sky-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className={`inline-flex items-center gap-1.5 ${badgeStyle}`}>
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Langkah {node.step} · {node.shortRole}</span>
                      </span>
                      {isVisited && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{node.title}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Node Inspector & Next Decision */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 h-44">
              <SafeImage
                src={musyawarahImg}
                alt="Anak kelas 3 bermusyawarah dengan mengangkat tangan secara sopan bersama ibu guru"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 font-mono-num">
                  Langkah {activeFlowNode.step} · {activeFlowNode.shortRole}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeFlowNode.title}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeFlowNode.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Contoh Ucapan Siswa:</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1 italic">
                  {activeFlowNode.exampleDialogue}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Lanjutkan Alur ke Langkah Berikutnya:
                </p>
                <div className="space-y-2">
                  {activeFlowNode.nextIds.map((nid) => {
                    const target = FLOWCHART_NODES.find((n) => n.id === nid);
                    if (!target) return null;
                    return (
                      <button
                        key={nid}
                        type="button"
                        onClick={() => handleSelectFlowNode(nid)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        Lanjut ke: {target.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: GAME EDUKASI PETUALANGAN ANAK NUSANTARA            */}
      {/* ========================================================= */}
      {activeTab === 'game' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-w-4xl mx-auto">
          <div className="h-44 sm:h-52 w-full bg-sky-100 dark:bg-slate-800">
            <SafeImage
              src={gameNusantaraImg}
              alt="Peta petualangan kepulauan Nusantara dengan penjelajah anak SD Indonesia"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-red-700 dark:text-red-400 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Game Edukasi · 12 Misi Keputusan</span>
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                Petualangan Anak Nusantara & Penjaga Aturan
              </h2>
            </div>

            <div className="flex items-center gap-4 text-sm font-bold">
              <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400 tabular-nums">
                <Heart className="w-4 h-4 fill-current" />
                Nyawa: {gameLives}/3
              </span>
              <span className="font-mono-num text-amber-700 dark:text-amber-300">
                Skor: {gameScore}
              </span>
            </div>
          </div>

          {gameEnded ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {gameLives > 0 ? 'Petualangan Selesai dengan Gemilang!' : 'Kesempatan Habis, Ayo Coba Lagi!'}
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300">
                Skor Akhirmu: <strong className="font-mono-num text-slate-900 dark:text-white">{gameScore}</strong> poin
                dari {GAME_SCENARIOS.length} misi.
              </p>
              <button
                type="button"
                onClick={handleRestartGame}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Main Lagi</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="text-sky-700 dark:text-sky-300 font-bold">
                  {currentScenario.islandName}
                </span>
                <span className="font-mono-num">
                  Misi {gameIdx + 1} / {GAME_SCENARIOS.length}
                </span>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                  {currentScenario.situation}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentScenario.choices.map((ch, idx) => {
                  const chosen = gameChosenIdx === idx;
                  const revealed = gameChosenIdx !== null;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleChooseGameOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-semibold transition-colors ${
                        !revealed
                          ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-sky-500 cursor-pointer text-slate-800 dark:text-slate-100'
                          : ch.isBest
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                          : chosen
                          ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-100'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {ch.text}
                    </button>
                  );
                })}
              </div>

              {gameChosenIdx !== null && (
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-xl text-sm flex items-start gap-2.5 ${
                      currentScenario.choices[gameChosenIdx].isBest
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    {currentScenario.choices[gameChosenIdx].isBest ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-bold">
                        {currentScenario.choices[gameChosenIdx].isBest
                          ? `Tepat! (+${currentScenario.choices[gameChosenIdx].points} poin)`
                          : 'Kurang Tepat (-1 Nyawa)'}
                      </p>
                      <p className="mt-0.5">{currentScenario.choices[gameChosenIdx].feedback}</p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextGameStep}
                      className="px-5 py-2.5 text-sm font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
                    >
                      {gameLives <= 0 || gameIdx >= GAME_SCENARIOS.length - 1
                        ? 'Lihat Skor Akhir'
                        : 'Misi Berikutnya'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          </div>
        </div>
      )}
    </div>
  );
};
