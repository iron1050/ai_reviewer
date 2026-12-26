#!/usr/bin/env node

import { Command, Option } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer'
import { exec }  from 'node:child_process';
import {analyzeDiff, analyzePr} from './analyze.ts';
const program = new Command();
const validTypes = ['default', 'special', 'custom'];
function showError(message:string) {
  console.error(chalk.red.bold(`Error: ${message}`));
  process.exit(1);
}

type PrInput =
  | { kind: 'number'; prNumber: number; repo?: string }
  | { kind: 'url'; owner: string; repo: string; prNumber: number }
  | { kind: 'local'; baseBranch?: string };

/*function readDiff(raw: string  ): PrInput {
  return 0;

}*/
program
  .name('my-cli')
  .description('A CLI application built with Commander.js')
  .version('1.0.0')
  .option('-d, --debug', 'output extra debugging information');


/*program
  .command("list")
  .description("List all items")
  .option("-a, --all", "list all items, including hidden ones")
  .action( (options) => {
    console.log("Listing items...");
    if (options.all) {
      console.log("Including hidden items");
    }
  });

program 
  .command("create <name>")
  .description("create a new item with interactive input")
  .option('-t, --type <type>', 'specify the item type', 'default')
  .action((name, options) => {
    if(name.length <3) {
      console.error(chalk.red("Error: the item name must be at least 3 characters long"));
      process.exit(1);
    }
    if(!validTypes.includes(options.type)) {
      showError(`Invalid type "${options.type}". Allowed types: ${validTypes.join(', ')}`);
      process.exit(1);
    }
    console.log(`Creating item "${name}" of type "${options.type}"`);
  });*/




program
  .command("pr <number>")
  .description("read and review a GitHub Pull Request")

program
  .command("analyze")
  .description("Analyze code changes")
  .addOption(new Option('--pr <number>', 'fetch PR via GitHub CLI').conflicts(['staged', 'diff' ]))
  .addOption(new Option('--staged', 'review git staged changes').conflicts(['pr', 'diff' ]))
  .addOption(new Option('--diff [base]', 'review git diff (optionally against a branch)').conflicts(['staged', 'pr' ]))

  .action((options) => {
    if(options.pr) {
      //fetch w github
      analyzeDiff(options.pr)
      console.log(options.pr);
    }else if (options.staged) {
      // git diff --staged
    }else if (options.diff) {
            // run `git diff ${typeof options.diff === 'string' ? options.diff : ''}`
    }else {
      // do an interactive select prompt
    }
    
  });
program.parse();


const options = program.opts();
if(options.debug) {
  console.log("debug mode is enabled");
  console.log("options: ", options)
}
