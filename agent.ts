import 'dotenv/config';
import {readCode, searchCode} from './tools.ts'
import { ToolLoopAgent, tool } from 'ai';
import { runAgentTUI } from '@ai-sdk/tui';
import { read } from 'node:fs';
import { z } from 'zod';

const codeAgent = new ToolLoopAgent({
    model: "google/gemini-3.8-flash",
    tools: {
        readCode: readCode,
        searchCode: searchCode
    }
});


await runAgentTUI({
  title: 'Coding agent',
  agent:codeAgent,
}
);