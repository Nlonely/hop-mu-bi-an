import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Sparkles, HelpCircle, X, TimerReset, Zap, ShieldCheck, Gem, Target, Users, Share2, BookOpen } from 'lucide-react';
import RoundTimer from './RoundTimer';
import { sound } from '../utils/sound';
import { MCQ_DETAILS } from '../data/questions';

const BUFF_ICONS = { Zap, ShieldCheck, Gem, Target };
const TIMER = 10;

const cleanOptionText = (opt) => String(opt || '').replace(/^[A-D]\.\s*/i, '');

export default function QuestionModal({ item, isTrueFalse, buff, existingResult, teamMode, onSubmitResult, onClose }) {
  const [selectedMcq, setSelectedMcq] = useState(existingResult?.selected ?? null);
  const [tfAnswers, setTfAnswers] = useState(existingResult?.tfAnswers ?? {});
  const [submitted, setSubmitted] = useState(Boolean(existingResult));
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [helpMode, setHelpMode] = useState(null);
  const [showHelpMenu, setShowHelpMenu] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TIMER);
  const [timedOut, setTimedOut] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const submittedRef = useRef(Boolean(existingResult));

  // Chỉ trừ điểm khi thực sự sử dụng quyền trợ giúp ở chế độ đội
  const applyHelp = useCallback((earned) => {
    if (!teamMode || !helpMode) return earned;
    if (helpMode === 'own') return Math.round(earned * 0.7);
    if (helpMode === 'other') return Math.round(earned * 0.5);
    return earned;
  }, [teamMode, helpMode]);

  const commitMcq = useCallback((idx, useSubmitted = false) => {
    if (useSubmitted && submittedRef.current) return;
    submittedRef.current = true;
    setSelectedMcq(idx);
    setSubmitted(true);
    setSecondsLeft(0);
    const isCorrect = idx === item.answer;
    let earned = isCorrect ? 100 : 0;
    if (isCorrect && buff?.id === 'double') earned *= 2;
    if (buff?.id === 'bonus') earned += 50;
    earned = applyHelp(earned);
    if (isCorrect) { sound.playCorrect(); confetti({ particleCount: 55, spread: 65, origin: { y: 0.6 } }); }
    else sound.playWrong();
    onSubmitResult(item.id, { correct: isCorrect, earned, selected: idx, shielded: !isCorrect && buff?.id === 'shield' });
  }, [item, buff, onSubmitResult, applyHelp]);

  const commitTf = useCallback((useSubmitted = false) => {
    if (useSubmitted && submittedRef.current) return;
    if (!item.statements.every((st) => typeof tfAnswers[st.key] === 'boolean')) return;
    submittedRef.current = true;
    setSubmitted(true);
    setSecondsLeft(0);
    let correctCount = 0;
    item.statements.forEach((st) => { if (tfAnswers[st.key] === st.answer) correctCount += 1; });
    const scoreTable = [0, 25, 50, 100, 200];
    let earned = scoreTable[correctCount];
    if (correctCount > 0 && buff?.id === 'double') earned *= 2;
    if (buff?.id === 'bonus') earned += 50;
    earned = applyHelp(earned);
    const isWin = correctCount >= 3;
    if (isWin) { sound.playCorrect(); confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } }); }
    else sound.playWrong();
    onSubmitResult(item.id, { correct: isWin, correctCount, earned, tfAnswers, shielded: !isWin && buff?.id === 'shield' });
  }, [item, tfAnswers, buff, onSubmitResult, applyHelp]);

  const handleTimeout = useCallback(() => {
    if (submittedRef.current) return;
    setSecondsLeft(0);
    setTimedOut(true);
    sound.playClick();
  }, []);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          clearInterval(timer);
          if (!isTrueFalse && selectedMcq !== null) commitMcq(selectedMcq, true);
          else handleTimeout();
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, isTrueFalse, selectedMcq, commitMcq, handleTimeout]);

  const handleUse5050 = () => {
    if (submitted || isTrueFalse || hiddenOptions.length > 0) return;
    sound.playClick();
    setShowHelpMenu((v) => !v);
  };

  const selectHelp = (mode) => {
    setHelpMode(mode);
    setShowHelpMenu(false);
    sound.playClick();
  };

  const allTfChosen = isTrueFalse && item.statements.every((st) => typeof tfAnswers[st.key] === 'boolean');
  const timerDanger = secondsLeft <= 3 && !submitted;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="frame-ornate frame-filigree relative my-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-amber-300/30 bg-slate-900/92 modal-glass shadow-2xl shadow-amber-950/40"
      >
        {/* Golden top accent line */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-400" />

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900/70 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className={`rounded-xl px-3 py-1 text-xs font-extrabold shadow-sm ${
              isTrueFalse
                ? 'bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950'
                : item.rarity === 'advanced'
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
            }`}>
              {item.bagCode}
            </span>
            {item.topic && <span className="text-sm font-extrabold text-amber-50">{item.topic}</span>}
            {buff && buff.id !== 'none' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/15 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                {(() => { const Icon = BUFF_ICONS[buff.icon] || Gem; return <Icon className="h-3.5 w-3.5" />; })()}
                {buff.name}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {!submitted && (
              <RoundTimer seconds={secondsLeft} total={TIMER} danger={timerDanger} />
            )}
            {!isTrueFalse && !submitted && (
              <div className="relative">
                <button
                  onClick={handleUse5050}
                  disabled={hiddenOptions.length > 0}
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                    helpMode
                      ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-sky-400/40 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                  } disabled:opacity-40`}
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  {helpMode ? (helpMode === 'own' ? 'Đội mình' : 'Đội bạn') : 'Trợ giúp'}
                </button>
                {showHelpMenu && !hiddenOptions.length && (
                  <div className="absolute right-0 top-10 z-30 w-52 rounded-2xl border border-white/15 bg-slate-800/95 p-1.5 shadow-2xl backdrop-blur-xl">
                    {teamMode ? (
                      <>
                        <button
                          onClick={() => selectHelp('own')}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-slate-200 transition hover:bg-emerald-500/20"
                        >
                          <Users className="h-3.5 w-3.5 text-emerald-300" /> Hỏi đội mình
                          <span className="ml-auto text-emerald-400">70%</span>
                        </button>
                        <button
                          onClick={() => selectHelp('other')}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-slate-200 transition hover:bg-amber-500/20"
                        >
                          <Share2 className="h-3.5 w-3.5 text-amber-300" /> Nhờ đội bạn
                          <span className="ml-auto text-amber-400">50%</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          const wrong = [0, 1, 2, 3].filter((i) => i !== item.answer);
                          setHiddenOptions(wrong.sort(() => Math.random() - 0.5).slice(0, 2));
                          setShowHelpMenu(false);
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-slate-200 transition hover:bg-sky-500/20"
                      >
                        <HelpCircle className="h-3.5 w-3.5 text-sky-300" /> Loại 2 phương án sai (50/50)
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
            {!submitted && isTrueFalse && (
              <button
                onClick={() => commitTf()}
                disabled={!allTfChosen}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-xs font-extrabold text-amber-300 transition hover:bg-amber-500/20 disabled:opacity-40"
              >
                <TimerReset className="h-3.5 w-3.5" /> Chốt sớm
              </button>
            )}
            <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/20">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6 text-white">
          {!isTrueFalse ? (
            <>
              <div className="mb-5 rounded-2xl border border-amber-300/20 bg-gradient-to-br from-white/10 via-white/5 to-amber-500/5 p-5 shadow-inner">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" /> Câu hỏi trắc nghiệm
                </div>
                <h2 className="font-display text-lg font-extrabold leading-snug text-white sm:text-xl">{item.question}</h2>
              </div>
              {timedOut && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 rounded-2xl border border-rose-400/40 bg-gradient-to-r from-rose-500/15 to-orange-500/15 p-4 text-center"
                >
                  <div className="animate-pulse text-base font-extrabold text-rose-300">⏰ Hết thời gian suy nghĩ!</div>
                  <p className="mt-1 text-sm text-slate-300">Hãy trả lời ngay — không trả lời sẽ tính 0 điểm.</p>
                </motion.div>
              )}
              <div className="grid gap-3">
                {item.options.map((opt, idx) => {
                  if (hiddenOptions.includes(idx)) return null;
                  const isSelected = selectedMcq === idx;
                  const isCorrect = idx === item.answer;
                  let cls = 'border-white/15 bg-gradient-to-br from-white/8 to-white/3 text-slate-100 hover:border-amber-400/70 hover:bg-amber-400/10 hover:translate-x-1';
                  if (submitted) {
                    if (isCorrect) cls = 'border-emerald-400 bg-emerald-500/15 text-emerald-100 font-bold shadow-lg shadow-emerald-500/15';
                    else if (isSelected) cls = 'border-rose-400 bg-rose-500/15 text-rose-200';
                    else cls = 'border-white/10 bg-white/5 text-slate-500';
                  }
                  return (
                    <motion.button
                      key={idx}
                      disabled={submitted}
                      onClick={() => commitMcq(idx)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className={`flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all duration-200 sm:text-base ${cls}`}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold shadow-inner ${
                        submitted && isCorrect
                          ? 'bg-emerald-400 text-slate-950'
                          : submitted && isSelected
                            ? 'bg-rose-400 text-white'
                            : 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-snug">{cleanOptionText(opt)}</span>
                      {submitted && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}
                      {submitted && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-rose-400" />}
                    </motion.button>
                  );
                })}
              </div>
              {submitted && (
                <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 p-4 text-sm text-emerald-100 shadow-lg shadow-emerald-500/5">
                  <div className="mb-1 flex items-center gap-1.5 font-extrabold text-emerald-300">
                    <Sparkles className="h-4 w-4" /> Giải thích nhanh:
                  </div>
                  <p className="leading-relaxed">{item.explanation}</p>
                  <button
                    onClick={() => setDetailOpen((v) => !v)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-extrabold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {detailOpen ? 'Ẩn giải thích chi tiết' : 'Giải thích chi tiết'}
                  </button>
                  {detailOpen && (() => {
                    const d = MCQ_DETAILS[item.id];
                    return (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 space-y-2 border-t border-emerald-400/20 pt-3 text-xs leading-relaxed text-emerald-100"
                      >
                        <p><strong className="text-emerald-300">Đáp án đúng:</strong> {String.fromCharCode(65 + item.answer)}. {cleanOptionText(item.options[item.answer])}</p>
                        {d && <p><strong className="text-emerald-300">Kiến thức & thực tế:</strong> {d.fact}</p>}
                        {d && <p><strong className="text-emerald-300">Phân tích:</strong> {d.note}</p>}
                        <p className="text-slate-300">Các phương án còn lại sai vì không đúng bản chất tổ chức lãnh thổ nông nghiệp Bài 13.</p>
                        <p className="text-slate-400">💡 Mẹo: nhớ từ khóa trọng tâm (vùng, thế mạnh, thâm canh, thị trường) để nhận diện đáp án nhanh.</p>
                      </motion.div>
                    );
                  })()}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-50">
                <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">Tư liệu đề bài</div>
                {item.passage}
              </div>
              {timedOut && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border border-rose-400/40 bg-gradient-to-r from-rose-500/15 to-orange-500/15 p-4 text-center"
                >
                  <div className="animate-pulse text-base font-extrabold text-rose-300">⏰ Hết thời gian suy nghĩ!</div>
                  <p className="mt-1 text-sm text-slate-300">Hãy chọn Đúng/Sai ngay cho 4 ý.</p>
                </motion.div>
              )}
              <div className="mt-5 space-y-3">
                {item.statements.map((st) => {
                  const chosen = tfAnswers[st.key];
                  const isCorrect = submitted && chosen === st.answer;
                  return (
                    <div
                      key={st.key}
                      className={`rounded-2xl border-2 p-4 transition ${
                        submitted
                          ? isCorrect
                            ? 'border-emerald-400 bg-emerald-500/10'
                            : 'border-rose-400 bg-rose-500/10'
                          : 'border-white/15 bg-white/5'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-sm font-medium text-slate-100">
                          <strong className="mr-1.5 text-amber-300">{st.key})</strong>
                          {st.text}
                        </div>
                        <div className="flex shrink-0 gap-2">
                          {[
                            { val: true, label: 'ĐÚNG' },
                            { val: false, label: 'SAI' },
                          ].map((btn) => (
                            <button
                              key={btn.label}
                              disabled={submitted}
                              onClick={() => { sound.playClick(); setTfAnswers((prev) => ({ ...prev, [st.key]: btn.val })); }}
                              className={`rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                                chosen === btn.val
                                  ? btn.val
                                    ? 'border-emerald-400 bg-emerald-500 text-white'
                                    : 'border-rose-400 bg-rose-500 text-white'
                                  : 'border-white/20 bg-white/10 text-slate-200 hover:bg-emerald-500/20'
                              }`}
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      {submitted && (
                        <div className="mt-2.5 border-t border-white/10 pt-2 text-xs text-slate-300">
                          <strong className={st.answer ? 'text-emerald-300' : 'text-rose-300'}>
                            Đáp án: {st.answer ? 'ĐÚNG' : 'SAI'}
                          </strong>{' '}
                          — {st.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {submitted && (
                <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 p-4 text-sm text-emerald-100 shadow-lg shadow-emerald-500/5">
                  <button
                    onClick={() => setDetailOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-extrabold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {detailOpen ? 'Ẩn giải thích chi tiết' : 'Giải thích chi tiết'}
                  </button>
                  {detailOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 space-y-2 border-t border-emerald-400/20 pt-3 text-xs leading-relaxed text-emerald-100"
                    >
                      <p><strong className="text-emerald-300">Nhận định đúng:</strong> bám sát thông tin tư liệu và kiến thức chuẩn SGK Địa lí 12.</p>
                      <p><strong className="text-emerald-300">Nhận định sai:</strong> đảo ngược hoặc phủ định nội dung đã nêu, cần đối chiếu từng ý.</p>
                      <p className="text-slate-300">Trong câu Đúng/Sai, mỗi ý độc lập — chấm điểm dựa trên số ý đúng (1 ý: 25đ, 2 ý: 50đ, 3 ý: 100đ, 4 ý: 200đ).</p>
                      <p className="text-slate-400">💡 Mẹo: chú ý các từ khóa "không", "chỉ", "hoàn toàn" — chúng thường báo hiệu nhận định sai.</p>
                    </motion.div>
                  )}
                </div>
              )}
              {!submitted && (
                <button
                  onClick={() => commitTf()}
                  disabled={!allTfChosen}
                  className="mt-5 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105 disabled:opacity-40"
                >
                  {allTfChosen ? 'CHỐT ĐÁP ÁN 4 Ý ĐÚNG / SAI' : 'Hãy chọn Đúng hoặc Sai cho cả 4 ý (a, b, c, d)'}
                </button>
              )}
            </>
          )}

          {submitted && (
            <button
              onClick={onClose}
              className="mt-5 w-full rounded-2xl border border-white/15 bg-white/10 py-3 text-sm font-extrabold text-white transition hover:bg-white/20"
            >
              QUAY LẠI SÀN ĐẤU TÚI MÙ
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
