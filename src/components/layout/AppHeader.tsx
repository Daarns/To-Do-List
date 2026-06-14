import { TASK_VIEW, THEME_PREFERENCE } from "@/constants/task.constants";
import { APP_NAME, APP_ICON } from "@/constants/task.constants";
import type { TaskView, ThemePreference } from "@/types/task";

interface AppHeaderProps {
  onThemeChange: () => void;
  onViewChange: (view: TaskView) => void;
  theme: ThemePreference;
  view: TaskView;
}

const THEME_LABEL = {
  [THEME_PREFERENCE.System]: "System",
  [THEME_PREFERENCE.Light]: "Light",
  [THEME_PREFERENCE.Dark]: "Dark",
} as const;

export function AppHeader({
  onThemeChange,
  onViewChange,
  theme,
  view,
}: AppHeaderProps): React.JSX.Element {
  return (
    <header className="border-b-2 border-foreground bg-surface/90 backdrop-blur">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          className="font-display inline-flex items-center gap-3 text-xl font-semibold tracking-tight"
          href="#top"
          aria-label={`${APP_NAME} home`}
        >
          <span className="grid size-10 rotate-[-5deg] place-items-center border-2 border-foreground bg-accent-blue text-lg font-black text-white shadow-[3px_3px_0_var(--ink)]">
            {APP_ICON}
          </span>
          {APP_NAME}
        </a>

        <div className="flex items-center gap-2">
          <button
            className="min-h-11 border-2 border-foreground bg-surface px-4 text-sm font-black shadow-[3px_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
            type="button"
            onClick={onThemeChange}
            aria-label={`Theme: ${THEME_LABEL[theme]}. Change theme`}
          >
            {THEME_LABEL[theme]}
          </button>
          <div
            className="flex border-2 border-foreground"
            aria-label="Task view"
          >
            {([TASK_VIEW.Cards, TASK_VIEW.Kanban] as const).map((option) => (
              <button
                className={`min-h-11 px-3 text-sm font-black capitalize sm:px-4 ${view === option ? "bg-foreground text-background" : "bg-surface"}`}
                type="button"
                aria-pressed={view === option}
                key={option}
                onClick={() => onViewChange(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
