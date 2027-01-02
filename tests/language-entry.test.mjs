import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { runInNewContext } from "node:vm"

const source = readFileSync(new URL("../site/language-entry.js", import.meta.url), "utf8")
const ROOT = "https://example.org/site/"

// Runs the real file against a small fake page: where it was sent (null = stays), what it saved, and the switcher.
function visit(path, { languages = ["en"], store = new Map(), page = "en" } = {}) {
  let sentTo = null
  const listeners = {}
  runInNewContext(source, {
    URL,
    URLSearchParams,
    navigator: { languages },
    performance: { getEntriesByType: () => [{ type: "navigate" }] },
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    location: Object.assign(new URL(path, ROOT), { replace: (to) => { sentTo = to.replace(ROOT, "/") } }),
    document: {
      referrer: "",
      currentScript: { src: `${ROOT}language-entry.js` },
      documentElement: { lang: page, style: {} },
      querySelectorAll: () => ["en", "ca", "es", "x-default"].map((hreflang) => ({ hreflang })),
      addEventListener: (type, fn) => { listeners[type] = fn },
    },
  })
  const press = (code, type, button) => listeners[type]?.({ type, button, target: { closest: () => ({ dataset: { lang: code } }) } })
  return { sentTo, press }
}

test("?lang=en keeps the English page, whatever the browser says and what was saved", () => {
  const store = new Map([["lang:/site/", "es"]])
  assert.equal(visit("?lang=en", { languages: ["ca"], store }).sentTo, null)
  assert.equal(store.get("lang:/site/"), "es")
})

test("?lang= takes the other two too, and a link does not count as a choice", () => {
  const store = new Map()
  assert.equal(visit("?lang=es#top", { languages: ["ca"], store }).sentTo, "/es/?lang=es#top")
  assert.equal(visit("?lang=ca", { languages: ["en"], store }).sentTo, "/ca/?lang=ca")
  assert.equal(store.size, 0)
})

test("any other value of ?lang= is ignored", () => {
  for (const value of ["fr", "EN", "en-GB", "x-default", ""]) {
    assert.equal(visit(`?lang=${value}`, { languages: ["ca"] }).sentTo, `/ca/?lang=${value}`)
  }
})

test("only a real choice is remembered: click, keyboard and new tab, not the right button", () => {
  for (const [type, button, saved] of [["click", 0, "es"], ["auxclick", 1, "es"], ["auxclick", 2, undefined]]) {
    const store = new Map()
    visit("", { store }).press("es", type, button)
    assert.equal(store.get("lang:/site/"), saved)
  }
})
