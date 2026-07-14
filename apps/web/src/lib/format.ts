export const numberFa = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
export const integerFa = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });
export const dateFa = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' });

export function formatNumber(value: number, integer = false): string {
  return (integer ? integerFa : numberFa).format(value);
}
