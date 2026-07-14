# برنامهٔ تست

## واحد

Shared: رقم فارسی/عربی/لاتین، واژهٔ محاوره‌ای، کسر، parser واحد خانگی، scaling برچسب، جمع مواد مغذی، grading پروتئین، انتخاب هدف، timezone local date، میانه و EWMA، نرخ هفتگی و guardrail کالیبراسیون، MET خالص و Amino malformed.

Web: ثبت دستی و حذف، label scaling، پروفایل و gate onboarding، backup schema/import duplicate protection، override روز، عملکرد آفلاین API service و کارت‌های summary.

API: CORS، سقف بدنه، JSON خراب، Zod response، timeout/retry، rate limit و خطای بدون stack. قراردادهای Gemini با fixture ساختگی تست می‌شوند و تماس واقعی در CI ندارند.

## integration و E2E

مسیرهای حیاتی Playwright: تکمیل onboarding، افزودن/ویرایش/حذف غذا، ثبت وزن، گزارش هفتگی، export/import، reload آفلاین و بازشدن زیر `/sofreh/`. قابلیت install با manifest و service-worker registration بررسی می‌شود. نبود API نباید add food را مختل کند.

## امنیت و دسترس‌پذیری

bundle برای الگوهای secret scan می‌شود. ورودی HTML به‌عنوان متن دیده می‌شود. touch target حداقل ۴۴px، focus-visible، label فرم، landmark، contrast، reduced-motion و عدم اتکا به رنگ در QA بررسی می‌شوند.

## دروازهٔ انتشار

```text
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

فاز تا موفقیت همهٔ گام‌های مرتبط کامل محسوب نمی‌شود. E2E نصب/اعلان که به مرورگر یا مجوز خاص وابسته است باید در گزارش با محیط اجرا مشخص شود.
