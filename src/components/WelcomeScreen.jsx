import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import {
  BookOpen, Volume2, VolumeX, Settings, Maximize2, Play, ChevronRight,
  Compass, Sparkles, Shield, Trophy, Layers, CheckCircle2, Droplets, Wheat, X,
} from 'lucide-react';
import { BG_THEMES } from '../data/themes';

export default function WelcomeScreen({ theme, onChangeTheme, muted, onToggleMute, uiStyle, onToggleUiStyle, onStart, onStartOlympia }) {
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
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
      tl.fromTo('.ts-bg', { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' })
        .fromTo('.ts-title', { opacity: 0, y: -50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 1.1 }, '-=1.4')
        .fromTo('.ts-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.7')
        .fromTo('.ts-cta', { opacity: 0, y: 26, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, stagger: 0.12 }, '-=0.5')
        .fromTo('.ts-feature', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.1 }, '-=0.8')
        .fromTo('.ts-stats', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.6')
        .fromTo('.ts-hud', { opacity: 0, y: -16 }, { opacity: 1, y: 0 }, '-=1');
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const features = [
    { icon: Sparkles, title: '20 Túi Trắc Nghiệm', desc: 'A/B/C/D, 100đ/câu, thưởng chuỗi Combo & 50/50.', tone: 'text-amber-300 bg-amber-400/10 border-amber-400/20' },
    { icon: Shield, title: '5 Túi Đúng/Sai Vàng', desc: '4 nhận định a–b–c–d chuẩn đề thi, tối đa 200đ.', tone: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20' },
    { icon: Trophy, title: 'Thẻ Buff Bí Ẩn', desc: 'x2 điểm, lá chắn Combo hoặc Kho báu +50đ.', tone: 'text-rose-300 bg-rose-400/10 border-rose-400/20' },
    { icon: Layers, title: 'Bộ Đ/S Dự Phòng', desc: '5 câu Đúng/Sai dự phòng để chơi nhiều lượt.', tone: 'text-sky-300 bg-sky-400/10 border-sky-400/20' },
  ];

  const stats = [
    { value: '20', label: 'Trắc nghiệm' },
    { value: '05', label: 'Đúng / Sai' },
    { value: 'x2', label: 'Buff bí ẩn' },
    { value: '3D', label: 'Cảnh quan sống động' },
  ];

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-hidden">
      <div
        className="ts-bg absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/countryside.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)]" />
      <div className="aura-blob left-[-10%] top-[-5%] h-96 w-96 bg-amber-400/30" />
      <div className="aura-blob bottom-[-10%] right-[-8%] h-[28rem] w-[28rem] bg-orange-500/25" />
      <div className="aura-blob left-[35%] top-[45%] h-72 w-72 bg-yellow-300/20" />

      <div className="relative z-10 flex min-h-screen flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3 ts-hud">
          <div className="glass-hud inline-flex items-center gap-3 rounded-2xl px-4 py-2 text-sm font-bold text-white">
            <BookOpen className="h-5 w-5 text-amber-300" />
            <span>Địa lí 12</span>
            <span className="h-4 w-px bg-white/40" />
            <span>Bài 13</span>
          </div>
          <div className="relative flex items-center gap-2">
            <button onClick={onToggleMute} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/25">
              {muted ? <VolumeX className="h-5 w-5 text-rose-300" /> : <Volume2 className="h-5 w-5 text-amber-200" />}
            </button>
            <button onClick={() => setShowSettings((v) => !v)} title="Cài đặt nền 3D"
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/25">
              <Settings className="h-5 w-5" />
            </button>
            <button onClick={toggleFullscreen} title="Toàn màn hình"
              className="glass-hud flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:bg-white/25">
              <Maximize2 className="h-5 w-5" />
            </button>
            {showSettings && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-12 z-40 w-72 rounded-2xl border border-white/15 bg-slate-900/90 p-4 text-white shadow-2xl backdrop-blur-2xl">
                <div className="mb-2 flex items-center justify-between text-xs font-extrabold uppercase text-amber-300">
                  <span>Tùy biến nền 3D</span>
                  <button onClick={() => setShowSettings(false)} className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-slate-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {BG_THEMES.map((t) => (
                    <button key={t.id} onClick={() => onChangeTheme(t)}
                      className={`rounded-xl border-2 px-2.5 py-2 text-left text-xs font-bold transition ${
                        theme.id === t.id ? 'border-amber-400 bg-amber-400/15 text-amber-200' : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}>
                      {t.short}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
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
          <div className="ts-title">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-200 backdrop-blur-md">
              <Compass className="h-4 w-4" /> Hộp Mù Bí Ẩn • Bài 13 • Tổ 2
            </div>
            <div className="ts-title mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-100 backdrop-blur-md sm:text-sm">
              <BookOpen className="h-4 w-4 text-amber-300" />
              Địa Lí 12 • Bài 13
              <span className="h-3.5 w-px bg-white/30" />
              <span className="text-amber-300">Tổ 2</span>
            </div>
            <h1 className="font-display mt-4 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white text-stroke-gold text-glow sm:text-6xl lg:text-7xl">
              HỘP MÙ<br />
              <span className="text-stroke-green text-glow">BÍ ẨN</span>
            </h1>
            <div className="mt-3">
              <div className="mx-auto inline-block rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 px-5 py-2 backdrop-blur-md">
                <div className="font-display text-sm font-extrabold uppercase tracking-wide text-amber-200 sm:text-lg">
                  Tổ chức lãnh thổ nông nghiệp
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-amber-100/80">
                  3 phần • 25 câu • Chế độ Nâng cao
                </div>
              </div>
            </div>
          </div>
          <p className="ts-sub mt-4 max-w-2xl text-sm font-medium text-amber-50/90 sm:text-lg">
            Trắc nghiệm địa lí 12 — Tổ chức lãnh thổ nông nghiệp. Xé túi mù, nhận Buff bí ẩn,
            chinh phục 25 câu hỏi trên đồng lúa vàng 3D.
          </p>

          <div className="ts-cta mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <motion.button whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="btn-gold animate-gradient-x inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 px-10 py-4 font-game text-xl font-extrabold shadow-2xl shadow-amber-500/40">
              <Play className="h-6 w-6 fill-current" /> Bắt đầu <ChevronRight className="h-6 w-6" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
              onClick={onStartOlympia}
              className="glass-hud inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-game text-lg font-extrabold text-amber-100 text-glow-white transition hover:bg-white/20">
              <Trophy className="h-5 w-5 text-amber-300" /> Mode Olympia
            </motion.button>
          </div>

          <div className="ts-stats mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className={`card-hover rounded-2xl px-5 py-3 ${uiStyle === 'liquid' ? 'liquid-glass' : 'glass-hud'}`}>
                <div className="font-display text-2xl font-extrabold text-amber-500 text-glow">{s.value}</div>
                <div className="text-[11px] font-semibold text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="ts-feature grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className={`rounded-2xl border p-4 text-left backdrop-blur-xl ${f.tone}`}>
              <f.icon className="h-5 w-5 mb-2" />
              <h3 className="text-sm font-extrabold text-white">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="glass-hud inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white">
            <Wheat className="h-3.5 w-3.5 text-amber-300" /> Việt Nam • Nông nghiệp phát triển bền vững
          </div>
          <div className="glass-hud hidden items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:inline-flex">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Chuẩn đề thi • Tổ 2
          </div>
        </div>
      </div>
    </div>
  );
}
