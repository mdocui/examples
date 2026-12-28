// Writes a Markdown copy of each prerendered page for worker.ts to serve. Runs after the OpenNext build.
import assert from 'node:assert/strict'
import { cpSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import TurndownService from 'turndown'

const root = join(import.meta.dirname, '..')
const pages = join(root, '.next/server/app')
const out = join(root, '.open-next/assets/_md')

const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' })
turndown.remove(['script', 'style', 'button', 'form', 'textarea'])
turndown.addRule('question', { filter: 'summary', replacement: (text) => `\n\n### ${text.trim()}\n\n` })
turndown.addRule('answer', { filter: 'details', replacement: (text) => `\n\n${text.trim()}\n\n` })
turndown.addRule('decoration', { filter: (node) => node.getAttribute('aria-hidden') === 'true', replacement: () => '' })
// A card is one link around a picture, heading and text, which Markdown cannot express
turndown.addRule('card', {
	filter: (node) => node.nodeName === 'A' && node.querySelector('h2, h3, p') !== null,
	replacement: (text, node) => `${text}\n\n[Open](${node.getAttribute('href')})\n\n`,
})

function toMarkdown(html) {
	const main = html.match(/<main[\s\S]*<\/main>/)?.[0]
	if (!main) throw new Error('no <main> element')
	const absolute = main.replace(/(href|src)="\/(?!\/)/g, '$1="https://mdocui.dev/')
	return `${turndown.turndown(absolute).replace(/\n{3,}/g, '\n\n').trim()}\n`
}

assert.equal(
	toMarkdown('<nav>x</nav><main><h1>A</h1><details><summary>Q?<span aria-hidden="true">+</span></summary>Yes</details><a href="/b">c</a></main>'),
	'# A\n\n### Q?\n\nYes\n\n[c](https://mdocui.dev/b)\n',
)

// The docs already exist as Markdown
const files = globSync('**/*.html', { cwd: pages }).filter((file) => !/^(_|docs)/.test(file))
assert(files.includes('index.html'), 'no prerendered pages, build first')
for (const file of files) {
	const target = join(out, file.replace(/html$/, 'md'))
	mkdirSync(dirname(target), { recursive: true })
	writeFileSync(target, toMarkdown(readFileSync(join(pages, file), 'utf8')))
}
cpSync(join(root, 'public/docs'), join(out, 'docs'), { recursive: true, filter: (path) => !path.endsWith('.json') })
cpSync(join(root, 'public/docs/index.md'), join(out, 'docs.md'))
console.log(`markdown: ${files.length} pages and the docs`)
