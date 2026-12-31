// Pulls the docs and llms.txt from mdocui/mdocui.github.io, and splits the docs into one page per "## " section.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const source = 'https://raw.githubusercontent.com/mdocui/mdocui.github.io/main'
const out = join(import.meta.dirname, '../public/docs')
const llms = join(import.meta.dirname, '../public/llms.txt')

// Sections that stay on the first page. Any other section becomes its own page.
const onIndex = ['Why mdocUI?', 'Packages', 'Development', 'Contributing', 'Roadmap', 'License']
const slugs = {
	'Syntax: Markdown + Markdoc Tags': 'syntax',
	'Available Components': 'components',
	'Upgrading from 0.8': 'upgrading',
	'For AI Agents': 'ai-agents',
}
const slugify = (title) => slugs[title] ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function split(markdown) {
	const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\{% (raw|endraw) %\}$/gm, '').trim()
	const pages = [{ slug: 'index', title: 'Introduction', lines: [] }]
	let page = pages[0]
	let fence = false
	for (const line of body.split('\n')) {
		if (line.startsWith('```')) fence = !fence
		if (!fence && line.startsWith('## ')) {
			const title = line.slice(3).trim()
			if (onIndex.includes(title)) page = pages[0]
			else pages.push((page = { slug: slugify(title), title, lines: [] }))
		}
		// On its own page a section's headings move up one level
		page.lines.push(!fence && page !== pages[0] ? line.replace(/^#(#+ )/, '$1') : line)
	}
	return pages.map(({ slug, title, lines }) => ({ slug, title, text: `${lines.join('\n').trim()}\n` }))
}

const sample = split('---\ntitle: x\n---\n{% raw %}\n# A\n## One\n### Sub\n```\n## code\n```\n## License\nMIT\n{% endraw %}\n')
assert.deepEqual(sample.map((p) => [p.slug, p.text]), [
	['index', '# A\n## License\nMIT\n'],
	['one', '# One\n## Sub\n```\n## code\n```\n'],
])

try {
	const [docs, llmsText] = await Promise.all(
		['index.md', 'llms.txt'].map(async (file) => {
			const res = await fetch(`${source}/${file}`, { signal: AbortSignal.timeout(15000) })
			if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`)
			return res.text()
		}),
	)
	const pages = split(docs)
	if (pages.length < 2) throw new Error('no sections found')
	assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length, 'two sections share a page address')
	rmSync(out, { recursive: true, force: true })
	mkdirSync(out, { recursive: true })
	for (const { slug, text } of pages) writeFileSync(join(out, `${slug}.md`), text)
	writeFileSync(join(out, 'pages.json'), JSON.stringify(pages))
	writeFileSync(llms, llmsText)
	console.log(`docs: ${pages.length} pages`)
} catch (error) {
	if (!existsSync(join(out, 'pages.json')) || !existsSync(llms)) throw error
	console.warn(`docs: using the last copy, could not sync (${error.message})`)
}
