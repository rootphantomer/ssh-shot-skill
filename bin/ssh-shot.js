#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const script = path.join(root, 'scripts', 'ssh_shot.py');
const venvPython = path.join(root, '.venv', 'bin', 'python');

function isExecutable(file) {
  try {
    fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function onPath(command) {
  return spawnSync(command, ['--version'], { stdio: 'ignore' }).status === 0;
}

const python = isExecutable(venvPython) ? venvPython : onPath('python3') ? 'python3' : 'python';
if (python === 'python' && !onPath('python')) {
  console.error('[!] 找不到 Python 3.9+；先运行 ssh-shot-install');
  process.exit(1);
}

const result = spawnSync(python, [script, ...process.argv.slice(2)], {
  cwd: process.cwd(),
  stdio: 'inherit'
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
