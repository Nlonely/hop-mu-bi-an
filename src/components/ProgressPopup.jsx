import { motion } from 'framer-motion';
import { Trophy, CheckCircle2, Circle, Compass, Zap } from 'lucide-react';

export default function ProgressPopup({ openedCount, totalCount, score, combo }) {
  const pct = totalCount > 0 ? Math.round((openedCount / totalCount) * 100) : 0;
  const remaining = totalCount - openedCount;

  return (
    <motion.aside
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed right-5 top-1/2 z-40 hidden w-80 -translate-y-1/2 lg:block"
    >
      <div className="liquid-glass rounded-[2rem] p-5 shadow-2xl">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-700">Tiến độ</div>
            <div className="text-[10px] font-semibold text-slate-500">Hộp Mù Bí Ẩn</div>
          </div>
        </div>

        <div className="mb-1 flex items-end justify-between">
          <span className="font-display text-3xl font-extrabold text-slate-800">{pct}%</span>
          <span className="text-xs font-bold text-slate-500">{openedCount}/{totalCount} túi</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200/70">
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-lime-400 to-amber-400"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span>Đã hoàn thành</span>
          <span>{remaining === 0 ? '✅ Toàn bộ' : `Còn ${remaining}`}</span>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-white/40 pt-3.5">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Trophy className="h-4 w-4 text-amber-500" /> Điểm</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-700">{score} đ</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Đã mở</span>
            <span className="text-slate-700">{openedCount}</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Circle className="h-4 w-4 text-orange-400" /> Còn lại</span>
            <span className="text-slate-700">{remaining}</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Zap className="h-4 w-4 text-amber-400" /> Combo</span>
            <span className="text-slate-700">x{combo}</span>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-emerald-500/10 px-3 py-2 text-[10px] font-semibold text-emerald-700">
          💡 Trả lời đúng liên tiếp tăng Combo (+20đ)
        </div>
      </div>
    </motion.aside>
  );
}
