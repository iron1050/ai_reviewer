import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import z from 'zod';

const execFileAsync = promisify(execFile);

export async function getPrDiff(prNumber: string): Promise<string> {
  const { stdout } = await execFileAsync('gh', ['pr', 'diff', prNumber], {
    maxBuffer: 1024 * 1024 * 10, // Increase buffer for large diffs
  });
  return stdout;
}

export async function getPrMetadata(prNumber: string) {
  const { stdout } = await execFileAsync('gh', [
    'pr',
    'view',
    prNumber,
    '--json',
    'title,body,author,files',
  ]);
  return JSON.parse(stdout);
}




export async function analyzeStaged(diff_text :string) {
    const { stdout } = await execFileAsync('git', ['diff', '--staged'],{
      maxBuffer: 1024*1024*10,
    });
    return stdout
}

export async function analyzeDiff(diff_text :string) {
    const { stdout } = await execFileAsync('git', ['diff', '--staged'],{
      maxBuffer: 1024*1024*10,
    });
    return stdout
}


export async function analyzePr(pr_number : string) {
    let diff_text = await getPrDiff(pr_number);
    let diff_metadata = await getPrMetadata(pr_number);
    return diff_text + '\n' + JSON.stringify(diff_metadata);
}




