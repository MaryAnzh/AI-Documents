import { APP_NAME } from '@ai-documents/shared';
import { describe, expect, it } from 'vitest';

describe('shared package', () => {
  it('resolves from apps/api', () => {
    expect(APP_NAME).toBe('AI Text Assistant');
  });
});
