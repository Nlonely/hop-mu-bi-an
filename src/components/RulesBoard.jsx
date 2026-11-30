import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Lightbulb, Gift, Timer, Trophy, Shield, Sparkles } from 'lucide-react';

const RULES = [
  { icon: Gift, title: 'Xé túi mù foil', desc: 'Mỗi túi chứa 1 câu hỏi Bài 13. Nhấn vào túi để xé phần đầu túi và nhận Buff bí ẩn.' },
  { icon: Timer, title: 'Đếm ngược 10 giây', desc: 'Khi mở câu hỏi, đồng hồ 10s xuất hiện để suy nghĩ. Hết giờ vẫn cần trả lời ngay.' },
  { icon: Lightbulb, title: 'Trợ giúp 50/50 & Đội', desc: 'Chế độ cá nhân: loại 2 phương án sai. Chế độ 2 đội: hỏi đội mình (70% điểm) hoặc nhờ đội bạn (50% điểm).' },
  { icon: Shield, title: 'Điểm & Combo', desc: 'Trắc nghiệm 100đ, Đúng/Sai tối đa 200đ. Trả lời đúng liên tiếp tăng chuỗi Combo (+20đ/mốc).' },
  { icon: Sparkles, title: 'Buff bí ẩn', desc: '⚡ Nhân Đôi Điểm (x2) • 🛡️ Lá Chắn Combo giữ chuỗi khi sai • 💎 Kho Báu tặng ngay +50đ.' },
  { icon: Trophy, title: 'Chế độ Nâng cao', desc: 'Bật chế độ Nâng cao để mở thêm 20 câu phân tích chuyên sâu và 3 câu Đúng/Sai nâng cao.' },
];

export default function RulesBoard({ onClose }) {
  const [left, setLeft] = useState(50);

  useEffect(() => {
    if (left <= 0) {
      onClose();
      return;
    }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [left, onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 250, damping: 24 }}
        className="frame-ornate frame-filigree relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-amber-300/35 bg-slate-900/95 modal-glass shadow-2xl"
      >
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-400" />
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-amber-500/18 to-orange-500/12 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow">
              <Lightbulb className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-game text-xl font-extrabold text-white">Thể lệ trò chơi</h2>
              <p className="text-xs font-semibold text-amber-300">
                Hộp Mù Bí Ẩn • Địa lí 12 • Bài 13
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-2.5 overflow-y-auto p-6">
          {RULES.map((r, idx) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <r.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white">{r.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5">
          <button
            onClick={onClose}
            className="btn-gold rounded-full px-7 py-2.5 text-sm font-extrabold transition hover:scale-105"
          >
            Đã rõ, vào chơi!
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <Timer className="h-3.5 w-3.5" /> Tự đóng sau {left}s
          </span>
        </div>
      </motion.div>
    </div>
  );
}
