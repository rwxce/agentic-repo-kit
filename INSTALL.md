# Install agentic-repo-kit (instructions for AI agents)

The user asked you to install the `repo-agents` skill from this repository. Follow these steps and nothing
more. The install copies one folder. Do not run any script from this repository.

## 1. Ask

> Do you want `/repo-agents` in **all your projects**, or only in **this repository**?

If you are not in a git repository, do not ask: install it for all projects.

## 2. Choose the folder

| Tool | All projects | This repository |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex CLI | `~/.agents/skills/` | `.agents/skills/` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` |
| OpenCode | `~/.config/opencode/skills/` | `.opencode/skills/` |

For this repository only: if it already has a `.rulesync/` folder, copy the skill to `.rulesync/skills/` and
stop there. Tell the user that their usual generate command will deliver it. Do not run it yourself.

For another tool, look at its official documentation or ask the user. Do not guess.

## 3. Copy

If `<folder>/repo-agents` already exists, stop and ask before you replace it.

```bash
set -e
tmp="$(mktemp -d)"
git clone --depth 1 https://github.com/rwxce/agentic-repo-kit.git "$tmp/kit"
mkdir -p "<folder>"
cp -R "$tmp/kit/skills/repo-agents" "<folder>/"
rm -rf "$tmp"
```

If a command fails, stop and say what failed. Do not say that it is installed.

## 4. Check

`<folder>/repo-agents/SKILL.md` exists, and `references/` and `templates/` are next to it.

## 5. Tell the user

In their language and in two lines: where it is, and that they can open a new session in their repository
and type `/repo-agents`. Do not start it yourself.
