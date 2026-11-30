import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function RoundTimer({ seconds, total, danger }) {
  const size = 56;
  const stroke = 5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const frac = Math.max(0, seconds / total);
  const offset = circ * (1 - frac);
  const color = danger ? '#f43f5e' : seconds <= 5 ? '#f59e0b' : '#38bdf8';

  return (
    <motion.div
      animate={{ scale: danger ? [1, 1.08, 1] : 1 }}
      transition={{ duration: 0.6, repeat: danger ? Infinity : 0 }}
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      title="Đếm ngược"
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke 0.4s ease, stroke-dashoffset 1s linear',
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm font-extrabold tabular-nums leading-none" style={{ color, textShadow: `0 0 10px ${color}66` }}>
          {seconds}
        </span>
        <Clock className="mt-0.5" style={{ color }} size={9} />
      </div>
    </motion.div>
  );
}
