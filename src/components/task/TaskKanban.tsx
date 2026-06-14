import { TaskCard } from "@/components/task/TaskCard";
import { TASK_STATUS } from "@/constants/task.constants";
import type { Task } from "@/types/task";

interface TaskKanbanProps {
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => string | null;
  tasks: Task[];
}

export function TaskKanban({
  onDelete,
  onToggle,
  onUpdateTitle,
  tasks,
}: TaskKanbanProps): React.JSX.Element {
  const columns = [
    {
      label: "To Do",
      status: TASK_STATUS.Active,
      accent: "bg-accent-blue text-white",
    },
    {
      label: "Done",
      status: TASK_STATUS.Completed,
      accent: "bg-accent-violet text-white",
    },
  ] as const;

  return (
    <div className="grid gap-7 lg:grid-cols-2">
      {columns.map((column) => {
        const columnTasks = tasks.filter(
          (task) => task.status === column.status,
        );
        return (
          <section
            className="border-2 border-foreground bg-surface-muted p-4 sm:p-5"
            key={column.status}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3
                className={`font-display border-2 border-foreground px-3 py-2 text-xl font-semibold ${column.accent}`}
              >
                {column.label}
              </h3>
              <span
                className="font-black"
                aria-label={`${columnTasks.length} tasks`}
              >
                {String(columnTasks.length).padStart(2, "0")}
              </span>
            </div>
            <div className="grid gap-5">
              {columnTasks.length === 0 ? (
                <p className="border-2 border-dashed border-foreground bg-surface p-6 text-center font-bold text-muted">
                  No tasks here.
                </p>
              ) : (
                columnTasks.map((task, index) => (
                  <TaskCard
                    key={task.id}
                    index={index + 1}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onUpdateTitle={onUpdateTitle}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
