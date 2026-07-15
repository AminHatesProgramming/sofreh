import Dexie from 'dexie';
import { backupTableNames } from './backup-schema';
import { SofrehDatabase } from './database';

export const personalDatabaseName = 'sofreh-personal-db';
export const publicDatabaseName = 'sofreh-public-db';
export const personalStoragePrefix = 'sofreh-personal:';
export const publicStoragePrefix = 'sofreh-public:';

const legacyDatabaseName = 'sofreh';
const legacyUiKey = 'sofreh-ui-v1';
const personalUiKey = `${personalStoragePrefix}ui-v1`;
const migrationMarker = `${personalStoragePrefix}legacy-migration-v1`;

export interface MigrationResult {
  databaseRecords: number;
  storageMigrated: boolean;
  skipped: boolean;
}

export async function migrateLegacyPersonalData(
  target: SofrehDatabase,
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined = globalThis.localStorage,
): Promise<MigrationResult> {
  if (storage?.getItem(migrationMarker) === 'done') return { databaseRecords: 0, storageMigrated: false, skipped: true };

  let databaseRecords = 0;
  if (await Dexie.exists(legacyDatabaseName)) {
    const targetHasData = (await Promise.all(target.tables.map((table) => table.count()))).some((count) => count > 0);
    if (!targetHasData) {
      const legacy = new SofrehDatabase(legacyDatabaseName);
      await legacy.open();
      try {
        // خواندن از پایگاه قدیمی را پیش از آغاز تراکنش مقصد تمام می‌کنیم؛
        // در غیر این صورت انتظار برای تراکنش دیگری، تراکنش Dexie را می‌بندد.
        const legacyEntries = await Promise.all(
          backupTableNames.map(async (name) => [name, await legacy.table(name).toArray()] as const),
        );
        await target.transaction('rw', target.tables, async () => {
          for (const [name, records] of legacyEntries) {
            if (records.length > 0) {
              await target.table(name).bulkPut(records);
              databaseRecords += records.length;
            }
          }
        });
      } finally {
        legacy.close();
      }
    }
  }

  let storageMigrated = false;
  if (storage && storage.getItem(personalUiKey) === null) {
    const legacyUi = storage.getItem(legacyUiKey);
    if (legacyUi !== null) {
      storage.setItem(personalUiKey, legacyUi);
      storageMigrated = true;
    }
  }
  storage?.setItem(migrationMarker, 'done');
  return { databaseRecords, storageMigrated, skipped: false };
}
