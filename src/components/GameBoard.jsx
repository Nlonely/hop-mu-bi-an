import { useMemo, useState } from 'react';
import { Dices, Flame, RefreshCw, Trophy, Users, Shuffle, Grip, Disc3, GraduationCap, Swords, Sparkles, Crown } from 'lucide-react';
import BlindBagCard from './BlindBagCard';
import WheelMode from './WheelMode';
import StudentWheel from './StudentWheel';
import { SECTIONS, SECTION_LABEL } from '../data/questions';
import { sound } from '../utils/sound';

export default function GameBoard({
  mcqList, tfList, tfSetKey, advancedMode, onToggleAdvanced, onSwitchTfSet,
  results, combo, score, teamMode, onToggleTeamMode, teams, activeTeam, onSelectTeam,
  onOpenBag, onShowSummary, onReset,
}) {
  const [mode, setMode] = useState('grid');
  const [section, setSection] = useState('all');
  const [highlightedId, setHighlightedId] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const mcqItems = useMemo(
    () => mcqList.map((q, idx) => ({ ...q, isTrueFalse: false, number: idx + 1 })),
    [mcqList]
  );
  const tfItems = useMemo(
    () => tfList.map((q, idx) => ({ ...q, isTrueFalse: true, number: idx + 1 })),
    [tfList]
  );

  const visibleMcq = useMemo(
    () => (section === 'all' ? mcqItems : mcqItems.filter((it) => it.section === section)),
    [mcqItems, section]
  );
  const allItems = useMemo(() => [...visibleMcq, ...tfItems], [visibleMcq, tfItems]);
  const wheelItems = useMemo(
    () => (section === 'all' ? allItems : visibleMcq),
    [allItems, visibleMcq, section]
  );
  const unopened = useMemo(() => allItems.filter((item) => !results[item.id]), [allItems, results]);

  const handleRandomPick = () => {
    if (spinning || unopened.length === 0) return;
    setSpinning(true);
    let ticks = 0;
    const interval = setInterval(() => {
      const pick = unopened[Math.floor(Math.random() * unopened.length)];
      setHighlightedId(pick.id);
      sound.playTick();
      ticks += 1;
      if (ticks >= 12) {
        clearInterval(interval);
        setSpinning(false);
        setTimeout(() => {
          setHighlightedId(null);
          onOpenBag(pick, pick.isTrueFalse);
        }, 280);
      }
    }, 85);
  };

  const openedCount = Object.keys(results).length;
  const totalBags = mcqItems.length + tfItems.length;
  const progressPct = totalBags > 0 ? Math.round((openedCount / totalBags) * 100) : 0;
  const tfOpened = tfItems.filter((it) => results[it.id]);
  const mcqOpened = visibleMcq.filter((it) => results[it.id]);

  return (
    <main className="mx-auto max-w-7xl px-4 pb-20 pt-5 sm:px-6">
      {/* Sculpted 2-tier Command Deck */}
      <div className="glass-light frame-soft mb-6 flex flex-col gap-3.5 rounded-[1.75rem] p-4 shadow-xl sm:p-5">
        {/* Tier 1: Filters & Mode Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onToggleAdvanced}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition ${
                advancedMode
                  ? 'border-rose-500 bg-gradient-to-r from-rose-600 via-red-500 to-purple-600 text-white shadow-md shadow-rose-500/30'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-rose-400 hover:text-rose-600'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              {advancedMode ? 'Nâng cao: BẬT' : 'Nâng cao'}
            </button>

            <button
              onClick={onToggleTeamMode}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition ${
                teamMode
                  ? 'border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
              }`}
            >
              <Swords className="h-4 w-4" />
              {teamMode ? '2 Đội: BẬT' : 'Đấu 2 đội'}
            </button>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-200/75 p-1">
              {[
                { id: 'all', label: `Tất cả (${mcqItems.length})` },
                ...SECTIONS.map((s) => ({ id: s.id, label: `P${s.num} ${s.label}` })),
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSection(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                    section === tab.id
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-700 hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* View mode switcher */}
          <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
            <button onClick={() => setMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                mode === 'grid' ? 'bg-amber-400 text-slate-950 shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}>
              <Grip className="h-3.5 w-3.5" /> Lưới
            </button>
            <button onClick={() => setMode('wheel')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                mode === 'wheel' ? 'bg-amber-400 text-slate-950 shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}>
              <Disc3 className="h-3.5 w-3.5" /> Vòng quay
            </button>
            <button onClick={() => setMode('students')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                mode === 'students' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}>
              <Users className="h-3.5 w-3.5" /> Gọi HS
            </button>
          </div>
        </div>

        {/* Tier 2: Action buttons & Combo / Progress */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/25 px-3 py-1.5 text-xs font-extrabold text-amber-900">
              <Flame className="h-4 w-4 text-orange-500" /> Combo x{combo}
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
              Tiến độ: {openedCount}/{totalBags} ({progressPct}%)
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button onClick={handleRandomPick} disabled={spinning || unopened.length === 0 || mode === 'wheel'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:brightness-105 disabled:opacity-40">
              <Dices className="h-4 w-4" /> {spinning ? 'Đang quay...' : 'Quay Túi Ngẫu Nhiên'}
            </button>

            <button onClick={onSwitchTfSet}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
              <Shuffle className="h-3.5 w-3.5" /> Bộ Đ/S: {tfSetKey === 'main' ? 'Chính' : 'Dự phòng'}
            </button>

            <button onClick={onShowSummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100">
              <Trophy className="h-3.5 w-3.5" /> Tổng kết
            </button>

            <button onClick={onReset} title="Chơi lại từ đầu"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {teamMode && (
          <div className="grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-3">
            {teams.map((tm, idx) => (
              <button key={tm.id} onClick={() => onSelectTeam(idx)}
                className={`flex items-center justify-between rounded-2xl border-2 px-4 py-2.5 text-left transition ${
                  activeTeam === idx ? 'border-amber-400 bg-amber-50 shadow-sm' : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-emerald-600" />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">{tm.name}</div>
                    <div className="text-[10px] font-bold text-emerald-700">
                      {activeTeam === idx ? '● Đang đến lượt' : 'Nhấn để chọn lượt'}
                    </div>
                  </div>
                </div>
                <div className="font-display text-xl font-extrabold text-amber-600">{tm.score} đ</div>
              </button>
            ))}
          </div>
        )}

        {/* Shimmering milestone progress bar */}
        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200/90">
          <div
            className="progress-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
          <span className="pointer-events-none absolute left-1/4 top-0 h-full w-px bg-white/70" />
          <span className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/70" />
          <span className="pointer-events-none absolute left-3/4 top-0 h-full w-px bg-white/70" />
        </div>
      </div>

      {mode === 'students' ? (
        <StudentWheel />
      ) : mode === 'wheel' ? (
        <WheelMode items={wheelItems} section={section} results={results} score={score} onOpenBag={onOpenBag} />
      ) : (
        <div className="space-y-6">
          {/* MCQ Arena Section (zero backdrop-filter readback lag) */}
          <section className="arena-panel frame-filigree rounded-[2rem] border border-white/20 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 shadow">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-amber-200 sm:text-base">
                    {advancedMode ? 'Túi Mù Trắc Nghiệm & Nâng Cao' : 'Túi Mù Trắc Nghiệm'}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-300">
                    Đã mở {mcqOpened.length}/{visibleMcq.length} túi • 100đ mỗi câu đúng
                  </p>
                </div>
              </div>
              {section !== 'all' && (
                <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-3 py-1 text-xs font-extrabold text-amber-200">
                  Phần {SECTION_LABEL[section]}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {visibleMcq.map((item) => (
                <BlindBagCard
                  key={item.id}
                  item={item}
                  isTrueFalse={false}
                  result={results[item.id]}
                  highlighted={highlightedId === item.id}
                  onSelect={(selected) => onOpenBag(selected, false)}
                />
              ))}
            </div>
          </section>

          {/* True/False Gold Arena Section */}
          <section className="arena-panel-gold frame-filigree rounded-[2rem] border border-amber-300/40 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-amber-300/20 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-amber-950 shadow">
                  <Crown className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-amber-300 sm:text-base">
                    Túi Vàng Đúng / Sai
                  </h3>
                  <p className="text-[11px] font-semibold text-amber-100/80">
                    Đã mở {tfOpened.length}/{tfItems.length} túi • 4 nhận định a–b–c–d chuẩn đề thi
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-200">
                Tối đa 200đ / túi
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {tfItems.map((item) => (
                <BlindBagCard
                  key={item.id}
                  item={item}
                  isTrueFalse
                  result={results[item.id]}
                  highlighted={highlightedId === item.id}
                  onSelect={(selected) => onOpenBag(selected, true)}
                />
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
