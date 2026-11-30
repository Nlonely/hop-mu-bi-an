import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Nut, Trophy } from 'lucide-react';
import { sound } from '../utils/sound';

const SEG_COLORS = {
  ocean: '#0ea5e9',
  forest: '#10b981',
  amber: '#f59e0b',
  violet: '#a855f7',
  legendary: '#fbbf24',
  advanced: '#dc2626',
};

function describeArc(cx, cy, r, angle0, angle1) {
  const a0 = ((angle0 - 90) * Math.PI) / 180;
  const a1 = ((angle1 - 90) * Math.PI) / 180;
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const large = angle1 - angle0 > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

function polarToXY(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

export default function WheelMode({ items, section = 'all', results, score, onOpenBag }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const spinRef = useRef(0);

  const openItems = useMemo(() => items.filter((it) => !results[it.id]), [items, results]);
  const n = openItems.length;
  const seg = n > 0 ? 360 / n : 0;
  const r = 260;
  const C = 300;

  const segments = useMemo(
    () =>
      openItems.map((it, i) => {
        const key = it.isTrueFalse ? (it.advanced ? 'advanced' : 'legendary') : it.rarity || 'ocean';
        return { color: SEG_COLORS[key], i, it };
      }),
    [openItems]
  );

  const completed = items.length - openItems.length;
  const progressPct = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;

  const handleSpin = () => {
    if (spinning || n === 0) return;
    setSpinning(true);
    const pickIdx = Math.floor(Math.random() * n);
    const targetSeg = pickIdx;
    const segCenter = targetSeg * seg + seg / 2;
    const prev = spinRef.current;
    const fullTurns = 5 + Math.floor(Math.random() * 3);
    const targetAbs = prev + fullTurns * 360 + (360 - segCenter);
    const next = Math.round(targetAbs / 5) * 5;
    spinRef.current = next;

    let tick = 0;
    const ticker = setInterval(() => { sound.playTick(); tick += 1; if (tick >= 18) clearInterval(ticker); }, 90);

    setRotation(next);
    setTimeout(() => {
      setSpinning(false);
      sound.playClick();
      const picked = openItems[pickIdx];
      setTimeout(() => onOpenBag(picked, picked.isTrueFalse), 350);
    }, 4200);
  };

  if (n === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <Nut className="h-16 w-16 text-slate-400" />
        <p className="text-sm font-bold text-slate-400">Đã mở hết túi trong phần này!</p>
        <p className="text-xs text-slate-500">Điểm hiện tại: {score}đ</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="glass-light w-full max-w-xl rounded-3xl p-4 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-extrabold text-slate-800">
            {section === 'all' ? 'Toàn bộ túi' : `Phần ${section.slice(-1)}`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-700">
            <Trophy className="h-3.5 w-3.5" /> {score} đ
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-600">{completed}/{items.length}</span>
        </div>
      </div>

      <div className="relative rounded-[3rem] p-6">
        <div className="aura-blob left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 bg-amber-400/20" />
        <div className="relative" style={{ width: C * 2, height: C * 2 }}>
          <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-2">
            <div className="h-0 w-0 border-l-[14px] border-r-[14px] border-t-[28px] border-l-transparent border-r-transparent border-t-amber-400 drop-shadow-lg" />
          </div>
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 4.2, ease: [0.12, 0.8, 0.2, 1] }}
            className="h-full w-full"
          >
            <svg width={C * 2} height={C * 2} viewBox={`0 0 ${C * 2} ${C * 2}`}>
              <circle cx={C} cy={C} r={r + 16} fill="#1e293b" stroke="#f59e0b" strokeWidth={6} />
              {segments.map((s) => (
                <path key={s.i} d={describeArc(C, C, r, s.i * seg, (s.i + 1) * seg)} fill={s.color} stroke="#0f172a" strokeWidth={2} />
              ))}
              {segments.map((s) => {
                const mid = s.i * seg + seg / 2;
                const { x, y } = polarToXY(C, C, r - 46, mid);
                const label = s.it.isTrueFalse ? 'Đ/S' : String(s.it.number);
                return (
                  <text key={s.i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
                    fill={s.it.isTrueFalse && !s.it.advanced ? '#451a03' : '#ffffff'}
                    fontSize={s.it.isTrueFalse ? 20 : 30}
                    fontWeight={800}
                    fontFamily="'Space Grotesk', sans-serif"
                    style={{ userSelect: 'none' }}>
                    {label}
                  </text>
                );
              })}
              <circle cx={C} cy={C} r={34} fill="#fbbf24" stroke="#78350f" strokeWidth={5} />
              <circle cx={C} cy={C} r={14} fill="#78350f" />
            </svg>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-base font-extrabold text-white shadow-xl shadow-amber-500/30 transition hover:scale-105 hover:brightness-105 active:scale-95 disabled:opacity-40"
        >
          <Dices className="h-5 w-5" />
          {spinning ? 'Đang quay...' : `Quay Vòng Quay (${n})`}
        </button>
        <p className="text-xs font-semibold text-slate-400">
          {n} túi chưa mở • quay trúng sẽ xóa khỏi vòng quay
        </p>
      </div>
    </div>
  );
}
