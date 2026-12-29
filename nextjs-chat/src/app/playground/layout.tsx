import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { Heading, linkClass } from '../doc'
import { Faq } from '../faq'

export const metadata = pageMetadata({
	path: '/playground',
	title: 'Generative UI Playground: Try mdocUI Live',
	description: 'Write mdocUI markup and see it render live. Interactive playground for Markdoc generative UI components: charts, tables, forms, cards, and more.',
})

const faqs = [
	{
		q: 'What can I write here?',
		a: 'Markdown, plus any of the 24 built-in components as {% %} tags. The preview updates shortly after you stop typing.',
	},
	{
		q: 'Does the playground call a model?',
		a: 'No. It parses and draws your text in the browser, so you do not need an API key and nothing you type is sent to a server.',
	},
	{
		q: 'Why did my component not appear?',
		a: 'Check that the tag is closed. A tag without content ends with /%}, and a tag with content needs a closing tag such as {% /card %}. Text values need double quotes. The mdocUI devtools panel in the corner lists what went wrong.',
	},
	{
		q: 'Can I see how it looks while it streams?',
		a: 'The devtools panel shows how it is read. Open it in the bottom right corner and press Play to go through your markup chunk by chunk. The preview keeps showing the finished result.',
	},
	{
		q: 'Why do the buttons and the form do nothing?',
		a: 'The playground only shows how they look. In an app, a click or a submit calls your onAction function, and you decide what happens next.',
	},
	{
		q: 'How do I use this markup in my app?',
		a: 'Pass it to the React Renderer or the <mdoc-ui> element. To have a model write it, add the generated prompt from @mdocui/core to your system prompt.',
	},
]

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
	return (
		<main>
			{children}
			<div className="mx-auto max-w-3xl px-6 pb-16 leading-relaxed">
				<Heading>FAQ</Heading>
				<Faq items={faqs} />
				<p className="mt-6">
					Every component and its options are in the{' '}
					<Link className={linkClass} href="/docs/components">
						component reference
					</Link>
					. The panel is explained on the{' '}
					<Link className={linkClass} href="/docs/devtools">
						devtools page
					</Link>
					.
				</p>
			</div>
		</main>
	)
}
