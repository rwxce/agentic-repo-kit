<!-- TEMPLATE: use or build. Fill "Already decided" from the docs of the repository. -->
---
name: integrate-before-build
description: >-
  Before building auth, payments, email, search, queues, uploads, notifications or analytics, compare the
  services and packages that already do it with building it. Use when a plan needs one of these or the user
  asks "should we build it or use something?".
targets: ["*"]
---

# Use it or build it

The first version is the cheap part. Then come retries, abuse, rules and maintenance.

Skip it for what makes the product different, and for what is already decided below.

1. **Say the need** in one line, with numbers (users, messages per month) and hard limits (budget, where the
   data may live).
2. **Find two options or more**, plus "build it". Start with the platform you already use.
3. **Fill the table** from the official pages, with the date you read them. Values, not stars.

   | Option | Price at our size, and at 10 times | Free part, and what happens after it | Covers it? | How hard to leave | Where the data lives | Last release |
   |---|---|---|---|---|---|---|

4. **Remove** the ones that break a hard limit. Compare the rest in a few sentences and recommend one. If it is
   a tie, the easiest to leave.
5. **Write the decision** and its reason where this repository keeps them.

Do not sign up, install or connect anything without a yes. Keys never go in the repository.

## Already decided

- <capability>: <choice> (`<document>`)
