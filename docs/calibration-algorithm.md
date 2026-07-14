# الگوریتم کالیبراسیون کالری

## هدف

کالیبراسیون به جای واکنش به یک عدد ترازو، از میانهٔ هفتگی، EWMA یا رگرسیون مقاوم و کیفیت شواهد استفاده می‌کند. خروجی تنها یک پیشنهاد قابل‌رد/قبول با حداکثر تغییر ۱۰۰ کیلوکالری است.

## شبه‌کد

```text
group valid weigh-ins by local ISO week
weeklyWeight = median(each week)
smoothed = EWMA(weeklyWeight, alpha=0.35)
ratePercent = (previousTrend - currentTrend) / previousTrend * 100

enoughVolume =
  (loggedDays >= 14 AND weightEntries >= 6)
  OR officialWeeklyCheckIns >= 3

reliable = enoughVolume
  AND loggingAdherence >= 0.80
  AND no multi-day missing-food pattern
  AND portionConfidence != low

IF safetyFlag:
  stop adjustment; recommend professional review
ELSE IF not reliable:
  hold; explain missing evidence
ELSE IF rate > 1.0% AND (fatigue OR hunger OR performance decline):
  caution + suggest +100
ELSE IF rate > 0.75% for >= 2 trend periods:
  suggest +100
ELSE IF rate < 0.20% for >= 2–3 periods AND adherence >= 0.85:
  suggest -100
ELSE:
  hold

always requires explicit confirmation
never mutate dailyTargets from this function
```

## کیفیت و محدودیت

وزن‌های صبح با شرایط مشابه اطمینان بیشتری دارند. بیماری، سفر، غذای پرنمک، سیکل قاعدگی یا هفتهٔ غیرعادی confidence را کم می‌کند. روند با دو نقطه تولید نمی‌شود. محدودهٔ هدف پیش‌فرض ۰٫۳۵ تا ۰٫۶۵ درصد در هفته است و کاربر می‌تواند آن را تنها در بازهٔ ۰٫۲۵ تا ۰٫۷۵ تغییر دهد.

تخمین نگه‌داری انرژی فقط یک بازه است و در UI نباید «متابولیسم دقیق» نامیده شود. تغییر پذیرفته‌شده به‌عنوان نسخهٔ جدید dailyTarget با علت و timestamp نوشته می‌شود تا برگشت‌پذیر باشد.
