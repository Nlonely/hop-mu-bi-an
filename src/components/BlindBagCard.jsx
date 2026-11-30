import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles, LockOpen, Crown, Scissors } from 'lucide-react';

const GRADS = {
  ocean: ['#0ea5e9', '#06b6d4', '#14b8a6'],
  forest: ['#10b981', '#22c55e', '#84cc16'],
  amber: ['#f59e0b', '#fbbf24', '#facc15'],
  violet: ['#f43f5e', '#ec4899', '#f97316'],
  legendary: ['#fde68a', '#fbbf24', '#f59e0b'],
  advanced: ['#e11d48', '#dc2626', '#7c3aed'],
};

export default function BlindBagCard({ item, isTrueFalse, result, highlighted, onSelect }) {
  const opened = Boolean(result);
  const styleKey = isTrueFalse ? (item.advanced ? 'advanced' : 'legendary') : item.rarity || 'ocean';
  const grad = GRADS[styleKey];
  const isDarkText = styleKey === 'amber' || styleKey === 'legendary';

  const gradStyle = opened
    ? 'linear-gradient(150deg,#1e293b,#0f172a)'
    : `linear-gradient(150deg,${grad[0]},${grad[1]} 55%,${grad[2]})`;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.85, y: 18, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      whileHover={opened ? {} : { y: -12, scale: 1.06, rotate: -2 }}
      whileTap={opened ? {} : { scale: 0.93 }}
      onClick={() => onSelect(item)}
      style={{ background: gradStyle }}
      className={`foil-shine group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-2 p-4 text-left shadow-2xl transition-all duration-300 ${
        opened ? 'border-slate-600 text-slate-300' : 'text-white'
      } ${highlighted ? 'ring-4 ring-amber-400 scale-105' : ''}`}
    >
      {/* top gloss */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/35 to-transparent opacity-70" />
      {/* holographic sweep */}
      <div className="pointer-events-none absolute -top-1/2 left-1/2 h-[200%] w-16 -translate-x-1/2 rotate-12 bg-gradient-to-b from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {/* corner ornaments */}
      <div className="pointer-events-none absolute left-1.5 top-1.5 h-4 w-4 border-l-2 border-t-2 border-white/50 rounded-tl-lg" />
      <div className="pointer-events-none absolute bottom-1.5 right-1.5 h-4 w-4 border-b-2 border-r-2 border-white/50 rounded-br-lg" />
      {/* bottom glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between pb-2 text-[10px] font-extrabold uppercase tracking-wider">
        <span className="inline-flex items-center gap-1">
          {isTrueFalse ? <Crown className="h-3 w-3" /> : <Scissors className="h-3 w-3" />}
          {isTrueFalse ? 'TÚI VÀNG' : 'TÚI MÙ'}
        </span>
        <span className={`rounded-full px-2 py-0.5 shadow-inner ${opened ? 'bg-slate-700 text-slate-300' : isDarkText ? 'bg-white/50 text-slate-950' : 'bg-black/25 text-white'}`}>
          {item.bagCode}
        </span>
      </div>

      <div className="relative my-4 flex flex-col items-center text-center">
        {opened ? (
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}>
            {result.correct
              ? <CheckCircle2 className="h-11 w-11 text-emerald-400 drop-shadow" />
              : <XCircle className="h-11 w-11 text-rose-400 drop-shadow" />}
          </motion.div>
        ) : (
          <div className="relative">
            <div className={`absolute inset-0 rounded-2xl blur-xl opacity-60 ${isDarkText ? 'bg-white/40' : 'bg-white/50'}`} />
            <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl font-display text-2xl font-extrabold shadow-inner ring-1 ring-white/40 ${
              isDarkText ? 'bg-white/60 text-slate-950' : 'bg-white/25 text-white backdrop-blur-sm'
            }`}>
              {isTrueFalse ? 'Đ/S' : item.number}
            </div>
          </div>
        )}
        <div className="mt-2.5 text-xs font-extrabold drop-shadow">
          {opened ? `+${result.earned} điểm` : isTrueFalse ? 'Đúng / Sai (4 ý)' : 'Trắc nghiệm'}
        </div>
        <div className="mt-0.5 line-clamp-1 text-[11px] font-medium opacity-85">{item.topic}</div>
        {item.section && (
          <div className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide shadow ${
            isDarkText ? 'bg-white/60 text-slate-950' : 'bg-black/25 text-white'
          }`}>
            <Sparkles className="h-2.5 w-2.5" /> Phần {item.section.slice(-1)}
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between text-[10px] font-bold">
        {opened ? (
          <span className="inline-flex items-center gap-1 text-slate-400"><LockOpen className="h-3 w-3" /> Xem lại</span>
        ) : (
          <span className="inline-flex items-center gap-1 drop-shadow"><Sparkles className="h-3 w-3" /> Nhấn để xé</span>
        )}
        <span className={`rounded-full px-2 py-0.5 ${opened ? 'bg-slate-700 text-slate-300' : isDarkText ? 'bg-white/40 text-slate-950' : 'bg-black/25 text-white'}`}>
          {isTrueFalse ? '200đ' : '100đ'}
        </span>
      </div>
    </motion.button>
  );
}
