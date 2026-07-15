# راهنمای ساخت AAB

AAB قالب توصیه‌شده برای Google Play است و باید با کلید release امضا شود.

```bash
npm ci
npm run build:android:web
npm run android:sync
npm run android:bundle
```

فرمان محلی فقط وقتی امضای انتشار دارد که چهار متغیر `ANDROID_KEYSTORE_PATH`، `ANDROID_KEYSTORE_PASSWORD`، `ANDROID_KEY_ALIAS` و `ANDROID_KEY_PASSWORD` در محیط باشند. مقدارها نباید در تاریخچهٔ پوسته، فایل مخزن یا `gradle.properties` ثبت شوند.

در GitHub Actions فایل نهایی `sofreh-public-release.aab` نام می‌گیرد. پیش از ارسال به Play Console، package، versionCode، versionName، targetSdk، امضا و محتوای bundle با ابزارهای Android بررسی شوند.

برای هر انتشار، `versionCode` باید افزایش یابد. tagهای `v*` workflow Android را اجرا می‌کنند.
