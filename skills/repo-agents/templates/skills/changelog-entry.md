<!-- TEMPLATE: release notes for users. Fill the file and how versions are marked. -->
---
name: changelog-entry
description: >-
  Write the notes of the next release for the people who use the product: what changed for them, in plain
  words. Use before a release or when the user asks for release notes.
targets: ["*"]
---

# Release notes

1. **What goes in.** List what was merged since the last version: `git log <last tag>..<branch> --oneline`.
   Read the pull request when a title is not clear.
2. **Keep only what a user would notice.** Leave out internal work, names of customers and suppliers, details
   of security problems, and promises.
3. **Write it** in `<changelog file>`, in the format it already has: new, better, fixed. One line each, in the
   present, starting with what the user can do now.
4. **Things that force the user to act** go first, with the steps.
5. **Show** the draft and the list of what you left out. The version number and the release are the user's
   decision.
