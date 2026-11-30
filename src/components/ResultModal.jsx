import { motion } from 'framer-motion';
import { Trophy, RotateCcw, Award } from 'lucide-react';

export default function ResultModal({ score, results, totalCount, teams, teamMode, onReplay, onClose }) {
  const values = Object.values(results);
  const correctCount = values.filter((r) => r.correct).length;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  let rank = 'C';
  let title = 'Nhà Thám Hiểm Khởi Đầu';
  if (accuracy >= 90) { rank = 'S+'; title = 'Huyền Thoại Lãnh Thổ Xanh'; }
  else if (accuracy >= 80) { rank = 'S'; title = 'Bậc Thầy Địa Lí 12'; }
  else if (accuracy >= 65) { rank = 'A'; title = 'Chiến Binh Sinh Thái'; }
  else if (accuracy >= 50) { rank = 'B'; title = 'Hoa Tiêu Biển Rừng'; }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg rounded-3xl border border-white/20 bg-slate-900 modal-glass p-6 text-center text-white shadow-2xl">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">
          <Trophy className="h-8 w-8" />
        </div>
        <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
          Tổng kết sàn đấu Tổ 2
        </div>
        <h2 className="mt-1 font-display text-3xl font-extrabold">{title}</h2>

        <div className="my-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3">
            <div className="text-xs font-bold text-slate-400">Hạng</div>
            <div className="font-display text-3xl font-extrabold text-amber-400">{rank}</div>
          </div>
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3">
            <div className="text-xs font-bold text-slate-400">Tổng điểm</div>
            <div className="font-display text-3xl font-extrabold text-emerald-400">{score}</div>
          </div>
          <div className="rounded-2xl border border-sky-400/30 bg-sky-500/10 p-3">
            <div className="text-xs font-bold text-slate-400">Chính xác</div>
            <div className="font-display text-3xl font-extrabold text-sky-400">{accuracy}%</div>
          </div>
        </div>

        {teamMode && (
          <div className="mb-5 grid grid-cols-2 gap-3 text-left">
            {teams.map((tm) => (
              <div key={tm.id} className="rounded-2xl border border-white/15 bg-white/5 p-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                  <Award className="h-3.5 w-3.5 text-amber-400" /> {tm.name}
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold">{tm.score} đ</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={onReplay}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-sm font-extrabold text-white shadow">
            <RotateCcw className="h-4 w-4" /> Chơi Lại Từ Đầu
          </button>
          <button onClick={onClose}
            className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-slate-200 hover:bg-white/20">
            Xem Sàn Đấu
          </button>
        </div>
      </motion.div>
    </div>
  );
}
