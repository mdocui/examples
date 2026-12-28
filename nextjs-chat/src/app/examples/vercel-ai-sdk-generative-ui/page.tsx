import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Block, Code, Heading, linkClass } from '../../doc'
import { Faq } from '../../faq'
import { Chat } from './chat'

const path = '/examples/vercel-ai-sdk-generative-ui'
const title = 'Vercel AI SDK Generative UI Example with useChat | mdocUI'
const description =
	'A working generative UI example for the Vercel AI SDK. The model writes markdown and UI components in one text stream, and useChat renders them as they arrive.'
const image = 'https://raw.githubusercontent.com/mdocui/.github/main/assets/logo.png'

export const dynamic = 'force-static'

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: path },
	openGraph: {
		title,
		description,
		url: `https://mdocui.dev${path}`,
		images: [{ url: image, width: 1200, height: 670, alt: 'mdocUI' }],
	},
	twitter: { card: 'summary_large_image', title, description, images: [image] },
}

// The page shows the files the demo runs, read at build time.
const source = (file: string) => readFileSync(join(process.cwd(), 'src/app', file), 'utf8').replaceAll('\t', '  ')
const route = source('api/chat/ai-sdk/route.ts')
const chat = source('examples/vercel-ai-sdk-generative-ui/chat.tsx')

const install = `npm install ai @ai-sdk/react @ai-sdk/openai @ai-sdk/anthropic zod
npm install @mdocui/core @mdocui/react @mdocui/ai-sdk`

const output = `Sales grew every month since August.

{% chart type="bar" labels=["Oct","Nov","Dec"] values=[15400,17200,21300] /%}

Beans grew the fastest, from **$1,900** to **$4,100**.

{% button action="send" label="Show beans by month" /%}`

const faqs = [
	{
		q: 'Does it work with AI SDK tool calls?',
		a: 'Yes. This example calls a getSales tool first, then the model writes the UI from the result. MdocMessage renders only the text parts, so you can render tool parts next to it.',
	},
	{
		q: 'Can I use my own React components?',
		a: 'Yes. Describe them with defineComponent() and pass that to createRegistry() on the server, so the prompt includes them. In the browser, pair each one with your React component using component() and pass the list to MdocMessage.',
	},
	{
		q: 'Which AI SDK version does it need?',
		a: 'AI SDK 7 and React 19.',
	},
	{
		q: 'Can I render saved messages?',
		a: 'Yes. Pass a saved message without status or sendMessage. Buttons with action="send" then call onAction instead of sending a message.',
	},
]

export default function Page() {
	return (
		<main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Vercel AI SDK generative UI example</h1>
			<p className="mt-4 text-zinc-600 dark:text-zinc-400">
				A <Code>useChat</Code> app where the model writes markdown and UI components in the same text
				stream. Ask it something, then read the two files that run it.
			</p>

			<section aria-label="Live demo" className="mt-8 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
				<Chat />
			</section>

			<Heading>How it works</Heading>
			<p>
				The{' '}
				<a className={linkClass} href="https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces">
					AI SDK guide
				</a>{' '}
				connects each tool result to a React component. This example handles it differently: the tool
				returns data, and the model writes the UI as tags inside its reply.
			</p>
			<Block name="What the model writes" code={output} />
			<p>
				<Code>MdocMessage</Code> reads the text parts of a message and renders the markdown and the tags
				as they stream in. It skips tool parts, so you can still render those yourself in the same message.
			</p>

			<Heading>1. Install</Heading>
			<Block name="Terminal" code={install} />
			<p>
				Requires React 19 and AI SDK 7. Set <Code>OPENAI_API_KEY</Code> or <Code>ANTHROPIC_API_KEY</Code>.
				You only need the provider package you use.
			</p>

			<Heading>2. Add the API route</Heading>
			<p>
				<Code>generatePrompt</Code> writes the instructions that tell the model which components exist and
				how to use them. <Code>getSales</Code> is a normal AI SDK tool with sample data.
			</p>
			<Block name="app/api/chat/ai-sdk/route.ts" code={route} />

			<Heading>3. Render the messages</Heading>
			<p>
				Pass <Code>status</Code> only to the newest message, since that is the one still streaming. A button
				with <Code>action=&quot;send&quot;</Code> sends its label as the next message. Form submits and link
				clicks go to <Code>onAction</Code>.
			</p>
			<Block name="chat.tsx" code={chat} />

			<Heading>FAQ</Heading>
			<Faq items={faqs} />

			<Heading>Next steps</Heading>
			<ul className="list-disc space-y-2 pl-5">
				<li>
					<a className={linkClass} href="https://github.com/mdocui/examples/tree/main/nextjs-chat">
						Clone the example repo
					</a>{' '}
					to run this page locally.
				</li>
				<li>
					<a className={linkClass} href="https://github.com/mdocui/mdocui/tree/main/packages/ai-sdk">
						Read the @mdocui/ai-sdk docs
					</a>{' '}
					for every <Code>MdocMessage</Code> prop, including your own components.
				</li>
				<li>
					<Link className={linkClass} href="/playground">
						Try the tags in the playground
					</Link>
					.
				</li>
			</ul>
		</main>
	)
}
