import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const androidDir = path.resolve(__dirname, '..', 'android');
const gradleUserHome = path.resolve(__dirname, '..', '.gradle');
const sdkDir = path.resolve(__dirname, '..', 'android-sdk');
const wrapperJar = path.resolve(androidDir, 'gradle', 'wrapper', 'gradle-wrapper.jar');

if (!fs.existsSync(gradleUserHome)) {
  fs.mkdirSync(gradleUserHome, { recursive: true });
}

const args = process.argv.slice(2);

console.log('Running Gradle Wrapper directly with Java...');
console.log('Wrapper Jar:', wrapperJar);
console.log('GRADLE_USER_HOME:', gradleUserHome);
console.log('ANDROID_HOME:', sdkDir);

const javaArgs = [
  '-Xmx64m',
  '-Xms64m',
  `-Dgradle.user.home=${gradleUserHome}`,
  `-Dorg.gradle.appname=gradlew`,
  '-jar',
  wrapperJar,
  ...args,
];

const child = spawn('java', javaArgs, {
  cwd: androidDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    GRADLE_USER_HOME: gradleUserHome,
    ANDROID_HOME: sdkDir,
    ANDROID_SDK_ROOT: sdkDir,
  },
});

child.on('exit', (code) => {
  process.exit(code || 0);
});
