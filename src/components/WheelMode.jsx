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
  if (angle1 - angle0 >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }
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
  const r = 252;
  const C = 300;

  const segments = useMemo(
    () =>
      openItems.map((it, i) => {
        const key = it.isTrueFalse ? (it.advanced ? 'advanced' : 'legendary') : it.rarity || 'ocean';
        return { color: SEG_COLORS[key], i, it };
      }),
    [openItems]
  );

  const rimStuds = useMemo(
    () => Array.from({ length: 24 }, (_, idx) => polarToXY(C, C, r + 14, idx * 15)),
    []
  );

  const completed = items.length - openItems.length;
  const progressPct = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;

  const handleSpin = () => {
    if (spinning || n === 0) return;
    setSpinning(true);
    const pickIdx = Math.floor(Math.random() * n);
    const segCenter = pickIdx * seg + seg / 2;
    const prev = spinRef.current;
    const fullTurns = 5 + Math.floor(Math.random() * 3);

    // Chuẩn hóa góc dư của lượt trước để mũi tên luôn dừng chính xác giữa ô được chọn
    const desiredMod = ((360 - segCenter) % 360 + 360) % 360;
    const currentMod = ((prev % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += 360;
    const next = prev + fullTurns * 360 + delta;
    spinRef.current = next;

    let tick = 0;
    const ticker = setInterval(() => {
      sound.playTick();
      tick += 1;
      if (tick >= 20) clearInterval(ticker);
    }, 95);

    setRotation(next);
    setTimeout(() => {
      setSpinning(false);
      sound.playClick();
      const picked = openItems[pickIdx];
      if (picked) {
        setTimeout(() => onOpenBag(picked, picked.isTrueFalse), 320);
      }
    }, 4200);
  };

  if (n === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <Nut className="h-16 w-16 text-amber-300/70" />
        <p className="text-sm font-bold text-slate-200">Đã mở hết túi trong phần này!</p>
        <p className="text-xs text-slate-400">Điểm hiện tại: {score}đ</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="glass-light frame-soft w-full max-w-xl rounded-3xl p-4 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-extrabold text-slate-800">
            {section === 'all' ? 'Toàn bộ túi mù' : `Phần ${section.slice(-1)}`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
            <Trophy className="h-3.5 w-3.5" /> {score} đ
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-600">{completed}/{items.length}</span>
        </div>
      </div>

      <div className="relative rounded-[3rem] p-3 sm:p-5">
        <div className="aura-blob left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 bg-amber-400/25" />
        <div className="relative mx-auto w-[320px] max-w-[92vw] aspect-square sm:w-[540px]">
          {/* Pointer */}
          <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-2.5">
            <div className="h-0 w-0 border-l-[15px] border-r-[15px] border-t-[32px] border-l-transparent border-r-transparent border-t-amber-400 drop-shadow-[0_4px_10px_rgba(245,158,11,0.75)]" />
          </div>
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 4.2, ease: [0.12, 0.82, 0.18, 1] }}
            className="h-full w-full"
          >
            <svg viewBox={`0 0 ${C * 2} ${C * 2}`} className="h-full w-full drop-shadow-[0_18px_36px_rgba(15,23,42,0.45)]">
              <defs>
                <radialGradient id="wheelHub" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="55%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </radialGradient>
              </defs>
              <circle cx={C} cy={C} r={r + 24} fill="#1e293b" stroke="#f59e0b" strokeWidth={6} />
              <circle cx={C} cy={C} r={r + 5} fill="none" stroke="#fde68a" strokeWidth={2} strokeOpacity={0.5} />
              {rimStuds.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={pt.y} r={3.5} fill={idx % 2 === 0 ? '#fef08a' : '#fbbf24'} />
              ))}
              {segments.map((s) => (
                <path
                  key={s.it.id}
                  d={describeArc(C, C, r, s.i * seg, (s.i + 1) * seg)}
                  fill={s.color}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
              ))}
              {segments.map((s) => {
                const mid = s.i * seg + seg / 2;
                const { x, y } = polarToXY(C, C, r - 44, mid);
                const label = s.it.isTrueFalse ? 'Đ/S' : String(s.it.number);
                return (
                  <text
                    key={s.it.id}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={s.it.isTrueFalse && !s.it.advanced ? '#451a03' : '#ffffff'}
                    fontSize={n > 28 ? 16 : s.it.isTrueFalse ? 19 : 26}
                    fontWeight={800}
                    fontFamily="'Space Grotesk', sans-serif"
                    style={{ userSelect: 'none' }}
                  >
                    {label}
                  </text>
                );
              })}
              <circle cx={C} cy={C} r={36} fill="url(#wheelHub)" stroke="#78350f" strokeWidth={5} />
              <circle cx={C} cy={C} r={13} fill="#451a03" />
            </svg>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="btn-gold inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-extrabold transition hover:scale-105 active:scale-95 disabled:opacity-40"
        >
          <Dices className="h-5 w-5" />
          {spinning ? 'Đang quay...' : `Quay Vòng Quay (${n})`}
        </button>
        <p className="text-xs font-semibold text-slate-200/90 drop-shadow">
          {n} túi chưa mở • quay trúng sẽ tự động loại khỏi vòng quay
        </p>
      </div>
    </div>
  );
}
