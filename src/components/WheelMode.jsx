import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Nut, Trophy, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

const SEG_COLORS = {
  ocean: '#0284c7',
  forest: '#059669',
  amber: '#f59e0b',
  violet: '#c026d3',
  legendary: '#facc15',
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
  const r = 248;
  const C = 300;

  const segments = useMemo(
    () =>
      openItems.map((it, i) => {
        const key = it.isTrueFalse ? (it.advanced ? 'advanced' : 'legendary') : it.rarity || 'ocean';
        return { color: SEG_COLORS[key], i, it };
      }),
    [openItems]
  );

  const rimBulbs = useMemo(
    () => Array.from({ length: 24 }, (_, idx) => ({ ...polarToXY(C, C, r + 18, idx * 15), idx })),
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

    // Chuẩn hóa góc dư lượt trước để mũi tên luôn dừng chính xác giữa ô được chọn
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
        <p className="text-sm font-bold text-slate-100">Đã mở hết túi trong phần này!</p>
        <p className="text-xs text-slate-300">Điểm hiện tại: {score}đ</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 py-3">
      <div className="glass-light frame-soft w-full max-w-xl rounded-3xl p-4 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-800">
            <Sparkles className="h-4 w-4 text-amber-500" />
            {section === 'all' ? 'Vòng Quay Toàn Bộ Túi Mù' : `Vòng Quay Phần ${section.slice(-1)}`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
            <Trophy className="h-3.5 w-3.5" /> {score} đ
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="progress-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-600">{completed}/{items.length}</span>
        </div>
      </div>

      {/* Masterpiece Brass & Enamel Prize Wheel */}
      <div className="relative flex flex-col items-center pt-4">
        <div className="aura-blob left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 bg-amber-400/30" />

        <div className="relative mx-auto aspect-square w-[330px] max-w-[92vw] sm:w-[540px]">
          {/* Ornate sculpted brass pointer that ticks while spinning */}
          <motion.div
            animate={spinning ? { rotate: [0, -14, 4, -10, 2, 0] } : { rotate: 0 }}
            transition={spinning ? { duration: 0.36, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.25 }}
            style={{ transformOrigin: '50% 18%' }}
            className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-3"
          >
            <svg width="46" height="58" viewBox="0 0 46 58" className="drop-shadow-[0_6px_12px_rgba(15,23,42,0.6)]">
              <defs>
                <linearGradient id="ptrGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
              </defs>
              <path d="M23 56 L6 18 A17 17 0 1 1 40 18 Z" fill="url(#ptrGold)" stroke="#fffbeb" strokeWidth="2.5" />
              <circle cx="23" cy="18" r="7" fill="#dc2626" stroke="#fef08a" strokeWidth="2" />
              <circle cx="21" cy="16" r="2" fill="#ffffff" fillOpacity="0.8" />
            </svg>
          </motion.div>

          {/* Static outer brass marquee frame + 24 twinkling bulbs */}
          <svg
            viewBox={`0 0 ${C * 2} ${C * 2}`}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            <defs>
              <linearGradient id="brassBezel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="32%" stopColor="#f59e0b" />
                <stop offset="68%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#fde047" />
              </linearGradient>
            </defs>
            <circle cx={C} cy={C} r={r + 28} fill="none" stroke="url(#brassBezel)" strokeWidth={18} />
            <circle cx={C} cy={C} r={r + 36} fill="none" stroke="#78350f" strokeWidth={2.5} />
            <circle cx={C} cy={C} r={r + 10} fill="none" stroke="#451a03" strokeWidth={6} />
            <circle cx={C} cy={C} r={r + 6} fill="none" stroke="#fef08a" strokeWidth={1.8} strokeOpacity={0.75} />
            {rimBulbs.map((b) => (
              <g key={b.idx} className={b.idx % 2 === 0 ? 'wheel-bulb-a' : 'wheel-bulb-b'}>
                <circle cx={b.x} cy={b.y} r={5.2} fill="#451a03" />
                <circle cx={b.x} cy={b.y} r={3.6} fill={b.idx % 2 === 0 ? '#fef9c3' : '#fde047'} />
              </g>
            ))}
          </svg>

          {/* Rotating enameled wheel disc */}
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 4.2, ease: [0.12, 0.82, 0.18, 1] }}
            className="h-full w-full"
          >
            <svg viewBox={`0 0 ${C * 2} ${C * 2}`} className="h-full w-full drop-shadow-[0_18px_38px_rgba(15,23,42,0.5)]">
              <defs>
                <radialGradient id="wheelDepth" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                  <stop offset="68%" stopColor="#000000" stopOpacity="0" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
                </radialGradient>
                <radialGradient id="wheelHubGold" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#92400e" />
                </radialGradient>
              </defs>

              <circle cx={C} cy={C} r={r + 8} fill="#0f172a" />
              {segments.map((s) => (
                <path
                  key={s.it.id}
                  d={describeArc(C, C, r, s.i * seg, (s.i + 1) * seg)}
                  fill={s.color}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
              ))}
              {/* 3D radial dome shading overlay */}
              <circle cx={C} cy={C} r={r} fill="url(#wheelDepth)" pointerEvents="none" />
              {/* Inner decorative golden filigree ring */}
              <circle cx={C} cy={C} r={r - 78} fill="none" stroke="#fef08a" strokeWidth={1.5} strokeDasharray="5 5" strokeOpacity={0.55} />

              {segments.map((s) => {
                const mid = s.i * seg + seg / 2;
                const { x, y } = polarToXY(C, C, r - 40, mid);
                const label = s.it.isTrueFalse ? 'Đ/S' : String(s.it.number);
                return (
                  <text
                    key={s.it.id}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${mid} ${x} ${y})`}
                    fill={s.it.isTrueFalse && !s.it.advanced ? '#451a03' : '#ffffff'}
                    fontSize={n > 28 ? 15 : s.it.isTrueFalse ? 18 : 24}
                    fontWeight={800}
                    fontFamily="'Space Grotesk', sans-serif"
                    style={{ userSelect: 'none' }}
                  >
                    {label}
                  </text>
                );
              })}

              {/* Multi-ring jewelled starburst hub */}
              <circle cx={C} cy={C} r={46} fill="#451a03" stroke="#fde047" strokeWidth={3} />
              <circle cx={C} cy={C} r={36} fill="url(#wheelHubGold)" stroke="#fffbeb" strokeWidth={2.5} />
              {Array.from({ length: 8 }, (_, k) => (
                <polygon
                  key={k}
                  points={`${C},${C - 24} ${C + 4},${C - 6} ${C},${C} ${C - 4},${C - 6}`}
                  fill="#fffbeb"
                  fillOpacity={0.85}
                  transform={`rotate(${k * 45} ${C} ${C})`}
                />
              ))}
              <circle cx={C} cy={C} r={10} fill="#b45309" stroke="#fef08a" strokeWidth={2} />
            </svg>
          </motion.div>
        </div>

        {/* Sculpted brass & mahogany pedestal base */}
        <svg viewBox="0 0 260 44" className="-mt-5 z-10 h-10 w-56 sm:w-64 drop-shadow-xl">
          <defs>
            <linearGradient id="standGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>
          <path d="M58 6 L202 6 L232 34 L28 34 Z" fill="url(#standGrad)" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="16" y="32" width="228" height="10" rx="5" fill="#b45309" stroke="#fde047" strokeWidth="2" />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="btn-gold inline-flex items-center gap-2.5 rounded-full px-9 py-3.5 text-base font-extrabold transition hover:scale-105 active:scale-95 disabled:opacity-40"
        >
          <Dices className="h-5 w-5" />
          {spinning ? 'Đang quay...' : `Quay Vòng Quay (${n})`}
        </button>
        <p className="text-xs font-semibold text-slate-100 drop-shadow">
          {n} túi chưa mở • quay trúng sẽ tự động loại khỏi vòng quay
        </p>
      </div>
    </div>
  );
}
