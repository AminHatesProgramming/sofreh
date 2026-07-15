import { localDateKey } from '@sofreh/nutrition';

export function useToday(timezone = 'Asia/Tehran'): string {
  return localDateKey(new Date(), timezone);
}
