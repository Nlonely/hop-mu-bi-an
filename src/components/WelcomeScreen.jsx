import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import {
  BookOpen, Volume2, VolumeX, Settings, Maximize2, Play, ChevronRight,
  Compass, Sparkles, Shield, Trophy, Layers, CheckCircle2, Droplets, Wheat, X, Gauge,
} from 'lucide-react';
import { BG_THEMES } from '../data/themes';

export default function WelcomeScreen({
  theme, onChangeTheme, muted, onToggleMute, highMotion, onToggleMotion,
  uiStyle, onToggleUiStyle, onStart, onStartOlympia,
}) {
  const rootRef = useRef(null);
  const [showSettings, setShowSettings] = useState(false);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    } catch {}
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.78 } });
      tl.fromTo('.ts-bg', { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 0.38, duration: 1.2, ease: 'power2.out' })
        .fromTo('.ts-title', { opacity: 0, y: -28, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.9 }, '-=0.95')
        .fromTo('.ts-sub', { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, '-=0.55')
        .fromTo('.ts-cta', { opacity: 0, y: 18, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, stagger: 0.08 }, '-=0.45')
        .fromTo('.ts-stats', { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, '-=0.45')
        .fromTo('.ts-feature', { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.06 }, '-=0.5')
        .fromTo('.ts-hud', { opacity: 0, y: -12 }, { opacity: 1, y: 0 }, '-=0.75');
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const features = [
    { icon: Sparkles, title: '20 Túi Trắc Nghiệm', desc: 'A/B/C/D cân bằng, 100đ/câu, thưởng chuỗi Combo & 50/50.', tone: 'border-amber-300/35 text-amber-300' },
    { icon: Shield, title: '5 Túi Đúng/Sai Vàng', desc: '4 nhận định a–b–c–d chuẩn đề thi, tối đa 200đ.', tone: 'border-emerald-300/35 text-emerald-300' },
    { icon: Trophy, title: 'Thẻ Buff Bí Ẩn', desc: 'x2 điểm, lá chắn Combo hoặc Kho báu +50đ.', tone: 'border-rose-300/35 text-rose-300' },
    { icon: Layers, title: 'Bộ Đ/S Dự Phòng', desc: '5 câu Đúng/Sai dự phòng để chơi nhiều lượt.', tone: 'border-sky-300/35 text-sky-300' },
  ];

  const stats = [
    { value: '20', label: 'Trắc nghiệm' },
    { value: '05', label: 'Đúng / Sai' },
    { value: '60', label: 'Câu Olympia' },
    { value: '3D', label: 'Đồng quê sống động' },
  ];

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-hidden">
      <div
        className="ts-bg pointer-events-none absolute inset-0 bg-cover bg-bottom mix-blend-multiply"
        style={{ backgroundImage: "url('/countryside.png')", opacity: 0.38 }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/48 via-slate-950/15 to-slate-950/68" />

      <div className="relative z-10 flex min-h-screen flex-col justify-between p-4 pb-24 sm:p-6 sm:pb-28">
        <div className="ts-hud flex items-center justify-between gap-3">
          <div className="glass-hud inline-flex items-center gap-3 rounded-2xl px-4 py-2 text-sm font-bold text-white">
            <BookOpen className="h-5 w-5 text-amber-300" />
            <span>Địa lí 12</span>
            <span className="h-4 w-px bg-white/35" />
            <span className="text-amber-200">{theme.short}</span>
          </div>

          <div className="relative flex items-center gap-2">
            <button onClick={onToggleMute} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/20">
              {muted ? <VolumeX className="h-5 w-5 text-rose-300" /> : <Volume2 className="h-5 w-5 text-amber-200" />}
            </button>
            <button onClick={() => setShowSettings((v) => !v)} title="Cài đặt nền 3D & hiệu suất"
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/20">
              <Settings className="h-5 w-5" />
            </button>
            <button onClick={toggleFullscreen} title="Toàn màn hình"
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/20">
              <Maximize2 className="h-5 w-5" />
            </button>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="frame-ornate frame-filigree absolute right-0 top-12 z-40 w-76 rounded-2xl border border-amber-300/35 bg-slate-900/95 p-4 text-white shadow-2xl"
              >
                <div className="mb-2 flex items-center justify-between text-xs font-extrabold uppercase text-amber-300">
                  <span>Tùy biến cảnh quan 3D</span>
                  <button onClick={() => setShowSettings(false)} className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-slate-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {BG_THEMES.map((t) => (
                    <button key={t.id} onClick={() => onChangeTheme(t)}
                      className={`rounded-xl border-2 px-2.5 py-2 text-left text-xs font-bold transition ${
                        theme.id === t.id ? 'border-amber-400 bg-amber-400/20 text-amber-200' : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}>
                      {t.short}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
                    <Gauge className="h-3.5 w-3.5 text-emerald-300" /> Hiệu suất 3D
                  </span>
                  <button onClick={onToggleMotion}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      highMotion ? 'bg-emerald-400 text-slate-950' : 'bg-white/15 text-slate-200'
                    }`}>
                    {highMotion ? 'Sống động' : 'Siêu mượt'}
                  </button>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
                    <Droplets className="h-3.5 w-3.5 text-sky-300" /> Giao diện
                  </span>
                  <button onClick={onToggleUiStyle}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      uiStyle === 'liquid' ? 'bg-sky-400 text-slate-950' : 'bg-white/15 text-slate-200'
                    }`}>
                    {uiStyle === 'liquid' ? 'Liquid Glass' : 'Cổ điển'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center py-4 text-center">
          <div className="ts-title relative">
            {/* Subtle Vietnamese Bronze-Drum Sunburst Crest behind Hero Title */}
            <svg
              viewBox="0 0 220 220"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 opacity-20 sm:h-80 sm:w-80"
            >
              <circle cx="110" cy="110" r="88" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="110" cy="110" r="66" fill="none" stroke="#fef08a" strokeWidth="1" />
              {Array.from({ length: 16 }, (_, i) => (
                <polygon
                  key={i}
                  points="110,12 114,54 110,64 106,54"
                  fill="#fde047"
                  transform={`rotate(${i * 22.5} 110 110)`}
                />
              ))}
            </svg>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-slate-950/60 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-200 shadow-lg">
              <Compass className="h-4 w-4 text-amber-300" /> Địa Lí 12 • Bài 13 • Tổ 2
            </div>

            <h1 className="font-display mt-4 text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white text-stroke-gold text-glow sm:text-6xl lg:text-7xl">
              HỘP MÙ<br />
              <span className="text-stroke-green text-glow">BÍ ẨN</span>
            </h1>

            <div className="mt-4">
              <div className="frame-ornate frame-filigree mx-auto inline-block rounded-2xl border border-amber-300/45 bg-slate-950/65 px-7 py-2.5">
                <div className="font-display text-sm font-extrabold uppercase tracking-wide text-amber-200 sm:text-lg">
                  Tổ chức lãnh thổ nông nghiệp
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-amber-100/85">
                  3 phần trọng tâm • 25 câu cơ bản • Chế độ Nâng cao & Olympia
                </div>
              </div>
            </div>
          </div>

          <p className="ts-sub mt-4 max-w-2xl rounded-2xl bg-slate-950/42 px-4 py-2 text-sm font-medium text-amber-50 sm:text-base">
            Xé túi mù foil, mở khóa Buff bí ẩn và chinh phục hệ thống câu hỏi Địa lí 12 ngay giữa không gian đồng quê 3D.
          </p>

          <div className="ts-cta mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }}
              onClick={onStart}
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-10 py-4 font-game text-xl font-extrabold">
              <Play className="h-6 w-6 fill-current" /> Bắt đầu <ChevronRight className="h-6 w-6" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.96 }}
              onClick={onStartOlympia}
              className="glass-hud inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-game text-lg font-extrabold text-amber-100 text-glow-white transition hover:bg-white/20">
              <Trophy className="h-5 w-5 text-amber-300" /> Mode Olympia
            </motion.button>
          </div>

          <div className="ts-stats mt-6 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className={`card-hover rounded-2xl px-5 py-3 ${
                  uiStyle === 'liquid' ? 'liquid-glass' : 'glass-hud text-white'
                }`}
              >
                <div className={`font-display text-2xl font-extrabold ${uiStyle === 'liquid' ? 'text-amber-600' : 'text-amber-300 text-glow'}`}>
                  {s.value}
                </div>
                <div className={`text-[11px] font-bold ${uiStyle === 'liquid' ? 'text-slate-700' : 'text-slate-200'}`}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature cards use crisp arena-panel (zero stacked backdrop-filter GPU readback) */}
        <div className="ts-feature grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className={`arena-panel frame-ornate card-hover rounded-2xl border p-4 text-left ${f.tone}`}>
              <f.icon className="mb-2 h-5 w-5" />
              <h3 className="text-sm font-extrabold text-white">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-200/90">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="glass-hud inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white">
            <Wheat className="h-3.5 w-3.5 text-amber-300" /> {theme.badge}
          </div>
          <div className="glass-hud hidden items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:inline-flex">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Chuẩn đề thi • Tổ 2
          </div>
        </div>
      </div>
    </div>
  );
}
