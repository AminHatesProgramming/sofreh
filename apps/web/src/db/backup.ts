import { backupSchema, backupTableNames, type SofrehBackup } from '@sofreh/shared';
import { db } from './database';

export async function createBackup(): Promise<SofrehBackup> {
  const tableEntries = await Promise.all(backupTableNames.map(async (name) => [name, await db.table(name).toArray()] as const));
  return backupSchema.parse({
    format: 'sofreh-backup',
    version: 1,
    appVersion: '0.1.0',
    exportedAt: new Date().toISOString(),
    tables: Object.fromEntries(tableEntries),
  });
}

export async function importBackup(input: unknown): Promise<void> {
  const parsed = backupSchema.parse(input);
  await db.transaction('rw', db.tables, async () => {
    for (const name of backupTableNames) {
      const table = db.table(name);
      await table.clear();
      const records = parsed.tables[name];
      if (!records) continue;
      const unique = [...new Map(records.map((record) => [record.id, record])).values()];
      if (unique.length) await table.bulkAdd(unique);
    }
  });
}

export async function deleteAllLocalData(): Promise<void> {
  await db.transaction('rw', db.tables, async () => Promise.all(db.tables.map((table) => table.clear())).then(() => undefined));
}
