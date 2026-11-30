import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Lightbulb, Gift, Timer, Trophy, Shield, Sparkles } from 'lucide-react';

const RULES = [
  { icon: Gift, title: 'Xé túi mù', desc: 'Mỗi túi chứa 1 câu hỏi. Nhấn vào túi để xé và nhận Buff bí ẩn.' },
  { icon: Timer, title: 'Đếm ngược 10 giây', desc: 'Khi mở câu hỏi, đồng hồ 10s xuất hiện để suy nghĩ. Hết giờ vẫn phải trả lời — không trả lời sẽ tính 0 điểm.' },
  { icon: Lightbulb, title: 'Trợ giúp 50/50', desc: 'Hỏi đội mình (đúng được 70đ) hoặc nhờ đội bạn trả lời giúp (điểm chia đôi). Chỉ cho câu Trắc nghiệm.' },
  { icon: Shield, title: 'Điểm & Combo', desc: 'Trắc nghiệm 100đ, Đúng/Sai tối đa 200đ. Trả lời đúng liên tiếp tăng Combo (+20đ).' },
  { icon: Sparkles, title: 'Buff bí ẩn', desc: '⚡ Nhân Đôi Điểm (x2): trả lời đúng nhận gấp đôi điểm. 🛡️ Lá Chắn Combo: giữ chuỗi combo khi chọn sai. 💎 Kho Báu: tặng ngay +50đ.' },
  { icon: Trophy, title: 'Nâng cao', desc: 'Bật chế độ Nâng cao để mở 20 câu phân tích (đỏ/tím) trình độ đại học, kèm 3 câu Đúng/Sai nâng cao.' },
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
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/20 bg-slate-900 modal-glass shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
              <Lightbulb className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-game text-xl font-extrabold text-white">Thể lệ trò chơi</h2>
              <p className="text-xs font-semibold text-amber-300">
                Hộp Mù Bí Ẩn • Địa lí 12 Bài 13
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
          <button
            onClick={onClose}
            className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105"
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
