import { err, ok, type Result } from '@agentflow/shared';

export function computeMaxSpeedup(
  totalWorkMs: number,
  criticalPathSpanMs: number,
): Result<number, string> {
  if (!Number.isFinite(totalWorkMs) || !Number.isFinite(criticalPathSpanMs)) {
    return err('Work and span durations must be finite numbers.');
  }
  if (totalWorkMs < 0 || criticalPathSpanMs < 0) {
    return err('Work and span durations cannot be negative.');
  }
  if (totalWorkMs === 0 && criticalPathSpanMs === 0) {
    return ok(1);
  }
  if (criticalPathSpanMs === 0) {
    return err('Critical path span must be greater than zero when total work is positive.');
  }
  if (criticalPathSpanMs > totalWorkMs) {
    return err('Critical path span cannot exceed total sequential work (T_inf <= T_1).');
  }
  return ok(totalWorkMs / criticalPathSpanMs);
}
