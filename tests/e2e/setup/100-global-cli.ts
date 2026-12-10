import { getGlobalVariable } from '../utils/env';
import { getActivePackageManager } from '../utils/packages';
import { globalNpm } from '../utils/process';

const PACKAGE_MANAGER_VERSION = {
  'npm': '12.0.2',
  'yarn': '1.22.22',
  'pnpm': '10.17.1',
  'bun': '1.3.2',
};

export default async function () {
  const argv = getGlobalVariable('argv');
  if (argv.noglobal) {
    return;
  }

  const testRegistry = getGlobalVariable('package-registry');
  const packageManager = getActivePackageManager();

  // Install global Angular CLI being tested, npm+yarn used by e2e tests.
  // Enforce strict peer dependencies on non-snapshot builds so transitive peer conflicts
  // in the built `@angular/cli` tarball fail CI instead of silently emitting ERESOLVE warnings.
  const installArgs = [
    'install',
    '--global',
    `--registry=${testRegistry}`,
    '@angular/cli',
    `${packageManager}@${PACKAGE_MANAGER_VERSION[packageManager]}`,
  ];
  if (!argv['ng-snapshots']) {
    installArgs.push('--strict-peer-deps');
  }

  await globalNpm(installArgs);
}
