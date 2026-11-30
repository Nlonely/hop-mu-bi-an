import { memo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle2, Circle, Compass, Zap } from 'lucide-react';

function ProgressPopup({ openedCount, totalCount, score, combo }) {
  const pct = totalCount > 0 ? Math.round((openedCount / totalCount) * 100) : 0;
  const remaining = totalCount - openedCount;
  const r = 24;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed right-4 top-1/2 z-30 hidden w-64 -translate-y-1/2 2xl:block"
    >
      <div className="liquid-glass frame-soft rounded-[1.75rem] p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-800">Tiến độ</div>
              <div className="text-[10px] font-semibold text-slate-500">Hộp Mù Bí Ẩn</div>
            </div>
          </div>

          {/* Crisp SVG circular progress gauge */}
          <div className="relative flex h-14 w-14 items-center justify-center">
            <svg width={56} height={56} className="-rotate-90">
              <circle cx={28} cy={28} r={r} fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth={5} />
              <circle
                cx={28}
                cy={28}
                r={r}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 0.55s ease' }}
              />
            </svg>
            <span className="absolute font-display text-xs font-extrabold text-slate-800">{pct}%</span>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="progress-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-600">
          <span>{openedCount}/{totalCount} túi</span>
          <span>{remaining === 0 ? '✅ Hoàn tất' : `Còn ${remaining}`}</span>
        </div>

        <div className="mt-3.5 space-y-2 border-t border-slate-300/50 pt-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Trophy className="h-3.5 w-3.5 text-amber-500" /> Điểm</span>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-display text-amber-800">{score} đ</span>
          </div>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Đã mở</span>
            <span className="text-slate-800">{openedCount}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Circle className="h-3.5 w-3.5 text-orange-400" /> Còn lại</span>
            <span className="text-slate-800">{remaining}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><Zap className="h-3.5 w-3.5 text-amber-500" /> Combo</span>
            <span className="font-display text-amber-700">x{combo}</span>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-emerald-500/12 px-3 py-2 text-[10px] font-semibold text-emerald-800">
          💡 Đúng liên tiếp cộng thêm +20đ mỗi mốc Combo
        </div>
      </div>
    </motion.aside>
  );
}

export default memo(ProgressPopup);
