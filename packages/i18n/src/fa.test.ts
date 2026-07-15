import { describe, expect, it } from 'vitest';
import { fa, faPublic } from './fa';

const allText = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (value && typeof value === 'object') return Object.values(value).flatMap(allText);
  return [];
};

describe('واژه‌نامهٔ فارسی', () => {
  it('عنوان و منوهای اصلی فارسی هستند', () => {
    const values = [fa.brand.name, ...Object.values(fa.navigation)];
    expect(values.every((value) => /[\u0600-\u06ff]/u.test(value))).toBe(true);
    expect(values.join(' ')).not.toMatch(/\b(?:dashboard|food|reports|profile|settings)\b/iu);
  });

  it('متن‌های نمایشی نسخهٔ شخصی نویسهٔ انگلیسی ندارند', () => {
    expect(Object.values(fa.personalGenerated).filter((value) => /[A-Za-z]/u.test(value))).toEqual([]);
  });

  it('هیچ متن مرکزی نویسهٔ انگلیسی ناخواسته ندارد', () => {
    expect(allText(fa).filter((value) => /[A-Za-z]/u.test(value))).toEqual([]);
  });

  it('واژه‌نامهٔ عمومی اطلاعات نسخهٔ شخصی را ندارد', () => {
    const publicText = JSON.stringify(faPublic);
    expect(publicText).not.toContain('امین');
    expect(publicText).not.toContain('چهار روز تمرین اصلی');
  });
});
