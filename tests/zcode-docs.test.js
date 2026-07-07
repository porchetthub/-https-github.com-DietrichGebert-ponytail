#!/usr/bin/env node
// ZCode support is documentation-backed: the host already reads AGENTS.md and
// imports external skills/commands, so the repo should not grow a speculative
// adapter file until ZCode publishes a concrete project-file API for it.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const README = 'README.md';
const PORTABILITY_DOC = 'docs/agent-portability.md';
const ZCODE_HEADING = '### ZCode';
const ZCODE_TABLE_CELL = '| ZCode | `AGENTS.md`, `skills/`, `commands/` |';
const ZCODE_COMMAND_IMPORT = 'import commands from this repo';
const ZCODE_SKILL_IMPORT = 'import skills from this repo';
const ZCODE_AGENTS_FILE = 'AGENTS.md';
const ZCODE_COMMANDS_PATH = 'commands/';
const ZCODE_SKILLS_PATH = 'skills/';

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

test('README documents the verified ZCode setup path', () => {
  const readme = read(README);

  assert.ok(readme.includes(ZCODE_HEADING), 'README must have a ZCode install section');
  assert.ok(readme.includes(ZCODE_AGENTS_FILE), 'README must mention ZCode reads AGENTS.md');
  assert.ok(readme.includes(ZCODE_COMMAND_IMPORT), 'README must explain command import');
  assert.ok(readme.includes(ZCODE_SKILL_IMPORT), 'README must explain skill import');
});

test('agent portability table records ZCode as a thin adapter', () => {
  const portability = read(PORTABILITY_DOC);

  assert.ok(portability.includes(ZCODE_TABLE_CELL), 'portability table must list ZCode');
  assert.ok(portability.includes(ZCODE_AGENTS_FILE), 'portability docs must list AGENTS.md');
  assert.ok(portability.includes(ZCODE_COMMANDS_PATH), 'portability docs must list commands/');
  assert.ok(portability.includes(ZCODE_SKILLS_PATH), 'portability docs must list skills/');
});
