import { motion } from 'framer-motion';
import { Trophy, RotateCcw, Award, Sparkles } from 'lucide-react';

export default function ResultModal({ score, results, totalCount, teams, teamMode, onReplay, onClose }) {
  const values = Object.values(results);
  const correctCount = values.filter((r) => r.correct).length;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  let rank = 'C';
  let title = 'Nhà Thám Hiểm Khởi Đầu';
  if (accuracy >= 90) { rank = 'S+'; title = 'Huyền Thoại Lãnh Thổ Xanh'; }
  else if (accuracy >= 80) { rank = 'S'; title = 'Bậc Thầy Địa Lí 12'; }
  else if (accuracy >= 65) { rank = 'A'; title = 'Chiến Binh Sinh Thái'; }
  else if (accuracy >= 50) { rank = 'B'; title = 'Hoa Tiêu Đồng Quê'; }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="frame-ornate frame-filigree relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-amber-300/35 bg-slate-900/95 modal-glass p-6 text-center text-white shadow-2xl"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-400" />
        <motion.div
          initial={{ scale: 0.7, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14 }}
          className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-amber-950 shadow-xl shadow-amber-500/35 ring-4 ring-amber-300/25"
        >
          <Trophy className="h-8 w-8" />
        </motion.div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
          <Sparkles className="h-3 w-3" /> Tổng kết sàn đấu Tổ 2
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-amber-50">{title}</h2>

        <div className="my-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-amber-400/35 bg-amber-500/12 p-3.5">
            <div className="text-xs font-bold text-slate-300">Hạng</div>
            <div className="font-display text-3xl font-extrabold text-amber-300">{rank}</div>
          </div>
          <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-3.5">
            <div className="text-xs font-bold text-slate-300">Tổng điểm</div>
            <div className="font-display text-3xl font-extrabold text-emerald-300">{score}</div>
          </div>
          <div className="rounded-2xl border border-sky-400/35 bg-sky-500/12 p-3.5">
            <div className="text-xs font-bold text-slate-300">Chính xác</div>
            <div className="font-display text-3xl font-extrabold text-sky-300">{accuracy}%</div>
          </div>
        </div>

        {teamMode && (
          <div className="mb-5 grid grid-cols-2 gap-3 text-left">
            {teams.map((tm) => (
              <div key={tm.id} className="rounded-2xl border border-white/15 bg-white/8 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                  <Award className="h-3.5 w-3.5 text-amber-300" /> {tm.name}
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-amber-300">{tm.score} đ</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onReplay}
            className="btn-gold flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold transition hover:scale-[1.02]"
          >
            <RotateCcw className="h-4 w-4" /> Chơi Lại Từ Đầu
          </button>
          <button
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-white/20"
          >
            Xem Sàn Đấu
          </button>
        </div>
      </motion.div>
    </div>
  );
}
