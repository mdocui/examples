import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { Block, Code, Heading, linkClass } from '../../doc'
import { Faq } from '../../faq'

export const metadata = pageMetadata({
	path: '/demo/ecommerce-web-component',
	title: 'Generative UI web component demo | mdocUI',
	description:
		'Render streamed model output as charts, tables and buttons with the <mdoc-ui> custom element. Works in any framework, or none.',
})

const usage = `<mdoc-ui></mdoc-ui>

<script type="module">
  import '@mdocui/web-components'

  const el = document.querySelector('mdoc-ui')
  el.addEventListener('mdocui:action', (e) => {
    if (e.detail.type === 'send') console.log('Next message:', e.detail.text)
  })

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: 'Show Q4 revenue' }] }),
  })

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    el.push(value)
  }
  el.done()
</script>`

const faqs = [
	{
		q: 'Do I need React?',
		a: 'No. <mdoc-ui> builds plain DOM elements. This site happens to use Next.js, but the answer area has no React components in it.',
	},
	{
		q: 'Can I style it with my own CSS?',
		a: 'Yes. It renders in the light DOM, so your page styles apply. You can also set classNames on the element, keyed by tag name.',
	},
	{
		q: 'Does it work with server rendering?',
		a: 'Importing the package on a server does not throw, but the content is only drawn in the browser.',
	},
]

export default function WebComponentDemoLayout({ children }: { children: React.ReactNode }) {
	return (
		<main className="mx-auto max-w-4xl px-4 py-12 leading-relaxed sm:px-6">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Generative UI web component demo</h1>
			<p className="mt-4 mb-8 max-w-2xl text-zinc-600 dark:text-zinc-400">
				The answers here are drawn by <Code>&lt;mdoc-ui&gt;</Code>, a custom element that works in any
				framework or in plain HTML. It uses the same API route and prompt as{' '}
				<Link className={linkClass} href="/demo/ecommerce">
					the React store demo
				</Link>
				.
			</p>

			{children}

			<Heading>Use it in your page</Heading>
			<p>
				Install <Code>@mdocui/web-components</Code>, then push each chunk of the reply into the element.
				This assumes a bundler and an API route that streams plain text.
			</p>
			<Block name="index.html" code={usage} />
			<p>
				The{' '}
				<a className={linkClass} href="https://github.com/mdocui/mdocui/tree/main/packages/web-components">
					package docs
				</a>{' '}
				list every property and event.
			</p>

			<Heading>What the element does</Heading>
			<ul className="list-disc space-y-2 pl-5">
				<li>
					<Code>push(chunk)</Code> adds the next piece of a reply and <Code>done()</Code> closes it. For a
					reply you already have, set <Code>markup</Code> instead.
				</li>
				<li>
					Only the end of the answer is drawn again as text arrives, so a field someone is typing in keeps
					its focus and value.
				</li>
				<li>
					Clicks and form submits fire <Code>mdocui:action</Code>. The event bubbles, so one listener on the
					page can handle every answer.
				</li>
				<li>
					If a component fails, the element fires <Code>mdocui:error</Code>, skips that component and still
					draws the rest.
				</li>
				<li>
					Text is never inserted as HTML, and <Code>javascript:</Code> links are shown as plain text.
				</li>
			</ul>

			<Heading>FAQ</Heading>
			<Faq items={faqs} />

			<p className="mt-12">
				<Link className={linkClass} href="/demo">
					See all generative UI examples
				</Link>
			</p>
		</main>
	)
}
