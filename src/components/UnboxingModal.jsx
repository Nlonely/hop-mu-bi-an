import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Scissors, Crown, Gift, Zap, ShieldCheck, Gem, Target } from 'lucide-react';
import { sound } from '../utils/sound';

const BUFF_ICONS = { Zap, ShieldCheck, Gem, Target };

const SHREDS = [
  { x: -120, y: -90, r: 200, s: 0.9 },
  { x: 120, y: -70, r: -160, s: 0.7 },
  { x: -140, y: 60, r: 140, s: 1.1 },
  { x: 130, y: 90, r: -190, s: 0.8 },
  { x: 0, y: -120, r: 120, s: 0.6 },
];

export default function UnboxingModal({ bag, isTrueFalse, buff, onComplete, onClose }) {
  const [stage, setStage] = useState('sealed');

  const handleTear = () => {
    if (stage !== 'sealed') return;
    sound.playTear();
    setStage('tearing');
    setTimeout(() => {
      setStage('burst');
      confetti({ particleCount: 140, spread: 120, startVelocity: 45, origin: { y: 0.45 }, colors: ['#fbbf24', '#f59e0b', '#fde68a', '#fff', '#34d399', '#60a5fa'] });
      sound.playCorrect();
      setTimeout(() => setStage('revealed'), 500);
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-slate-900 modal-glass p-6 text-center text-white shadow-2xl">
        <AnimatePresence mode="wait">
          {stage !== 'revealed' ? (
            <motion.div key="sealed-bag"
              animate={stage === 'tearing' ? { rotate: [-3, 3, -5, 5, -2, 2, 0], scale: [1, 1.06, 0.96, 1.1, 1.02, 1.08, 1] } : { y: [0, -6, 0] }}
              transition={stage === 'tearing' ? { duration: 0.6 } : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative py-2">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {isTrueFalse ? 'TÚI MÙ HUYỀN THOẠI • ĐÚNG/SAI' : `TÚI MÙ BÍ ẨN ${bag.bagCode}`}
              </div>

              <div className="relative mx-auto my-5 h-56 w-44">
                {stage === 'burst' && (
                  <div className="pointer-events-none absolute inset-0">
                    {SHREDS.map((s, i) => (
                      <motion.div key={i}
                        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                        animate={{ x: s.x, y: s.y, rotate: s.r, opacity: 0, scale: s.s }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 h-3 w-2 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-gradient-to-b from-amber-300 to-orange-400"
                      />
                    ))}
                  </div>
                )}
                <motion.div onClick={handleTear}
                  animate={stage === 'burst' ? { scale: 1.25, opacity: 0 } : {}}
                  className={`foil-shine relative flex h-56 w-44 cursor-pointer flex-col items-center justify-center rounded-3xl border-4 border-white shadow-2xl transition hover:scale-105 ${
                    stage === 'burst'
                      ? 'pointer-events-none'
                      : isTrueFalse
                        ? 'bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-400 text-slate-950'
                        : 'bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 text-white'
                  }`}>
                  {stage === 'sealed' && (
                    <div className="pointer-events-none absolute -right-3 -top-3 h-8 w-8 rounded-full bg-amber-300/60 blur-md" />
                  )}
                  <div className="mb-3 flex items-center gap-1.5 border-b border-dashed border-current/40 px-4 pb-2 text-[10px] font-extrabold tracking-widest opacity-90">
                    <Scissors className="h-3.5 w-3.5" /> XÉ TẠI ĐÂY
                  </div>
                  <motion.div
                    animate={stage === 'tearing' ? { rotate: [-8, 8, -6, 6, 0], scale: [1, 1.1, 0.95, 1.05, 1] } : {}}
                    transition={{ duration: 0.6 }}
                    className="rounded-2xl bg-white/15 p-4">
                    {isTrueFalse ? <Crown className="h-14 w-14" /> : <Gift className="h-14 w-14" />}
                  </motion.div>
                  <div className="mt-3 font-display text-lg font-extrabold">{bag.bagCode}</div>
                  <div className="text-[11px] font-semibold opacity-90">{bag.topic}</div>
                </motion.div>
              </div>

              <div className="flex justify-center gap-3">
                <button onClick={handleTear} disabled={stage === 'burst'}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:scale-105 disabled:opacity-40">
                  <Scissors className="h-4 w-4" />
                  {stage === 'burst' ? 'ĐANG VỠ TÚI...' : stage === 'tearing' ? 'ĐANG XÉ TÚI...' : 'XÉ TÚI MÙ NGAY!'}
                </button>
                <button onClick={onClose} disabled={stage === 'burst'}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/20 disabled:opacity-40">
                  Đóng
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="buff-reveal"
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
              className="relative py-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="pointer-events-none absolute inset-0 mx-auto h-40 w-40 rounded-full bg-amber-400/30 blur-3xl"
              />
              <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Đã mở khóa vật phẩm trong túi!
              </div>
              <motion.div
                initial={{ rotate: -15, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                className={`relative mx-auto my-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${buff.color} text-white shadow-2xl`}>
                {(() => { const Icon = BUFF_ICONS[buff.icon] || Gem; return <Icon className="h-12 w-12" />; })()}
              </motion.div>
              <h3 className="font-display text-2xl font-extrabold text-white">{buff.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{buff.desc}</p>
              <motion.button onClick={onComplete}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-amber-500/30 transition hover:brightness-105">
                MỞ CÂU HỎI NGAY →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
