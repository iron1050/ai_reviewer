import { resolveSafePath } from './tools.ts';

for (const p of ['tools.ts', '../secrets.txt', '.env', '.ENV', '.env.local', 'C:\\Windows\\win.ini']) {
  console.log(p, '->', resolveSafePath(p));
}


const repoRoot = process.cwd();
console.log(repoRoot);