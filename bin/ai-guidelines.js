#!/usr/bin/env node
'use strict';

const { Command } = require('commander');
const { install } = require('../src/commands/install');
const { version } = require('../package.json');

const program = new Command();

program
  .name('ai-guidelines')
  .description('Install AI coding guidelines into your JS/TS project under the .ai/ directory')
  .version(version);

program
  .command('install', { isDefault: true })
  .description('Install AI guidelines (runs interactively when no flags are passed)')
  .option('--react',   'Include React — components, hooks & state management guidelines')
  .option('--nextjs',  'Include Next.js — App Router, Server Components & data fetching')
  .option('--node',    'Include Node/Express — REST API, middleware & error handling')
  .option('--force',   'Overwrite existing files without asking')
  .action(install);

program.parse(process.argv);
