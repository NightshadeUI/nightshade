import {
    appendFileSync,
    cpSync,
    existsSync,
    lstatSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    readlinkSync,
    rmSync,
    symlinkSync,
    writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface MethodologyIssue {
    path: string;
    message: string;
}

interface InstallationChange extends MethodologyIssue {
    apply(): void;
}

const SKILL = '.agents/skills/nightshade';
const RULES = '.agents/nightshade/RULES.md';
const BEGIN = '<!-- nightshade-methodology:begin -->';
const END = '<!-- nightshade-methodology:end -->';
const SECTION = new RegExp(`^${BEGIN}\\r?\\n[\\s\\S]*?^${END}(?=\\r?$)`, 'm');

/** Keeps Nightshade's rules and skill current alongside project and Flexent instructions. */
export class Methodology {

    constructor(
        readonly rootDir: string,
        readonly packageDir = fileURLToPath(new URL('../..', import.meta.url)),
    ) {}

    get rules(): string {
        return readFileSync(join(this.packageDir, 'AGENTS.md'), 'utf8').trim();
    }

    sync(): string[] {
        const changes = this.listChanges();
        for (const change of changes) {
            change.apply();
        }
        return changes.map(change => join(this.rootDir, change.path));
    }

    check(): MethodologyIssue[] {
        return this.listChanges().map(({ path, message }) => ({
            path,
            message,
        }));
    }

    renderAgents(current: string): string {
        return this.renderBlock(current, this.renderLinkedRules('.agents/skills'));
    }

    renderRules(): string {
        return this.renderLinkedRules('../skills') + '\n';
    }

    renderCursorRule(skills = '../skills'): string {
        const header = '---\ndescription: Nightshade methodology\nalwaysApply: true\n---\n\n';
        return header + this.renderLinkedRules(skills) + '\n';
    }

    private renderLinkedRules(skills: string) {
        return this.rules.replaceAll('](skills/', '](' + skills + '/');
    }

    private renderBlock(current: string, rules: string) {
        const newline = current.includes('\r\n') ? '\r\n' : '\n';
        const block = [BEGIN, rules, END].join('\n').replaceAll('\n', newline);
        if (SECTION.test(current)) {
            return current.replace(SECTION, () => block);
        }
        const legacyPointer = /^\[Nightshade\] Follow [^\r\n]+/m;
        if (legacyPointer.test(current)) {
            return current.replace(legacyPointer, () => block);
        }
        let prefix = current;
        if (prefix && !prefix.endsWith('\n')) {
            prefix += newline;
        }
        if (prefix && !prefix.endsWith(newline + newline)) {
            prefix += newline;
        }
        return prefix + block + newline;
    }

    private listChanges() {
        const changes: InstallationChange[] = [];
        this.planSkill(changes, SKILL);
        this.planSkill(changes, '.claude/skills/nightshade', '../../' + SKILL);
        this.planFile(changes, RULES, this.renderRules());
        this.planFile(changes, '.claude/rules/nightshade.md', this.renderLinkedRules('../../.agents/skills') + '\n');
        this.planFile(changes, '.cursor/rules/nightshade.mdc', this.renderCursorRule('../../.agents/skills'));
        this.planInstructions(changes, 'AGENTS.md', current => this.renderAgents(current));
        this.planInstructions(changes, '.github/copilot-instructions.md', current =>
            this.renderBlock(current, this.renderLinkedRules('../.agents/skills')));
        this.planInstructions(changes, 'GEMINI.md', current =>
            /^@(?:\.\/)?AGENTS\.md\s*$/m.test(current) ? current : this.renderBlock(current, '@./AGENTS.md'));
        if (!existsSync(join(this.rootDir, 'CLAUDE.md'))) {
            this.planInstructions(changes, 'CLAUDE.md', current => current || '@AGENTS.md\n');
        }
        return changes;
    }

    private planInstructions(changes: InstallationChange[], path: string, render: (current: string) => string) {
        const file = join(this.rootDir, path);
        const read = () => existsSync(file) ? readFileSync(file, 'utf8') : '';
        const original = read();
        if (render(original) === original) {
            return;
        }
        changes.push({
            path,
            message: 'instructions are missing or stale',
            apply: () => {
                mkdirSync(dirname(file), { recursive: true });
                // A sibling package's npm hook can add instructions while this one installs the skill.
                const current = read();
                const next = render(current);
                if (next === current) {
                    return;
                }
                if (next.startsWith(current)) {
                    appendFileSync(file, next.slice(current.length));
                } else {
                    writeFileSync(file, next);
                }
            },
        });
    }

    private planFile(changes: InstallationChange[], path: string, content: string) {
        const file = join(this.rootDir, path);
        const info = lstatSync(file, { throwIfNoEntry: false });
        if (info?.isFile() && readFileSync(file, 'utf8') === content) {
            return;
        }
        changes.push({
            path,
            message: 'rules are missing or stale',
            apply: () => {
                mkdirSync(dirname(file), { recursive: true });
                // Earlier releases linked the Claude rule to RULES.md. Each now has its own relative skill links.
                if (info?.isSymbolicLink()) {
                    rmSync(file);
                }
                writeFileSync(file, content);
            },
        });
    }

    private planSkill(changes: InstallationChange[], path: string, link?: string) {
        const target = join(this.rootDir, path);
        const source = join(this.packageDir, 'skills/nightshade');
        const info = lstatSync(target, { throwIfNoEntry: false });
        if (info?.isSymbolicLink() ? link === readlinkSync(target) : this.sameTree(source, target)) {
            return;
        }
        changes.push({
            path,
            message: 'skill is missing or stale',
            apply: () => {
                rmSync(target, { recursive: true, force: true });
                mkdirSync(dirname(target), { recursive: true });
                if (link) {
                    try {
                        symlinkSync(link, target, 'dir');
                        return;
                    } catch (error: any) {
                        if (!['EPERM', 'EACCES', 'ENOSYS'].includes(error?.code)) {
                            throw error;
                        }
                    }
                }
                cpSync(source, target, { recursive: true });
            },
        });
    }

    private sameTree(source: string, target: string): boolean {
        if (!lstatSync(target, { throwIfNoEntry: false })?.isDirectory()) {
            return false;
        }
        const entries = readdirSync(source, { withFileTypes: true });
        return entries.length === readdirSync(target).length && entries.every(entry => {
            const original = join(source, entry.name);
            const installed = join(target, entry.name);
            if (entry.isDirectory()) {
                return this.sameTree(original, installed);
            }
            return lstatSync(installed, { throwIfNoEntry: false })?.isFile() &&
                readFileSync(original).equals(readFileSync(installed));
        });
    }

}
