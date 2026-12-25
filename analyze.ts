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


console.log(await getPrDiff("1"));

export  function analyzeDiff(diff_text :string) {
    
}


export async function analyzePr(pr_number : string) {
    let diff_text = getPrDiff(pr_number);
    let diff_metadata = getPrMetadata(pr_number);
    
}




const MySchema = z.string()