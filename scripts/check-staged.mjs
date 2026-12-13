import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const files = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACM', '-z'])
  .toString('utf8')
  .split('\0')
  .filter(Boolean);

const MAX_FILE_BYTES = 2 * 1024 * 1024;
const disallowed = /^(<{7}|={7}|>{7})(?: |$)/m;
let failed = false;

for (const file of files) {
  if (file.startsWith('src/')) {
    const basename = file.split('/').pop() ?? '';
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\.(?:d\.)?(?:ts|tsx|css|json)$/.test(basename)) {
      console.error(`Имя файла не соответствует kebab-case: ${file}`);
      failed = true;
    }
  }
  try {
    if (statSync(file).size > MAX_FILE_BYTES) {
      console.error(`Слишком большой файл (>2 МБ): ${file}`);
      failed = true;
    }
    const stagedContent = execFileSync('git', ['show', `:${file}`], { maxBuffer: 8 * 1024 * 1024 });
    if (/\.(?:ts|tsx|js|mjs|css|html|json|md)$/.test(file) && disallowed.test(stagedContent.toString('utf8'))) {
      console.error(`Неразрешенные маркеры конфликта: ${file}`);
      failed = true;
    }
  } catch {
    console.error(`Не удалось проверить файл: ${file}`);
    failed = true;
  }
}
if (failed) process.exit(1);
