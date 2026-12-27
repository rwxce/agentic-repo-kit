# Contributing

Thank you for helping. This kit does two things: it proposes agents and skills, and it writes them with
rulesync. A change that adds a third one will probably not be merged.

- **Small fixes:** open a pull request.
- **A new agent or skill:** open an issue first. Say which problem it prevents and which signal in a
  repository would justify proposing it.

## Branches

| Branch | What it holds |
|---|---|
| `dev` | the work; pull requests go here |
| `stage` | the next version, while it is tested |
| `main` | the last version, tagged; what people install |

`stage` takes only a `release/vX.Y.Z` branch with the exact content of `dev`, squashed. `main` takes no pull
requests: it moves forward to the release that already passed in `stage`, and gets the tag `vX.Y.Z`. A tag
never moves, and a fix also starts in `dev`.

## Checks

You need a recent Node.js. There is nothing to install.

```bash
node --test tests/*.test.mjs
node site/build.mjs           # after a change in site/text.mjs or site/build.mjs
```

The website's pages are generated: edit `site/text.mjs` (the words, in three languages) or
`site/build.mjs` (the layout), never the `index.html` files.

Material from someone else keeps its credit next to the text and in `THIRD_PARTY.md`.
