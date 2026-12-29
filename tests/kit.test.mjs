import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import text from '../site/text.mjs'

const ROOT = path.join(import.meta.dirname, '..')
const SKILL = path.join(ROOT, 'skills/repo-agents')
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8')
const files = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name))
const names = (dir) => fs.readdirSync(path.join(SKILL, dir)).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))

test('the skill has a name, a description and no more than 1024 characters in it', () => {
  const head = read(SKILL, 'SKILL.md').match(/^---\n([\s\S]*?)\n---\n/)[1]
  assert.match(head, /^name: repo-agents$/m)
  const description = head.match(/^description: (.*)$/m)[1]
  assert.ok(description.length > 80 && description.length <= 1024)
})

test('each template starts with its comment and has frontmatter that names it', () => {
  for (const dir of ['templates/agents', 'templates/skills', 'templates/rules']) {
    for (const name of names(dir)) {
      const body = read(SKILL, dir, `${name}.md`)
      const match = body.match(/^<!--[\s\S]*?TEMPLATE[\s\S]*?-->\n---\n([\s\S]*?)\n---\n/)
      assert.ok(match, `${dir}/${name}`)
      assert.match(match[1], /^targets: \["\*"\]$/m)
      if (dir.endsWith('rules')) continue
      const own = match[1].match(/^name: (.*)$/m)[1]
      assert.ok(own === name || own.includes('<'), `${name}: ${own}`)
      assert.match(match[1], /^description: >-\n {2}\S/m)
    }
  }
})

test('the guides name every template, and only templates that exist', () => {
  const guide = read(SKILL, 'references/choosing.md')
  for (const name of names('templates/agents')) assert.ok(guide.includes(`\`${name}.md\``), name)
  for (const name of names('templates/skills')) assert.ok(guide.includes(`\`${name}\``), name)
  const readme = read(ROOT, 'README.md')
  for (const name of names('templates/skills')) assert.ok(readme.includes(`\`${name}\``), name)
})

test('the paths that the skill names exist', () => {
  for (const file of files(SKILL).filter((f) => f.endsWith('.md'))) {
    for (const [, p] of read(file).matchAll(/`((?:references|templates)\/[\w./-]+\.\w+)`/g)) {
      assert.ok(fs.existsSync(path.join(SKILL, p)), `${path.relative(ROOT, file)} names ${p}`)
    }
  }
})

test('the config names its tools and never deletes', () => {
  const config = JSON.parse(read(SKILL, 'templates/rulesync/rulesync.jsonc').replace(/^\s*\/\/.*$/gm, ''))
  assert.equal(config.delete, false)
  assert.ok(!Object.keys(config.targets).some((t) => ['*', 'hermesagent'].includes(t)))
  assert.ok(!config.global)
  assert.deepEqual(config.outputRoots, ['.'])
})

test('adapted skills keep their credit', () => {
  for (const name of ['debugging', 'interview-me']) {
    assert.match(read(SKILL, `templates/skills/${name}.md`), /addyosmani\/agent-skills.*MIT License, © 2025 Addy Osmani/)
    assert.ok(read(SKILL, 'THIRD_PARTY.md').includes(`templates/skills/${name}.md`))
  }
  assert.equal(read(ROOT, 'LICENSE'), read(SKILL, 'LICENSE'))
})

test('nothing carries local paths, email addresses or keys', () => {
  const tracked = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n')
  for (const file of tracked) {
    if (file === 'tests/kit.test.mjs') continue
    const body = fs.readFileSync(path.join(ROOT, file), 'latin1')
    for (const bad of [/\/(Users|home|Volumes)\/\w+/, /\b(sk-|gh[pousr]_|github_pat_|AKIA)[\w-]{12,}/, /-----BEGIN [A-Z ]*PRIVATE KEY/]) {
      assert.doesNotMatch(body, bad, file)
    }
    if (/\.(md|mjs|js|html|yml|jsonc|css|svg)$/.test(file)) assert.doesNotMatch(body, /[\w.+-]+@[\w-]+\.(com|org|net|ai|io)\b/, file)
  }
})

test('the website says the same in the three languages and is up to date', () => {
  const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v
  for (const lang of ['ca', 'es']) assert.deepEqual(shape(text[lang]), shape(text.en), lang)
  const same = (key) => (lang) => text[lang][key].map(([name]) => name).sort()
  for (const lang of ['en', 'ca', 'es']) {
    assert.deepEqual(same('agentList')(lang), names('templates/agents').sort(), lang)
    assert.deepEqual(same('skillList')(lang), names('templates/skills').sort(), lang)
  }
  execFileSync(process.execPath, [path.join(ROOT, 'site/build.mjs'), '--check'])
})

test('the website looks for the language before it paints, and GitHub opens in a new tab', () => {
  for (const page of ['index.html', 'ca/index.html', 'es/index.html']) {
    const html = fs.readFileSync(path.join(ROOT, 'site', page), 'utf8')
    assert.match(html.split('rel="stylesheet"')[0], /<script src="(\.\.\/)?language-entry\.js"><\/script>/, page)
    const links = html.match(/<a [^>]*href="https:\/\/github\.com\/[^>]*>/g)
    assert.ok(links.length)
    for (const link of links) assert.match(link, /target="_blank" rel="noopener"/, `${page}: ${link}`)
  }
})
