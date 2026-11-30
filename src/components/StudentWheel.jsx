import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Users, Trophy, RotateCcw } from 'lucide-react';
import { sound } from '../utils/sound';

function describeArc(cx, cy, r, a0, a1) {
  if (a1 - a0 >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }
  const p0 = ((a0 - 90) * Math.PI) / 180;
  const p1 = ((a1 - 90) * Math.PI) / 180;
  const x0 = cx + r * Math.cos(p0);
  const y0 = cy + r * Math.sin(p0);
  const x1 = cx + r * Math.cos(p1);
  const y1 = cy + r * Math.sin(p1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

function polarToXY(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

const C = 240;
const r = 192;

export default function StudentWheel() {
  const [removed, setRemoved] = useState(new Set());
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [lastPick, setLastPick] = useState(null);
  const spinRef = useRef(0);

  const remaining = useMemo(() => {
    const arr = [];
    for (let i = 1; i <= 48; i++) if (!removed.has(i)) arr.push(i);
    return arr;
  }, [removed]);

  const n = remaining.length;
  const seg = n > 0 ? 360 / n : 0;

  const rimBulbs = useMemo(
    () => Array.from({ length: 24 }, (_, idx) => ({ ...polarToXY(C, C, r + 16, idx * 15), idx })),
    []
  );

  const handleSpin = () => {
    if (spinning || n === 0) return;
    setSpinning(true);
    const pickIdx = Math.floor(Math.random() * n);
    const picked = remaining[pickIdx];
    const segCenter = pickIdx * seg + seg / 2;
    const prev = spinRef.current;
    const turns = 6 + Math.floor(Math.random() * 3);

    const desiredMod = ((360 - segCenter) % 360 + 360) % 360;
    const currentMod = ((prev % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += 360;
    const next = prev + turns * 360 + delta;
    spinRef.current = next;

    let tick = 0;
    const ticker = setInterval(() => {
      sound.playTick();
      tick += 1;
      if (tick >= 22) clearInterval(ticker);
    }, 85);

    setRotation(next);
    setTimeout(() => {
      setSpinning(false);
      sound.playClick();
      setLastPick(picked);
      setTimeout(() => setRemoved((prevSet) => new Set(prevSet).add(picked)), 650);
    }, 4300);
  };

  const resetAll = () => {
    sound.playClick();
    setRemoved(new Set());
    setLastPick(null);
    setRotation(0);
    spinRef.current = 0;
  };

  return (
    <div className="flex flex-col items-center gap-5 py-3">
      <div className="glass-light frame-soft w-full max-w-md rounded-3xl p-4 text-center shadow-xl">
        <div className="mb-1 flex items-center justify-center gap-2">
          <Users className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-extrabold text-slate-800">Vòng quay gọi học sinh</span>
        </div>
        <p className="text-xs font-semibold text-slate-600">
          {n} học sinh chưa được gọi • đã gọi {48 - n}
        </p>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
          <div className="progress-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" style={{ width: `${(n / 48) * 100}%` }} />
        </div>
      </div>

      {/* Emerald & Gold Illuminated Student Wheel */}
      <div className="relative flex flex-col items-center pt-4">
        <div className="aura-blob left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-emerald-400/30" />

        <div className="relative mx-auto aspect-square w-[320px] max-w-[90vw] sm:w-[470px]">
          <motion.div
            animate={spinning ? { rotate: [0, -14, 4, -10, 2, 0] } : { rotate: 0 }}
            transition={spinning ? { duration: 0.34, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.25 }}
            style={{ transformOrigin: '50% 18%' }}
            className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-3"
          >
            <svg width="42" height="54" viewBox="0 0 46 58" className="drop-shadow-[0_6px_12px_rgba(15,23,42,0.55)]">
              <defs>
                <linearGradient id="stPtr" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="55%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
              </defs>
              <path d="M23 56 L6 18 A17 17 0 1 1 40 18 Z" fill="url(#stPtr)" stroke="#fffbeb" strokeWidth="2.5" />
              <circle cx="23" cy="18" r="7" fill="#059669" stroke="#fef08a" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Outer emerald-gold bezel with 24 twinkling bulbs */}
          <svg viewBox={`0 0 ${C * 2} ${C * 2}`} className="pointer-events-none absolute inset-0 z-20 h-full w-full">
            <defs>
              <linearGradient id="emBezel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="45%" stopColor="#059669" />
                <stop offset="100%" stopColor="#065f46" />
              </linearGradient>
            </defs>
            <circle cx={C} cy={C} r={r + 24} fill="none" stroke="url(#emBezel)" strokeWidth={16} />
            <circle cx={C} cy={C} r={r + 31} fill="none" stroke="#fde047" strokeWidth={2.2} />
            <circle cx={C} cy={C} r={r + 8} fill="none" stroke="#022c22" strokeWidth={5} />
            {rimBulbs.map((b) => (
              <g key={b.idx} className={b.idx % 2 === 0 ? 'wheel-bulb-a' : 'wheel-bulb-b'}>
                <circle cx={b.x} cy={b.y} r={4.4} fill="#022c22" />
                <circle cx={b.x} cy={b.y} r={3} fill={b.idx % 2 === 0 ? '#fef9c3' : '#6ee7b7'} />
              </g>
            ))}
          </svg>

          <motion.div animate={{ rotate: rotation }} transition={{ duration: 4.3, ease: [0.12, 0.82, 0.18, 1] }} className="h-full w-full">
            <svg viewBox={`0 0 ${C * 2} ${C * 2}`} className="h-full w-full drop-shadow-[0_16px_34px_rgba(15,23,42,0.45)]">
              <defs>
                <radialGradient id="stDepth" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
                  <stop offset="70%" stopColor="#000000" stopOpacity="0" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
                </radialGradient>
              </defs>
              <circle cx={C} cy={C} r={r + 6} fill="#022c22" />
              {n > 0 && remaining.map((st, i) => (
                <path
                  key={st}
                  d={describeArc(C, C, r, i * seg, (i + 1) * seg)}
                  fill={i % 2 === 0 ? '#059669' : '#10b981'}
                  stroke="#064e3b"
                  strokeWidth={1.2}
                />
              ))}
              <circle cx={C} cy={C} r={r} fill="url(#stDepth)" pointerEvents="none" />
              {n > 0 && remaining.map((st, i) => {
                const mid = i * seg + seg / 2;
                const { x, y } = polarToXY(C, C, r - 24, mid);
                return (
                  <text
                    key={st}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${mid} ${x} ${y})`}
                    fill="#ffffff"
                    fontSize={n > 32 ? 11.5 : n > 18 ? 15 : 20}
                    fontWeight={800}
                    fontFamily="'Space Grotesk', sans-serif"
                    style={{ userSelect: 'none' }}
                  >
                    {st}
                  </text>
                );
              })}
              <circle cx={C} cy={C} r={36} fill="#064e3b" stroke="#fde047" strokeWidth={3} />
              <circle cx={C} cy={C} r={26} fill="#10b981" stroke="#a7f3d0" strokeWidth={2} />
              <circle cx={C} cy={C} r={10} fill="#fde047" />
            </svg>
          </motion.div>
        </div>

        {/* Pedestal stand */}
        <svg viewBox="0 0 240 40" className="-mt-4 z-10 h-9 w-48 sm:w-56 drop-shadow-xl">
          <path d="M56 5 L184 5 L210 31 L30 31 Z" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
          <rect x="18" y="29" width="204" height="9" rx="4.5" fill="#047857" stroke="#fde047" strokeWidth="2" />
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={handleSpin}
          disabled={spinning || n === 0}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-3 text-base font-extrabold text-white shadow-xl shadow-emerald-500/35 ring-2 ring-emerald-200/50 transition hover:scale-105 hover:brightness-105 active:scale-95 disabled:opacity-40"
        >
          <Dices className="h-5 w-5" />
          {spinning ? 'Đang quay...' : `Quay Gọi Học Sinh (${n})`}
        </button>
        <button
          onClick={resetAll}
          disabled={removed.size === 0}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow transition hover:bg-slate-50 disabled:opacity-40"
        >
          <RotateCcw className="h-4 w-4" /> Đặt lại
        </button>
      </div>

      {lastPick && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 13 }}
          className="frame-soft inline-flex items-center gap-3 rounded-2xl border-2 border-emerald-400/80 bg-gradient-to-r from-emerald-50 via-white to-teal-50 px-7 py-3 shadow-xl"
        >
          <Trophy className="h-6 w-6 text-amber-500" />
          <div className="text-left">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Gọi học sinh số</div>
            <div className="font-display text-2xl font-extrabold text-emerald-700">Số {lastPick}</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
