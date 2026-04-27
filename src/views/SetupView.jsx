/**
 * SetupView.jsx — Pre-quiz settings (Quiz only)
 * Uses shared SessionSetupScreen component.
 */
import TopBar              from "../components/TopBar";
import SessionSetupScreen  from "../components/SessionSetupScreen";
import { STACK_META }      from "../components/StackIcons";

export default function SetupView({
  lesson, isDark, onToggleDark, onBack, onGoHome,
  onStart, onOpenSettings, onGoRobotBattle,
  totalAnswered = 0, sessionBreakLimit = 30,
}) {
  const stackColor = STACK_META[lesson?.stack]?.color || "#4a7cf7";

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title={lesson.topic} onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText={`About to quiz on ${lesson.topic}! #CodeBreeder`}
      />
      <SessionSetupScreen
        type="quiz"
        topic={lesson}
        isDark={isDark}
        stackColor={stackColor}
        onStart={({ limit, mode, timer }) => onStart(limit, mode, timer)}
        onBack={onBack}
        onGoRobotBattle={onGoRobotBattle}
      />
    </div>
  );
}
