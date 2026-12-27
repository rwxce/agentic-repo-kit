<!-- TEMPLATE: planning. Fill the sensitive areas and the agent names. -->
---
name: plan-feature
description: >-
  Plan a new feature before any code: who already uses what it touches, what the official docs offer, what
  could go wrong and how it will be checked. Use when the user asks for something new ("add", "build", "let
  users..."). Not for questions, one-line fixes or text changes.
targets: ["*"]
---

# Plan a feature

This skill plans. It writes no code and ends when the user says "go".

## 1. Size

| Size | When | Do |
|---|---|---|
| Small | one area, nobody else reads what changes | steps 4 to 6, in a few lines |
| Normal | it changes something that other code reads | all the steps |
| Big | it touches <sensitive areas>, or several areas | all, with a review in a fresh context (`plan-reviewer`, if it exists) |

In doubt, the bigger one. Say the size and why in the first line. If you do not know who it is for or what
success looks like, ask first, one question at a time, with your guess.

## 2. Who uses it already

List what the feature creates or changes: data, states, roles, routes, messages. For each one, search who
reads or writes it and which of their assumptions would break. Table: `file:line | who | what breaks`.

## 3. Docs first

For each external service or known capability, read the official docs and write:
`Docs checked: <url>. Already does it? yes, no or partly`. If the plan depends on something that only a
trial can prove, say it and ask before you try it.

## 4. The plan

1. Three lines: what changes for the user.
2. Files that change and how.
3. What you ruled out and why.
4. The cases that are not the happy one: empty, error, twice, old data, no permission.
5. What only the user can do (accounts, keys, payments) and before which step.

## 5. What must stay true

Short sentences that can be checked ("a guest never sees another guest's bookings"). Say which test or which
manual check covers each one.

## 6. Questions

Ask everything that would stop the work later, each with a recommendation. Then wait for the "go". A
question from the user is not a "go": answer it and show only what changed.
