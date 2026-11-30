import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Scissors, Crown, Gift, Zap, ShieldCheck, Gem, Target } from 'lucide-react';

const BUFF_ICONS = { Zap, ShieldCheck, Gem, Target };
import { sound } from '../utils/sound';

export default function UnboxingModal({ bag, isTrueFalse, buff, onComplete, onClose }) {
  const [stage, setStage] = useState('sealed');

  const handleTear = () => {
    if (stage !== 'sealed') return;
    sound.playTear();
    setStage('tearing');
    setTimeout(() => {
      setStage('revealed');
      confetti({ particleCount: 80, spread: 90, origin: { y: 0.5 }, colors: ['#fbbf24', '#f59e0b', '#fde68a', '#fff'] });
      sound.playCorrect();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-slate-900 modal-glass p-6 text-center text-white shadow-2xl">
        <AnimatePresence mode="wait">
          {stage !== 'revealed' ? (
            <motion.div key="sealed-bag"
              animate={stage === 'tearing' ? { rotate: [-4, 4, -6, 6, 0], scale: [1, 1.08, 0.95, 1.12] } : { y: [0, -6, 0] }}
              transition={stage === 'tearing' ? { duration: 0.55 } : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="py-2">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {isTrueFalse ? 'TÚI MÙ HUYỀN THOẠI • ĐÚNG/SAI' : `TÚI MÙ BÍ ẨN ${bag.bagCode}`}
              </div>

              <div onClick={handleTear}
                className={`foil-shine mx-auto my-5 flex h-56 w-44 cursor-pointer flex-col items-center justify-center rounded-3xl border-4 border-white shadow-xl transition hover:scale-105 ${
                  isTrueFalse ? 'bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-400 text-slate-950' : 'bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 text-white'
                }`}>
                <div className="mb-3 flex items-center gap-1.5 border-b border-dashed border-current/40 px-4 pb-2 text-[10px] font-extrabold tracking-widest opacity-90">
                  <Scissors className="h-3.5 w-3.5" /> XÉ TẠI ĐÂY
                </div>
                <div className="rounded-2xl bg-white/15 p-4">
                  {isTrueFalse ? <Crown className="h-14 w-14" /> : <Gift className="h-14 w-14" />}
                </div>
                <div className="mt-3 font-display text-lg font-extrabold">{bag.bagCode}</div>
                <div className="text-[11px] font-semibold opacity-90">{bag.topic}</div>
              </div>

              <div className="flex justify-center gap-3">
                <button onClick={handleTear}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:scale-105">
                  <Scissors className="h-4 w-4" />
                  {stage === 'tearing' ? 'ĐANG XÉ TÚI...' : 'XÉ TÚI MÙ NGAY!'}
                </button>
                <button onClick={onClose}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/20">
                  Đóng
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="buff-reveal" initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} className="py-2">
              <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Đã mở khóa vật phẩm trong túi!
              </div>
              <div className={`mx-auto my-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${buff.color} text-white shadow-xl`}>
                {(() => { const Icon = BUFF_ICONS[buff.icon] || Gem; return <Icon className="h-12 w-12" />; })()}
              </div>
              <h3 className="font-display text-2xl font-extrabold text-white">{buff.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{buff.desc}</p>
              <button onClick={onComplete}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105">
                MỞ CÂU HỎI NGAY →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
