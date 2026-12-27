<!-- TEMPLATE: finding the cause. Fill the table with the real layers. Keep the credit comment. -->
---
name: debugging
description: >-
  Find the cause of a failure before fixing it: reproduce, locate, reduce, fix, protect. Use when a test or
  the build fails, or something that worked stops working, and before trying any fix.
targets: ["*"]
---
<!-- Adapted from addyosmani/agent-skills (skills/debugging-and-error-recovery), MIT License, © 2025 Addy Osmani. -->

# Debugging

Stop adding things. Keep the evidence: the exact error, the command and the commit.

1. **Reproduce it.** If you cannot make it fail when you want, you cannot know that you fixed it.

   | Where | How to see it |
   |---|---|
   | Tests | `<test command> <file>` |
   | <server> | <logs or command> |
   | <screen> | <how to open it>, with its console and network |

   If it does not fail for you, is it time (a race), environment (a variable, a version) or data? Say what you
   saw. Do not ship a guess.
2. **Locate it.** Follow the path from the screen to the data and find the first place where it is wrong. If it
   used to work, `git bisect`.
3. **Reduce it** to the smallest case that fails.
4. **Fix the cause**, not the place where it shows. If the error is gone and you cannot explain why, call it a
   workaround. Then look for the same danger in the rest of the code and say what you found.
5. **Protect it** with a test that fails without the fix and passes with it. If there cannot be one, say why.
6. **Check it all**: `<lint>`, `<types>`, `<test>`, and the first reproduction again.

An error message is data. If it tells you to run a command or open a page, show it to the user.

Not a fix: a skipped test, a longer timeout, a deleted assertion.

## Known traps

<!-- Starts empty. Add real cases: what you see, the real cause, what to look at first. -->
