import { tool } from 'ai';
import { z } from 'zod';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createReadStream, } from 'node:fs'
import { open } from 'node:fs/promises';


const repoRoot = process.cwd();
const execFileAsync = promisify(execFile);



export const searchCode = tool({
    description: 'Wraps ripgrep (rg) to locate symbols, error messages, and file paths without dumping entire directories into context (max matches per file is 5, and max columns per line is 200, set by ripgrep flags)',
    inputSchema: z.object({
        searchText: z.string().describe('The text or regex that will be searched with rg').min(1)
    }),
    execute: async ({searchText}): Promise<string> => {
        // ripgrep the codebase with the text the ai would like to use
        try {
            const { stdout } = 
            await execFileAsync('rg', [ '--line-number', '--heading', '--max-columns', '200', '--max-count','5', '-e', searchText, '.'], { cwd: repoRoot})
            const lines = stdout.trimEnd().split('\n');
            const shown = lines.slice(0,200).join('\n');
            

            if(lines.length > 200) {
                return shown + `\n...[truncated: showing 200 of ${lines.length} lines, narrow your search]`;
            }
            return stdout
        } catch (err) {
            
            return 'Search error: ' + (err instanceof Error ? err.message : String(err))
        }
    }
});



export const readCode = tool({
    description: ' Reads a specific file between startLine and endLine (capped at 200 lines per call) to prevent context window bloat',
    inputSchema: z.object({
        filePath: z.string().describe('the file that will be read'),
        startLine: z.int().describe('the line (inclusive) to begin reading code from'),
        endLine: z.int().describe('the line (inclusive) to end reading code at')
    }),
    execute: async ({filePath, startLine, endLine}): Promise<string> => {
        
        let file;
        let fileText = "";
        if(endLine-startLine > 199) {
            return "Attempted to read more than 200 lines, keep your reads 200 lines or less";
        }

        try {
            file = await open(filePath);
            let lineNumber =1;
            
            for await (const line of file.readLines()) {
                if(lineNumber>= startLine && lineNumber<= endLine) {
                    fileText+= line+"\n";
                }
                lineNumber++;
                if(lineNumber> endLine) {
                    break;
                }
            }
        } catch (err) {
            if(err instanceof Error) {
                return err.message;
            }

            return 'Read error: ' + (err instanceof Error ? err.message : String(err))

        }
        finally {
            if(file!= undefined) {
                await file.close();
            }
        }
        
        
        if(fileText.length===0) {
            return "No text found, revise your lines to read"
        } 
        return fileText;
    }
});