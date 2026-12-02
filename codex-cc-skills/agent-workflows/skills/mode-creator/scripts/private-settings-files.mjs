import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export function atomicWriteJson(filePath, value) {
  const directory = path.dirname(filePath);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const tempDir = mkdtempSync(path.join(directory, '.mode-settings-'));
  const tempPath = path.join(tempDir, 'settings.json');
  try {
    writeFileSync(tempPath, `${JSON.stringify(value, null, 2)}\n`, { encoding: 'utf8', mode: 0o600, flag: 'wx' });
    renameSync(tempPath, filePath);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

export function writePrivateBackup(source, destination) {
  writeFileSync(destination, readFileSync(source), { mode: 0o600, flag: 'wx' });
}
