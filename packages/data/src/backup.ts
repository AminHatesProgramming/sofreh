import type { Table } from 'dexie';
import { faPublic as fa } from '@sofreh/i18n';
import { backupSchema, backupTableNames, type SofrehBackup } from './backup-schema';
import type { SofrehDatabase } from './database';

export async function createBackup(database: SofrehDatabase, variant?: 'personal' | 'public'): Promise<SofrehBackup> {
  const entries = await Promise.all(backupTableNames.map(async (name) => [name, await database.table(name).toArray()] as const));
  return backupSchema.parse({
    format: 'sofreh-backup',
    version: 1,
    variant,
    appVersion: '0.2.0',
    exportedAt: new Date().toISOString(),
    tables: Object.fromEntries(entries),
  });
}

export async function importBackup(database: SofrehDatabase, input: unknown, expectedVariant?: 'personal' | 'public'): Promise<void> {
  const parsed = backupSchema.parse(input);
  if (expectedVariant && parsed.variant !== expectedVariant) throw new Error(fa.errors.backupVariant);
  await database.transaction('rw', database.tables, async () => {
    for (const name of backupTableNames) {
      const table = database.table(name) as Table<Record<string, unknown>, string>;
      await table.clear();
      const records = parsed.tables[name] ?? [];
      const unique = [...new Map(records.map((record) => [record.id, record])).values()];
      if (unique.length > 0) await table.bulkPut(unique);
    }
  });
}

export async function deleteAllLocalData(database: SofrehDatabase): Promise<void> {
  await database.transaction('rw', database.tables, async () => {
    await Promise.all(database.tables.map((table) => table.clear()));
  });
}
