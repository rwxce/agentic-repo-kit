# Third-party skills worth knowing

Links only: this kit does not include them. Propose one only when its signal is in the repository.

| Signal | Skill | Version read | License |
|---|---|---|---|
| The user wants the smallest possible change every time | [ponytail](https://github.com/DietrichGebert/ponytail) | `v5.3.3` | MIT |
| Auth, money, personal data or a public API | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | commit `c1c8a8c` | MIT |
| Load tests with k6 | [grafana/skills](https://github.com/grafana/skills), folder `skills/grafana-k6/k6` | commit `6d3fe04` | Apache-2.0 |
| Marketing pages | [taste-skill](https://github.com/Leonxlnx/taste-skill) | `v2.5.1` | MIT (its photographs have their own licenses) |
| Short, direct answers in the chat | [i-have-adhd](https://github.com/ayghri/i-have-adhd) | `v0.4.1` | MIT |

A skill is instructions that an agent will follow, sometimes with scripts. Before you install one:

1. Read `SKILL.md`, every file it points to, and any script or hook, on the web. Do not run its installer.
2. Tell the user in one paragraph what it runs and what it can reach (network, files, secrets).
3. After the yes, copy that exact version into `.rulesync/skills/<name>/` with its license and a line
   with its source.
