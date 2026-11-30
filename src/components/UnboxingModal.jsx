import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Scissors, Crown, Gift, Zap, ShieldCheck, Gem, Target } from 'lucide-react';
import { sound } from '../utils/sound';

const BUFF_ICONS = { Zap, ShieldCheck, Gem, Target };

const SHREDS = [
  { x: -145, y: -100, r: 220, s: 1.0 },
  { x: 145, y: -85, r: -180, s: 0.85 },
  { x: -155, y: 70, r: 150, s: 1.1 },
  { x: 150, y: 95, r: -200, s: 0.9 },
  { x: 0, y: -135, r: 125, s: 0.75 },
  { x: -65, y: 120, r: -115, s: 0.85 },
  { x: 75, y: -120, r: 165, s: 0.8 },
];

const SAWTOOTH_TOP = '0,8 8,0 16,8 24,0 32,8 40,0 48,8 56,0 64,8 72,0 80,8 88,0 96,8 104,0 112,8 120,0 120,10 0,10';
const SAWTOOTH_BOT = '0,0 120,0 120,2 112,10 104,2 96,10 88,2 80,10 72,2 64,10 56,2 48,10 40,2 32,10 24,2 16,10 8,2 0,10';

export default function UnboxingModal({ bag, isTrueFalse, buff, onComplete, onClose }) {
  const [stage, setStage] = useState('sealed');

  const handleTear = () => {
    if (stage !== 'sealed') return;
    sound.playTear();
    setStage('tearing');
    setTimeout(() => {
      setStage('burst');
      confetti({
        particleCount: 130,
        spread: 115,
        startVelocity: 44,
        origin: { y: 0.48 },
        colors: ['#fbbf24', '#f59e0b', '#fde68a', '#ffffff', '#34d399', '#38bdf8'],
      });
      sound.playCorrect();
      setTimeout(() => setStage('revealed'), 480);
    }, 640);
  };

  const bagGrad = isTrueFalse
    ? 'bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 text-amber-950'
    : bag.rarity === 'advanced'
      ? 'bg-gradient-to-br from-rose-600 via-red-600 to-purple-700 text-white'
      : 'bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 text-white';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        className="frame-ornate frame-filigree relative w-full max-w-md overflow-hidden rounded-[2rem] border border-amber-300/40 bg-slate-900/95 modal-glass p-6 text-center text-white shadow-2xl"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-400" />
        <AnimatePresence mode="wait">
          {stage !== 'revealed' ? (
            <motion.div
              key="sealed-bag"
              animate={
                stage === 'tearing'
                  ? { rotate: [-3, 3, -4, 4, -2, 2, 0], scale: [1, 1.05, 0.97, 1.08, 1.02, 1.06, 1] }
                  : { y: [0, -7, 0] }
              }
              transition={stage === 'tearing' ? { duration: 0.58 } : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative py-2"
            >
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1 text-xs font-extrabold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                {isTrueFalse ? 'TÚI MÙ HUYỀN THOẠI • ĐÚNG/SAI' : `TÚI MÙ BÍ ẨN ${bag.bagCode}`}
              </div>

              <div className="relative mx-auto my-5 w-52">
                {stage === 'burst' && (
                  <>
                    <motion.div
                      initial={{ scale: 0.2, opacity: 0.95 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-amber-300/65 blur-2xl"
                    />
                    <div className="pointer-events-none absolute inset-0">
                      {SHREDS.map((s, i) => (
                        <motion.div
                          key={i}
                          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                          animate={{ x: s.x, y: s.y, rotate: s.r, opacity: 0, scale: s.s }}
                          transition={{ duration: 0.48, ease: 'easeOut' }}
                          className="absolute left-1/2 top-1/2 h-3.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-gradient-to-b from-amber-300 to-orange-400"
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Ripping top foil strip with sawtooth edge */}
                <motion.div
                  animate={
                    stage === 'tearing'
                      ? { x: 46, y: -20, rotate: 20, opacity: 0.9 }
                      : stage === 'burst'
                        ? { x: 155, y: -68, rotate: 48, opacity: 0 }
                        : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  onClick={handleTear}
                  className="relative z-20 cursor-pointer"
                >
                  <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="h-2.5 w-full text-white/90">
                    <polygon points={SAWTOOTH_TOP} fill="currentColor" />
                  </svg>
                  <div className={`relative flex h-11 w-full flex-col justify-between overflow-hidden border-x-4 border-white/90 shadow-lg ${bagGrad}`}>
                    <div className="foil-crimp-top h-2.5 w-full" />
                    <div className="relative flex items-center justify-center gap-1.5 border-b-2 border-dashed border-current/50 pb-1 text-[10px] font-extrabold tracking-widest">
                      <Scissors className="h-3.5 w-3.5" /> XÉ TẠI ĐÂY
                      {/* Animated light cut spark moving left-to-right */}
                      {stage === 'tearing' && (
                        <motion.span
                          initial={{ left: '0%', opacity: 1 }}
                          animate={{ left: '100%', opacity: 0 }}
                          transition={{ duration: 0.45 }}
                          className="absolute -bottom-1 h-2.5 w-6 rounded-full bg-white blur-[2px]"
                        />
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Main pouch body */}
                <motion.div
                  onClick={handleTear}
                  animate={stage === 'burst' ? { scale: 1.24, opacity: 0 } : {}}
                  className={stage === 'burst' ? 'pointer-events-none' : 'cursor-pointer'}
                >
                  <div className={`foil-shine relative flex h-[12.5rem] w-full flex-col items-center justify-between overflow-hidden border-x-4 border-white/90 shadow-2xl transition hover:brightness-105 ${bagGrad}`}>
                    <div className="foil-pattern pointer-events-none absolute inset-0 opacity-40" />
                    <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-3">
                      <motion.div
                        animate={stage === 'tearing' ? { rotate: [-8, 8, -6, 6, 0], scale: [1, 1.1, 0.96, 1.05, 1] } : {}}
                        transition={{ duration: 0.55 }}
                        className="rounded-full border border-dashed border-current/40 p-1.5"
                      >
                        <div className="rounded-full bg-white/25 p-4 ring-2 ring-white/50 backdrop-blur-sm">
                          {isTrueFalse ? <Crown className="h-12 w-12" /> : <Gift className="h-12 w-12" />}
                        </div>
                      </motion.div>
                      <div className="mt-3 font-display text-2xl font-extrabold">{bag.bagCode}</div>
                      {bag.topic && <div className="line-clamp-1 text-[11px] font-semibold opacity-90">{bag.topic}</div>}
                    </div>
                    <div className="foil-crimp-bottom relative z-10 h-2.5 w-full" />
                  </div>
                  <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="h-2.5 w-full text-white/90">
                    <polygon points={SAWTOOTH_BOT} fill="currentColor" />
                  </svg>
                </motion.div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={handleTear}
                  disabled={stage !== 'sealed'}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition hover:scale-105 disabled:opacity-50"
                >
                  <Scissors className="h-4 w-4" />
                  {stage === 'burst' ? 'ĐANG VỠ TÚI...' : stage === 'tearing' ? 'ĐANG XÉ TÚI...' : 'XÉ TÚI MÙ NGAY!'}
                </button>
                <button
                  onClick={onClose}
                  disabled={stage === 'burst'}
                  className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-white/20 disabled:opacity-40"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="buff-reveal"
              initial={{ opacity: 0, scale: 0.72, rotateY: -25, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 190, damping: 15 }}
              className="relative py-2"
            >
              {/* Spinning radiant golden starburst behind revealed Buff */}
              <svg viewBox="0 0 200 200" className="spin-slow pointer-events-none absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 opacity-20">
                {Array.from({ length: 12 }, (_, idx) => (
                  <polygon
                    key={idx}
                    points="100,4 108,88 100,100 92,88"
                    fill="#fde047"
                    transform={`rotate(${idx * 30} 100 100)`}
                  />
                ))}
              </svg>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" /> Đã mở khóa vật phẩm!
                </div>
                <motion.div
                  initial={{ rotate: -14, scale: 0.6 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 12 }}
                  className={`relative mx-auto my-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${buff.color} text-white shadow-2xl ring-4 ring-white/35`}
                >
                  {(() => { const Icon = BUFF_ICONS[buff.icon] || Gem; return <Icon className="h-12 w-12" />; })()}
                </motion.div>
                <h3 className="font-display text-2xl font-extrabold text-amber-50">{buff.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{buff.desc}</p>
                <motion.button
                  onClick={onComplete}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-gold mt-6 w-full rounded-full py-3.5 text-sm font-extrabold transition"
                >
                  MỞ CÂU HỎI NGAY →
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
