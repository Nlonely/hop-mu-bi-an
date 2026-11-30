import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles, LockOpen, Crown, Scissors, Compass, Wheat, Trees, Waves, Flame, Star } from 'lucide-react';

const BAG_THEMES = {
  ocean: {
    grad: 'linear-gradient(155deg, #0369a1 0%, #0ea5e9 46%, #14b8a6 100%)',
    border: 'border-sky-200/85',
    badge: 'bg-slate-950/35 text-sky-50',
    seal: 'bg-white/25 text-white ring-white/65',
    icon: Waves,
    tag: 'BIỂN XANH',
    stars: 3,
    darkText: false,
  },
  forest: {
    grad: 'linear-gradient(155deg, #047857 0%, #10b981 50%, #65a30d 100%)',
    border: 'border-emerald-200/85',
    badge: 'bg-slate-950/35 text-emerald-50',
    seal: 'bg-white/25 text-white ring-white/65',
    icon: Trees,
    tag: 'RỪNG XANH',
    stars: 3,
    darkText: false,
  },
  amber: {
    grad: 'linear-gradient(155deg, #f59e0b 0%, #fbbf24 48%, #fde047 100%)',
    border: 'border-amber-100',
    badge: 'bg-amber-950/24 text-amber-950',
    seal: 'bg-white/75 text-amber-950 ring-white/95',
    icon: Wheat,
    tag: 'LÚA VÀNG',
    stars: 3,
    darkText: true,
  },
  violet: {
    grad: 'linear-gradient(155deg, #e11d48 0%, #ec4899 48%, #f97316 100%)',
    border: 'border-pink-200/85',
    badge: 'bg-slate-950/35 text-pink-50',
    seal: 'bg-white/25 text-white ring-white/65',
    icon: Compass,
    tag: 'HOÀNG HÔN',
    stars: 3,
    darkText: false,
  },
  legendary: {
    grad: 'linear-gradient(155deg, #fef08a 0%, #fbbf24 42%, #d97706 100%)',
    border: 'border-yellow-100',
    badge: 'bg-amber-950/28 text-amber-950',
    seal: 'bg-white/85 text-amber-950 ring-amber-200',
    icon: Crown,
    tag: 'TÚI VÀNG',
    stars: 5,
    darkText: true,
  },
  advanced: {
    grad: 'linear-gradient(155deg, #9f1239 0%, #dc2626 42%, #6d28d9 100%)',
    border: 'border-rose-200/85',
    badge: 'bg-slate-950/42 text-rose-100',
    seal: 'bg-white/22 text-white ring-rose-200/75',
    icon: Flame,
    tag: 'NÂNG CAO',
    stars: 4,
    darkText: false,
  },
};

/* Crisp vector sawtooth foil edge */
const SAWTOOTH_TOP = '0,8 6,0 12,8 18,0 24,8 30,0 36,8 42,0 48,8 54,0 60,8 66,0 72,8 78,0 84,8 90,0 96,8 102,0 108,8 114,0 120,8 120,10 0,10';
const SAWTOOTH_BOT = '0,0 120,0 120,2 114,10 108,2 102,10 96,2 90,10 84,2 78,10 72,2 66,10 60,2 54,10 48,2 42,10 36,2 30,10 24,2 18,10 12,2 6,10 0,2';

export default function BlindBagCard({ item, isTrueFalse, result, highlighted, onSelect }) {
  const opened = Boolean(result);
  const styleKey = isTrueFalse ? (item.advanced ? 'advanced' : 'legendary') : item.rarity || 'ocean';
  const cfg = BAG_THEMES[styleKey] || BAG_THEMES.ocean;
  const Icon = cfg.icon;

  const gradStyle = opened
    ? 'linear-gradient(155deg, #1e293b 0%, #0f172a 100%)'
    : cfg.grad;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      whileHover={opened ? { y: -3 } : { y: -11, scale: 1.05, rotate: -1.3 }}
      whileTap={opened ? {} : { scale: 0.95 }}
      onClick={() => onSelect(item)}
      className="group relative flex flex-col text-left focus:outline-none"
    >
      {/* Top sawtooth foil edge */}
      <svg viewBox="0 0 120 10" preserveAspectRatio="none" className={`h-2 w-full ${opened ? 'text-slate-700' : 'text-white/80'}`}>
        <polygon points={SAWTOOTH_TOP} fill="currentColor" fillOpacity={opened ? 0.55 : 0.72} />
      </svg>

      {/* Main collector foil pouch body */}
      <div
        style={{ background: gradStyle }}
        className={`foil-shine relative flex w-full flex-1 flex-col justify-between overflow-hidden border-x-2 shadow-xl transition-shadow duration-300 ${
          opened
            ? 'border-slate-600/80 text-slate-300'
            : `${cfg.border} ${cfg.darkText ? 'text-amber-950' : 'text-white'} group-hover:shadow-2xl`
        } ${highlighted ? 'ring-4 ring-amber-300 shadow-amber-400/60' : ''}`}
      >
        {/* Micro-foil diamond texture */}
        {!opened && <div className="foil-pattern pointer-events-none absolute inset-0 opacity-45" />}

        {/* Top crimped metallic bar */}
        <div className={`foil-crimp-top relative z-10 h-2.5 w-full ${opened ? 'opacity-25' : 'opacity-90'}`} />

        {/* Tear-notch perforation header with V-cutouts */}
        <div className={`relative z-10 flex items-center justify-between border-b border-dashed px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${
          opened ? 'border-slate-700 text-slate-400' : cfg.darkText ? 'border-amber-950/35' : 'border-white/45'
        }`}>
          <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 rotate-45 bg-slate-950/70" />
          <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 rotate-45 bg-slate-950/70" />
          <span className="inline-flex items-center gap-1">
            {isTrueFalse ? <Crown className="h-3 w-3" /> : <Scissors className="h-3 w-3" />}
            {cfg.tag}
          </span>
          <span className={`rounded-full px-2 py-0.5 font-display text-[10px] font-extrabold ${opened ? 'bg-slate-800 text-slate-300' : cfg.badge}`}>
            {item.bagCode}
          </span>
        </div>

        {/* Specular top foil sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-2.5 h-1/3 bg-gradient-to-b from-white/30 to-transparent opacity-65" />

        {/* Center ornate medallion with sunburst rays */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-3 py-3.5 text-center">
          {/* Subtle 8-point sunburst vector behind medallion */}
          {!opened && (
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute h-28 w-28 opacity-20 transition-transform duration-700 group-hover:rotate-45">
              {Array.from({ length: 8 }, (_, i) => (
                <polygon
                  key={i}
                  points="50,4 54,44 50,50 46,44"
                  fill="currentColor"
                  transform={`rotate(${i * 45} 50 50)`}
                />
              ))}
            </svg>
          )}

          {opened ? (
            <div className="relative flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800/90 ring-2 ring-slate-600 shadow-inner"
              >
                {result.correct
                  ? <CheckCircle2 className="h-9 w-9 text-emerald-400" />
                  : <XCircle className="h-9 w-9 text-rose-400" />}
              </motion.div>
              <span className={`mt-1.5 rounded-md border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                result.correct
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-rose-400/40 bg-rose-500/15 text-rose-300'
              }`}>
                {result.correct ? 'Đã chinh phục' : 'Cần ôn lại'}
              </span>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute -inset-2.5 rounded-full bg-white/30 blur-md opacity-65 transition-opacity duration-300 group-hover:opacity-100" />
              <div className={`relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-dashed p-1 ${cfg.darkText ? 'border-amber-950/40' : 'border-white/55'}`}>
                <div className={`flex h-full w-full flex-col items-center justify-center rounded-full ring-2 shadow-inner backdrop-blur-sm ${cfg.seal}`}>
                  <Icon className="h-3.5 w-3.5 opacity-85" />
                  <span className="font-display text-xl font-extrabold leading-none">
                    {isTrueFalse ? 'Đ/S' : item.number}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Rarity stars row */}
          {!opened && (
            <div className="mt-2 flex items-center justify-center gap-0.5 opacity-85">
              {Array.from({ length: cfg.stars }, (_, idx) => (
                <Star key={idx} className="h-2.5 w-2.5 fill-current" />
              ))}
            </div>
          )}

          <div className="mt-1.5 text-xs font-extrabold tracking-tight">
            {opened ? `+${result.earned} điểm` : isTrueFalse ? 'Đúng / Sai (4 ý)' : 'Trắc nghiệm'}
          </div>
          {item.topic && (
            <div className="mt-0.5 line-clamp-1 text-[10px] font-semibold opacity-80">{item.topic}</div>
          )}
          {item.section && (
            <div className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${
              opened ? 'bg-slate-800 text-slate-400' : cfg.badge
            }`}>
              <Sparkles className="h-2.5 w-2.5" /> Phần {item.section.slice(-1)}
            </div>
          )}
        </div>

        {/* Footer serial & points bar */}
        <div className={`relative z-10 flex items-center justify-between px-3 pb-2 pt-1 text-[10px] font-bold ${
          opened ? 'text-slate-400' : ''
        }`}>
          {opened ? (
            <span className="inline-flex items-center gap-1"><LockOpen className="h-3 w-3" /> Xem lại</span>
          ) : (
            <span className="inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> Xé túi</span>
          )}
          <span className={`rounded-full px-2 py-0.5 font-display font-extrabold ${opened ? 'bg-slate-800 text-slate-300' : cfg.badge}`}>
            {isTrueFalse ? '200đ' : '100đ'}
          </span>
        </div>

        {/* Bottom crimped metallic bar */}
        <div className={`foil-crimp-bottom relative z-10 h-2.5 w-full ${opened ? 'opacity-25' : 'opacity-90'}`} />
      </div>

      {/* Bottom sawtooth foil edge */}
      <svg viewBox="0 0 120 10" preserveAspectRatio="none" className={`h-2 w-full ${opened ? 'text-slate-700' : 'text-white/80'}`}>
        <polygon points={SAWTOOTH_BOT} fill="currentColor" fillOpacity={opened ? 0.55 : 0.72} />
      </svg>
    </motion.button>
  );
}
