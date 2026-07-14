import { localDateKey } from '@sofreh/shared';

export function useToday(timezone = 'Asia/Tehran'): string {
  return localDateKey(new Date(), timezone);
}
