import { memo } from 'react';

/* Ultra-lightweight pure-SVG atmospheric countryside horizon silhouette (0% CPU, instant paint) */
const THEME_STOPS = {
  'golden-harvest': { far: '#d97706', mid: '#b45309', near: '#92400e', mist: '#fef3c7' },
  'rice-dawn': { far: '#38bdf8', mid: '#16a34a', near: '#15803d', mist: '#e0f2fe' },
  'emerald-forest': { far: '#10b981', mid: '#047857', near: '#065f46', mist: '#d1fae5' },
  'sunny-bay': { far: '#0284c7', mid: '#0369a1', near: '#0c4a6e', mist: '#e0f2fe' },
};

function CountrysideBackdrop({ theme }) {
  const c = THEME_STOPS[theme?.id] || THEME_STOPS['golden-harvest'];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Horizon atmospheric mist band */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55%] opacity-45"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${c.mist}66 48%, ${c.mid}44 100%)`,
        }}
      />

      {/* Crisp layered mountain & terraced ridge SVG */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[38vh] w-full opacity-55"
      >
        {/* Distant misty peaks */}
        <path
          d="M0,220 C140,145 270,120 420,175 C570,230 710,95 900,150 C1080,205 1230,115 1440,165 L1440,360 L0,360 Z"
          fill={c.far}
          fillOpacity="0.28"
        />
        {/* Mid-ground terraced hills */}
        <path
          d="M0,255 C210,195 380,245 580,210 C770,175 960,250 1170,205 C1300,178 1380,215 1440,228 L1440,360 L0,360 Z"
          fill={c.mid}
          fillOpacity="0.34"
        />
        {/* Foreground gentle paddy dike curve */}
        <path
          d="M0,305 C280,265 560,315 840,285 C1090,260 1280,295 1440,275 L1440,360 L0,360 Z"
          fill={c.near}
          fillOpacity="0.38"
        />
      </svg>
    </div>
  );
}

export default memo(CountrysideBackdrop);
