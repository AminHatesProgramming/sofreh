# معماری

## درخت پیشنهادی و اجراشده

```text
/
├─ .github/workflows/deploy-pages.yml
├─ apps/
│  ├─ web/                 React + Vite + PWA + Dexie
│  │  ├─ public/brand|icons
│  │  ├─ src/app|components|db|features|integrations|lib|state
│  │  └─ e2e/
│  └─ api/                 Cloudflare Worker + Hono
├─ packages/shared/        Zod contracts and pure domain functions
├─ docs/
├─ package.json
└─ README.md
```

## مرزها

`packages/shared` به مرورگر، Cloudflare یا پایگاه داده وابسته نیست و تنها قراردادها و محاسبات خالص را در اختیار web و api می‌گذارد. `apps/web` مالک دادهٔ شخصی است. `apps/api` تنها درخواست حداقلی و ناشناس مورد نیاز برای قابلیت اختیاری را دریافت می‌کند و تاریخچهٔ کامل را ذخیره نمی‌کند.

## جریان داده

ثبت دستی ابتدا در UI با React Hook Form اعتبارسنجی می‌شود، سپس Zod آن را در مرز دامنه بررسی می‌کند و Dexie در IndexedDB می‌نویسد. queryهای زندهٔ Dexie جمع روز را به‌روز می‌کنند. Zustand فقط وضعیت موقت UI مانند نوع روزِ overrideشده و باز/بسته بودن بخش‌ها را نگه می‌دارد؛ منبع حقیقت دادهٔ شخصی نیست.

## مسیریابی و PWA

HashRouter برای جلوگیری از 404 در GitHub Pages استفاده می‌شود. `base` برابر `/sofreh/` است. service worker توسط `vite-plugin-pwa` ساخته می‌شود و assetهای app-shell را precache می‌کند. ثبت دستی و خواندن داده کاملاً مستقل از Worker است.

## ارائه‌دهنده‌ها

قراردادهای `FoodParserProvider`، `NutritionDatabaseProvider`، `AdviceLanguageProvider`، `WorkoutIntegrationProvider` و `CalorieCalibrationStrategy` قابلیت تعویض Local/Mock/Gemini و دیتابیس‌های تغذیه را بدون نشت وابستگی در UI فراهم می‌کنند.

## تصمیم‌های امنیتی

- هیچ کلید API با پیشوند Vite تعریف نمی‌شود.
- CORS در Worker با allowlist دقیق و localhost فقط در development اعمال می‌شود.
- سقف بدنه، timeout، rate limit و خطای فارسی امن در middleware مرکزی هستند.
- متن کامل غذا در production log نمی‌شود؛ تصویر برچسب پس از همان درخواست دور ریخته می‌شود.
- import پشتیبان قبل از نوشتن کامل اعتبارسنجی و در تراکنش اجرا می‌شود.
