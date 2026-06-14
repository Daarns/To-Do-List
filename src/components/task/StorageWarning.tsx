import type { TaskStorageIssue } from "@/types/task";

interface StorageWarningProps {
  issue: TaskStorageIssue | null;
}

const ISSUE_MESSAGE: Record<TaskStorageIssue, string> = {
  "invalid-data": "Saved task data was invalid, so a fresh board was opened.",
  "read-failed":
    "Browser storage could not be read. Tasks may only last for this session.",
  "save-failed":
    "Changes are visible, but browser storage could not save them.",
};

export function StorageWarning({
  issue,
}: StorageWarningProps): React.JSX.Element | null {
  if (issue === null) return null;

  return (
    <p
      className="mt-4 border-2 border-foreground bg-accent-yellow px-4 py-3 text-sm font-black text-black"
      role="status"
    >
      {ISSUE_MESSAGE[issue]}
    </p>
  );
}
