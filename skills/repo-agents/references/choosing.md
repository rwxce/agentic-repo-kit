# From signals to agents and skills

No signal, no artifact. Fewer good files beat many: each one costs context and has to be kept up to date.

## Where something belongs

| It is... | Put it in |
|---|---|
| needed in almost every task | the root rule, in one or two lines |
| a procedure for one kind of task | a skill |
| "how we build X here" for one area | that area's agent, under `## Build rules` |
| checkable by a machine | not here: tell the user that a lint rule or a test would hold it better |

## The base

| Case | Propose |
|---|---|
| Empty repository | the root rule, `plan-feature` and `reflect`. No agents yet: there are no build rules to give them |
| Code | the root rule, `reflect`, and the rows below with a signal |

## Agents

| Signal | Agent | Template |
|---|---|---|
| An area with 5 or more build rules of its own | an implementer for that area | `implementer.md` |
| A user interface with 5 or more build rules, and design skills to choose from | a UI implementer that routes to them | `ui-router.md` |
| Auth, money, personal data or public endpoints, and changes that are reviewed | a diff reviewer | `diff-reviewer.md` |
| Features that touch several areas | a plan reviewer | `plan-reviewer.md` |
| A framework whose API models often get wrong | a reference agent, only to be consulted | `api-reference.md` |
| An area with fewer than 5 rules | none: put them in the root rule | |

Give reviewers the strongest model and read-only tools; implementers can use a cheaper one. Name models
only for the tools that the user has.

## Skills

| Signal | Skill |
|---|---|
| New features are built here | `plan-feature` |
| Always: it is how the rest improves | `reflect` |
| Tests, and more than one layer | `debugging` |
| Requests that arrive incomplete | `interview-me` |
| Pull requests | `pr-review` |
| Pull requests that keep growing during review | `pr-scope` |
| External services, webhooks, jobs or a user interface | `verify-integration` |
| The product needs auth, payments, email, search, queues or uploads | `integrate-before-build` |
| Releases that users read about | `changelog-entry` |
| A repeated procedure in the docs or scripts (release, seed data...) | a skill of its own, written from that source |

## Existing files

- An agent or skill that already covers the signal wins. Propose a change to it, not a second one.
- Two files on the same subject: show both and let the user choose.
- Never shorten or remove a file by its title. Read each block and show
  `block | keep, change or remove | why`. In doubt, keep.
