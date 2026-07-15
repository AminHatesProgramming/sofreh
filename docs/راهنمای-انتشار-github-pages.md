# راهنمای انتشار GitHub Pages

فقط نسخهٔ شخصی در Pages منتشر می‌شود. نسخهٔ عمومی Android هرگز در artifact Pages قرار نمی‌گیرد.

گردش‌کار `.github/workflows/deploy-personal-pwa.yml` با push به `main` یا اجرای دستی آغاز می‌شود و این مراحل را انجام می‌دهد:

1. `npm ci`
2. typecheck، lint و test
3. `npm run build:pwa:personal`
4. `npm run verify:personal-pwa`
5. upload از `apps/pwa-personal/dist`
6. deploy به محیط `github-pages`

Vite و manifest باید `base`، `start_url` و `scope` برابر `/sofreh/`، زبان `fa` و جهت `rtl` داشته باشند. verifier وجود همهٔ iconها را نیز کنترل می‌کند.

نشانی تولیدی مورد انتظار `https://aminhatesprogramming.github.io/sofreh/` است. تنظیمات Repository > Pages باید منبع را GitHub Actions قرار دهد.
