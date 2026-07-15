import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publicDatabaseName, publicStoragePrefix } from '@sofreh/data';
import { faPublic as fa } from '@sofreh/i18n';
import { describe, expect, it } from 'vitest';
import { publicProfileSchema } from '../features/onboarding/schema';

const sourceRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const indexHtml = readFileSync(join(sourceRoot, '..', 'index.html'), 'utf8');
const files = (directory: string): string[] => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? files(path) : entry.name.endsWith('.tsx') ? [path] : [];
});

describe('قراردادهای نسخهٔ عمومی', () => {
  it('پایگاه و پیشوند مستقل عمومی را دارد', () => {
    expect(publicDatabaseName).toBe('sofreh-public-db');
    expect(publicStoragePrefix).toBe('sofreh-public:');
  });

  it('پروفایل ناقص و بدون تأیید حریم خصوصی را رد می‌کند', () => {
    expect(publicProfileSchema.safeParse({}).success).toBe(false);
    expect(publicProfileSchema.shape.privacyAcceptedAt.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.workoutDurationMinutes.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.activityLevel.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.trainingDaysPerWeek.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.trainingWeekdays.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.workoutType.safeParse(undefined).success).toBe(false);
    expect(publicProfileSchema.shape.canCook.safeParse(undefined).success).toBe(false);
  });

  it('منوهای اصلی متن انگلیسی ندارند', () => {
    expect(Object.values(fa.navigation).join(' ')).not.toMatch(/[A-Za-z]/u);
  });

  it('سند اصلی فارسی و راست‌به‌چپ است', () => {
    expect(indexHtml).toMatch(/<html\s+lang="fa"\s+dir="rtl">/u);
  });

  it('متن نمایشی در فایل‌های رابط پراکنده نشده است', () => {
    const literalJsxText = /<[A-Za-z][^>]*>\s*[^<>{\n]*[\u0600-\u06ffA-Za-z][^<>{\n]*</u;
    const offenders = files(sourceRoot).filter((path) => literalJsxText.test(readFileSync(path, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
