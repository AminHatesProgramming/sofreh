import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const collect = (directory, extensions) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(directory, entry.name);
  return entry.isDirectory() ? collect(full, extensions) : extensions.some((extension) => entry.name.endsWith(extension)) ? [full] : [];
});
const bundleFiles = collect(path.resolve('apps/mobile-public/dist'), ['.js', '.html', '.css']);
const sourceFiles = collect(path.resolve('apps/mobile-public/src'), ['.ts', '.tsx']);
const bundle = bundleFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
const source = sourceFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
const forbiddenBundle = ['aminGymTrackerV1', 'aminoStorage', 'AminoWorkout', 'امین', 'چهار روز تمرین اصلی', 'ANDROID_KEYSTORE_BASE64', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_PASSWORD', 'GEMINI_API_KEY'];
const forbiddenSource = ['aminGymTrackerV1', '@sofreh/workout/amino', 'چهار روز اصلی'];
for (const value of forbiddenBundle) if (bundle.includes(value)) throw new Error(`عبارت ممنوع در باندل عمومی پیدا شد: ${value}`);
for (const value of forbiddenSource) if (source.includes(value)) throw new Error(`وابستگی شخصی در کد عمومی پیدا شد: ${value}`);
if (/\b(?:fetch|XMLHttpRequest)\s*\(/u.test(source)) throw new Error('نسخهٔ عمومی نباید برای قابلیت‌های پایه فراخوانی شبکه داشته باشد.');
console.log('باندل عمومی فاقد دادهٔ شخصی، Amino و نام رازهاست.');
