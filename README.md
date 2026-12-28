<p align="center"><img src="site/assets/logo.svg" width="96" height="96" alt=""></p>

<h1 align="center">agentic-repo-kit</h1>

<p align="center"><b>Agents and skills for your repository, written once.</b><br>
<a href="#install">Install</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="LICENSE">MIT License</a></p>

One skill, `/repo-agents`, that does two things:

1. **Proposes the agents and skills your repository needs**, each with the line of code or the file that
   justifies it.
2. **Writes them once with [rulesync](https://github.com/dyoshikawa/rulesync)**, so Claude Code, Codex CLI,
   Cursor, OpenCode and others read the same ones.

It asks first, and writes nothing until you say "go". It never replaces an agent file that you already
have without your yes.

> [!NOTE]
> This is a separate, smaller kit. It is not a new version of anything that was published under this name
> before, and it does not set up hooks, tests, CI or servers.

> [!WARNING]
> Early version. The step that writes the files with rulesync has not been tested from start to finish yet.
> Commit your work first, and read the changes before you keep them. Version 1.0.0 comes after that test.

## Why

Every coding tool wants its own files: `CLAUDE.md`, `AGENTS.md`, `.cursor/`, `.codex/`. Written by hand, they
end up saying different things. And a long list of agents and skills copied from somewhere else costs
context in every task without helping yours.

## How it works

| Step | What happens |
|---|---|
| Look | It reads the repository, without changing anything |
| Ask | Which tools you use, and what agents keep getting wrong |
| Propose | A table: what, why here, and which existing files change. Then it waits |
| Write | After your "go", in `.rulesync/`, and it generates the files of each tool |
| Check | The generated files are up to date, and what you had before is still there |

## What it can propose

**Agents:** an implementer for an area with its own rules, an interface implementer, a diff reviewer, a plan
reviewer and a reference for a difficult framework.

**Skills:** `plan-feature`, `interview-me`, `debugging`, `pr-review`, `pr-scope`, `verify-integration`,
`integrate-before-build`, `changelog-entry` and `reflect`.

An empty repository gets three things: the root rule, `plan-feature` and `reflect`. The rest waits for a
signal in the code.

## Install

Paste this into your coding agent:

```text
Install the repo-agents skill by following https://github.com/rwxce/agentic-repo-kit/blob/main/INSTALL.md
```

It copies one folder and runs no script. To do it by hand, copy `skills/repo-agents/` into your tool's skills
folder.

rulesync is not part of this repository. The skill installs it in your project as a development dependency,
at an exact version, and only if you agree.

## Use it

```text
/repo-agents          look, ask and propose
/repo-agents audit    the same, starting with the agent files you already have
```

## Credits

Two skills are adapted from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (MIT). The
full list is in [THIRD_PARTY.md](THIRD_PARTY.md). This project is not affiliated with rulesync or with the
tools it names.

## License

[MIT](LICENSE)
