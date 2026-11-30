import { Volume2, VolumeX, Sprout, Sun, Home, Trophy, Droplets, Sparkles } from 'lucide-react';
import { BG_THEMES } from '../data/themes';

const btn = 'flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:scale-105 hover:bg-white/15 active:scale-95';

export default function Navbar({ view, onGoHome, theme, onChangeTheme, muted, onToggleMute, highMotion, onToggleMotion, uiStyle, onToggleUiStyle, openedCount, totalCount, score }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button onClick={onGoHome} className="group flex items-center gap-2.5 text-left transition-all duration-200 hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">HỘP MÙ BÍ ẨN</div>
            <div className="text-[11px] font-semibold text-amber-400">Địa lí 12 • Bài 13 • Tổ 2</div>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {view === 'game' && (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-200">
              <span>Đã mở <strong className="text-amber-300">{openedCount}/{totalCount}</strong></span>
              <span className="h-3.5 w-px bg-white/15" />
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Trophy className="h-3.5 w-3.5" /> {score} đ
              </span>
            </div>
          )}

          <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
            <Sun className="ml-1.5 mr-1 h-3.5 w-3.5 text-amber-400" />
            {BG_THEMES.map((t) => (
              <button key={t.id} onClick={() => onChangeTheme(t)} title={t.name}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all duration-200 ${
                  theme.id === t.id ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-300 hover:bg-white/10 hover:text-amber-300'
                }`}>
                {t.short}
              </button>
            ))}
          </div>

          <button onClick={onToggleMotion} title={highMotion ? '3D sống động' : '3D nhẹ'}
            className={`${btn} ${highMotion ? 'text-emerald-300' : 'text-slate-400'}`}>
            <Sparkles className="h-4 w-4" />
          </button>

          <button onClick={onToggleUiStyle} title={uiStyle === 'liquid' ? 'Liquid Glass' : 'Giao diện cổ điển'}
            className={`${btn} ${uiStyle === 'liquid' ? 'text-sky-300' : 'text-slate-400'}`}>
            <Droplets className="h-4 w-4" />
          </button>

          <button onClick={onToggleMute} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            className={`${btn} ${muted ? 'text-rose-300' : 'text-amber-300'}`}>
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {view === 'game' && (
            <button onClick={onGoHome} title="Trang chủ" className={btn}>
              <Home className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
