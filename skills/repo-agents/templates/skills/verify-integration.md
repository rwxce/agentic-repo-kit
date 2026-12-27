<!-- TEMPLATE: check the real effect. One row per service of the repository; delete the examples. -->
---
name: verify-integration
description: >-
  Check that a change works for real: run the true path and look at the effect on the other side (<services>)
  and on the screen. Use before saying "done" when a change touches an external service, a webhook, a job or
  something users see.
targets: ["*"]
---

# Check the real effect

Tests with fake services prove that the code runs. They do not prove that the message arrives or that the
screen looks right.

1. **Before the code**, write what you expect: "when X happens, I will see Y in Z". Include what fails, what
   repeats and what comes late. Say which access you need, and ask for it now.
2. **Run the real path**, only in a test environment and with made-up data. Check which environment it is
   before you start. Never production.
3. **Look at the other side:**

   | Service | How to trigger it | Where to look | How to make it fail | Never |
   |---|---|---|---|---|
   | Payments (test mode) | buy in the app | the provider's test panel | send the webhook twice | real cards or keys |
   | Email | the user gives an address | the provider's log | an address that bounces | write to real users |
   | <service> | | | | |

4. **Look at the screen** on a phone, a tablet and a computer: empty, loading, error and full, in the longest
   language.
5. **Clean up** the test data and stop what you started.

## Answer

One line per case: what, result (`passed`, `failed`, `not run`), the commit and the proof (screenshot, id,
output). Something you did not see is `not run`, never `passed`.
