import { describe, expect, it } from 'vitest';
import { normalizeDigits, normalizePersianText, parsePersianNumber, toPersianDigits } from '../index';

describe('Persian normalization', () => {
  it('normalizes Persian and Arabic digits', () => {
    expect(normalizeDigits('۱۲۳ و ٤٥٦')).toBe('123 و 456');
  });
  it('normalizes Arabic yeh and kaf', () => {
    expect(normalizePersianText('كيك يک')).toBe('کیک 1');
  });
  it.each([['نصف', '0.5'], ['نیم', '0.5'], ['ربع', '0.25'], ['یک‌سوم', '0.333'], ['دوتا', '2'], ['سه‌تا', '3'], ['یدونه', '1']])('normalizes colloquial %s', (input, expected) => {
    expect(normalizePersianText(input)).toBe(expected);
  });
  it.each([['۱/۲', 0.5], ['1/4', 0.25], ['۰.۵', 0.5], ['نصف', 0.5]])('parses %s', (input, expected) => {
    expect(parsePersianNumber(input)).toBeCloseTo(expected);
  });
  it('does not alter a number word embedded in a food name', () => {
    expect(normalizePersianText('نیمرو')).toBe('نیمرو');
  });
  it('formats latin digits as Persian', () => expect(toPersianDigits('170 g')).toBe('۱۷۰ g'));
});
