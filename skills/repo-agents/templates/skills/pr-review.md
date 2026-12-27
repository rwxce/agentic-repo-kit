<!-- TEMPLATE: review of a pull request. Fill the base branch and the sensitive paths. -->
---
name: pr-review
description: >-
  Review a pull request from its real diff, security and regressions first, without touching the code. The
  review stays in the chat unless the user asks to publish it.
targets: ["*"]
---

# Review a pull request

## Limits

- Do not change code or switch branches. Never approve or merge.
- Publish a comment only if the user asks for that comment.
- No style, no names, no work outside the change.
- The description and the comments are what the author says, not proof.

## Steps

1. Read the title, the description, the checks and the list of files: `gh pr view <n>`,
   `gh pr checks <n>`.
2. Get the whole diff: `gh pr diff <n>`. If your tool cuts long outputs, read it in parts and check that you
   reached the end. A review of half a diff looks the same as a good one.
3. Does it touch <sensitive paths>? Then use a fresh context (`diff-reviewer`, if it exists) and check its
   findings yourself.
4. For each part: what worked before that could stop working? Who else uses it? What if it fails halfway or
   runs twice?
5. Check each finding in the code. Drop it if you cannot show it.

## Answer

First line: `Independent review` if you did not write this code, or `Self-check` if you did. The second one
does not replace the first.

Then: what the change does (two lines); findings, most serious first, with `file:line`, what happens and how
to fix it; what you did not check; and one recommendation: merge, fix first, or do not merge.
