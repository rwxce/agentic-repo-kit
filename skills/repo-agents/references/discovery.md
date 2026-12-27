# Discovery lenses

Launch the lenses that apply **in parallel**, as read-only subagents if your tool has them; otherwise do
them one by one. Add this to each one:

```text
READ-ONLY: do not edit files, install, or run anything that changes state. Every row cites file:line or
a config path. Write "unknown" when you did not verify it. Return only the table. Max 500 words.
```

## Lens 1. Stack and workflow

```text
Languages, frameworks and versions; package manager; database; test, lint and typecheck commands; where
the tests live; CI; branches and how changes are merged; number of contributors.
Return: Concern | Choice | Evidence.
```

## Lens 2. Sensitive paths

```text
Code that moves money, grants or checks access, stores or sends personal data, publishes something,
receives webhooks or runs scheduled jobs. For each: the entry points and the central helpers it uses.
Return: Area | Entry points | Helpers | Evidence.
```

## Lens 3. How things are built here

```text
Layers or modules and who may import whom; helpers that must be used instead of the raw API; repeated
conventions (errors, validation, naming, translations); external services and how they are tested.
Return: Rule | Where it applies | Evidence | Places that break it.
```

## Lens 4. Existing agent files (only if there are any)

```text
Read every rule, agent, skill and command in full. Report:
- conflicts: two files that say opposite things;
- stale facts: check paths, commands and names against the code;
- repeated or pasted text that could be loaded on demand;
- descriptions too vague to trigger;
- instructions that could reach production, publish, send email or expose secrets.
Return: File:line | Problem | Solution | Why.
```

Join the tables and drop the duplicates. This is the evidence for the proposal.
