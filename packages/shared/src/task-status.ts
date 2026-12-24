export const NON_TERMINAL_TASK_STATUSES = [
  'PENDING',
  'READY',
  'AWAITING_APPROVAL',
  'QUEUED',
  'RUNNING',
  'RETRY_WAIT',
] as const;

export const TERMINAL_TASK_STATUSES = ['SUCCEEDED', 'FAILED', 'SKIPPED', 'CANCELLED'] as const;

export const TASK_STATUSES = [...NON_TERMINAL_TASK_STATUSES, ...TERMINAL_TASK_STATUSES] as const;

export type NonTerminalTaskStatus = (typeof NON_TERMINAL_TASK_STATUSES)[number];
export type TerminalTaskStatus = (typeof TERMINAL_TASK_STATUSES)[number];
export type TaskStatus = (typeof TASK_STATUSES)[number];

const TERMINAL_SET: ReadonlySet<string> = new Set<string>(TERMINAL_TASK_STATUSES);

export function isTerminalTaskStatus(status: TaskStatus): status is TerminalTaskStatus {
  return TERMINAL_SET.has(status);
}
