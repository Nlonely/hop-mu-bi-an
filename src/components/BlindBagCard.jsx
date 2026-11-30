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
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={opened ? {} : { y: -8, scale: 1.04, rotate: -1 }}
      whileTap={opened ? {} : { scale: 0.95 }}
      onClick={() => onSelect(item)}
      className={`foil-shine group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 bg-gradient-to-br p-4 text-left shadow-lg transition-all duration-300 ${
        opened ? 'border-slate-600 from-slate-800 to-slate-900 text-slate-300' : STYLE_MAP[styleKey]
      } ${highlighted ? 'ring-4 ring-amber-400 scale-105' : ''}`}
    >
      <div className={`absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-20 blur-xl transition-opacity ${
        opened ? 'bg-slate-400' : 'bg-white'
      }`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />

      <div className={`relative flex items-center justify-between border-b border-dashed pb-2 text-[10px] font-extrabold uppercase tracking-wider ${
        opened ? 'border-slate-600' : isDarkText ? 'border-slate-900/25' : 'border-white/35'
      }`}>
        <span className="inline-flex items-center gap-1">
          {isTrueFalse ? <Crown className="h-3 w-3" /> : <Scissors className="h-3 w-3" />}
          {isTrueFalse ? 'TÚI VÀNG Đ/S' : 'TÚI MÙ'}
        </span>
        <span className={`rounded px-1.5 py-0.5 ${
          opened ? 'bg-slate-700 text-slate-300' : isDarkText ? 'bg-slate-950/15 text-slate-950' : 'bg-white/25 text-white'
        }`}>
          {item.bagCode}
        </span>
      </div>

      <div className="relative my-4 flex flex-col items-center text-center">
        {opened ? (
          result.correct
            ? <CheckCircle2 className="h-10 w-10 text-emerald-400" />
            : <XCircle className="h-10 w-10 text-rose-400" />
        ) : (
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-2xl font-extrabold shadow-inner transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 ${
            isDarkText ? 'bg-white/60 text-slate-950' : 'bg-white/25 text-white backdrop-blur-sm'
          }`}>
            {isTrueFalse ? 'Đ/S' : item.number}
          </div>
        )}
        <div className="mt-2 text-xs font-extrabold">
          {opened ? `+${result.earned} điểm` : isTrueFalse ? 'Đúng / Sai (4 ý)' : 'Trắc nghiệm'}
        </div>
        <div className="mt-0.5 line-clamp-1 text-[11px] font-medium opacity-80">{item.topic}</div>
        {item.section && (
          <div className={`mt-1 inline-flex rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${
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
        <span>{isTrueFalse ? '200đ' : '100đ'}</span>
      </div>
    </motion.button>
  );
}
