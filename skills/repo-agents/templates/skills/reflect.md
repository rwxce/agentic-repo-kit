<!-- TEMPLATE: learn from corrections. Fill the generate command, or remove rulesync if it is not used. -->
---
name: reflect
description: >-
  Turn a correction from the user into something that lasts, so that it does not have to be repeated. Use after
  "I told you", "always", "never", "not like that" or a reverted change, and when the user runs /reflect.
targets: ["*"]
---

# Learn from a correction

First do what the user asked. Then:

1. **Write the correction as a rule**, not as a story: "ask before adding a dependency".
2. **Is it worth keeping?** Yes, if it happened before, if the user said "always" or "never", or if it would
   change other tasks. If not, say nothing.
3. **Is it already written?** Then it was ignored, and writing it again will not help: go to step 4.
4. **Can a machine catch it?** A type, a lint rule or a test beats a sentence. Offer it, and show that it fails
   with the original mistake.
5. **If it needs words**, one or two lines in the smallest place that works: the agent of that area, the skill
   of that task, or the root rule if it applies to everything.
6. **Propose the exact change and wait for a yes.** Edit `.rulesync/`, never the generated files, and run
   `<generate command>`.

Do not remove or soften a rule because it was in the way. Show the conflict instead.
