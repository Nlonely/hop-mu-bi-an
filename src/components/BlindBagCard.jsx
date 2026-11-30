import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles, LockOpen, Crown, Scissors, Compass, Wheat, Trees, Waves, Flame } from 'lucide-react';

const BAG_THEMES = {
  ocean: {
    grad: 'linear-gradient(155deg, #0284c7 0%, #0ea5e9 46%, #14b8a6 100%)',
    border: 'border-sky-200/80',
    badge: 'bg-slate-950/32 text-sky-50',
    seal: 'bg-white/25 text-white ring-white/60',
    icon: Waves,
    tag: 'BIỂN XANH',
    darkText: false,
  },
  forest: {
    grad: 'linear-gradient(155deg, #047857 0%, #10b981 50%, #65a30d 100%)',
    border: 'border-emerald-200/80',
    badge: 'bg-slate-950/32 text-emerald-50',
    seal: 'bg-white/25 text-white ring-white/60',
    icon: Trees,
    tag: 'RỪNG XANH',
    darkText: false,
  },
  amber: {
    grad: 'linear-gradient(155deg, #f59e0b 0%, #fbbf24 50%, #fde047 100%)',
    border: 'border-amber-100',
    badge: 'bg-amber-950/22 text-amber-950',
    seal: 'bg-white/70 text-amber-950 ring-white/90',
    icon: Wheat,
    tag: 'LÚA VÀNG',
    darkText: true,
  },
  violet: {
    grad: 'linear-gradient(155deg, #e11d48 0%, #ec4899 50%, #f97316 100%)',
    border: 'border-pink-200/80',
    badge: 'bg-slate-950/32 text-pink-50',
    seal: 'bg-white/25 text-white ring-white/60',
    icon: Compass,
    tag: 'HOÀNG HÔN',
    darkText: false,
  },
  legendary: {
    grad: 'linear-gradient(155deg, #fef08a 0%, #fbbf24 44%, #d97706 100%)',
    border: 'border-yellow-100',
    badge: 'bg-amber-950/25 text-amber-950',
    seal: 'bg-white/80 text-amber-950 ring-amber-200',
    icon: Crown,
    tag: 'TÚI VÀNG',
    darkText: true,
  },
  advanced: {
    grad: 'linear-gradient(155deg, #be123c 0%, #dc2626 42%, #7c3aed 100%)',
    border: 'border-rose-200/80',
    badge: 'bg-slate-950/38 text-rose-100',
    seal: 'bg-white/22 text-white ring-rose-200/70',
    icon: Flame,
    tag: 'NÂNG CAO',
    darkText: false,
  },
};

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
      transition={{ duration: 0.32, ease: 'easeOut' }}
      whileHover={opened ? { y: -3 } : { y: -10, scale: 1.045, rotate: -1.2 }}
      whileTap={opened ? {} : { scale: 0.95 }}
      onClick={() => onSelect(item)}
      style={{ background: gradStyle }}
      className={`foil-shine group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border-2 text-left shadow-xl transition-shadow duration-300 ${
        opened
          ? 'border-slate-600/80 text-slate-300'
          : `${cfg.border} ${cfg.darkText ? 'text-amber-950' : 'text-white'} hover:shadow-2xl`
      } ${highlighted ? 'ring-4 ring-amber-300 scale-105 shadow-amber-400/50' : ''}`}
    >
      {/* Subtle diamond micro-foil texture */}
      {!opened && <div className="foil-pattern pointer-events-none absolute inset-0 opacity-45" />}

      {/* Top crimped metallic foil seal */}
      <div className={`foil-crimp-top relative z-10 h-2.5 w-full ${opened ? 'opacity-25' : 'opacity-85'}`} />

      {/* Dashed tear-notch strip with authentic left/right cutout notches */}
      <div className={`relative z-10 flex items-center justify-between border-b border-dashed px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${
        opened ? 'border-slate-700 text-slate-400' : cfg.darkText ? 'border-amber-950/35' : 'border-white/40'
      }`}>
        <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full bg-slate-950/60" />
        <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-full bg-slate-950/60" />
        <span className="inline-flex items-center gap-1">
          {isTrueFalse ? <Crown className="h-3 w-3" /> : <Scissors className="h-3 w-3" />}
          {cfg.tag}
        </span>
        <span className={`rounded-full px-2 py-0.5 font-display text-[10px] font-extrabold ${opened ? 'bg-slate-800 text-slate-300' : cfg.badge}`}>
          {item.bagCode}
        </span>
      </div>

      {/* Top specular gloss */}
      <div className="pointer-events-none absolute inset-x-0 top-2.5 h-1/3 bg-gradient-to-b from-white/30 to-transparent opacity-65" />

      {/* Center collector foil medallion with double concentric ring */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-3 py-4 text-center">
        {opened ? (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/90 ring-2 ring-slate-600 shadow-inner"
          >
            {result.correct
              ? <CheckCircle2 className="h-10 w-10 text-emerald-400" />
              : <XCircle className="h-10 w-10 text-rose-400" />}
          </motion.div>
        ) : (
          <div className="relative">
            <div className="absolute -inset-2.5 rounded-full bg-white/30 blur-md opacity-65 transition-opacity duration-300 group-hover:opacity-100" />
            <div className={`relative flex h-[4.4rem] w-[4.4rem] items-center justify-center rounded-full border border-dashed p-1 ${cfg.darkText ? 'border-amber-950/35' : 'border-white/50'}`}>
              <div className={`flex h-full w-full flex-col items-center justify-center rounded-full ring-2 shadow-inner backdrop-blur-sm ${cfg.seal}`}>
                <Icon className="h-3.5 w-3.5 opacity-85" />
                <span className="font-display text-xl font-extrabold leading-none">
                  {isTrueFalse ? 'Đ/S' : item.number}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-2.5 text-xs font-extrabold tracking-tight">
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

      {/* Footer info strip */}
      <div className={`relative z-10 flex items-center justify-between px-3.5 pb-2 pt-1 text-[10px] font-bold ${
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

      {/* Bottom crimped metallic foil seal */}
      <div className={`foil-crimp-bottom relative z-10 h-2.5 w-full ${opened ? 'opacity-25' : 'opacity-85'}`} />
    </motion.button>
  );
}
