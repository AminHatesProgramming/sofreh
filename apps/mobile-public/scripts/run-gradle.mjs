import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const task = process.argv[2];
if (!task) throw new Error('نام وظیفهٔ Gradle مشخص نشده است.');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'android');
const executable = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
const result = spawnSync(executable, [task], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(result.status ?? 1);
