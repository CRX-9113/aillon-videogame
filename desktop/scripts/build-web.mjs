#!/usr/bin/env node
// Construit le jeu (app/) et copie app/dist dans desktop/web/.
//   node scripts/build-web.mjs                 -> construit depuis l'arbre de travail
//   node scripts/build-web.mjs --ref origin/main -> construit depuis un git worktree propre
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const desktopDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(desktopDir, '..');
const outDir = join(desktopDir, 'web');

const args = process.argv.slice(2);
const refIdx = args.indexOf('--ref');
const ref = refIdx >= 0 ? args[refIdx + 1] : null;
if (refIdx >= 0 && (!ref || ref.startsWith('--'))) {
  console.error('--ref demande une référence git (ex. --ref origin/main)');
  process.exit(2);
}

const run = (cmd, cmdArgs, cwd) => execFileSync(cmd, cmdArgs, { cwd, stdio: 'inherit' });
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

let sourceRoot = repoRoot;
let worktree = null;

try {
  if (ref) {
    worktree = join(mkdtempSync(join(tmpdir(), 'marseille-build-')), 'repo');
    console.log(`> worktree propre de ${ref} dans ${worktree}`);
    run('git', ['worktree', 'add', '--detach', worktree, ref], repoRoot);
    const nodeModules = join(repoRoot, 'app', 'node_modules');
    if (!existsSync(nodeModules)) {
      throw new Error('app/node_modules introuvable : lancez `npm install` dans app/ d\'abord.');
    }
    symlinkSync(nodeModules, join(worktree, 'app', 'node_modules'), 'dir');
    sourceRoot = worktree;
  }

  const appDir = join(sourceRoot, 'app');
  console.log(`> npm --prefix ${appDir} run build`);
  run(npm, ['--prefix', appDir, 'run', 'build'], sourceRoot);

  const dist = join(appDir, 'dist');
  if (!existsSync(join(dist, 'index.html'))) throw new Error(`build incomplet : ${dist}/index.html absent`);
  rmSync(outDir, { recursive: true, force: true });
  cpSync(dist, outDir, { recursive: true });
  console.log(`> copié dans ${outDir}`);
} finally {
  if (worktree) {
    try {
      run('git', ['worktree', 'remove', '--force', worktree], repoRoot);
    } catch (e) {
      console.error('Suppression du worktree impossible :', e.message);
    }
    try { rmSync(dirname(worktree), { recursive: true, force: true }); } catch { /* ignore */ }
    run('git', ['worktree', 'prune'], repoRoot);
  }
}
