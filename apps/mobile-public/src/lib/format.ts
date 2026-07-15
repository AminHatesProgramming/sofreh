export function formatNumber(value: number, preference: 'persian' | 'latin', maximumFractionDigits = 0): string {
  return new Intl.NumberFormat(preference === 'persian' ? 'fa-IR' : 'fa-IR-u-nu-latn', { maximumFractionDigits }).format(value);
}

export function formatJalaliDate(value: Date, preference: 'persian' | 'latin'): string {
  return new Intl.DateTimeFormat(preference === 'persian' ? 'fa-IR-u-ca-persian' : 'fa-IR-u-ca-persian-nu-latn', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'Asia/Tehran',
  }).format(value);
}

export function localIsoDate(value = new Date(), timezone = 'Asia/Tehran'): string {
  const parts = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: timezone }).formatToParts(value);
  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}
