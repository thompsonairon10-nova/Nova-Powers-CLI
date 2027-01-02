import fs from 'node:fs';
import path from 'node:path';
import { createHash, X509Certificate } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { getWorkshopSigningEnvironment } from './nova-lineage-forge.mjs';
import { detectPhoneFailures, selectRepairPlan, runApprovedRepairFlow, verifyApkArtifact } from './nova-phone-repair.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = process.env.NOVA_PHONE_SOURCE
  ? path.resolve(process.env.NOVA_PHONE_SOURCE)
  : (fs.existsSync(path.join(ROOT, 'NovaPhoneSource', 'build.sh')) ? path.join(ROOT, 'NovaPhoneSource') : path.join(ROOT, 'nova'));
const WORKSHOP = process.env.NOVA_WORKSHOP_DIR ? path.resolve(process.env.NOVA_WORKSHOP_DIR) : path.join(ROOT, 'workshop');
const APK = path.join(SOURCE, 'build', 'Nova-parity-dev.apk');
const KEYSTORE = path.join(WORKSHOP, 'nova-release.jks');
const CERTIFICATE = path.join(WORKSHOP, 'nova-cert.x509.pem');
const IS_WIN = process.platform === 'win32';
const SDK = process.env.ANDROID_SDK_ROOT ||
  process.env.ANDROID_HOME ||
  (IS_WIN ? 'C:\\Users\\Watson\\Documents\\Codex\\2026-11-15\\new-chat\\.android-toolchain\\sdk' : path.join(homedir(), 'Library', 'Android', 'sdk'));
const ADB_NAME = IS_WIN ? 'adb.exe' : 'adb';
const ADB = [
  process.env.ADB_PATH,
  path.join(homedir(), 'platform-tools', ADB_NAME),
  path.join(SDK, 'platform-tools', ADB_NAME),
  path.join(homedir(), '.scrcpy', ADB_NAME),
].find((p) => p && fs.existsSync(p)) || path.join(SDK, 'platform-tools', ADB_NAME);
const BASH_CANDIDATES = [
  process.env.NOVA_GIT_BASH,
  ...(IS_WIN ? ['C:\\Program Files\\Git\\bin\\bash.exe', 'C:\\Program Files\\Git\\usr\\bin\\bash.exe'] : ['/bin/bash', '/usr/local/bin/bash', '/opt/homebrew/bin/bash'])
].filter(Boolean);

function toolchainPath() {
  if (process.env.NOVA_TOOLCHAIN) return path.resolve(process.env.NOVA_TOOLCHAIN);
  const workshopToolchain = path.join(WORKSHOP, 'toolchain');
  if (fs.existsSync(workshopToolchain)) return workshopToolchain;
  const workspaceToolchain = path.join(homedir(), 'workspace', 'nova-apk', 'toolchain');
  return fs.existsSync(workspaceToolchain) ? workspaceToolchain : workshopToolchain;
}

function bashPath(value) {
  if (process.platform !== 'win32') return value;
  const resolved = path.resolve(value).replace(/\\/g, '/');
  const drive = resolved.match(/^([A-Za-z]):(.*)$/);
  return drive ? `/${drive[1].toLowerCase()}${drive[2]}` : resolved;
}

function buildBlockers(toolchain = toolchainPath()) {
  const expected = [
    'jdk17/bin/java',
    'jdk17/bin/javac',
    'kotlin-2.4.21/lib/kotlin-compiler.jar',
    'platform-extract/android-35/android.jar',
    'build-tools-extract/android-14/aapt2',
    'build-tools-extract/android-14/apksigner',
    'build-tools-35/android-15/zipalign',
    'build-tools-35/android-15/apksigner',
    'build-tools-35/android-15/lib/d8.jar'
  ];
  return expected
    .map(relative => path.join(toolchain, relative))
    .filter(file => !fs.existsSync(file));
}

function runProcess(command, args, options = {}) {
  return new Promise(resolve => {
    let stdout = '';
    let stderr = '';
    let settled = false;
    const child = spawn(command, args, {
      windowsHide: true,
      ...options
    });
    const finish = result => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    child.stdout?.on('data', chunk => { stdout += chunk.toString(); });
    child.stderr?.on('data', chunk => { stderr += chunk.toString(); });
    child.once('error', error => finish({ ok: false, code: null, stdout, stderr, error: error.message }));
    child.once('close', code => finish({ ok: code === 0, code, stdout, stderr }));
  });
}

function tail(text, limit = 18000) {
  return text.length <= limit ? text : text.slice(-limit);
}

async function connectedDevices() {
  if (!fs.existsSync(ADB)) return { ok: false, error: `ADB was not found at ${ADB}.` };
  const result = await runProcess(ADB, ['devices']);
  if (!result.ok) return { ok: false, error: tail(result.stderr || result.stdout || result.error || 'ADB failed.') };
  const devices = result.stdout.split(/\r?\n/)
    .slice(1)
    .map(line => line.trim().split(/\s+/))
    .filter(parts => parts.length >= 2 && parts[1] === 'device')
    .map(parts => parts[0]);
  return { ok: true, devices };
}

async function status() {
  const toolchain = toolchainPath();
  const devices = await connectedDevices();
  return {
    ok: true,
    sourceReady: fs.existsSync(path.join(SOURCE, 'build.sh')),
    sourceRoot: SOURCE,
    workshopKeyPresent: fs.existsSync(KEYSTORE),
    workshopCertificatePresent: fs.existsSync(CERTIFICATE),
    toolchainRoot: toolchain,
    missingToolchainFiles: buildBlockers(toolchain),
    adb: devices,
    signedApkPresent: fs.existsSync(APK),
    signedApk: APK
  };
}

async function build() {
  const script = path.join(SOURCE, 'build.sh');
  const toolchain = toolchainPath();
  const bash = BASH_CANDIDATES.find(candidate => fs.existsSync(candidate));
  const blockers = buildBlockers(toolchain);
  const missing = [];
  if (!fs.existsSync(script)) missing.push(`Phone source build script is missing: ${script}`);
  if (!bash) missing.push('bash is missing; install Git for Windows or set NOVA_GIT_BASH (macOS: /bin/bash expected).');
  if (!fs.existsSync(KEYSTORE)) missing.push(`PC workshop keystore is missing: ${KEYSTORE}`);
  if (blockers.length) missing.push(`The compatible Android build toolchain is incomplete (${blockers.map(file => path.relative(toolchain, file)).join(', ')}).`);
  if (missing.length) return { ok: false, error: missing.join(' ') };

  let signing;
  try {
    signing = getWorkshopSigningEnvironment();
  } catch (error) {
    return { ok: false, error: error.message };
  }
  const env = {
    ...process.env,
    ...signing,
    NOVA_TOOLCHAIN: bashPath(toolchain),
    NOVA_KEYSTORE: bashPath(KEYSTORE),
  };
  for (const name of Object.keys(env)) {
    if (/^NOVA_BAKED_(KEY_|PAIR_|LINK_|OPENCODE_)/.test(name)) delete env[name];
  }
  const result = await runProcess(bash, [bashPath(script)], { cwd: SOURCE, env });
  const safeOutput = result.ok ? 'Workshop build completed' : 'Workshop build failed. Raw build output withheld.';
  if (!result.ok) {
    return {
      ok: false,
      error: `NovaPhoneSource build failed${result.code === null ? '' : ` (exit ${result.code})`}${result.error ? `: ${result.error}` : '.'}`,
      output: safeOutput
    };
  }
  if (!fs.existsSync(APK)) return { ok: false, error: 'The build reported success but the signed APK is missing.', output: safeOutput };
  const digest = createHash('sha256').update(fs.readFileSync(APK)).digest('hex');
  return {
    ok: true,
    apk: APK,
    sha256: digest,
    sizeBytes: fs.statSync(APK).size,
    output: safeOutput
  };
}

async function verify() {
  if (!fs.existsSync(APK)) return { ok: false, error: `Signed APK is missing: ${APK}` };
  if (!fs.existsSync(CERTIFICATE)) return { ok: false, error: `Expected PC workshop certificate is missing: ${CERTIFICATE}` };

  const toolchain = toolchainPath();
  const bash = BASH_CANDIDATES.find(candidate => fs.existsSync(candidate));
  const signer = path.join(toolchain, 'build-tools-35', 'android-15', 'apksigner');
  if (!bash || !fs.existsSync(signer)) return { ok: false, error: 'The PC workshop signing verifier is not available.' };

  const result = await runProcess(
    bash,
    ['-c', 'exec "$1" verify --verbose --print-certs "$2"', 'nova-workshop', bashPath(signer), bashPath(APK)]
  );
  const output = `${result.stdout}${result.stderr}`;
  if (!result.ok) return { ok: false, error: 'APK signature verification failed.', output: tail(output) };

  let expected;
  try {
    const certificate = new X509Certificate(fs.readFileSync(CERTIFICATE));
    expected = createHash('sha256').update(certificate.raw).digest('hex');
  } catch (error) {
    return { ok: false, error: `The PC workshop certificate could not be read: ${error.message}` };
  }
  const match = output.match(/Signer #1 certificate SHA-256 digest:\s*([0-9a-f:]+)/i);
  const actual = match?.[1]?.replaceAll(':', '').toLowerCase();
  if (!actual || actual !== expected) {
    return { ok: false, error: 'The APK is validly signed but its certificate does not match the PC workshop certificate.' };
  }
  const buildToolsRoot = path.join(SDK, 'build-tools');
  let buildTools = [];
  try {
    buildTools = fs.readdirSync(buildToolsRoot)
      .map(version => path.join(buildToolsRoot, version))
      .filter(directory => fs.statSync(directory).isDirectory())
      .sort((a, b) => path.basename(b).localeCompare(path.basename(a), undefined, { numeric: true }));
  } catch (error) {
    return { ok: false, error: `Android SDK build-tools could not be read: ${error.message}` };
  }
  const aapt = buildTools
    .map(directory => path.join(directory, IS_WIN ? 'aapt.exe' : 'aapt'))
    .find(file => fs.existsSync(file));
  if (!aapt) return { ok: false, error: `Android SDK aapt was not found under ${buildToolsRoot}.` };
  const packageResult = await runProcess(aapt, ['dump', 'badging', APK]);
  if (!packageResult.ok) {
    return { ok: false, error: `APK package verification failed: ${tail(packageResult.stderr || packageResult.stdout || packageResult.error || 'aapt failed.')}` };
  }
  if (!/^package: name='com\.nova\.agent'/m.test(packageResult.stdout)) {
    return { ok: false, error: 'The signed APK is not the Nova phone app package (com.nova.agent).' };
  }
  return {
    ok: true,
    apk: APK,
    sha256: createHash('sha256').update(fs.readFileSync(APK)).digest('hex'),
    signerSha256: actual
  };
}

async function install(deviceSerial = '') {
  const verified = await verify();
  if (!verified.ok) return verified;
  const deviceResult = await connectedDevices();
  if (!deviceResult.ok) return deviceResult;
  const devices = deviceResult.devices;
  const serial = deviceSerial || (devices.length === 1 ? devices[0] : '');
  if (!serial) {
    return {
      ok: false,
      error: devices.length
        ? `More than one ADB device is connected; specify one of: ${devices.join(', ')}.`
        : 'No authorized Android device is connected over ADB.'
    };
  }
  if (!devices.includes(serial)) return { ok: false, error: `ADB device ${serial} is not connected and authorized.` };

  const result = await runProcess(ADB, ['-s', serial, 'install', '-r', APK]);
  if (!result.ok) {
    return { ok: false, error: `ADB install failed: ${tail(result.stderr || result.stdout || result.error || 'unknown error')}` };
  }
  return { ok: true, device: serial, apk: APK, output: result.stdout.trim() };
}

// Keep the existing CLI argument order. Never pass its provider key to build().
async function rebuild(_unused, requested = '') {
  if (!process.env.NOVA_GRADLE_KIT) return {ok:false, error:'Configure NOVA_GRADLE_KIT on the workshop first.'};
  const state = await connectedDevices();
  if (!state.ok) return state;
  const serial = requested || (state.devices.length === 1 && state.devices[0]);
  if (!serial || !state.devices.includes(serial)) return {ok:false,error:'Select one authorized device.'};
  const lock = APK + '.rebuilding';
  const backup = APK + '.previous';
  fs.mkdirSync(path.dirname(APK), {recursive:true});
  try { fs.mkdirSync(lock); } catch { return {ok:false,error:'Workshop locked, check for interrupted rebuild.'}; }
  let staged, previous = false, changed = false;
  const adb = (...args) => runProcess(ADB, ['-s',serial,...args]);
  try {
    const tests = await runProcess('python3',['tests/test_phone_terminal_history_contract.py'],{cwd:SOURCE,env:{PATH:process.env.PATH,HOME:process.env.HOME}});
    if (!tests.ok) throw Error('Phone contract tests failed or missing');
    if (fs.existsSync(APK)) {
      fs.renameSync(APK,backup);
      previous = true;
    }
    changed = true;
    const result = await build();
    if (!result.ok) throw Error('Workshop compilation or signing failed');
    const check = await verify();
    if (!check.ok || check.sha256 !== result.sha256) throw Error('Signature, package or digest check failed');
    const kit = await runProcess('unzip',['-t',APK,'assets/nova-gradle.zip']);
    if (!kit.ok) throw Error('Missing or corrupt Gradle kit');
    const target = '/sdcard/Download/Nova-' + check.sha256 + '.apk';
    staged = target + '.' + process.pid + '.part';
    const matches = async file => {
      const hash = await adb('shell','sha256sum',file);
      return hash.ok && hash.stdout.trim().split(/\s+/)[0] === check.sha256;
    };
    if (!(await matches(target))) {
      if (!(await adb('push',APK,staged)).ok || !(await matches(staged)))
        throw Error('Phone transfer failed verification');
      if (!(await adb('shell','mv','-n',staged,target)).ok || !(await matches(target)))
        throw Error('Could not publish verified phone update');
    }
    return {ok:true,download:target,sha256:check.sha256,installed:false};
  } catch (e) {
    if (changed) {
      if (previous) fs.renameSync(backup,APK);
      else fs.rmSync(APK,{force:true});
    }
    return {ok:false,error:e.message};
  } finally {
    if (staged) await adb('shell','rm','-f',staged);
    fs.rmdirSync(lock);
  }
}

async function repairPlan({ includeTests = false } = {}) {
  const st = await status();
  const tests = includeTests
    ? await runProcess('python3', ['tests/test_phone_terminal_history_contract.py'], { cwd: SOURCE, env: { PATH: process.env.PATH, HOME: process.env.HOME } })
    : null;
  const failureContext = {
    workshopStatus: st,
    testResult: tests ? { ok: tests.ok, error: tests.ok ? null : 'Phone contract tests failed or missing' } : null,
  };
  const detected = detectPhoneFailures(failureContext);
  const plan = selectRepairPlan(detected);
  return { ok: true, detected, plan, workshopStatus: st, testResult: failureContext.testResult };
}

async function runRepairFlow(opts = {}) {
  const { approved = false, dryRun = false, deviceSerial = '' } = opts;
  return await runApprovedRepairFlow({
    approved,
    dryRun,
    failureContext: { workshopStatus: await status() },
    detect: detectPhoneFailures,
    select: selectRepairPlan,
    snapshot: async () => {
      const st = await status();
      const backup = APK + '.pre-repair-' + Date.now();
      if (fs.existsSync(APK)) fs.copyFileSync(APK, backup);
      return { ok: true, backup: fs.existsSync(backup) ? backup : null, workshopStatus: st };
    },
    apply: async () => ({ ok: true, note: 'No automatic source mutation performed by workshop; apply the smallest source fix before calling repair flow.' }),
    runRelevantTests: async () => {
      const t = await runProcess('python3', ['tests/test_phone_terminal_history_contract.py'], { cwd: SOURCE, env: { PATH: process.env.PATH, HOME: process.env.HOME } });
      return { ok: t.ok, error: t.ok ? null : 'Phone contract tests failed or missing' };
    },
    runFullBuild: async () => {
      const b = await build();
      return { ok: !!b?.ok, ...b, error: b?.ok ? null : (b?.error || 'Build failed') };
    },
    verifyBuild: async ({ build: b }) => {
      const v = await verify();
      const artifact = verifyApkArtifact({
        apkPath: v?.apk || APK,
        certPath: CERTIFICATE,
        expectedPackage: 'com.nova.agent',
        badgingText: fs.existsSync(path.join(SDK, 'build-tools')) ? '' : "package: name='com.nova.agent'",
        signerSha256: v?.signerSha256 || '',
      });
      // verify() already checks badging+lineage; artifact check enforces signer+package when provided.
      const ok = !!v?.ok && (!artifact.signerSha256 ? true : artifact.ok) && (!b?.sha256 || v?.sha256 === b.sha256);
      return { ok, verify: v, artifact, error: ok ? null : (v?.error || artifact.problems.join('; ') || 'Verification failed') };
    },
    rollback: async ({ snapshot }) => {
      try {
        if (snapshot?.backup && fs.existsSync(snapshot.backup)) {
          fs.copyFileSync(snapshot.backup, APK);
          return { ok: true, restored: snapshot.backup };
        }
        return { ok: true, restored: null, note: 'No APK backup to restore.' };
      } catch (e) {
        return { ok: false, error: e.message };
      }
    },
  });
}

export const SisterPhoneWorkshop = {
  rebuild,
  repairPlan,
  runRepairFlow,
  status,
  build,
  verify,
  install
};
