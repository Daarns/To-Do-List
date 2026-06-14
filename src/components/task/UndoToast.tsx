import type { DeletedTaskSnapshot } from "@/types/task";

interface UndoToastProps {
  deletedTask: DeletedTaskSnapshot | null;
  onUndo: () => void;
}

export function UndoToast({
  deletedTask,
  onUndo,
}: UndoToastProps): React.JSX.Element | null {
  if (deletedTask === null) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 border-2 border-foreground bg-foreground px-4 py-3 text-background shadow-[5px_5px_0_var(--violet)]"
      role="status"
      aria-live="polite"
    >
      <span className="truncate font-bold">
        Deleted “{deletedTask.task.title}”
      </span>
      <button
        className="min-h-11 border-2 border-background px-4 font-black uppercase tracking-wider"
        type="button"
        onClick={onUndo}
      >
        Undo
      </button>
    </div>
  );
}
