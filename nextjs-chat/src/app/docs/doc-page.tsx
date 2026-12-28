import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { marked, type Tokens } from 'marked'
import type { Metadata } from 'next'
import pages from '../../../public/docs/pages.json'
import { pageMetadata } from '@/lib/metadata'
import { Block } from '../doc'

const read = (slug: string) => readFileSync(join(process.cwd(), 'public/docs', `${slug}.md`), 'utf8')

// A page without an entry here uses its first paragraph.
const descriptions: Record<string, string> = {
	index: 'What mdocUI is, what a reply looks like, which package to install for your stack, and what is planned next.',
	syntax: 'How mdocUI mixes markdown with Markdoc {% %} tags, the two forms a tag can take, and why the tags can be parsed while the reply streams.',
	'quick-start': 'Install mdocUI, generate a system prompt, render the streamed reply in React, and handle button clicks, forms and errors.',
	'custom-components': 'Add your own components with a Zod schema, replace the built-in ones, and style them with Tailwind or class names.',
	upgrading: 'What changed after mdocUI 0.8, with before and after code for components, registries, action events and buttons.',
	architecture: 'The parts of mdocUI and what each one does: tokenizer, streaming parser, component registry and renderer.',
	components: 'All 24 built-in mdocUI components by group: layout, interactive, data and content, and how they fit your theme.',
	'ai-agents': 'Files that teach a coding agent to use mdocUI: SKILL.md, llms.txt and how to install the skill in Claude Code.',
}

export function docMetadata(slug: string): Metadata {
	const page = pages.find((p) => p.slug === slug)
	const paragraph = marked.lexer(read(slug)).find((token): token is Tokens.Paragraph => token.type === 'paragraph')
	const text = (paragraph?.text ?? '').replace(/[`*]|\[|\]\([^)]*\)/g, '').replace(/\s+/g, ' ')
	const metadata = pageMetadata({
		path: slug === 'index' ? '/docs' : `/docs/${slug}`,
		title: slug === 'index' ? 'mdocUI documentation' : `${page?.title} | mdocUI docs`,
		description: descriptions[slug] ?? (text.length > 160 ? `${text.slice(0, 157).replace(/\s\S*$/, '')}...` : text),
		image: 'docs',
	})
	return {
		...metadata,
		alternates: { ...metadata.alternates, types: { 'text/markdown': `/docs/${slug}.md` } },
	}
}

const headingId = (text: string) => text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')

marked.use({
	renderer: {
		heading({ tokens, depth, text }) {
			return `<h${depth} id="${headingId(text)}">${this.parser.parseInline(tokens)}</h${depth}>`
		},
		table(token) {
			const row = (cells: Tokens.TableCell[], tag: string) =>
				`<tr>${cells.map((cell) => `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join('')}</tr>`
			return `<div class="scroll-table" tabindex="0"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((cells) => row(cells, 'td')).join('')}</tbody></table></div>`
		},
	},
})

export function DocPage({ slug }: { slug: string }) {
	return (
		<article className="docs min-w-0">
			{marked.lexer(read(slug)).map((token, i) =>
				token.type === 'code' ? (
					<Block key={i} name={token.lang || 'text'} code={token.text} />
				) : (
					// The text comes from our own docs repo, so its HTML is trusted
					<div key={i} dangerouslySetInnerHTML={{ __html: marked.parser([token]) }} />
				),
			)}
			<p className="mt-12 text-sm">
				<a href={`/docs/${slug}.md`}>View this page as Markdown</a>
			</p>
		</article>
	)
}
