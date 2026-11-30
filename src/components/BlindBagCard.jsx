import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles, LockOpen, Crown, Scissors } from 'lucide-react';

const STYLE_MAP = {
  ocean: 'from-sky-500 via-cyan-500 to-teal-500 border-white/60 text-white shadow-sky-600/30',
  forest: 'from-emerald-500 via-green-500 to-lime-500 border-white/60 text-white shadow-emerald-600/30',
  amber: 'from-amber-400 via-orange-400 to-yellow-500 border-white/60 text-slate-950 shadow-amber-500/30',
  violet: 'from-rose-400 via-pink-500 to-orange-400 border-white/60 text-white shadow-rose-500/30',
  legendary: 'from-amber-300 via-yellow-400 to-orange-400 border-amber-100 text-slate-950 shadow-amber-500/40',
  advanced: 'from-rose-600 via-red-500 to-purple-600 border-white/60 text-white shadow-rose-600/40',
};

export default function BlindBagCard({ item, isTrueFalse, result, highlighted, onSelect }) {
  const opened = Boolean(result);
  const styleKey = isTrueFalse ? (item.advanced ? 'advanced' : 'legendary') : item.rarity || 'ocean';
  const isDarkText = styleKey === 'amber' || styleKey === 'legendary';

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.88, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={opened ? {} : { y: -10, scale: 1.05, rotate: -1.5 }}
      whileTap={opened ? {} : { scale: 0.94 }}
      onClick={() => onSelect(item)}
      className={`foil-shine group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 bg-gradient-to-br p-4 text-left shadow-xl transition-all duration-300 ${
        opened ? 'border-slate-600 from-slate-800 to-slate-900 text-slate-300' : STYLE_MAP[styleKey]
      } ${highlighted ? 'ring-4 ring-amber-400 scale-105' : ''}`}
    >
      <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl transition-opacity duration-300 ${
        opened ? 'bg-slate-400' : 'bg-white group-hover:opacity-50'
      }`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/15" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className={`relative flex items-center justify-between border-b border-dashed pb-2 text-[10px] font-extrabold uppercase tracking-wider ${
        opened ? 'border-slate-600' : isDarkText ? 'border-slate-900/25' : 'border-white/35'
      }`}>
        <span className="inline-flex items-center gap-1">
          {isTrueFalse ? <Crown className="h-3 w-3" /> : <Scissors className="h-3 w-3" />}
          {isTrueFalse ? 'TÚI VÀNG' : 'TÚI MÙ'}
        </span>
        <span className={`rounded px-1.5 py-0.5 ${
          opened ? 'bg-slate-700 text-slate-300' : isDarkText ? 'bg-slate-950/15 text-slate-950' : 'bg-white/25 text-white'
        }`}>
          {item.bagCode}
        </span>
      </div>

      <div className="relative my-4 flex flex-col items-center text-center">
        {opened ? (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}>
            {result.correct
              ? <CheckCircle2 className="h-10 w-10 text-emerald-400" />
              : <XCircle className="h-10 w-10 text-rose-400" />}
          </motion.div>
        ) : (
          <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl font-display text-2xl font-extrabold shadow-inner transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 ${
            isDarkText ? 'bg-white/60 text-slate-950' : 'bg-white/20 text-white backdrop-blur-sm'
          }`}>
            {isTrueFalse ? 'Đ/S' : item.number}
            <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-40 ${
              opened ? '' : 'group-hover:opacity-60'
            }`} />
          </div>
        )}
        <div className="mt-2 text-xs font-extrabold">
          {opened ? `+${result.earned} điểm` : isTrueFalse ? 'Đúng / Sai (4 ý)' : 'Trắc nghiệm'}
        </div>
        <div className="mt-0.5 line-clamp-1 text-[11px] font-medium opacity-80">{item.topic}</div>
        {item.section && (
          <div className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${
            isDarkText ? 'bg-slate-950/15 text-slate-950' : 'bg-black/20 text-white'
          }`}>
            Phần {item.section.slice(-1)}
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between text-[10px] font-bold">
        {opened ? (
          <span className="inline-flex items-center gap-1 text-slate-400"><LockOpen className="h-3 w-3" /> Xem lại</span>
        ) : (
          <span className="inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> Nhấn để xé</span>
        )}
        <span className={opened ? 'text-slate-400' : isDarkText ? 'text-slate-950/70' : 'text-white/85'}>{isTrueFalse ? '200đ' : '100đ'}</span>
      </div>
    </motion.button>
  );
}
