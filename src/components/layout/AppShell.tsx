"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { StorageWarning } from "@/components/task/StorageWarning";
import { TaskBoard } from "@/components/task/TaskBoard";
import { TaskCounters } from "@/components/task/TaskCounters";
import { TaskForm } from "@/components/task/TaskForm";
import { UndoToast } from "@/components/task/UndoToast";
import { useTasks } from "@/hooks/useTasks";
import { useTaskView } from "@/hooks/useTaskView";
import { useTheme } from "@/hooks/useTheme";
import { APP_TAGLINE, APP_DESCRIPTION } from "@/constants/task.constants";

export function AppShell(): React.JSX.Element {
  const tasks = useTasks();
  const taskView = useTaskView();
  const theme = useTheme();

  return (
    <div className="playful-grid min-h-screen" id="top">
      <AppHeader
        onThemeChange={theme.cycleTheme}
        onViewChange={taskView.setView}
        theme={theme.theme}
        view={taskView.view}
      />
      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <section className="stage-reveal grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex rotate-[-2deg] border-2 border-foreground bg-accent-yellow px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-black shadow-[3px_3px_0_#111]">
              Your day, less noisy
            </p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.055em]">
              Make space.
              <span className="block text-accent-blue">Get it done.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 text-muted sm:text-xl">
              {APP_TAGLINE}
            </p>
          </div>
          <TaskCounters counters={tasks.counters} />
        </section>

        <section className="stage-reveal mt-14 [animation-delay:120ms]">
          <TaskForm onAddTask={tasks.addTask} />
          <StorageWarning issue={tasks.issue} />
        </section>

        <section className="stage-reveal mt-12 [animation-delay:220ms]">
          <TaskBoard
            filter={tasks.filter}
            isHydrated={tasks.isHydrated}
            onDelete={tasks.deleteTask}
            onFilterChange={tasks.setFilter}
            onToggle={tasks.toggleTask}
            onUpdateTitle={tasks.updateTitle}
            tasks={tasks.filteredTasks}
            view={taskView.view}
          />
        </section>
      </main>
      <UndoToast deletedTask={tasks.deletedTask} onUndo={tasks.undoDelete} />
    </div>
  );
}
