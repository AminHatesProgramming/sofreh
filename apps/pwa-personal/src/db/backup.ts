import {
  createBackup as createDatabaseBackup,
  deleteAllLocalData as deleteDatabaseData,
  importBackup as importDatabaseBackup,
  type SofrehBackup,
} from '@sofreh/data';
import { db } from './database';

export async function createBackup(): Promise<SofrehBackup> {
  return createDatabaseBackup(db, 'personal');
}

export async function importBackup(input: unknown): Promise<void> {
  await importDatabaseBackup(db, input, input && typeof input === 'object' && 'variant' in input ? 'personal' : undefined);
}

export async function deleteAllLocalData(): Promise<void> {
  await deleteDatabaseData(db);
}
