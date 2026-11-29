import cp from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mobileRoot = path.resolve(__dirname, '..');
const workspaceRoot = path.resolve(mobileRoot, '..');

console.log('=== AAFAQ ANDROID STANDALONE APK BUILD RUNNER ===');
console.log('Mobile root:', mobileRoot);
console.log('Workspace root:', workspaceRoot);

// Step 1: Mount X: drive to mobileRoot
console.log('Mounting X: drive to aafaq-mobile...');
try {
  cp.execSync('subst X: /D', { stdio: 'ignore' });
} catch (e) {}

try {
  cp.execSync(`subst X: "${mobileRoot}"`);
  console.log('Successfully mounted X: ->', mobileRoot);
} catch (e) {
  console.error('Failed to mount X: drive:', e.message);
  process.exit(1);
}

// Step 2: Ensure Android SDK licenses
const licDir = 'X:/android-sdk/licenses';
if (!fs.existsSync(licDir)) {
  fs.mkdirSync(licDir, { recursive: true });
}
fs.writeFileSync(path.join(licDir, 'android-sdk-license'), '8933bad161af4178b1185d1a37fbf41ea5269c55\nd56f5187479451eabf01fb78af6dfcb131a6481e\n24333f8a63b6825ea9c5514f83c2829b004d1fee\n');
fs.writeFileSync(path.join(licDir, 'android-sdk-preview-license'), '84831b9409646a918e30573bab4c9c91346d8abd\n');
fs.writeFileSync(path.join(licDir, 'android-googletv-license'), '601085b94cd77f0b54ff86406957099fed7926d4\n');
fs.writeFileSync(path.join(licDir, 'android-sdk-arm-dbt-license'), '859f317696f97ef68f00bc1a9b5386aa4d996fc8\n');
fs.writeFileSync(path.join(licDir, 'mips-android-sysimage-license'), 'e9acab5b5fbb560a72cfa4f27c30f4d10488f53c\n');
fs.writeFileSync(path.join(licDir, 'google-gdk-license'), '33b6a2b6492040052c1da52072714734733ce886\n');
fs.writeFileSync(path.join(licDir, 'intel-android-extra-license'), 'd975f751698a77b662f1254ddbeed3901e976f5a\n');
console.log('Verified Android SDK licenses.');

// Step 3: Ensure local.properties
const localProp = 'X:/android/local.properties';
fs.writeFileSync(localProp, 'sdk.dir=X\\:/android-sdk\n');
console.log('Verified local.properties -> sdk.dir=X:/android-sdk');

// Step 4: Ensure expo-modules-autolinking patches
function patchFile(filePath, searchStr, replaceStr) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(searchStr)) {
      content = content.replace(searchStr, replaceStr);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Patched:', filePath);
    }
  }
}

// Patch 1: utils.js maybeRealpath
const autolinkUtils = 'X:/node_modules/expo-modules-autolinking/build/utils.js';
patchFile(
  autolinkUtils,
  'const maybeRealpath = async (target)=>{\n    try {\n        return await _fs().default.promises.realpath(target);\n    } catch  {\n        return null;\n    }\n};',
  'const maybeRealpath = async (target)=>{\n    try {\n        const stat = await _fs().default.promises.stat(target);\n        return stat ? target : null;\n    } catch  {\n        return null;\n    }\n};'
);

// Patch 2: autolinkingOptions.js findPackageJsonPathAsync
const autolinkOptions = 'X:/node_modules/expo-modules-autolinking/build/commands/autolinkingOptions.js';
patchFile(
  autolinkOptions,
  'for(let dir = root; _path().default.dirname(dir) !== dir; dir = _path().default.dirname(dir)){\n        const file = _path().default.resolve(dir, \'package.json\');\n        if (_fs().default.existsSync(file)) {\n            return file;\n        }\n    }',
  'for(let dir = root;; dir = _path().default.dirname(dir)){\n        const file = _path().default.resolve(dir, \'package.json\');\n        if (_fs().default.existsSync(file)) {\n            return file;\n        }\n        if (_path().default.dirname(dir) === dir) break;\n    }'
);

// Patch 3: exports.js findProjectRootSync
const autolinkExports = 'X:/node_modules/expo-modules-autolinking/build/exports.js';
patchFile(
  autolinkExports,
  'for(let dir = cwd; _path().default.dirname(dir) !== dir; dir = _path().default.dirname(dir)){\n        const file = _path().default.resolve(dir, \'package.json\');\n        if (_fs().default.existsSync(file)) {\n            return file;\n        }\n    }',
  'for(let dir = cwd;; dir = _path().default.dirname(dir)){\n        const file = _path().default.resolve(dir, \'package.json\');\n        if (_fs().default.existsSync(file)) {\n            return file;\n        }\n        if (_path().default.dirname(dir) === dir) break;\n    }'
);

// Step 4.5: Bundle JavaScript and Assets for 100% Offline Standalone APK
console.log('\n--- Step 4.5: Bundling JS & Assets for 100% Offline APK ---');
const assetsDir = 'X:/android/app/src/main/assets';
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

cp.execFileSync('node', [
  'X:/node_modules/expo/bin/cli',
  'export:embed',
  '--entry-file', 'index.ts',
  '--platform', 'android',
  '--dev', 'false',
  '--reset-cache',
  '--bundle-output', 'X:/android/app/src/main/assets/index.android.bundle',
  '--assets-dest', 'X:/android/app/src/main/res'
], {
  cwd: 'X:/',
  stdio: 'inherit',
  env: { ...process.env, EXPO_NO_TELEMETRY: '1', CI: '1' }
});

const bundlePath = 'X:/android/app/src/main/assets/index.android.bundle';
if (!fs.existsSync(bundlePath)) {
  console.error('FATAL: index.android.bundle was not generated!');
  process.exit(1);
}
const bundleStat = fs.statSync(bundlePath);
console.log(`Verified index.android.bundle created: ${(bundleStat.size / (1024*1024)).toFixed(2)} MB`);

// Step 5: Run Gradle Wrapper
const wrapperJar = 'X:/android/gradle/wrapper/gradle-wrapper.jar';
const gradleUserHome = 'X:/.gradle';
const sdkDir = 'X:/android-sdk';

console.log('\n--- Step 5: Running Gradle assembleDebug ---');
const javaArgs = [
  '-Xmx64m',
  '-Xms64m',
  `-Dgradle.user.home=${gradleUserHome}`,
  '-Dorg.gradle.appname=gradlew',
  '-jar',
  wrapperJar,
  'assembleDebug',
];

const child = cp.spawn('java', javaArgs, {
  cwd: 'X:/android',
  stdio: 'inherit',
  env: {
    ...process.env,
    GRADLE_USER_HOME: gradleUserHome,
    ANDROID_HOME: sdkDir,
    ANDROID_SDK_ROOT: sdkDir,
  },
});

child.on('exit', (code) => {
  if (code !== 0) {
    console.error(`Gradle failed with code ${code}`);
    process.exit(code || 1);
  }

  console.log('\n========================================');
  console.log('BUILD SUCCESSFUL! Verifying Standalone APK...');
  console.log('========================================');

  const generatedApk = 'X:/android/app/build/outputs/apk/debug/app-debug.apk';
  if (!fs.existsSync(generatedApk)) {
    console.error('Generated APK not found at expected location:', generatedApk);
    process.exit(1);
  }

  const stat = fs.statSync(generatedApk);
  const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
  console.log(`Original APK found: ${generatedApk} (${sizeMb} MB)`);

  const destMobileApk = path.join(mobileRoot, 'aafaq.apk');
  const destWorkspaceApk = path.join(workspaceRoot, 'aafaq.apk');

  fs.copyFileSync(generatedApk, destMobileApk);
  fs.copyFileSync(generatedApk, destWorkspaceApk);

  console.log('Copied APK to:', destMobileApk);
  console.log('Copied APK to workspace root:', destWorkspaceApk);
  console.log(`\n>>> FINAL STANDALONE OFFLINE APK READY: ${destWorkspaceApk} (${sizeMb} MB) <<<`);

  process.exit(0);
});
