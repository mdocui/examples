import Link from 'next/link'
import { demos, demoSlugs } from '@/lib/demos'
import { pageMetadata } from '@/lib/metadata'
import { Heading, linkClass } from '../doc'
import { Faq } from '../faq'

export const metadata = pageMetadata({
	path: '/demo',
	title: 'Generative UI Examples | mdocUI',
	description:
		'Working generative UI examples you can try: dashboards, booking forms, trip plans, and chats built with the Vercel AI SDK, AG-UI and LangGraph, each with its code.',
})

const examples = [
	...demoSlugs.map((slug) => ({
		href: `/demo/${slug}`,
		image: `/demos/${slug}.webp`,
		name: demos[slug].name,
		description: demos[slug].description,
		question: demos[slug].suggestions[0].label,
	})),
	{
		href: '/examples/vercel-ai-sdk-generative-ui',
		image: '/demos/ai-sdk.webp',
		name: 'Vercel AI SDK',
		description: 'A useChat app with a tool call. The page shows the two files that run it.',
		question: 'How are sales trending?',
	},
	{
		href: '/examples/ag-ui-generative-ui',
		image: '/demos/ag-ui.webp',
		name: 'AG-UI',
		description: 'An agent that sends AG-UI events, drawn on the page without a framework.',
		question: 'Compare coffee and beans',
	},
	{
		href: '/examples/langgraph-generative-ui',
		image: '/demos/langgraph.webp',
		name: 'LangGraph',
		description: 'A LangChain agent that calls a tool, then answers with charts and tables.',
		question: 'Show a monthly table',
	},
	{
		href: '/demo/ecommerce-web-component',
		image: '/demos/web-component.webp',
		name: 'Web component',
		description: 'The store demo rendered by a custom element, for pages that do not use React.',
		question: 'Show me Q4 revenue by month',
	},
]

const faqs = [
	{
		q: 'What is generative UI?',
		a: 'An interface that a language model puts together while it answers. Instead of only text, the reply can include charts, tables, forms and buttons that fit the question.',
	},
	{
		q: 'Does the model write React code?',
		a: 'Not in these examples. It writes markdown with tags such as {% chart %}, and the page renders each tag with a component that already exists.',
	},
	{
		q: 'Is the data in the examples real?',
		a: 'No. Store figures, bookings and prices are made up for the demos.',
	},
	{
		q: 'Can I run them myself?',
		a: 'Yes. Clone the mdocui/examples repo, add an OpenAI or Anthropic API key and run pnpm dev in the nextjs-chat folder.',
	},
]

export default function DemoGallery() {
	return (
		<main className="mx-auto max-w-5xl px-6 py-16 leading-relaxed">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Generative UI examples</h1>
			<p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
				Nine chats where the model answers with charts, forms and tables as well as text. Try one,
				then read the prompt and code behind it.
			</p>

			<ul className="mt-10 grid gap-6 sm:grid-cols-2">
				{examples.map((example) => (
					<li key={example.href}>
						<Link
							href={example.href}
							className="block h-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
						>
							<img
								src={example.image}
								alt=""
								width={960}
								height={600}
								loading="lazy"
								className="w-full border-b border-zinc-200 dark:border-zinc-800"
							/>
							<div className="p-5">
								<h2 className="font-semibold">{example.name}</h2>
								<p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{example.description}</p>
								<p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Try: &ldquo;{example.question}&rdquo;</p>
							</div>
						</Link>
					</li>
				))}
			</ul>

			<Heading>FAQ</Heading>
			<Faq items={faqs} />
			<p className="mt-6">
				Code for all of them is in{' '}
				<a className={linkClass} href="https://github.com/mdocui/examples">
					mdocui/examples
				</a>
				.
			</p>
		</main>
	)
}
