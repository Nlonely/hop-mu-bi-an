import { lazy, Suspense, useCallback, useState } from 'react';
import CountrysideBackdrop from './components/CountrysideBackdrop';
import WelcomeScreen from './components/WelcomeScreen';
import Navbar from './components/Navbar';
import GameBoard from './components/GameBoard';
import UnboxingModal from './components/UnboxingModal';
import QuestionModal from './components/QuestionModal';
import ResultModal from './components/ResultModal';
import RulesBoard from './components/RulesBoard';
import OlympiaRules from './components/OlympiaRules';
import OlympiaBoard from './components/OlympiaBoard';
import ProgressPopup from './components/ProgressPopup';
import BottomVillage from './components/BottomVillage';
import { BG_THEMES } from './data/themes';
import { MCQ_QUESTIONS, ADVANCED_QUESTIONS, TF_SETS, MYSTERY_BUFFS } from './data/questions';
import { sound } from './utils/sound';

const ThreeScene = lazy(() => import('./components/ThreeScene'));

export default function App() {
  const [view, setView] = useState('welcome');
  const [theme, setTheme] = useState(BG_THEMES[0]);
  const [highMotion, setHighMotion] = useState(true);
  const [muted, setMuted] = useState(false);
  const [uiStyle, setUiStyle] = useState('liquid');
  const [tfSetKey, setTfSetKey] = useState('main');
  const [advancedMode, setAdvancedMode] = useState(false);
  const [results, setResults] = useState({});
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [teamMode, setTeamMode] = useState(false);
  const [teams, setTeams] = useState([
    { id: 't1', name: 'Đội Lúa Vàng', score: 0 },
    { id: 't2', name: 'Đội Biển Xanh', score: 0 },
  ]);
  const [activeTeam, setActiveTeam] = useState(0);
  const [unboxingState, setUnboxingState] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [gameMode, setGameMode] = useState('normal');
  const [showOlympiaRules, setShowOlympiaRules] = useState(false);

  const baseTfList = TF_SETS[tfSetKey];
  const currentTfList = advancedMode ? [...baseTfList, ...TF_SETS.advanced] : baseTfList;
  const activeMcq = advancedMode ? [...MCQ_QUESTIONS, ...ADVANCED_QUESTIONS] : MCQ_QUESTIONS;
  const totalCount = activeMcq.length + currentTfList.length;

  // Tạm dừng WebGL & Canvas khi đang mở modal để giảm 100% tải GPU lúc đọc câu hỏi
  const hasModalOpen = Boolean(unboxingState || activeQuestion || showSummary || showRules || showOlympiaRules);

  const handleStart = useCallback(() => {
    sound.playClick();
    setView('game');
    setGameMode('normal');
    setShowRules(true);
  }, []);

  const handleStartOlympia = useCallback(() => {
    sound.playClick();
    setView('game');
    setGameMode('olympia');
    setShowOlympiaRules(true);
  }, []);

  const handleOpenBag = useCallback((item, isTrueFalse) => {
    sound.playClick();
    if (results[item.id]) {
      setActiveQuestion({ item, isTrueFalse, buff: null });
      return;
    }
    const buff = MYSTERY_BUFFS[Math.floor(Math.random() * MYSTERY_BUFFS.length)];
    setUnboxingState({ item, isTrueFalse, buff });
  }, [results]);

  const handleSubmitResult = useCallback((id, res) => {
    setResults((prev) => ({ ...prev, [id]: res }));
    const comboBonus = res.correct ? combo * 20 : 0;
    const totalEarned = res.earned + comboBonus;
    setScore((prev) => prev + totalEarned);
    if (res.correct) setCombo((c) => c + 1);
    else if (!res.shielded) setCombo(0);
    if (teamMode) {
      setTeams((prev) =>
        prev.map((tm, idx) => (idx === activeTeam ? { ...tm, score: tm.score + totalEarned } : tm))
      );
      setActiveTeam((idx) => (idx === 0 ? 1 : 0));
    }
  }, [combo, teamMode, activeTeam]);

  const handleReset = useCallback(() => {
    sound.playClick();
    setResults({});
    setScore(0);
    setCombo(0);
    setTeams([
      { id: 't1', name: 'Đội Lúa Vàng', score: 0 },
      { id: 't2', name: 'Đội Biển Xanh', score: 0 },
    ]);
    setActiveTeam(0);
    setShowSummary(false);
  }, []);

  const toggleAdvanced = useCallback(() => {
    sound.playClick();
    setAdvancedMode((v) => !v);
    setResults({});
    setScore(0);
    setCombo(0);
  }, []);

  const toggleTeamMode = useCallback(() => {
    sound.playClick();
    setTeamMode((v) => !v);
  }, []);

  const handleChangeTheme = useCallback((t) => {
    sound.playClick();
    setTheme(t);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted(sound.toggleMute());
  }, []);

  const handleToggleUiStyle = useCallback(() => {
    setUiStyle((v) => (v === 'default' ? 'liquid' : 'default'));
  }, []);

  const handleToggleMotion = useCallback(() => {
    setHighMotion((v) => !v);
  }, []);

  const handleGoHome = useCallback(() => {
    setView('welcome');
  }, []);

  const handlePerfDecline = useCallback(() => {
    setHighMotion(false);
  }, []);

  return (
    <div
      className={`relative min-h-screen text-white transition-colors duration-700 ${uiStyle === 'liquid' ? 'ui-liquid' : ''}`}
      style={{ background: theme.skyGradient }}
    >
      {/* Instant-paint SVG countryside horizon + sunbeams + lazy 3D countryside */}
      {(gameMode !== 'olympia' || view === 'welcome') && (
        <>
          <CountrysideBackdrop theme={theme} />
          {highMotion && !hasModalOpen && <div className="sunbeams z-[1]" />}
          <Suspense fallback={null}>
            <ThreeScene
              theme={theme}
              showHeroBox={view === 'welcome'}
              ambientOnly={view !== 'welcome'}
              highMotion={highMotion}
              paused={hasModalOpen}
              onPerfChange={handlePerfDecline}
            />
          </Suspense>
        </>
      )}

      {view === 'welcome' && <BottomVillage active={!hasModalOpen} />}

      {view === 'game' && gameMode === 'normal' && (
        <div className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-slate-950/32 via-slate-900/18 to-slate-950/42" />
      )}

      <div className="relative z-10">
        {view === 'welcome' ? (
          <WelcomeScreen
            theme={theme}
            onChangeTheme={handleChangeTheme}
            muted={muted}
            onToggleMute={handleToggleMute}
            highMotion={highMotion}
            onToggleMotion={handleToggleMotion}
            uiStyle={uiStyle}
            onToggleUiStyle={handleToggleUiStyle}
            onStart={handleStart}
            onStartOlympia={handleStartOlympia}
          />
        ) : gameMode === 'olympia' ? (
          <OlympiaBoard onExit={handleGoHome} />
        ) : (
          <>
            <Navbar
              view={view}
              onGoHome={handleGoHome}
              theme={theme}
              onChangeTheme={handleChangeTheme}
              muted={muted}
              onToggleMute={handleToggleMute}
              highMotion={highMotion}
              onToggleMotion={handleToggleMotion}
              uiStyle={uiStyle}
              onToggleUiStyle={handleToggleUiStyle}
              openedCount={Object.keys(results).length}
              totalCount={totalCount}
              score={score}
            />
            <GameBoard
              mcqList={activeMcq}
              tfList={currentTfList}
              tfSetKey={tfSetKey}
              advancedMode={advancedMode}
              onToggleAdvanced={toggleAdvanced}
              onSwitchTfSet={() => { sound.playClick(); setTfSetKey((k) => (k === 'main' ? 'backup' : 'main')); }}
              results={results}
              combo={combo}
              score={score}
              teamMode={teamMode}
              onToggleTeamMode={toggleTeamMode}
              teams={teams}
              activeTeam={activeTeam}
              onSelectTeam={setActiveTeam}
              onOpenBag={handleOpenBag}
              onShowSummary={() => setShowSummary(true)}
              onReset={handleReset}
            />
            <ProgressPopup
              openedCount={Object.keys(results).length}
              totalCount={totalCount}
              score={score}
              combo={combo}
            />
          </>
        )}

        {showRules && (
          <RulesBoard onClose={() => setShowRules(false)} />
        )}

        {showOlympiaRules && (
          <OlympiaRules onClose={() => setShowOlympiaRules(false)} />
        )}

        {unboxingState && (
          <UnboxingModal
            bag={unboxingState.item}
            isTrueFalse={unboxingState.isTrueFalse}
            buff={unboxingState.buff}
            onComplete={() => { setActiveQuestion(unboxingState); setUnboxingState(null); }}
            onClose={() => setUnboxingState(null)}
          />
        )}

        {activeQuestion && (
          <QuestionModal
            item={activeQuestion.item}
            isTrueFalse={activeQuestion.isTrueFalse}
            buff={activeQuestion.buff}
            existingResult={results[activeQuestion.item.id]}
            teamMode={teamMode}
            onSubmitResult={handleSubmitResult}
            onClose={() => setActiveQuestion(null)}
          />
        )}

        {showSummary && (
          <ResultModal
            score={score}
            results={results}
            totalCount={totalCount}
            teams={teams}
            teamMode={teamMode}
            onReplay={handleReset}
            onClose={() => setShowSummary(false)}
          />
        )}
      </div>
    </div>
  );
}
