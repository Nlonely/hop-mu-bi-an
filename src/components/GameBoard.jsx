import { useMemo, useState } from 'react';
import { Dices, Flame, RefreshCw, Trophy, Users, Shuffle, Grip, Disc3, GraduationCap, Swords } from 'lucide-react';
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
        }, 300);
      }
    }, 85);
  };

  const openedCount = Object.keys(results).length;
  const tfOpened = tfItems.filter((it) => results[it.id]);
  const mcqOpened = visibleMcq.filter((it) => results[it.id]);

  return (
    <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6">
      <div className="glass-light frame-soft mb-6 flex flex-col gap-4 rounded-[2rem] p-4 shadow-xl sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onToggleAdvanced}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all duration-300 ${
                advancedMode
                  ? 'animate-gradient-x scale-[1.03] border-rose-500 bg-gradient-to-r from-rose-600 via-red-500 to-purple-600 text-white shadow-lg shadow-rose-500/30'
                  : 'border-slate-300 bg-white text-slate-700 hover:scale-105 hover:border-rose-400 hover:text-rose-600'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              {advancedMode ? 'Nâng cao: ĐANG BẬT' : 'Chế độ Nâng cao'}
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

            {[
              { id: 'all', label: `Tất cả (${mcqItems.length})` },
              ...SECTIONS.map((s) => ({ id: s.id, label: `P${s.num} ${s.label}` })),
            ].map((tab) => (
              <button key={tab.id} onClick={() => setSection(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  section === tab.id ? 'bg-amber-400 text-slate-950 shadow' : 'bg-slate-200/90 text-slate-700 hover:bg-amber-100'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
              <button onClick={() => setMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  mode === 'grid' ? 'bg-amber-400 text-slate-950' : 'text-slate-600 hover:bg-slate-100'
                }`}>
                <Grip className="h-3.5 w-3.5" /> Lưới
              </button>
              <button onClick={() => setMode('wheel')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  mode === 'wheel' ? 'bg-amber-400 text-slate-950' : 'text-slate-600 hover:bg-slate-100'
                }`}>
                <Disc3 className="h-3.5 w-3.5" /> Vòng quay
              </button>
              <button onClick={() => setMode('students')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  mode === 'students' ? 'bg-emerald-500 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}>
                <Users className="h-3.5 w-3.5" /> Gọi HS
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/25 px-3 py-2 text-xs font-extrabold text-amber-800">
              <Flame className="h-4 w-4 text-orange-500" /> Combo x{combo}
            </div>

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

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/90">
          <div
            className="progress-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-400 transition-all duration-500"
            style={{ width: `${Math.round((openedCount / (mcqItems.length + tfItems.length)) * 100)}%` }}
          />
        </div>
      </div>

      {mode === 'students' ? (
        <StudentWheel />
      ) : mode === 'wheel' ? (
        <WheelMode items={wheelItems} section={section} results={results} score={score} onOpenBag={onOpenBag} />
      ) : (
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-white/20 bg-slate-950/35 p-4 backdrop-blur-md sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-200 drop-shadow">
                {advancedMode ? 'Câu hỏi Nâng cao' : 'Túi Mù Trắc Nghiệm'}
                <span className="text-slate-300"> ({mcqOpened.length}/{visibleMcq.length})</span>
              </h3>
              {section !== 'all' && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-100">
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

          <section className="rounded-[2rem] border border-amber-300/35 bg-amber-950/30 p-4 shadow-inner backdrop-blur-md sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 drop-shadow">
                Túi Vàng Đúng / Sai <span className="text-amber-100/80">({tfOpened.length}/{tfItems.length})</span>
              </h3>
              <span className="rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1 text-xs font-extrabold text-amber-200">
                200đ • 4 ý a–b–c–d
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
