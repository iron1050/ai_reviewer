import 'dotenv/config';
import {readCode, searchCode} from './tools.ts'
import { ToolLoopAgent, tool } from 'ai';
import { runAgentTUI } from '@ai-sdk/tui';
import { read } from 'node:fs';
import { z } from 'zod';

export const codeAgent = new ToolLoopAgent({
    model: "deepseek/deepseek-v4.1-flash-1214",
    tools: {
        readCode: readCode,
        searchCode: searchCode
    }
});


