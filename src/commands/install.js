'use strict';

const fs   = require('fs');
const path = require('path');
const pc   = require('picocolors');

const GUIDELINES_PATH = path.join(__dirname, '../../resources/guidelines');

const PROJECT_TYPES = {
  react:  'React        — Components, hooks & state management',
  nextjs: 'Next.js      — App Router, Server Components & data fetching',
  node:   'Node/Express — REST API, middleware & error handling',
};

async function install(options = {}) {
  const targetPath = path.join(process.cwd(), '.ai');

  console.log('\n' + pc.bgCyan(pc.black(' AI Guidelines ')) + '\n');

  ensureDir(targetPath);

  console.log(pc.cyan('→') + ' Installing core guidelines...');
  copyDir(path.join(GUIDELINES_PATH, 'core'), targetPath, options.force);

  const types = getTypesFromFlags(options);

  if (types.length > 0) {
    const scenariosPath = path.join(targetPath, 'scenarios');
    ensureDir(scenariosPath);

    for (const type of types) {
      console.log(pc.cyan('→') + ` Installing ${type} guidelines...`);
      copyDir(path.join(GUIDELINES_PATH, type), scenariosPath, options.force);
    }
  }

  console.log('\n' + pc.green('✓ AI Guidelines installed successfully!'));
  displaySummary(types);
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function getTypesFromFlags(options) {
  return Object.keys(PROJECT_TYPES).filter((t) => options[t] === true);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function copyDir(sourceDir, targetDir, force) {
  if (!fs.existsSync(sourceDir)) {
    console.log(pc.yellow('⚠') + `  No guidelines directory found: ${sourceDir}`);
    return;
  }

  for (const filename of fs.readdirSync(sourceDir)) {
    const src = path.join(sourceDir, filename);
    if (fs.statSync(src).isFile()) {
      publishFile(src, path.join(targetDir, filename), force);
    }
  }
}

function publishFile(source, target, force) {
  const relative = path.relative(process.cwd(), target);

  if (fs.existsSync(target) && !force) {
    console.log('  ' + pc.yellow('Skipped  ') + relative + pc.gray('  (use --force to overwrite)'));
    return false;
  }

  fs.copyFileSync(source, target);
  console.log('  ' + pc.green('Published') + ' ' + relative);
  return true;
}

function displaySummary(types) {
  console.log();

  if (types.length > 0) {
    console.log(pc.gray('  Project-type scenarios installed in: ') + pc.cyan('.ai/scenarios/'));
    console.log();
  } else {
    console.log(pc.gray('  To install project-type guidelines, re-run with a flag:'));
    console.log();
    console.log('  ' + pc.cyan('npx @samueltarus/ai-guidelines install --react'));
    console.log('  ' + pc.cyan('npx @samueltarus/ai-guidelines install --nextjs'));
    console.log('  ' + pc.cyan('npx @samueltarus/ai-guidelines install --node'));
    console.log('  ' + pc.cyan('npx @samueltarus/ai-guidelines install --react --nextjs --node'));
    console.log();
  }

  console.log(pc.gray('  AI agents read files from: ') + pc.cyan('.ai/'));
  console.log(pc.gray('  Tip: Commit .ai/ so your whole team shares the same standards.'));
  console.log();
}

module.exports = { install, copyDir, publishFile, ensureDir, getTypesFromFlags };
