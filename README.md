# سُفره

سُفره یک مونوریپوی فارسی، راست‌به‌چپ و آفلاین‌محور با دو محصول مستقل است:

- نسخهٔ شخصی PWA برای امین در مسیر `/sofreh/` و نشانی تولیدی `https://aminhatesprogramming.github.io/sofreh/`
- نسخهٔ عمومی Android با نام نمایشی «سُفره» و شناسهٔ بستهٔ `com.aminpourmand.sofreh`

داده‌های اصلی روی دستگاه کاربر در IndexedDB می‌مانند. نسخهٔ شخصی می‌تواند کلید `aminGymTrackerV1` را فقط بخواند؛ نسخهٔ عمومی هیچ وابستگی به امینو یا اطلاعات امین ندارد.

## ساختار

```text
apps/pwa-personal/   نسخهٔ شخصی PWA
apps/mobile-public/  نسخهٔ عمومی وب و Capacitor Android
apps/api/            پوستهٔ امن API اختیاری
packages/core/       مدل‌های پایه و پروفایل
packages/data/       IndexedDB، پشتیبان و مهاجرت
packages/ui/         اجزای رابط مشترک
packages/i18n/       تنها مرجع متن‌های فارسی
packages/nutrition/  محاسبات تغذیه و شخصی‌سازی
packages/coaching/   روند، کالیبراسیون و پیشنهادها
packages/food-parser/ تجزیهٔ غذای فارسی و قراردادهای API
packages/workout/    برنامهٔ تمرین و ورودی فرعی امینو
docs/                مستندات فارسی
```

## شروع توسعه

پیش‌نیاز وب: Node.js 22 یا جدیدتر.

```bash
npm ci
npm run dev:personal
npm run dev:public
```

## فرمان‌های اصلی

```bash
npm run build:pwa:personal
npm run build:android:web
npm run android:sync
npm run android:open
npm run android:debug
npm run android:release
npm run android:bundle
npm run typecheck
npm run lint
npm test
```

ساخت release بدون رازهای امضا فایل قابل‌انتشار تولید نمی‌کند. رازها فقط در GitHub Actions تنظیم می‌شوند و هرگز نباید در مخزن، باندل وب یا APK قرار گیرند.

## جداسازی داده

- نسخهٔ شخصی: پایگاه `sofreh-personal-db` و پیشوند `sofreh-personal:`
- نسخهٔ عمومی: پایگاه `sofreh-public-db` و پیشوند `sofreh-public:`
- پایگاه قدیمی `sofreh` فقط یک‌بار و بدون حذف منبع به نسخهٔ شخصی منتقل می‌شود.
- پشتیبان عمومی دارای برچسب variant است و پشتیبان شخصی را نمی‌پذیرد.

## مستندات

برای معماری، حریم خصوصی، ساخت Android، انتشار PWA و راهنمای کاربر به پوشهٔ [docs](docs/معماری.md) مراجعه کنید.
