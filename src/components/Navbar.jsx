import { memo } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Sprout, Sun, Home, Trophy, Droplets, Sparkles } from 'lucide-react';
import { BG_THEMES } from '../data/themes';

const btn = 'flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-slate-200 transition-all duration-200 hover:scale-105 hover:bg-white/18 active:scale-95';

function Navbar({
  view, onGoHome, theme, onChangeTheme, muted, onToggleMute,
  highMotion, onToggleMotion, uiStyle, onToggleUiStyle,
  openedCount, totalCount, score,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-slate-950/75 shadow-lg shadow-slate-950/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button onClick={onGoHome} className="group flex items-center gap-2.5 text-left transition-all duration-200 hover:opacity-95">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-amber-950 shadow-lg shadow-amber-500/30 ring-2 ring-amber-200/40 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">HỘP MÙ BÍ ẨN</div>
            <div className="text-[11px] font-semibold text-amber-300">Địa lí 12 • Bài 13 • Tổ 2</div>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {view === 'game' && (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-amber-300/25 bg-white/8 px-3.5 py-1.5 text-xs font-bold text-slate-100 shadow-inner">
              <span>Đã mở <strong className="font-display text-amber-300">{openedCount}/{totalCount}</strong></span>
              <span className="h-3.5 w-px bg-white/20" />
              <motion.span
                key={score}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="inline-flex items-center gap-1 font-display text-amber-300"
              >
                <Trophy className="h-3.5 w-3.5" /> {score} đ
              </motion.span>
            </div>
          )}

          <div className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/8 p-1">
            <Sun className="ml-1.5 mr-1 h-3.5 w-3.5 text-amber-300" />
            {BG_THEMES.map((t) => {
              const active = theme.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onChangeTheme(t)}
                  title={t.name}
                  className={`relative rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                    active ? 'text-slate-950' : 'text-slate-300 hover:text-amber-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeThemePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-amber-300 to-amber-400 shadow"
                    />
                  )}
                  <span className="relative z-10">{t.short}</span>
                </button>
              );
            })}
          </div>

          <button onClick={onToggleMotion} title={highMotion ? '3D sống động' : '3D nhẹ'}
            className={`${btn} ${highMotion ? 'text-emerald-300 border-emerald-400/30' : 'text-slate-400'}`}>
            <Sparkles className="h-4 w-4" />
          </button>

          <button onClick={onToggleUiStyle} title={uiStyle === 'liquid' ? 'Liquid Glass' : 'Giao diện cổ điển'}
            className={`${btn} ${uiStyle === 'liquid' ? 'text-sky-300 border-sky-400/30' : 'text-slate-400'}`}>
            <Droplets className="h-4 w-4" />
          </button>

          <button onClick={onToggleMute} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            className={`${btn} ${muted ? 'text-rose-300 border-rose-400/30' : 'text-amber-300 border-amber-400/30'}`}>
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {view === 'game' && (
            <button onClick={onGoHome} title="Trang chủ" className={btn}>
              <Home className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
    </header>
  );
}

export default memo(Navbar);
