import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mobileRoot = path.resolve(__dirname, '..');

process.env.EXPO_NO_TELEMETRY = '1';
process.env.CI = '1';

const cliPath = path.resolve(mobileRoot, 'node_modules', 'expo', 'bin', 'cli');

const child = spawn(process.execPath, [cliPath, 'prebuild', '--platform', 'android', '--no-install'], {
  cwd: mobileRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    EXPO_NO_TELEMETRY: '1',
    CI: '1',
  },
});

child.on('exit', (code) => {
  process.exit(code || 0);
});
