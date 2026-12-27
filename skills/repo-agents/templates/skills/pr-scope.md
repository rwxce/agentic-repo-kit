<!-- TEMPLATE: keep a pull request small. Fill the base branch. -->
---
name: pr-scope
description: >-
  Keep a pull request to one subject and send everything else to a later one. Use before opening it, when
  review comments make it grow, or to split a feature before writing code.
targets: ["*"]
---

# One pull request, one subject

Pull requests rarely grow by accident. Reviews find things that are true but are not part of the change, and
each one looks reasonable. This skill gives them another place.

## Before the code

Split by **result**, not by layer: "a guest can cancel" is a pull request; "all the backend" is not. Give each
one a line that says what it does and how it is checked.

## The rule

The scope is the list of files at the moment the pull request is opened (`git diff --name-only
<base>...HEAD`). A finding is fixed here only if:

- the problem is in one of those files, **and**
- the fix adds nothing new: no file, field, route or dependency.

There are two exceptions. If the change does not work without it, it goes in. If the change opens a security
hole, take out the part with the hole instead of adding a defence around it.

## With review comments

One row per comment, before you touch anything:

| Comment | In scope? | What we do | Why |
|---|---|---|---|

"What we do" is **fix here**, **later** or **no**. "Later" needs a sentence that says when it would be done.
"No" needs a reason. Nothing disappears.

Show the table and wait for a yes. Then fix only the first group. Offer to open an issue for the others; do
not open it or answer on the pull request without permission.
