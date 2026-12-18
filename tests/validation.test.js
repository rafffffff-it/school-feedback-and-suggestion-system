import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { CATEGORIES, validateFeedback } = require('../lib/validation');

describe('validateFeedback', () => {
  it('accepts valid feedback and trims input values', () => {
    const result = validateFeedback({
      category: ' Suggestion ',
      subject: '  Better lighting in hallway  ',
      message: '  Please add brighter LED fixtures near room 204.  ',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.value).toEqual({
      category: 'Suggestion',
      subject: 'Better lighting in hallway',
      message: 'Please add brighter LED fixtures near room 204.',
    });
  });

  it('rejects invalid categories', () => {
    const result = validateFeedback({
      category: 'Unknown',
      subject: 'Valid subject line',
      message: 'Valid feedback message body.',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Choose a valid category.');
  });

  it('enforces subject length boundaries (5–120 chars)', () => {
    const tooShort = validateFeedback({
      category: CATEGORIES[0],
      subject: 'abc',
      message: 'Valid feedback message body.',
    });
    expect(tooShort.valid).toBe(false);
    expect(tooShort.errors).toContain('Subject must be 5–120 characters.');

    const exactMin = validateFeedback({
      category: CATEGORIES[0],
      subject: '12345',
      message: 'Valid feedback message body.',
    });
    expect(exactMin.valid).toBe(true);

    const tooLong = validateFeedback({
      category: CATEGORIES[0],
      subject: 'a'.repeat(121),
      message: 'Valid feedback message body.',
    });
    expect(tooLong.valid).toBe(false);
    expect(tooLong.errors).toContain('Subject must be 5–120 characters.');
  });

  it('enforces message length boundaries (5–255 chars)', () => {
    const tooShort = validateFeedback({
      category: CATEGORIES[0],
      subject: 'Valid subject',
      message: 'no',
    });
    expect(tooShort.valid).toBe(false);
    expect(tooShort.errors).toContain('Message must be 5–255 characters.');

    const tooLong = validateFeedback({
      category: CATEGORIES[0],
      subject: 'Valid subject',
      message: 'x'.repeat(256),
    });
    expect(tooLong.valid).toBe(false);
    expect(tooLong.errors).toContain('Message must be 5–255 characters.');
  });
});