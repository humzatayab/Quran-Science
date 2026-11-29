import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..', '..');

const result = await esbuild.build({
  entryPoints: [path.join(__dirname, 'bench-data.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  write: false,
  absWorkingDir: rootDir,
});

const code = result.outputFiles[0].text;
const tempFile = path.join(__dirname, 'temp-bench-bundle.mjs');

fs.writeFileSync(tempFile, code);
try {
  await import('./temp-bench-bundle.mjs');
} finally {
  try {
    fs.unlinkSync(tempFile);
  } catch {}
}
