import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Crown,
  HeartHandshake,
  Home,
  Scale,
  School,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';

interface TheaterSceneIllustrationProps {
  iktpId: string;
  sceneNumber: number;
}

export const TheaterSceneIllustration: React.FC<TheaterSceneIllustrationProps> = ({
  iktpId,
  sceneNumber
}) => {
  // Custom colorful storybook SVG panels for Grade 3 Video Theater
  if (iktpId === 'iktp111') {
    return (
      <svg
        viewBox="0 0 260 170"
        className="w-full h-auto rounded-xl border border-slate-200/80 dark:border-slate-700 bg-sky-50 dark:bg-slate-800"
        role="img"
        aria-label={`Ilustrasi adegan ${sceneNumber} Aku, Keluarga, dan Temanku`}
      >
        <rect width="260" height="170" rx="12" className="fill-sky-100/70 dark:fill-slate-800" />
        <rect x="0" y="128" width="260" height="42" className="fill-emerald-200 dark:fill-emerald-950" />
        <circle cx="222" cy="34" r="18" className="fill-amber-300" />
        {sceneNumber <= 2 ? (
          <g>
            {/* Rumah keluarga */}
            <polygon points="55,75 130,32 205,75" className="fill-red-500" />
            <rect x="70" y="75" width="120" height="58" className="fill-amber-50 stroke-amber-700" strokeWidth="2" />
            <rect x="114" y="96" width="32" height="37" rx="3" className="fill-amber-700" />
            <rect x="82" y="88" width="22" height="20" rx="3" className="fill-sky-200 stroke-sky-600" strokeWidth="1.5" />
            <rect x="156" y="88" width="22" height="20" rx="3" className="fill-sky-200 stroke-sky-600" strokeWidth="1.5" />
            {/* Hati kasih sayang */}
            <circle cx="130" cy="20" r="9" className="fill-rose-500" />
          </g>
        ) : (
          <g>
            {/* Anak-anak bermain rukun */}
            {[75, 130, 185].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="84" r="15" className={i === 1 ? 'fill-amber-300' : 'fill-amber-200'} />
                <path
                  d={`M${cx - 6} 86 Q${cx} 92 ${cx + 6} 86`}
                  stroke="#0f172a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <rect
                  x={cx - 14}
                  y="101"
                  width="28"
                  height="30"
                  rx="8"
                  className={i === 0 ? 'fill-red-500' : i === 1 ? 'fill-sky-500' : 'fill-emerald-500'}
                />
              </g>
            ))}
          </g>
        )}
      </svg>
    );
  }

  if (iktpId === 'iktp121') {
    return (
      <svg
        viewBox="0 0 260 170"
        className="w-full h-auto rounded-xl border border-slate-200/80 dark:border-slate-700 bg-emerald-50 dark:bg-slate-800"
        role="img"
        aria-label={`Ilustrasi adegan ${sceneNumber} Denah dan NKRI`}
      >
        <rect width="260" height="170" rx="12" className="fill-sky-100/80 dark:fill-slate-800" />
        {/* Jalan & Peta Pulau */}
        <rect x="0" y="122" width="260" height="48" className="fill-emerald-300 dark:fill-emerald-950" />
        <rect x="24" y="136" width="212" height="14" rx="5" className="fill-slate-400 dark:fill-slate-600" />
        {/* Tiang Bendera Merah Putih */}
        <line x1="42" y1="36" x2="42" y2="132" stroke="#475569" strokeWidth="3" />
        <rect x="44" y="38" width="40" height="13" className="fill-red-600" />
        <rect x="44" y="51" width="40" height="13" className="fill-white stroke-slate-300" strokeWidth="0.5" />
        {/* Sekolah & Masjid mini */}
        <rect x="104" y="76" width="60" height="48" rx="4" className="fill-white stroke-slate-400" strokeWidth="1.5" />
        <polygon points="98,78 134,54 170,78" className="fill-red-500" />
        <path d="M188 86 C188 64, 226 64, 226 86 Z" className="fill-emerald-600" />
        <rect x="184" y="86" width="46" height="38" rx="3" className="fill-emerald-50 stroke-emerald-700" strokeWidth="1.5" />
        {/* Kompas mini */}
        <circle cx="226" cy="34" r="18" className="fill-white stroke-sky-600" strokeWidth="2" />
        <polygon points="226,20 230,34 226,31 222,34" className="fill-red-600" />
      </svg>
    );
  }

  if (iktpId === 'iktp211' || iktpId === 'iktp221') {
    return (
      <svg
        viewBox="0 0 260 170"
        className="w-full h-auto rounded-xl border border-slate-200/80 dark:border-slate-700 bg-amber-50 dark:bg-slate-800"
        role="img"
        aria-label={`Ilustrasi adegan ${sceneNumber} Aturan dan Kesepakatan Sekolah`}
      >
        <rect width="260" height="170" rx="12" className="fill-amber-50 dark:fill-slate-800" />
        {/* Papan tulis kelas */}
        <rect x="35" y="20" width="190" height="82" rx="8" className="fill-emerald-800 stroke-amber-700" strokeWidth="4" />
        <circle cx="82" cy="54" r="12" className="fill-amber-300" />
        <line x1="112" y1="45" x2="200" y2="45" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <line x1="112" y1="62" x2="185" y2="62" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <line x1="112" y1="79" x2="170" y2="79" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        {/* Meja siswa rapi */}
        <rect x="44" y="122" width="50" height="28" rx="5" className="fill-amber-600" />
        <rect x="106" y="122" width="50" height="28" rx="5" className="fill-amber-600" />
        <rect x="168" y="122" width="50" height="28" rx="5" className="fill-amber-600" />
      </svg>
    );
  }

  // iktp231 & iktp241: Hak & Kewajiban
  return (
    <svg
      viewBox="0 0 260 170"
      className="w-full h-auto rounded-xl border border-slate-200/80 dark:border-slate-700 bg-sky-50 dark:bg-slate-800"
      role="img"
      aria-label={`Ilustrasi adegan ${sceneNumber} Hak dan Kewajiban`}
    >
      <rect width="260" height="170" rx="12" className="fill-indigo-50/70 dark:fill-slate-800" />
      {/* Neraca seimbang */}
      <rect x="92" y="140" width="76" height="12" rx="6" className="fill-slate-700 dark:fill-slate-500" />
      <rect x="125" y="54" width="10" height="86" className="fill-slate-600 dark:fill-slate-400" />
      <rect x="52" y="52" width="156" height="8" rx="4" className="fill-sky-600" />
      <circle cx="130" cy="56" r="8" className="fill-amber-400" />
      <rect x="42" y="96" width="50" height="14" rx="7" className="fill-emerald-500" />
      <line x1="67" y1="58" x2="54" y2="96" stroke="#64748b" strokeWidth="2" />
      <line x1="67" y1="58" x2="80" y2="96" stroke="#64748b" strokeWidth="2" />
      <rect x="168" y="96" width="50" height="14" rx="7" className="fill-amber-500" />
      <line x1="193" y1="58" x2="180" y2="96" stroke="#64748b" strokeWidth="2" />
      <line x1="193" y1="58" x2="206" y2="96" stroke="#64748b" strokeWidth="2" />
    </svg>
  );
};

interface SubbabIconProps {
  iktpId: string;
  size?: 'sm' | 'md';
}

export const SubbabIconBadge: React.FC<SubbabIconProps> = ({ iktpId, size = 'md' }) => {
  const box = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl';
  const iconCls = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  switch (iktpId) {
    case 'iktp111':
      return (
        <div className={`${box} bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 flex items-center justify-center shrink-0`}>
          <Users className={iconCls} />
        </div>
      );
    case 'iktp121':
      return (
        <div className={`${box} bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center shrink-0`}>
          <Compass className={iconCls} />
        </div>
      );
    case 'iktp211':
      return (
        <div className={`${box} bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 flex items-center justify-center shrink-0`}>
          <ShieldCheck className={iconCls} />
        </div>
      );
    case 'iktp221':
      return (
        <div className={`${box} bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center shrink-0`}>
          <HeartHandshake className={iconCls} />
        </div>
      );
    case 'iktp231':
      return (
        <div className={`${box} bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0`}>
          <Home className={iconCls} />
        </div>
      );
    default:
      return (
        <div className={`${box} bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300 flex items-center justify-center shrink-0`}>
          <School className={iconCls} />
        </div>
      );
  }
};

interface BadgeMedallionProps {
  badgeId: string;
  unlocked: boolean;
}

export const BadgeMedallion: React.FC<BadgeMedallionProps> = ({ badgeId, unlocked }) => {
  const activeColors: Record<string, string> = {
    b_pembaca: 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-700',
    b_penjelajah: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-700',
    b_seimbang: 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-700',
    b_musyawarah: 'bg-indigo-100 text-indigo-700 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-700',
    b_petualang: 'bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-700',
    b_uas: 'bg-amber-100 text-amber-700 border-amber-400 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-600'
  };

  const cls = unlocked
    ? activeColors[badgeId] ?? activeColors.b_pembaca
    : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:text-slate-600 dark:border-slate-700';

  const Icon =
    badgeId === 'b_pembaca'
      ? BookOpen
      : badgeId === 'b_penjelajah'
      ? Compass
      : badgeId === 'b_seimbang'
      ? Scale
      : badgeId === 'b_musyawarah'
      ? Sparkles
      : badgeId === 'b_petualang'
      ? Crown
      : Award;

  return (
    <div className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center shrink-0 ${cls}`}>
      <Icon className="w-6 h-6" />
    </div>
  );
};
