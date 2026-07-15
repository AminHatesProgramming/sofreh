import { aminoStorageSchema, type AminoWorkout } from '@sofreh/workout/amino';

export const AMINO_STORAGE_KEY = 'aminGymTrackerV1';
export const AMINO_CHANNEL = 'amino-sofreh-sync';

export function readAminoWorkouts(storage: Pick<Storage, 'getItem'> = window.localStorage): AminoWorkout[] {
  const raw = storage.getItem(AMINO_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = aminoStorageSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return [];
    return Array.isArray(parsed.data) ? parsed.data : parsed.data.workouts;
  } catch {
    return [];
  }
}

export function subscribeToAmino(onChange: () => void): () => void {
  const handler = (event: StorageEvent) => { if (event.key === AMINO_STORAGE_KEY) onChange(); };
  window.addEventListener('storage', handler);
  const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(AMINO_CHANNEL);
  if (channel) channel.onmessage = onChange;
  const interval = window.setInterval(onChange, 60_000);
  return () => {
    window.removeEventListener('storage', handler);
    channel?.close();
    window.clearInterval(interval);
  };
}
