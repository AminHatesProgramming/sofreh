# استقرار

## GitHub Pages

1. repository را با شاخهٔ `main` به `AminHatesProgramming/sofreh` متصل کنید.
2. در Settings → Pages منبع را GitHub Actions انتخاب کنید.
3. push به main، گردش‌کار را اجرا می‌کند: checkout، Node 22، `npm ci`، typecheck، lint، unit tests، build، upload و deploy.
4. خروجی مورد انتظار `apps/web/dist` است. assetها از `/sofreh/` و service worker با scope همان مسیر بار می‌شوند.
5. پس از deploy، production URL، manifest، iconها، standalone و offline reload را روی یک دستگاه واقعی بررسی کنید.

HashRouter باعث می‌شود refresh یک route داخلی درخواست path جدا از server نکند. `start_url` و `scope` هر دو `/sofreh/` هستند.

## Cloudflare Worker

```bash
npx wrangler secret put GEMINI_API_KEY --cwd apps/api
npx wrangler secret put USDA_API_KEY --cwd apps/api
npm run build --workspace @sofreh/api
npx wrangler deploy --cwd apps/api
```

`ALLOWED_ORIGIN` در production باید دقیقاً `https://aminhatesprogramming.github.io` باشد. URL Worker سپس به‌عنوان repository variable زمان build با نام `VITE_SOFREH_API_BASE_URL` تنظیم می‌شود؛ نبود آن باید فقط قابلیت‌های آنلاین را غیرفعال کند.

## چک پس از انتشار

- status 200 برای app، manifest، icon 192/512 و assetهای hashشده
- scope service worker برابر `/sofreh/`
- launch نصب‌شده در standalone
- ثبت/ویرایش/حذف غذا در airplane mode
- نبود `GEMINI_API_KEY` یا `USDA_API_KEY` در فایل‌های dist
- CORS origin دیگر رد می‌شود

تا وقتی URL واقعاً باز و این موارد مشاهده نشده‌اند، انتشار موفق اعلام نمی‌شود.
