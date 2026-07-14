# طرح پایگاه دادهٔ محلی

Dexie با نام `sofreh` و migration نسخه‌دار استفاده می‌شود. تمام رکوردهای اصلی `id` پایدار و `createdAt`/`updatedAt` ISO دارند. «امروز» با کلید `YYYY-MM-DD` در timezone پروفایل تعیین می‌شود، نه با تاریخ UTC خام.

| جدول | کلیدها و کاربرد |
|---|---|
| profiles | پروفایل، onboarding و safety flags |
| settings | ترجیح رقم، حالت نمایش و override نوع روز |
| dailyTargets | نسخهٔ هدف تأییدشده با `activeFrom` و علت |
| dailyLogs | وضعیت روز، آب و تکمیل ثبت |
| foodEntries | `localDate`, mealType, nutrients, confidence, source |
| customFoods | غذای ساخته‌شده توسط کاربر |
| foodAliases | نام‌های محاوره‌ای تأییدشده |
| portionProfiles | واحد شخصی، modifier، گرم، sampleCount و confidence |
| favoriteFoods / favoriteMeals | انتخاب‌های سریع کاربر |
| recipes / recipeIngredients | رسپی و اجزای نسخه‌دار |
| pantryItems | مواد موجود در خانه |
| weightLogs / waistLogs | اندازه‌گیری خام با شرایط |
| weeklyCheckIns | پاسخ‌های مرور هفتگی |
| calibrationSnapshots | شواهد، پیشنهاد و تصمیم کاربر |
| workoutImports | خلاصهٔ read-only و fingerprint برای dedupe |
| performanceSnapshots | شاخص قابل‌مقایسه به تفکیک exercise ID |
| adviceCards / adviceFeedback | کارت، نمایش، رد و بازخورد |
| assistantDrafts | action ساختاریافتهٔ تأییدنشده |
| nutritionLabelDrafts | مقادیر قابل‌ویرایش برچسب |
| apiCache | پاسخ عمومی/ناشناس اعتبارسنجی‌شده |
| syncQueue | کارهای اختیاری قابل‌تکرار؛ هرگز مسیر ثبت دستی را مسدود نمی‌کند |
| notifications | تنظیمات و وضعیت یادآوری محلی |

نسخهٔ ۱ همهٔ storeها را ایجاد می‌کند. migration بعدی فقط افزایشی است؛ حذف یا تغییر معنای فیلد نیازمند تبدیل صریح و fixture تست است. کلیدهای یکتای منطقی در لایهٔ import برای جلوگیری از duplicate بررسی می‌شوند.

## پشتیبان

فرمت JSON شامل `format`, `version`, `exportedAt`, `appVersion` و تمام جدول‌های شناخته‌شده است. فایل ناشناخته، نسخهٔ پشتیبانی‌نشده یا ساختار بیش از سقف تعیین‌شده رد می‌شود. import به‌صورت replace صریح اجرا می‌شود و پیش از آن کاربر تأیید می‌کند.
