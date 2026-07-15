import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve('apps/pwa-personal/dist');
const fail = (message) => { throw new Error(message); };
if (!existsSync(path.join(root, 'index.html'))) fail('فایل اصلی PWA ساخته نشده است.');
const html = readFileSync(path.join(root, 'index.html'), 'utf8');
if (!html.includes('/sofreh/')) fail('مسیر پایهٔ /sofreh/ در خروجی پیدا نشد.');
const manifestPath = path.join(root, 'manifest.webmanifest');
if (!existsSync(manifestPath)) fail('مانیفست PWA ساخته نشده است.');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
if (manifest.lang !== 'fa' || manifest.dir !== 'rtl' || manifest.start_url !== '/sofreh/' || manifest.scope !== '/sofreh/') fail('زبان، جهت یا مسیر مانیفست درست نیست.');
for (const icon of manifest.icons ?? []) if (!existsSync(path.join(root, icon.src))) fail(`آیکون ${icon.src} وجود ندارد.`);
console.log('پایه، مانیفست و آیکون‌های نسخهٔ شخصی معتبرند.');
