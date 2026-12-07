import React, { useState } from 'react';

interface SchoolLogoProps {
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ logoUrl, size = 'md' }) => {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt="Logo SD Negeri Pagebarang 01"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${dims} rounded-xl object-cover border border-slate-200 dark:border-slate-700 bg-white`}
      />
    );
  }

  // Placeholder logo sekolah resmi yang mudah diganti di menu Hasil & Info Sekolah
  return (
    <div
      className={`${dims} rounded-xl bg-red-600 dark:bg-red-700 text-white flex items-center justify-center shrink-0 shadow-xs border border-red-700/20`}
      title="Logo Sekolah SD Negeri Pagebarang 01 (Placeholder — dapat diganti)"
      aria-label="Logo placeholder SD Negeri Pagebarang 01"
    >
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 4L34 10V19C34 27.5 28 34.2 20 37C12 34.2 6 27.5 6 19V10L20 4Z"
          fill="white"
          fillOpacity="0.16"
          stroke="white"
          strokeWidth="2"
        />
        <path d="M12 19.5H28" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M20 11L22.3 15.6L27.4 16.3L23.7 19.9L24.6 25L20 22.6L15.4 25L16.3 19.9L12.6 16.3L17.7 15.6L20 11Z"
          fill="#FBBF24"
        />
      </svg>
    </div>
  );
};
