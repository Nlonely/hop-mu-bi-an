import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Users, TimerOff, CheckCircle2, Trophy, Sparkles } from 'lucide-react';

const RULES = [
  { icon: Users, title: '4 đội thi đấu', desc: 'Mỗi đội có tên riêng và bảng điểm riêng. Nhập tên đội trước khi bắt đầu.' },
  { icon: CheckCircle2, title: '15 câu mỗi đội', desc: 'Tổng cộng 60 câu (4 đội x 15) ở mức vận dụng và nâng cao, chỉ xuất hiện trong Mode Olympia.' },
  { icon: TimerOff, title: 'Không đếm giờ', desc: 'Các câu hỏi Olympia không có đồng hồ đếm ngược — thoải mái suy nghĩ và thảo luận.' },
  { icon: Trophy, title: 'Cộng điểm cho đội', desc: 'Trả lời đúng: đội đó được +20 điểm. Điểm chỉ cộng vào đội chủ động trả lời.' },
  { icon: Sparkles, title: 'Câu đã dùng sẽ biến mất', desc: 'Câu hỏi nào đã hiện sẽ không xuất hiện lại cho đội đó nữa.' },
];

export default function OlympiaRules({ onClose }) {
  const [left, setLeft] = useState(40);
  useEffect(() => {
    if (left <= 0) { onClose(); return; }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [left, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        className="frame-ornate frame-filigree relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-amber-300/35 bg-slate-900/95 modal-glass shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950"><Trophy className="h-5 w-5" /></span>
            <div>
              <h2 className="font-game text-xl font-extrabold text-white">Thể lệ Mode Olympia</h2>
              <p className="text-xs font-semibold text-amber-300">Chinh phục 60 câu vận dụng • nâng cao</p>
            </div>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-slate-200 hover:bg-white/20">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-3 overflow-y-auto p-6">
          {RULES.map((r) => (
            <div key={r.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <r.icon className="h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <div className="text-sm font-extrabold text-white">{r.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-3">
          <button onClick={onClose}
            className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105">
            Đã rõ, lập đội!
          </button>
          <span className="text-xs font-bold text-slate-400">Tự đóng sau {left}s</span>
        </div>
      </motion.div>
    </div>
  );
}
