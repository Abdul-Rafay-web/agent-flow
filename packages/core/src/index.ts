import { err, ok, type Result } from '@agentflow/shared';

export function computeMaxSpeedup(
    totalWorkMs: number,
    criticalPathSpanMs: number,
): Result<number, string> {
    if (!Number.isFinite(totalWorkMs) || !Number.isFinite(criticalPathSpanMs)) {
        return err('Work and span durations must be finite numbers');
    }
    if (totalWorkMs < 0 || criticalPathSpanMs < 0) {
        return err('Work and span durations must be non-negative');
    }
    if (criticalPathSpanMs === 0 && totalWorkMs) {
        return ok(1);
    }
    if (criticalPathSpanMs === 0) {
        return err('Critical Path span be greater than zero when total work is positive');
    }
    if (criticalPathSpanMs > totalWorkMs) {
        err('Critical Path span cannot be exceed total sequential work (T_inf<=T_1).');
    }
    return ok(totalWorkMs / criticalPathSpanMs);
}
