import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Play, CheckCircle2, XCircle, Trophy, Users, Sparkles } from 'lucide-react';
import { OLYMPIA_QUESTIONS, OLYMPIA_PER_TEAM } from '../data/olympia';
import { sound } from '../utils/sound';

const LESSON_MAP = {
  'Trang trại & DT chuỗi': 'Bài 13 – Mục 1: Tổ chức lãnh thổ nông nghiệp (trang trại, hộ gia đình, chuỗi giá trị).',
  'Vùng chuyên canh': 'Bài 13 – Mục 2: Vùng chuyên canh (cây công nghiệp, lúa, cây ăn quả).',
  'Vùng nông nghiệp': 'Bài 13 – Mục 3: Các vùng nông nghiệp & sự phân hóa lãnh thổ.',
  'Thủy sản & tổng hợp': 'Bài 13 + kiến thức tổng hợp nông nghiệp, thủy sản bền vững.',
};

const TEAM_COLORS = [
  { bg: 'from-rose-500 to-orange-500', ring: 'ring-rose-400', text: 'text-rose-400' },
  { bg: 'from-sky-500 to-cyan-500', ring: 'ring-sky-400', text: 'text-sky-400' },
  { bg: 'from-emerald-500 to-teal-500', ring: 'ring-emerald-400', text: 'text-emerald-400' },
  { bg: 'from-violet-500 to-fuchsia-500', ring: 'ring-violet-400', text: 'text-violet-400' },
];

export default function OlympiaBoard({ onExit }) {
  const [phase, setPhase] = useState('setup');
  const [teams, setTeams] = useState([
    { name: 'Đội 1', score: 0 },
    { name: 'Đội 2', score: 0 },
    { name: 'Đội 3', score: 0 },
    { name: 'Đội 4', score: 0 },
  ]);
  const [used, setUsed] = useState(new Set());
  const [activeTeam, setActiveTeam] = useState(0);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [autoTeam, setAutoTeam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showReview, setShowReview] = useState(false);

  const questionFor = (teamIdx) =>
    OLYMPIA_QUESTIONS.filter((q) => q.team === teamIdx && !used.has(q.id));

  const startGame = () => {
    sound.playClick();
    setPhase('playing');
  };

  const pickQuestion = (teamIdx) => {
    const pool = questionFor(teamIdx);
    if (pool.length === 0) { sound.playWrong(); return; }
    const q = pool[Math.floor(Math.random() * pool.length)];
    setUsed((prev) => new Set(prev).add(q.id));
    setActiveTeam(teamIdx);
    setQuestion(q);
    setSelected(null);
    setAnswered(false);
    sound.playClick();
  };

  const answer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === question.answer;
    setAnswers((prev) => ({ ...prev, [question.id]: { correct, selected: idx, team: activeTeam } }));
    if (correct) {
      sound.playCorrect();
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
      setTeams((prev) => prev.map((t, i) => (i === activeTeam ? { ...t, score: t.score + 20 } : t)));
    } else {
      sound.playWrong();
    }
    if (autoTeam === activeTeam) {
      setTimeout(() => {
        const pool = questionFor(activeTeam);
        if (pool.length === 0) { setAutoTeam(null); setQuestion(null); return; }
        pickQuestion(activeTeam);
      }, 2600);
    }
  };

  const startAuto = (teamIdx) => {
    sound.playClick();
    setAutoTeam(teamIdx);
    if (question && activeTeam === teamIdx) return;
    pickQuestion(teamIdx);
  };

  const stopAuto = () => {
    sound.playClick();
    setAutoTeam(null);
  };

  const perTeamRemaining = (i) => questionFor(i).length;
  const answeredCount = Object.keys(answers).length;
  const allDone = answeredCount >= OLYMPIA_QUESTIONS.length;

  if (phase === 'setup') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl">
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl rounded-3xl border border-white/20 bg-slate-900 modal-glass p-6 text-white shadow-2xl">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-game text-xl font-extrabold">Mode Olympia</h2>
              <p className="text-xs text-slate-400">Lập 4 đội • mỗi đội 15 câu vận dụng/nâng cao • không đếm giờ</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {teams.map((t, i) => {
              const c = TEAM_COLORS[i];
              return (
                <div key={i} className={`rounded-2xl border border-white/10 bg-gradient-to-br ${c.bg} p-4`}>
                  <input
                    value={t.name}
                    onChange={(e) => setTeams((prev) => prev.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                    className="w-full rounded-xl border border-white/40 bg-white/20 px-3 py-2 text-sm font-extrabold text-white placeholder-white/70 outline-none focus:border-white"
                    placeholder={`Đội ${i + 1}`}
                  />
                  <div className="mt-2 flex items-center justify-between text-xs font-bold text-white/90">
                    <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {OLYMPIA_PER_TEAM} câu</span>
                    <span>0đ</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex gap-3">
            <button onClick={startGame}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.02]">
              <Play className="h-4 w-4" /> Bắt đầu Olympia
            </button>
            <button onClick={onExit}
              className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/20">
              Hủy
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-indigo-950/60 via-slate-900/40 to-fuchsia-950/50" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-30 [background:radial-gradient(circle_at_20%_25%,rgba(251,191,36,0.5),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(96,204,255,0.4),transparent_40%),radial-gradient(circle_at_50%_85%,rgba(168,85,247,0.45),transparent_45%)]" />

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <motion.span whileHover={{ rotate: 12, scale: 1.1 }} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/30">
            <Trophy className="h-5 w-5" />
          </motion.span>
          <div>
            <h2 className="font-game text-xl font-extrabold text-white">Olympia <span className="text-amber-300">⛰</span></h2>
            <p className="text-[11px] font-semibold text-slate-400">4 đội • 60 câu vận dụng • chỉ cộng điểm</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-bold text-slate-200">{answeredCount}/60 đã trả lời</span>
          </div>
          {answeredCount > 0 && (
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setShowReview(true)}
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-110">
              📋 Xem đáp án & giải thích
            </motion.button>
          )}
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-amber-400/50 bg-amber-500/20 px-4 py-2 text-xs font-extrabold text-amber-200 shadow-lg transition hover:bg-amber-500/30">
            ← Trở về màn hình chính
          </motion.button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, staggerChildren: 0.08 }}
        className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {teams.map((t, i) => {
          const c = TEAM_COLORS[i];
          const remaining = perTeamRemaining(i);
          const done = 15 - remaining;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-4 text-white shadow-lg backdrop-blur-md transition ${activeTeam === i ? `ring-2 ${c.ring}` : ''}`}>
              <div className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br ${c.bg} opacity-20 blur-2xl`} />
              <div className="relative flex items-center justify-between">
                <span className={`text-sm font-extrabold ${c.text}`}>{t.name}</span>
                <span className={`flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br ${c.bg} text-white text-xs font-extrabold shadow`}>{i + 1}</span>
              </div>
              <div className="relative mt-2 flex items-center gap-2">
                <span className="font-display text-3xl font-extrabold">{t.score}đ</span>
                {autoTeam === i && (
                  <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity }}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-500/25 px-2 py-0.5 text-[10px] font-extrabold text-rose-300">
                    ● Auto
                  </motion.span>
                )}
              </div>
              <div className="relative mt-1 flex items-center justify-between text-[10px] font-semibold text-slate-300">
                <span>{done}/15 câu</span>
                <span>{remaining} còn lại</span>
              </div>
              <div className="relative mb-2 mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: `${(done / 15) * 100}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={`progress-shimmer h-full rounded-full bg-gradient-to-r ${c.bg}`} />
              </div>
              {autoTeam === i ? (
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={stopAuto}
                  className="relative mt-2 w-full rounded-xl border-2 border-rose-400 bg-rose-500/20 py-2 text-xs font-extrabold text-rose-300 transition hover:bg-rose-500/40">
                  ⏸ Dừng Auto
                </motion.button>
              ) : (
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}
                  onClick={() => startAuto(i)}
                  disabled={remaining === 0}
                  className={`relative mt-2 w-full rounded-xl py-2 text-xs font-extrabold text-white shadow-lg transition bg-gradient-to-r ${c.bg} hover:brightness-110 disabled:opacity-40`}>
                  {remaining === 0 ? 'Đã hết câu' : autoTeam !== null ? `Chọn câu (còn ${remaining})` : '▶ Auto (tự chạy)'}
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {question && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="frame-ornate frame-filigree relative mt-6 overflow-hidden rounded-[2rem] border border-amber-300/35 bg-slate-900/80 p-6 text-white shadow-2xl backdrop-blur-xl">
            <div className={`pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${TEAM_COLORS[activeTeam].bg} opacity-20 blur-3xl`} />
            <div className="pointer-events-none absolute -bottom-12 -right-8 h-36 w-36 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 opacity-15 blur-3xl" />
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-lg px-2.5 py-1 text-xs font-extrabold bg-gradient-to-r ${TEAM_COLORS[activeTeam].bg}`}>
                {teams[activeTeam].name}
              </span>
              <span className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-300">{question.difficulty}</span>
              <span className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-300">{question.topic}</span>
            </div>
            <h3 className="font-display text-lg font-extrabold leading-snug">{question.question}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {question.options.map((opt, idx) => {
                let cls = 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400';
                if (answered) {
                  if (idx === question.answer) cls = 'border-emerald-400 bg-emerald-500/15 text-emerald-200 font-bold';
                  else if (idx === selected) cls = 'border-rose-400 bg-rose-500/15 text-rose-200';
                  else cls = 'border-white/10 bg-white/5 text-slate-500';
                }
                return (
                  <button key={idx} disabled={answered} onClick={() => answer(idx)}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition ${cls}`}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 font-display text-sm font-extrabold text-amber-300">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{String(opt).replace(/^[A-D]\.\s*/i, '')}</span>
                    {answered && idx === question.answer && <CheckCircle2 className="ml-auto h-5 w-5 shrink-0 text-emerald-400" />}
                    {answered && idx === selected && idx !== question.answer && <XCircle className="ml-auto h-5 w-5 shrink-0 text-rose-400" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                <div className="mb-1 flex items-center gap-1.5 font-extrabold text-emerald-300">
                  <Sparkles className="h-4 w-4" /> Giải thích chi tiết:
                </div>
                <p className="leading-relaxed">{question.explanation}</p>
                <div className="mt-3 border-t border-emerald-400/20 pt-2.5 text-xs text-emerald-100">
                  <strong className="text-emerald-300">Liên hệ bài học: </strong>
                  {LESSON_MAP[question.topic] || LESSON_MAP['Vùng nông nghiệp']}
                </div>
              </motion.div>
            )}
            {answered && (
              <div className="mt-4 flex gap-3">
                <button onClick={() => setQuestion(null)}
                  className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105">
                  Đóng câu hỏi
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {showReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-slate-900 modal-glass text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 px-6 py-4">
              <div>
                <h2 className="font-game text-xl font-extrabold">Đáp án & giải thích Olympia</h2>
                <p className="text-xs text-slate-400">{answeredCount}/{OLYMPIA_QUESTIONS.length} câu đã trả lời</p>
              </div>
              <button onClick={() => setShowReview(false)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20">
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
              {teams.map((t, ti) => {
                const teamQs = OLYMPIA_QUESTIONS.filter((q) => q.team === ti);
                const teamAnswered = teamQs.filter((q) => answers[q.id]);
                if (teamAnswered.length === 0) return null;
                return (
                  <div key={ti}>
                    <div className="mb-2 flex items-center gap-2">
                      <span className={`rounded-lg bg-gradient-to-r ${TEAM_COLORS[ti].bg} px-2.5 py-1 text-xs font-extrabold`}>
                        {t.name}
                      </span>
                      <span className="text-xs text-slate-400">{teamAnswered.length}/{teamQs.length} câu • {t.score}đ</span>
                    </div>
                    <div className="space-y-2">
                      {teamQs.map((q, qi) => {
                        const a = answers[q.id];
                        if (!a) return null;
                        const isCorrect = a.correct;
                        return (
                          <div key={q.id} className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                            <div className="flex items-start gap-2">
                              {isCorrect
                                ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />}
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-300">
                                  Câu {qi + 1} • {q.difficulty} • Đáp án: <span className="text-amber-300">{String.fromCharCode(65 + q.answer)}</span>
                                  {!isCorrect && <span className="text-rose-300"> (chọn {String.fromCharCode(65 + a.selected)})</span>}
                                </div>
                                <p className="mt-1 text-sm font-semibold leading-snug">{q.question}</p>
                                <p className="mt-1.5 text-xs text-emerald-200">{q.explanation}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 p-4 text-center">
              <button onClick={() => setShowReview(false)}
                className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105">
                Đóng
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
