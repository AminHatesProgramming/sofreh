# اتصال Amino

Amino در همان origin و زیر `/amin-gym-tracker/` قرار دارد و داده را با کلید `aminGymTrackerV1` در localStorage نگه می‌دارد. سُفره این کلید را فقط می‌خواند؛ هیچ `setItem` یا حذف روی namespace آن ندارد.

## اجزا

- `schema.ts`: Zod tolerant برای نسخه‌های قدیمی و فیلدهای اختیاری
- `reader.ts`: parse امن، storage event، refresh دوره‌ای و BroadcastChannel `amino-sofreh-sync`
- `classifier.ts`: تشخیص تمرین امروز و نوع روز
- `performance.ts`: مقایسه فقط برای exercise ID یکسان و حداقل دو جلسهٔ قابل‌مقایسه
- `calorie-estimator.ts`: MET نسخه‌دار و تخمین lower/central/upper خالص

انتخاب دستی «استراحت/تمرین اصلی/تمرین اختیاری» همیشه بالاتر از تشخیص خودکار است. fingerprint از workoutId، زمان شروع و نسخه برای جلوگیری از import تکراری استفاده می‌شود. دادهٔ wearable منبع جدا می‌ماند و بی‌صدا merge نمی‌شود.

## سازگاری مرورگر

localStorage به origin وابسته است نه path؛ بنابراین صفحات GitHub Pages همان origin می‌توانند کلید را بخوانند. اگر storage مسدود، کلید غایب یا داده malformed باشد، برنامه به override دستی برمی‌گردد. نبود تغییر اختیاری در Amino نباید مانع سُفره شود.

## کالری تمرین

`netKcal = max(MET - 1, 0) × وزن × ساعت` برای سه MET محاسبه می‌شود. تمرین مقاومتی عمومی در شروع ۳٫۵ تا ۵ MET و تمرین شدید کوتاه‌استراحت ۵ تا ۶ MET دارد. نتیجه با عنوان «تخمین کالری تمرین» و علت عدم‌قطعیت نمایش داده می‌شود و به هدف غذا اضافه نمی‌شود.
