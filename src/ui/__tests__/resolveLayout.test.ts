import { describe, expect, it } from 'vitest';
import { resolveTableLayout } from '../resolveLayout';

describe('resolveTableLayout', () => {
  it('auto: face-to-face on a tall screen, standard on a wide one', () => {
    expect(resolveTableLayout('auto', true)).toBe('facing');
    expect(resolveTableLayout('auto', false)).toBe('side');
  });

  it('an explicit choice wins over the screen shape', () => {
    expect(resolveTableLayout('facing', false)).toBe('facing');
    expect(resolveTableLayout('side', true)).toBe('side');
  });
});
