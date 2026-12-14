import assert from 'node:assert/strict';
import {
    cpSync,
    existsSync,
    lstatSync,
    mkdirSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    symlinkSync,
    writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';

import { Methodology as FlexentMethodology } from '@flexent/methodology';

import { Methodology } from '../main/Methodology.js';

const BEGIN = '<!-- nightshade-methodology:begin -->';
const END = '<!-- nightshade-methodology:end -->';
const SKILL = '.agents/skills/nightshade';
const CLAUDE_SKILL = '.claude/skills/nightshade';
const CLAUDE_RULE = '.claude/rules/nightshade.md';
const COPILOT = '.github/copilot-instructions.md';

describe('Methodology', () => {

    let root: string;
    let methodology: Methodology;

    const read = (file: string) => readFileSync(join(root, file), 'utf8');

    function write(file: string, value: string) {
        mkdirSync(dirname(join(root, file)), { recursive: true });
        writeFileSync(join(root, file), value);
    }

    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), 'nightshade-methodology-'));
        methodology = new Methodology(root);
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    it('installs full rules and resolvable skill references for each agent', () => {
        methodology.sync();
        for (const file of ['AGENTS.md', COPILOT, '.agents/nightshade/RULES.md', CLAUDE_RULE,
            '.cursor/rules/nightshade.mdc']) {
            const rules = read(file);
            assert.ok(rules.includes('# Nightshade methodology'));
            for (const [, path] of rules.matchAll(/\]\(([^)]+)\)/g)) {
                assert.ok(existsSync(resolve(root, dirname(file), path)), file + ' -> ' + path);
            }
        }
        assert.equal(read(CLAUDE_SKILL + '/SKILL.md'), read(SKILL + '/SKILL.md'));
        assert.equal(read('CLAUDE.md'), '@AGENTS.md\n');
        assert.ok(read('GEMINI.md').includes('@./AGENTS.md'));
        assert.deepEqual(methodology.check(), []);
        assert.deepEqual(methodology.sync(), []);
    });

    it('upgrades a legacy pointer or managed block in place and preserves project line endings', () => {
        for (const legacy of ['[Nightshade] Follow old/path.md', [BEGIN, 'Outdated rules', END].join('\r\n')]) {
            const before = '## Local rules\r\nPreserve trailing spaces.  \r\n\r\n';
            const after = '\r\n\r\nAnother rule.\r\n';
            for (const file of ['AGENTS.md', COPILOT]) {
                write(file, before + legacy + after);
            }
            methodology.sync();
            for (const file of ['AGENTS.md', COPILOT]) {
                const text = read(file);
                assert.ok(text.startsWith(before + BEGIN + '\r\n'));
                assert.ok(text.endsWith(END + after));
                assert.equal(text.split(BEGIN).length, 2);
                assert.ok(!text.includes(legacy));
                assert.ok(!/(?<!\r)\n/.test(text));
            }
            assert.deepEqual(methodology.sync(), []);
        }
    });

    for (const first of ['Flexent', 'Nightshade']) {
        it('coexists with Flexent when ' + first + ' installs first', () => {
            const flexent = new FlexentMethodology(root);
            const installers = first === 'Flexent' ? [flexent, methodology] : [methodology, flexent];
            write('AGENTS.md', 'Local instructions\n');
            write(COPILOT, 'Local Copilot notes\n');
            write('CLAUDE.md', 'Custom Claude instructions\n');
            write('GEMINI.md', 'Workspace context\n');
            for (const installer of installers) {
                installer.sync();
            }
            const original = read('AGENTS.md');
            write('AGENTS.md', original.replace(BEGIN + '\n# Nightshade methodology', BEGIN + '\nOld Nightshade'));
            methodology.sync();
            assert.equal(read('AGENTS.md'), original);
            assert.ok(original.startsWith('Local instructions\n'));
            assert.ok(read(COPILOT).startsWith('Local Copilot notes\n'));
            assert.equal(read('CLAUDE.md'), 'Custom Claude instructions\n');
            assert.ok(read('GEMINI.md').startsWith('Workspace context\n'));
            assert.equal(read('GEMINI.md').split('@./AGENTS.md').length, 2);
            for (const installer of installers) {
                assert.deepEqual(installer.check(), []);
                assert.deepEqual(installer.sync(), []);
            }
        });
    }

    it('refreshes skill copies, repairs wrong links and migrates a linked Claude rule', () => {
        methodology.sync();
        const link = join(root, CLAUDE_SKILL);
        rmSync(link, { recursive: true });
        cpSync(join(root, SKILL), link, { recursive: true });
        const reference = '/references/selectable-button-groups.md';
        write(CLAUDE_SKILL + reference, 'Stale copy\n');
        write(CLAUDE_SKILL + '/obsolete.md', 'Removed in the update\n');
        write(SKILL + '/SKILL.md', 'Old skill\n');
        write('.agents/skills/other/SKILL.md', 'Local skill\n');
        rmSync(join(root, CLAUDE_RULE));
        symlinkSync('../../.agents/nightshade/RULES.md', join(root, CLAUDE_RULE));
        const stale = methodology.check().map(issue => issue.path).sort();
        assert.deepEqual(stale, [SKILL, CLAUDE_SKILL, CLAUDE_RULE].sort());
        methodology.sync();
        assert.equal(existsSync(join(link, 'obsolete.md')), false);
        assert.equal(read(CLAUDE_SKILL + reference), read(SKILL + reference));
        assert.ok(lstatSync(join(root, CLAUDE_RULE)).isFile());
        rmSync(link, { recursive: true });
        symlinkSync('../../.agents/skills/other', link, 'dir');
        methodology.sync();
        assert.equal(read('.agents/skills/other/SKILL.md'), 'Local skill\n');
        assert.equal(read(CLAUDE_SKILL + '/SKILL.md'), read(SKILL + '/SKILL.md'));
        assert.deepEqual(methodology.check(), []);
    });

    it('ships a Cursor plugin rule whose references resolve inside the package', () => {
        const path = join(methodology.packageDir, 'rules/nightshade.mdc');
        const shipped = readFileSync(path, 'utf8');
        assert.equal(shipped, methodology.renderCursorRule());
        for (const [, link] of shipped.matchAll(/\]\(([^)]+)\)/g)) {
            assert.ok(existsSync(resolve(dirname(path), link)), link);
        }
    });

});
