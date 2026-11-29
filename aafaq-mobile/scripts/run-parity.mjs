import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..', '..');

// Esbuild plugin to polyfill Vite's import.meta.glob for the web loader during testing
const viteGlobPlugin = {
  name: 'vite-glob-plugin',
  setup(build) {
    build.onLoad({ filter: /dataLoader\.ts$/ }, async (args) => {
      // Only transform the web dataLoader (mobile dataLoader doesn't use import.meta.glob)
      if (args.path.includes('aafaq-mobile')) {
        return null;
      }
      let source = await fs.promises.readFile(args.path, 'utf8');

      // Replace topic glob with explicit static imports
      const topicsDir = path.join(rootDir, 'src', 'data', 'topics');
      const topicFiles = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.json') && f !== 'index.json');
      const topicImports = topicFiles
        .map((f, i) => `import topic_${i} from '../data/topics/${f}';`)
        .join('\n');
      const topicMap = topicFiles
        .map((f, i) => `'../data/topics/${f}': topic_${i}`)
        .join(',\n');

      // Replace path glob with explicit static imports
      const pathsDir = path.join(rootDir, 'src', 'data', 'paths');
      const pathFiles = fs.readdirSync(pathsDir).filter((f) => f.endsWith('.json') && f !== 'index.json');
      const pathImports = pathFiles
        .map((f, i) => `import path_${i} from '../data/paths/${f}';`)
        .join('\n');
      const pathMap = pathFiles
        .map((f, i) => `'../data/paths/${f}': path_${i}`)
        .join(',\n');

      source = `${topicImports}\n${pathImports}\n` + source
        .replace(
          /const topicModules = import\.meta\.glob\(.*?\)[^;]*;/,
          `const topicModules = { ${topicMap} };`
        )
        .replace(
          /const pathModules = import\.meta\.glob\(.*?\)[^;]*;/,
          `const pathModules = { ${pathMap} };`
        );

      return { contents: source, loader: 'ts' };
    });
  },
};

const result = await esbuild.build({
  entryPoints: [path.join(__dirname, 'test-parity-suite.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  write: false,
  absWorkingDir: rootDir,
  plugins: [viteGlobPlugin],
});

const code = result.outputFiles[0].text;
const tempFile = path.join(__dirname, 'temp-parity-bundle.mjs');

fs.writeFileSync(tempFile, code);
try {
  await import('./temp-parity-bundle.mjs');
} finally {
  try {
    fs.unlinkSync(tempFile);
  } catch {}
}
