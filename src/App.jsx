/**
 * App.jsx — Root component + router.
 */
import { useState, useEffect, useRef } from "react";
import css from "./styles";
import SetupView            from "./views/SetupView";
import QuizView             from "./views/QuizView";
import ResultsView          from "./views/ResultsView";
import ReviewView           from "./views/ReviewView";
import FlashcardSetupView   from "./views/FlashcardSetupView";
import FlashcardView        from "./views/FlashcardView";
import FlashcardResultsView from "./views/FlashcardResultsView";
import StudyGuideView       from "./views/StudyGuideView";
import ProjectIdeasView     from "./views/ProjectIdeasView";
import LearnHubView         from "./views/LearnHubView";
import PracticeHubView      from "./views/PracticeHubView";
import BuildHubView         from "./views/BuildHubView";
import TutorialsView        from "./views/TutorialsView";
import LessonView           from "./views/LessonView";
import QuizTopicsView       from "./views/QuizTopicsView";
import PuzzleView           from "./views/PuzzleView";
import TestView             from "./views/TestView";
import ChallengesView       from "./views/ChallengesView";
import RobotBattleView      from "./views/RobotBattleView";
import StatusView           from "./views/StatusView";
import BreakModal           from "./components/BreakModal";
import HomeView             from "./views/HomeView";
import SettingsSheet        from "./components/SettingsSheet";
import { shuffle }          from "./utils/shuffle";
import { updateTopicRecord, saveLastSession, loadSettings } from "./utils/storage";
import { recordWrongAnswers } from "./utils/flashcards";
import { MAX_QUESTIONS, SESSION_BREAK_LIMIT } from "./data/shared/constants";
import quizLibrary          from "./data/quizLibrary";

/** Find a lesson for the same stack + difficulty level */
function findDifficultyLesson(currentLesson, difficulty) {
  if (!currentLesson) return null;
  const stack = currentLesson.stack;
  // Look for an explicit difficulty-tagged topic in same stack
  const match = quizLibrary.find((t) =>
    t.stack === stack &&
    t.topic.toLowerCase().includes(difficulty) &&
    t.id !== currentLesson.id
  );
  // Fall back to same lesson if no match
  return match || currentLesson;
}

export default function App() {
  const [isDark,        setIsDark]        = useState(() => {
    try { const v = localStorage.getItem('cq_theme'); return v ? v === 'dark' : true; } catch { return true; }
  });
  const [showSettings,  setShowSettings]  = useState(false);
  const [view,          setView]          = useState("home");
  const [prevView,      setPrevView]      = useState("landing");
  const [lesson,        setLesson]        = useState(null);
  const [activeQs,      setActiveQs]      = useState([]);
  const [usedQIds,      setUsedQIds]      = useState(new Set());
  const [answers,       setAnswers]       = useState([]);
  const [quizMode,      setQuizMode]      = useState("beginner");
  const [timerSecs,     setTimerSecs]     = useState(0);
  const [sessionXP,     setSessionXP]     = useState(0);
  const [quizLimit,     setQuizLimit]     = useState(MAX_QUESTIONS);
  const [totalAnswered, setTotalAnswered] = useState(0); // across continuations this session
  const [showBreak,     setShowBreak]     = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // runs after break
  // Flashcard
  const [fcCards,   setFcCards]   = useState([]);
  const [fcMode,    setFcMode]    = useState("drill");
  const [fcResult,  setFcResult]  = useState(null);
  const [fcLesson,  setFcLesson]  = useState(null);
  // Tutorial
  const [activeLesson,   setActiveLesson]   = useState(null);
  const [tutorialsFrom, setTutorialsFrom] = useState("learn-hub"); // which hub opened tutorials

  const toggle = () => setIsDark((d) => {
    const next = !d;
    try { localStorage.setItem('cq_theme', next ? 'dark' : 'light'); } catch {}
    return next;
  });
  const go = (v, prev = null) => { if (prev) setPrevView(prev); setView(v); };

  // Chess badge dispatches 'cq:openStats' — listen here so no prop threading needed
  const viewRef = useRef(view);
  useEffect(() => { viewRef.current = view; }, [view]);
  useEffect(() => {
    const handler = () => {
      setPrevView(viewRef.current);
      setView("player-stats");
    };
    window.addEventListener("cq:openStats", handler);
    return () => window.removeEventListener("cq:openStats", handler);
  }, []);

  /** Run after break completes */
  const afterBreak = () => {
    setShowBreak(false);
    setTotalAnswered(0); // reset counter
    if (pendingAction) { pendingAction(); setPendingAction(null); }
  };

  const triggerBreak = (action) => { setPendingAction(() => action); setShowBreak(true); };

  // ── Quiz ──────────────────────────────────────────────────────────
  // handleSelectTopic moved to military nav block above

  const handleStart = (limit, mode, timer) => {
    // Enforce break if already at session limit
    if (totalAnswered >= SESSION_BREAK_LIMIT) {
      triggerBreak(() => handleStart(limit, mode, timer));
      return;
    }
    // Find difficulty-matched lesson
    const diffLesson = findDifficultyLesson(lesson, mode) || lesson;
    const qs = shuffle(diffLesson.questions).slice(0, limit);
    setLesson(diffLesson);
    setActiveQs(qs); setUsedQIds(new Set(qs.map((q) => q.id)));
    setAnswers(Array(limit).fill(undefined));
    setQuizMode(mode); setTimerSecs(timer || 0);
    setSessionXP(0); setQuizLimit(limit);
    go("quiz", "setup");
  };

  const handleStartOver = (newMode) => {
    const modeToUse = typeof newMode === "string" ? newMode : quizMode;
    const diffLesson = findDifficultyLesson(lesson, modeToUse) || lesson;
    const qs = shuffle(diffLesson.questions).slice(0, activeQs.length);
    setLesson(diffLesson);
    setActiveQs(qs); setUsedQIds(new Set(qs.map((q) => q.id)));
    setAnswers(Array(qs.length).fill(undefined));
    setQuizMode(modeToUse); setSessionXP(0);
    go("quiz");
  };

  const handleAbort  = () => go("practice-hub");

  const handleFinish = (ans, xp = 0) => {
    setAnswers(ans); setSessionXP(xp);
    const right = ans.filter((a) => a === "correct").length;
    updateTopicRecord(lesson.id, { score: right, total: activeQs.length, xpEarned: xp, mode: quizMode });
    recordWrongAnswers(activeQs, ans);
    saveLastSession({ topicId: lesson.id, topicLabel: lesson.topic, stack: lesson.stack, mode: quizMode, score: right, total: activeQs.length });
    const newTotal = totalAnswered + activeQs.length;
    setTotalAnswered(newTotal);
    go("results", "quiz");
  };

  const handleContinue = (xp = 0, opts = {}) => {
    const { focus = "all", count = quizLimit, difficulty = quizMode } = opts;
    const newTotalSoFar = totalAnswered + activeQs.length;

    // Break check
    if (newTotalSoFar >= SESSION_BREAK_LIMIT) {
      triggerBreak(() => handleContinue(xp, opts));
      return;
    }

    setSessionXP((prev) => prev + xp);
    setTotalAnswered(newTotalSoFar);
    setQuizMode(difficulty);

    // Find difficulty-matched lesson if difficulty changed
    const targetLesson = findDifficultyLesson(lesson, difficulty) || lesson;
    setLesson(targetLesson);

    const pool = targetLesson.questions;
    let candidates = focus === "growth"
      ? pool.filter((q) => { const wIds = new Set(activeQs.filter((_, i) => answers[i] === "incorrect").map((q) => q.id)); return wIds.has(q.id) || !usedQIds.has(q.id); })
      : pool.filter((q) => !usedQIds.has(q.id));
    if (!candidates.length) { candidates = pool; setUsedQIds(new Set()); }
    const nextQs = shuffle(candidates).slice(0, count);
    setUsedQIds((prev) => new Set([...prev, ...nextQs.map((q) => q.id)]));
    setActiveQs(nextQs); setAnswers(Array(nextQs.length).fill(undefined));
    go("quiz");
  };

  /** Called mid-quiz when user switches difficulty via ModePicker */
  const handleSwitchDifficulty = (newMode) => {
    const diffLesson = findDifficultyLesson(lesson, newMode) || lesson;
    setLesson(diffLesson);
    setQuizMode(newMode);
    const qs = shuffle(diffLesson.questions).slice(0, activeQs.length);
    setActiveQs(qs); setUsedQIds(new Set(qs.map((q) => q.id)));
    setAnswers(Array(qs.length).fill(undefined));
    setSessionXP(0);
    go("quiz");
  };

  const handlePracticeWrong = () => {
    const wrongQs = activeQs.filter((_, i) => answers[i] === "incorrect");
    if (!wrongQs.length) return;
    setActiveQs(shuffle(wrongQs)); setAnswers(Array(wrongQs.length).fill(undefined));
    setSessionXP(0); go("quiz");
  };

  // ── Flashcards (handler already defined in military nav block) ──
  const handleFlashcardStart = ({ cards, mode }) => { setFcCards(cards); setFcMode(mode); setFcResult(null); go("fc-play"); };
  const handleFlashcardFinish = (result) => { setFcResult(result); go("fc-results"); };
  const handleFlashcardRestart = () => { setFcResult(null); go("fc-setup"); };
  const handleFlashcardRetryMissed = () => {
    if (!fcResult) return;
    const mastery = JSON.parse(localStorage.getItem("learninghub_fc_mastery") || "{}");
    const missed  = fcCards.filter((c) => !mastery[c.id]?.mastered);
    if (!missed.length) { go("fc-setup"); return; }
    setFcCards(shuffle(missed)); setFcResult(null); go("fc-play");
  };

  // ── Navigation helpers (military protocol) ───────────────────────
  // Hub → home, sub-page → its parent hub. Logo always = home confirm.
  const handleGoHome      = () => go("home");
  const handleGoLearn     = () => go("learn-hub");
  const handleGoPractice  = () => go("practice-hub");
  const handleGoBuild     = () => go("build-hub");
  const handleGoStatus    = () => go("status");

  // Learn sub-pages → back to learn-hub
  const handleGoTutorials          = () => { setTutorialsFrom("learn-hub");    go("tutorials"); };
  const handleGoTutorialsFromPractice = () => { setTutorialsFrom("practice-hub"); go("tutorials"); };
  const handleOpenLesson    = (l)  => { setActiveLesson(l); go("lesson"); };
  const handleOpenStudyGuide   = () => go("study-guide");
  const handleOpenStrengths    = () => go("status");
  const handleOpenFlashcards = (l = null) => { setFcLesson(l); go("fc-setup"); };

  // Practice sub-pages → back to practice-hub
  const handleGoQuizTopics    = () => go("quiz-topics");
  const handleSelectTopic     = (l) => { setLesson(l); go("setup"); };
  const handleGoPuzzle        = () => go("puzzle");
  const handleGoTest          = () => go("test");
  const handleOpenProjectIdeas = () => go("project-ideas");

  // Build sub-pages → back to build-hub
  const handleGoChallenges    = () => go("challenges");
  const handleGoRobotBattle   = () => go("robot-battle");

  return (
    <>
      <style>{css}</style>
      {showBreak && <BreakModal onDone={afterBreak} />}
      <div className="app-frame">
        {view === "home" && (
          <HomeView
            isDark={isDark} onToggleDark={toggle}
            onGoLearn={handleGoLearn} onGoPractice={handleGoPractice}
            onGoBuild={handleGoBuild} onGoStatus={handleGoStatus}
            onGoFlashcards={() => handleOpenFlashcards(null)}
          />
        )}
        {view === "setup" && lesson && (
          <SetupView
            lesson={lesson} isDark={isDark} onToggleDark={toggle}
            onBack={() => go("quiz-topics")} onGoHome={handleGoHome}
            onStart={handleStart}
            onGoRobotBattle={handleGoRobotBattle}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "quiz" && lesson && (
          <QuizView
            key={activeQs.map((q) => q.id).join(",") + quizMode + timerSecs}
            lesson={lesson} questions={activeQs} mode={quizMode} timerSecs={timerSecs}
            isDark={isDark} onToggleDark={toggle}
            onStartOver={handleStartOver} onAbort={handleAbort}
            onGoHome={handleGoHome}
            onFinish={handleFinish} onContinue={handleContinue}
            onSwitchDifficulty={handleSwitchDifficulty}
            totalAnswered={totalAnswered}
            sessionBreakLimit={SESSION_BREAK_LIMIT}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "results" && lesson && (
          <ResultsView
            lesson={lesson} questions={activeQs} answers={answers}
            mode={quizMode} xpEarned={sessionXP}
            isDark={isDark} onToggleDark={toggle}
            onClose={() => go("practice-hub")} onReview={() => go("review")}
            onGoHome={handleGoHome}
            onStartOver={handleStartOver} onPracticeWrong={handlePracticeWrong}
            onFlashcards={() => handleOpenFlashcards(lesson)}
            onStrengths={handleOpenStrengths}
            onStudyGuide={handleOpenStudyGuide}
            totalAnswered={totalAnswered}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "review" && lesson && (
          <ReviewView
            lesson={lesson} questions={activeQs} answers={answers}
            mode={quizMode} isDark={isDark} onToggleDark={toggle}
            onClose={() => go("results")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "fc-setup" && (
          <FlashcardSetupView
            lesson={fcLesson} isDark={isDark} onToggleDark={toggle}
            onBack={() => go(fcLesson ? "setup" : "learn-hub")}
            onGoHome={handleGoHome} onStart={handleFlashcardStart}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "fc-play" && (
          <FlashcardView
            cards={fcCards} mode={fcMode}
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("fc-setup")} onGoHome={handleGoHome}
            onFinish={handleFlashcardFinish}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "fc-results" && fcResult && (
          <FlashcardResultsView
            result={fcResult} isDark={isDark} onToggleDark={toggle}
            onBack={() => go("learn-hub")} onGoHome={handleGoHome}
            onRestart={handleFlashcardRestart}
            onRetryMissed={handleFlashcardRetryMissed}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "strengths" && (
          <StatusView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onOpenFlashcards={() => handleOpenFlashcards(null)}
          />
        )}
        {view === "study-guide" && (
          <StudyGuideView
            lesson={lesson} isDark={isDark} onToggleDark={toggle}
            onBack={() => go("learn-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "project-ideas" && (
          <ProjectIdeasView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("build-hub")} onGoHome={handleGoHome}
            currentMode={quizMode}
            onModeChange={(m) => setQuizMode(m)}
            totalAnswered={totalAnswered}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "player-stats" && (
          <StatusView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onOpenFlashcards={() => handleOpenFlashcards(null)}
          />
        )}
        {view === "status" && (
          <StatusView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onOpenFlashcards={() => handleOpenFlashcards(null)}
          />
        )}
        {view === "quiz-topics" && (
          <QuizTopicsView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("practice-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onSelectTopic={handleSelectTopic}
          />
        )}
        {view === "learn-hub" && (
          <LearnHubView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onGoTutorials={handleGoTutorials}
            onGoFlashcards={() => handleOpenFlashcards(null)}
            onGoStudyGuide={handleOpenStudyGuide}
          />
        )}
        {view === "practice-hub" && (
          <PracticeHubView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onGoQuiz={handleGoQuizTopics}
            onGoTest={handleGoTest}
            onGoPuzzle={handleGoPuzzle}
          />
        )}
        {view === "build-hub" && (
          <BuildHubView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("home")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onGoProjectIdeas={handleOpenProjectIdeas}
            onGoChallenges={handleGoChallenges}
            onGoRobotBattle={handleGoRobotBattle}
          />
        )}
        {view === "tutorials" && (
          <TutorialsView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go(tutorialsFrom)} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onOpenLesson={handleOpenLesson}
            onGoQuiz={handleGoQuizTopics}
            onGoPuzzle={handleGoPuzzle}
          />
        )}
        {view === "lesson" && activeLesson && (
          <LessonView
            lesson={activeLesson}
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("tutorials")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "puzzle" && (
          <PuzzleView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("practice-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onGoFlashcards={() => handleOpenFlashcards(null)}
            onGoStudyGuide={handleOpenStudyGuide}
            onGoRobotBattle={handleGoRobotBattle}
          />
        )}
        {view === "test" && (
          <TestView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("practice-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
            onGoFlashcards={() => handleOpenFlashcards(null)}
            onGoStudyGuide={handleOpenStudyGuide}
            onGoRobotBattle={handleGoRobotBattle}
          />
        )}
        {view === "challenges" && (
          <ChallengesView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("build-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {view === "robot-battle" && (
          <RobotBattleView
            isDark={isDark} onToggleDark={toggle}
            onBack={() => go("build-hub")} onGoHome={handleGoHome}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
      </div>
      {showSettings && (
        <div className={isDark ? "" : "app light"} style={{position:"fixed",inset:0,zIndex:400,background:"transparent",maxWidth:"none",width:"100%",height:"100%",border:"none",borderRadius:0}}>
          <SettingsSheet
            isDark={isDark} onToggleDark={toggle}
            onClose={() => setShowSettings(false)}
            onClearData={() => setView("home")}
          />
        </div>
      )}
    </>
  );
}
