import { isTerminalTaskStatus } from '@agentflow/shared';
import { describe, expect, it } from 'vitest';
import { computeMaxSpeedup } from '../index.js';

describe('Phase P0 monorepo verification', () => {
  it('computes the dossier Chapter 1.3 Work-over-Span speedup (360s / 185s)', () => {
    const result = computeMaxSpeedup(360_000, 185_000);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toBeCloseTo(1.9459, 4);
    }
  });

  it('rejects physically impossible DAG bounds where span exceeds total work', () => {
    const result = computeMaxSpeedup(100, 200);
    expect(result).toEqual({
      ok: false,
      error: 'Critical path span cannot exceed total sequential work (T_inf <= T_1).',
    });
  });

  it('narrows terminal vs non-terminal task states accurately', () => {
    expect(isTerminalTaskStatus('SUCCEEDED')).toBe(true);
    expect(isTerminalTaskStatus('CANCELLED')).toBe(true);
    expect(isTerminalTaskStatus('RUNNING')).toBe(false);
    expect(isTerminalTaskStatus('AWAITING_APPROVAL')).toBe(false);
  });
});
