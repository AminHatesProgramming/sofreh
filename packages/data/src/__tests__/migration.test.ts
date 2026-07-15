import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import { SofrehDatabase } from '../database';
import { migrateLegacyPersonalData, personalDatabaseName, personalStoragePrefix, publicDatabaseName, publicStoragePrefix } from '../migration';

const databases: SofrehDatabase[] = [];
const open = (name: string) => { const database = new SofrehDatabase(name); databases.push(database); return database; };

afterEach(async () => {
  for (const database of databases.splice(0)) { database.close(); await database.delete(); }
});

describe('جداسازی و مهاجرت داده', () => {
  it('نام پایگاه و پیشوند دو نسخه مستقل است', () => {
    expect(personalDatabaseName).toBe('sofreh-personal-db');
    expect(publicDatabaseName).toBe('sofreh-public-db');
    expect(personalStoragePrefix).not.toBe(publicStoragePrefix);
  });

  it('دادهٔ قدیمی را فقط یک‌بار به نسخهٔ شخصی کپی می‌کند و منبع را نگه می‌دارد', async () => {
    const legacy = open('sofreh');
    const target = open(personalDatabaseName);
    const timestamp = new Date().toISOString();
    await legacy.settings.put({ id: 'legacy-setting', key: 'legacy-setting', value: 1, createdAt: timestamp, updatedAt: timestamp });
    const values = new Map<string, string>([['sofreh-ui-v1', '{"state":{}}']]);
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };

    const first = await migrateLegacyPersonalData(target, storage);
    const second = await migrateLegacyPersonalData(target, storage);

    expect(first.databaseRecords).toBe(1);
    expect(await target.settings.get('legacy-setting')).toBeDefined();
    expect(await legacy.settings.get('legacy-setting')).toBeDefined();
    expect(values.get('sofreh-personal:ui-v1')).toBe('{"state":{}}');
    expect(second.skipped).toBe(true);
  });
});
