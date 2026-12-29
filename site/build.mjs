// Builds the three pages from site/text.mjs. `--check` fails if a page is out of date.
import fs from 'node:fs'
import path from 'node:path'
import text from './text.mjs'

const DIR = import.meta.dirname
const REPO = 'https://github.com/rwxce/agentic-repo-kit'
const SITE = 'https://rwxce.github.io/agentic-repo-kit/'
const INSTALL = `${REPO}/blob/main/INSTALL.md`
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const url = (lang) => SITE + (lang === 'en' ? '' : `${lang}/`)

function page(lang) {
  const t = text[lang]
  const base = lang === 'en' ? '' : '../'
  const heading = ([plain, strong], tag = 'h2') => `<${tag}>${esc(plain)} <em>${esc(strong)}</em></${tag}>`
  const prompt = t.prompt.replace('{install}', INSTALL)
  const copy = `<button type="button" class="cta" data-copy data-done="${esc(t.copied)}">${esc(t.cta)}</button>`
  const chat = t.chat.map(([who, a, b, c]) => who === 'row'
    ? `<li class="row"><code>${esc(a)}</code><span>${esc(b)}</span><code class="src">${esc(c)}</code></li>`
    : `<li class="${who}">${esc(a)}</li>`).join('\n')
  const list = (items) => `<ul>${items.map(([n, d]) => `<li><code>${esc(n)}</code><span>${esc(d)}</span></li>`).join('')}</ul>`
  const link = (code) => `<a href="${base}${code === 'en' ? (base ? '' : './') : `${code}/`}" hreflang="${code}" lang="${code}" data-lang="${code}"${code === lang ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)} · Agentic Repo Kit</title>
<meta name="description" content="${esc(t.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:image" content="${url(lang)}og.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="${esc(t.title)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url(lang)}">
${Object.keys(text).map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<script src="${base}language-entry.js"></script>
<link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&amp;display=swap">
<link rel="stylesheet" href="${base}assets/tokens.css">
<link rel="stylesheet" href="${base}assets/vendor/lenis.css">
<link rel="stylesheet" href="${base}assets/site.css">
</head>
<body id="top">
<header class="bar">
<nav aria-label="${esc(t.main)}">
<a class="brand" href="#top" aria-label="Agentic Repo Kit"><img src="${base}assets/logo.svg" width="28" height="28" alt=""><span>Agentic Repo Kit</span></a>
<div class="links">${t.nav.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}</div>
<div class="langs" role="group" aria-label="${esc(t.lang)}">${['en', 'ca', 'es'].map(link).join('')}</div>
<a class="gh" href="${REPO}" target="_blank" rel="noopener">GitHub</a>
</nav>
</header>
<main>
<section class="hero">
<div class="wrap two">
<div class="intro">
<p class="kicker">/repo-agents</p>
${heading(t.h1, 'h1')}
<p class="lead">${esc(t.lead)}</p>
<p class="actions">${copy}<a class="second" href="${REPO}" target="_blank" rel="noopener">${esc(t.github)}</a></p>
</div>
<figure class="chat">
<figcaption>${esc(t.chatTitle)}</figcaption>
<ol>
${chat}
</ol>
</figure>
</div>
</section>
<section id="why" class="field">
<div class="wrap">
<p class="kicker">${esc(t.whyK)}</p>
${heading(t.why)}
<p class="lead">${esc(t.whyP)}</p>
</div>
</section>
<section id="how">
<div class="wrap">
<p class="kicker">${esc(t.howK)}</p>
${heading(t.how)}
<ol class="steps">${t.steps.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
</div>
</section>
<section id="what" class="soft">
<div class="wrap">
<p class="kicker">${esc(t.whatK)}</p>
${heading(t.what)}
<div class="lists"><div><h3>${esc(t.agents)}</h3>${list(t.agentList)}</div><div><h3>${esc(t.skills)}</h3>${list(t.skillList)}</div></div>
<p>${esc(t.empty)}</p>
</div>
</section>
<section id="install">
<div class="wrap">
<p class="kicker">${esc(t.installK)}</p>
${heading(t.install)}
<p class="prompt" id="prompt">${esc(prompt)}</p>
<p class="actions">${copy}</p>
<p>${esc(t.installP)}</p>
<div class="faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div>
</section>
</main>
<footer>
<div class="wrap"><p>${esc(t.credits)}</p><p><a href="${REPO}/blob/main/THIRD_PARTY.md" target="_blank" rel="noopener">${esc(t.creditLink)}</a><a href="${REPO}" target="_blank" rel="noopener">GitHub</a></p></div>
</footer>
<script src="${base}assets/vendor/lenis.min.js"></script>
<script src="${base}assets/smooth-scroll.js"></script>
<script src="${base}assets/copy.js"></script>
</body>
</html>
`
}

let stale = 0
for (const lang of Object.keys(text)) {
  const file = path.join(DIR, lang === 'en' ? '' : lang, 'index.html')
  const html = page(lang)
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) {
      console.error(`Out of date: ${path.relative(DIR, file)}. Run node site/build.mjs`)
      stale = 1
    }
  } else {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
  }
}
process.exitCode = stale
