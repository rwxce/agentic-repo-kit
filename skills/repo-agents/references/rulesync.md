# rulesync: write once, generate for every tool

[rulesync](https://github.com/dyoshikawa/rulesync) (MIT) turns one `.rulesync/` folder into the files that
each coding tool reads. This kit does not include its code.

The version this kit was written for is **53.1.0**. It changes often. Another version needs its own
review: read its [documentation](https://rulesync.dyoshikawa.com/) and changelog first.

## When

- Two or more tools, or likely to be: yes.
- One tool for good: offer its native files. They are simpler. The templates are written for rulesync, so take
  out `targets`, `root` and `globs`, and move what is under the tool's name (`claudecode:`) one level up.

## Install

Only after the user's yes:

1. Check that Node.js is recent enough: `npm view rulesync@53.1.0 engines`.
2. `npm install --save-dev --save-exact --ignore-scripts rulesync@53.1.0`, or the same with the
   repository's package manager. Commit the lockfile: some indirect dependencies are not pinned.
3. Add two scripts: `"rulesync": "rulesync generate"` and `"rulesync:check": "rulesync generate --check"`.
   If one of those names is taken, keep it and ask.
   Outside them, run it as `npx --no -- rulesync generate`. Plain `npx rulesync` can download another
   version.

Without a `package.json`, ask: a small private one only for this, or native files without rulesync.

## Limits

- Use only `generate`, `generate --dry-run` and `generate --check`. They do not need the network.
- Name each tool under `targets`. No `"*"`, and no `hermesagent`, which can write to the home folder.
  The same goes for `rulesync.local.jsonc`, which overrides `rulesync.jsonc`. With no tool named, rulesync
  writes only for `agentsmd`.
- `targets: ["*"]` at the top of an agent, skill or rule file is fine: it means every tool named in the config.
  If the user adds a tool later, that file goes to it too.
- No `--global`, and no output folder outside the repository.
- No `--delete` or `"delete": true`: it also removes agents and skills that people wrote by hand.
  No `--retire-targets` either: it deletes files.

## Files

```text
rulesync.jsonc                      which tools, which features
.rulesync/rules/*.md                rules; the one with "root: true" becomes CLAUDE.md, AGENTS.md...
.rulesync/subagents/*.md            agents
.rulesync/skills/<name>/SKILL.md    skills, with their own files next to them
```

Start from `templates/rulesync/rulesync.jsonc` and keep only the user's tools.

## A repository that already has agent files

**Generating overwrites a file that has the same path.** So the order matters:

1. The files are committed, so that git can bring them back.
2. Copy each one into `.rulesync/` before you generate: the root file to `rules/`, agents to
   `subagents/`, each skill folder to `skills/`. Keep the text as it is. Add only the frontmatter that
   rulesync needs, and put what belongs to one tool under that tool's name (`claudecode:`, `cursor:`...).
3. If `.rulesync/` already exists, work from it. Do not start again.
4. If two tools had different rules, show the differences and let the user decide.
5. Only then add the new agents and skills. A new one never takes the name of one that exists.

With `"preserveUnmanagedRuleContent": true`, rulesync writes its part of the root file between two marks
and keeps the rest. If you moved the old text to `.rulesync/`, it would appear twice: say it, and remove
the old copy only with the user's yes.

## Generate

```bash
npx --no -- rulesync generate --dry-run   # shows what it would write
npx --no -- rulesync generate
npx --no -- rulesync generate --check     # exit code 1 if the generated files are out of date
```

Read the dry run in full. It says "Would write" for a new file and also for one that already exists, so it
does not warn that a file written by hand will be overwritten. Compare its list with the files that git
tracks. For each one that already exists:

1. Keep a copy in a new temporary folder outside the repository.
2. Generate, and compare the result with the copy, line by line.
3. If something is missing or different and the user did not approve it, put the copy back and say it.

A change to a file that is not in the approved list stops the work before you generate.

A tool may not support a feature. Say it in the proposal; do not turn on simulated features without
asking.
