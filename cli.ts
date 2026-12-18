#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer'
const { exec } = require('node:child_process');

const program = new Command();
const validTypes = ['default', 'special', 'custom'];
function showError(message) {
  console.error(chalk.red.bold(`Error: ${message}`));
  process.exit(1);
}

type PrInput = 
  | {kind:'number'; prNumber: number; repo?: string}
  | { kind: 'url'; owner: string; repo: string; prNumber: number }
  | { kind: 'url'; owner: string; repo: string; prNumber: number}


function readDiff(raw: string  ): PrInput {
  return

}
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
  .command("staged")
  .description("Analyze the staged changes")
  .action(() => {
    exec('git diff --staged')
  });
program.parse();


const options = program.opts();
if(options.debug) {
  console.log("debug mode is enabled");
  console.log("options: ", options)
}
