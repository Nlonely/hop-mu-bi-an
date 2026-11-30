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

const C = 230;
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

  const rimStuds = useMemo(
    () => Array.from({ length: 24 }, (_, idx) => polarToXY(C, C, r + 12, idx * 15)),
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

    // Chuẩn hóa góc dư từ lượt quay trước để mũi tên luôn chỉ đúng số học sinh được chọn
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
    <div className="flex flex-col items-center gap-5 py-4">
      <div className="glass-light frame-soft w-full max-w-md rounded-3xl p-4 text-center shadow-xl">
        <div className="mb-1 flex items-center justify-center gap-2">
          <Users className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-extrabold text-slate-800">Vòng quay gọi học sinh</span>
        </div>
        <p className="text-xs font-semibold text-slate-600">
          {n} học sinh chưa được gọi • đã gọi {48 - n}
        </p>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500" style={{ width: `${(n / 48) * 100}%` }} />
        </div>
      </div>

      <div className="relative rounded-[2.5rem] p-3">
        <div className="aura-blob left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-emerald-400/25" />
        <div className="relative mx-auto w-[310px] max-w-[90vw] aspect-square sm:w-[460px]">
          <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-2.5">
            <div className="h-0 w-0 border-l-[14px] border-r-[14px] border-t-[28px] border-l-transparent border-r-transparent border-t-amber-400 drop-shadow-[0_4px_10px_rgba(245,158,11,0.7)]" />
          </div>
          <motion.div animate={{ rotate: rotation }} transition={{ duration: 4.3, ease: [0.12, 0.82, 0.18, 1] }} className="h-full w-full">
            <svg viewBox={`0 0 ${C * 2} ${C * 2}`} className="h-full w-full drop-shadow-[0_16px_32px_rgba(15,23,42,0.4)]">
              <circle cx={C} cy={C} r={r + 20} fill="#0f172a" stroke="#10b981" strokeWidth={5} />
              {rimStuds.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={pt.y} r={3} fill={idx % 2 === 0 ? '#a7f3d0' : '#fbbf24'} />
              ))}
              {n > 0 && remaining.map((st, i) => (
                <path
                  key={st}
                  d={describeArc(C, C, r, i * seg, (i + 1) * seg)}
                  fill={i % 2 === 0 ? '#059669' : '#10b981'}
                  stroke="#064e3b"
                  strokeWidth={1.2}
                />
              ))}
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
                    fill="#ffffff"
                    fontSize={n > 32 ? 12 : n > 18 ? 15 : 20}
                    fontWeight={800}
                    fontFamily="'Space Grotesk', sans-serif"
                    style={{ userSelect: 'none' }}
                  >
                    {st}
                  </text>
                );
              })}
              <circle cx={C} cy={C} r={32} fill="#10b981" stroke="#064e3b" strokeWidth={4} />
              <circle cx={C} cy={C} r={12} fill="#fde68a" />
            </svg>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={handleSpin}
          disabled={spinning || n === 0}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3 text-base font-extrabold text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:brightness-105 active:scale-95 disabled:opacity-40"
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
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="inline-flex items-center gap-3 rounded-2xl border-2 border-emerald-400/70 bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-3 shadow-xl"
        >
          <Trophy className="h-6 w-6 text-amber-500" />
          <div className="text-left">
            <div className="text-[10px] font-bold uppercase text-slate-500">Gọi học sinh số</div>
            <div className="font-display text-2xl font-extrabold text-emerald-700">{lastPick}</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
