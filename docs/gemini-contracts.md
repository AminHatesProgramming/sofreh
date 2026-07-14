# قراردادهای Gemini و API

Gemini در فاز ۱ dependency نیست. Worker بعدی از `@google/genai`، مدل پیکربندی‌شده با `GEMINI_MODEL` و JSON Schema سخت‌گیرانه استفاده می‌کند. هر خروجی مدل دوباره با Zod بررسی می‌شود؛ parse ناموفق یک خطای فارسی امن و retryable می‌دهد.

## قرارداد parse-food

درخواست شامل `text`, `locale=fa-IR` و حداکثر ۵۰ portion شناخته‌شده است. پاسخ `items` با این فیلدهاست: originalText، normalizedNameFa/En، quantity، unit، modifier، preparation، بازهٔ گرم تخمینی، parserConfidence، needsConfirmation، assumptionsFa، warningsFa، candidateFoodIds و parserSource.

مدل فقط متن را ساختاربندی می‌کند. resolver جداگانه ارزش غذایی را با اولویت user → personal portion → recipe → Iranian → cache → USDA → OFF → AI estimate پیدا می‌کند. AI estimate همیشه منبع و اطمینان پایین را نشان می‌دهد.

## قرارداد برچسب

ورودی متنی حداکثر ۴۰۰۰ نویسه است. ورودی تصویر فقط JPEG/PNG/WebP و حداکثر بدنهٔ تعیین‌شده است. پاسخ شامل basis، basisAmount، nutrients و uncertainFields است. تصویر در حافظهٔ همان request می‌ماند و ذخیره نمی‌شود. UI هیچ فیلدی را پیش از ویرایش و تأیید ذخیره نمی‌کند.

## قرارداد advice

تنها زمینهٔ ساختاریافته و حداقلی روز ارسال می‌شود، نه تاریخچهٔ کامل. پاسخ حداکثر سه `AdviceCard` با title/body/why، priority، timing، nutrients، generatedBy و confidence است. تصمیم هدف کالری بیرون از Gemini و در strategy قطعی باقی می‌ماند.

## خطا و resilience

- سقف بدنه پیش از parse؛ timeout کنترل‌شده؛ یک retry فقط برای خطای گذرا
- rate limit بر اساس دادهٔ ناشناس و کوتاه‌عمر
- cache فقط برای درخواست نرمال‌شده‌ای که زمینهٔ خصوصی ندارد
- بدون stack trace، prompt یا متن کامل غذا در log تولید
- خطای مدل هرگز ثبت دستی را غیرفعال نمی‌کند
