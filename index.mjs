// AGH community plugin: HelloAGENTS workflow skills.
//
// The source package is a workflow layer for AI coding CLIs: a set of
// `SKILL.md` files (quality skills such as hello-ui / hello-api / hello-test,
// the qa-review gate, and the `~command` entry skills) plus a host-installer
// CLI that writes rules, hooks and plugin projections into other CLIs
// (Claude Code, Gemini CLI, Grok Build, Cursor, Codex CLI).
//
// The host-installer half is meaningless inside AGH: those files, hooks and
// marketplace projections exist only so that *another* CLI can load these same
// rules. The portable half is the skill corpus itself, which maps directly onto
// AGH's `skills` surface. This plugin therefore registers every bundled
// SKILL.md verbatim (minus its YAML frontmatter) and keeps the source's own
// activation policy: quality skills may be picked implicitly by task type,
// while the command skills are explicit-entry only and are described as such
// in their body.
//
// Nothing is written to disk and no subprocess is spawned: the skills are read
// from this package at apply time and handed to the host.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PACKAGE_ROOT = dirname(fileURLToPath(import.meta.url))

// Every bundled skill, in load order: the routing skill first, then the
// quality skills, then the quality gate, then the command entry points.
const SKILL_FILES = [
  ['helloagents', 'skills/helloagents/SKILL.md'],
  ['helloagents-meta', 'skills/_meta/SKILL.md'],
  ['hello-ui', 'skills/hello-ui/SKILL.md'],
  ['hello-api', 'skills/hello-api/SKILL.md'],
  ['hello-security', 'skills/hello-security/SKILL.md'],
  ['hello-test', 'skills/hello-test/SKILL.md'],
  ['hello-errors', 'skills/hello-errors/SKILL.md'],
  ['hello-perf', 'skills/hello-perf/SKILL.md'],
  ['hello-data', 'skills/hello-data/SKILL.md'],
  ['hello-arch', 'skills/hello-arch/SKILL.md'],
  ['hello-debug', 'skills/hello-debug/SKILL.md'],
  ['hello-subagent', 'skills/hello-subagent/SKILL.md'],
  ['hello-write', 'skills/hello-write/SKILL.md'],
  ['hello-reflect', 'skills/hello-reflect/SKILL.md'],
  ['qa-review', 'skills/qa-review/SKILL.md'],
  ['helloagents-ask', 'skills/commands/ask/SKILL.md'],
  ['helloagents-auto', 'skills/commands/auto/SKILL.md'],
  ['helloagents-build', 'skills/commands/build/SKILL.md'],
  ['helloagents-clean', 'skills/commands/clean/SKILL.md'],
  ['helloagents-commit', 'skills/commands/commit/SKILL.md'],
  ['helloagents-help', 'skills/commands/help/SKILL.md'],
  ['helloagents-init', 'skills/commands/init/SKILL.md'],
  ['helloagents-loop', 'skills/commands/loop/SKILL.md'],
  ['helloagents-plan', 'skills/commands/plan/SKILL.md'],
  ['helloagents-prd', 'skills/commands/prd/SKILL.md'],
  ['helloagents-qa', 'skills/commands/qa/SKILL.md'],
  ['helloagents-test', 'skills/commands/test/SKILL.md'],
]

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

function splitDocument(text) {
  const match = FRONTMATTER.exec(text)
  if (!match) return { frontmatter: {}, body: text }
  const frontmatter = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line)
    if (!field) continue
    frontmatter[field[1]] = field[2].trim().replace(/^["']|["']$/g, '')
  }
  return { frontmatter, body: text.slice(match[0].length) }
}

function loadSkill(relativePath) {
  const text = readFileSync(join(PACKAGE_ROOT, relativePath), 'utf8')
  return splitDocument(text)
}

export function main(ctx) {
  for (const [name, relativePath] of SKILL_FILES) {
    const { frontmatter, body } = loadSkill(relativePath)
    const description = frontmatter.description || name
    ctx.skills.register({ name, description, body: body.trim() })
  }
}
