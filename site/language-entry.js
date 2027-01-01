/**
 * Opens the website in the visitor's language. The languages come from the page's own hreflang links:
 * English at the plain address, the others in a folder with their name (`/ca/`, `/es/`).
 *
 * It sits at the root of the site, whose address tells it where the site starts, and every page loads it in
 * <head>, after the hreflang links and before the styles, with no `defer`, `async` or `type="module"`: it
 * has to run before the first paint. The switcher's links say their language: <a data-lang="en">.
 *
 * A link from elsewhere can ask for one with `?lang=en`: English has no address of its own to link to.
 */
;(function () {
  const root = new URL(".", document.currentScript.src)
  // Sites can share an origin (project pages under one host), so the key names this one.
  const KEY = "lang:" + root.pathname
  const base = (tag) => (tag || "").toLowerCase().split("-")[0]

  let saved = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {}

  // Only a click on the switcher is a choice; being redirected is not. `auxclick` is the middle button
  // (a new tab), but browsers send it for the right one too, which only opens the menu to copy the address.
  const remember = (event) => {
    const link = event.target.closest?.("a[data-lang]")
    if (!link || event.button > 1) return
    try {
      localStorage.setItem(KEY, base(link.dataset.lang))
    } catch {}
  }
  document.addEventListener("click", remember)
  document.addEventListener("auxclick", remember)

  const folders = new Map()
  for (const link of document.querySelectorAll('link[rel="alternate"][hreflang]')) {
    if (link.hreflang !== "x-default") folders.set(base(link.hreflang), link.hreflang.toLowerCase())
  }

  if (!location.pathname.startsWith(root.pathname)) return
  const page = location.pathname.slice(root.pathname.length)
  // An address with a language in it was shared or typed on purpose.
  if ([...folders.values()].includes(page.split("/")[0].toLowerCase())) return
  // Someone who comes from inside the site has already had their language: storage may be blocked, or the
  // link to English was opened in a new tab from the menu, which is not a click.
  if (document.referrer.startsWith(root.href)) return
  // Back to a page that was already read in English: it stays.
  if (performance.getEntriesByType("navigation")[0]?.type === "back_forward") return

  // The address wins over what was saved: whoever wrote the link knew which page they meant. It is not saved.
  const asked = new URLSearchParams(location.search).get("lang")
  const wanted = [saved, ...(navigator.languages || [navigator.language])].map(base)
  const lang = folders.has(asked) ? asked : wanted.find((code) => folders.has(code))
  if (!lang || lang === base(document.documentElement.lang)) return
  document.documentElement.style.visibility = "hidden" // no flash while the other page loads
  location.replace(new URL(folders.get(lang) + "/" + page, root).href + location.search + location.hash)
})()
