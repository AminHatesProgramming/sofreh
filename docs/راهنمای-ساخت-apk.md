# راهنمای ساخت APK

## پیش‌نیاز

Node.js 22، Java 21 یا نسخهٔ سازگار، Android SDK Platform 36 و Build Tools 36 لازم است. `ANDROID_HOME` یا `local.properties` باید مسیر SDK را مشخص کند.

## ساخت debug

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build:android:web
npm run verify:public-bundle
npm run android:sync
npm run android:debug
```

فایل خام Gradle در `apps/mobile-public/android/app/build/outputs/apk/debug/app-debug.apk` ساخته می‌شود. گردش‌کار GitHub آن را با نام `sofreh-public-debug.apk` منتشر می‌کند.

ساخت debug به هیچ secret نیاز ندارد. اگر بدون راز شکست بخورد، workflow ناقص است.

## نصب آزمایشی

روی دستگاهی با Android 7 یا جدیدتر، USB debugging را فعال و سپس از `adb install -r` استفاده کنید. پیش از انتشار، ورود اولیه، RTL، حالت هواپیما، ثبت غذا، برنامهٔ تمرین، backup و حذف داده آزمایش شوند.
