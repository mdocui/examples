import type { Metadata } from 'next'
import Link from 'next/link'
import { demos, demoSlugs, type DemoConfig, type DemoSlug } from '@/lib/demos'
import { pageMetadata } from '@/lib/metadata'
import { promptDetails } from '../api/chat/prompts'
import { Block, Code, Heading, linkClass } from '../doc'
import { Faq } from '../faq'
import { DemoChat } from './demo-chat'

const repo = 'https://github.com/mdocui/examples/blob/main/nextjs-chat/src'

export function demoMetadata(slug: DemoSlug): Metadata {
	const demo = demos[slug]
	return pageMetadata({ path: `/demo/${slug}`, title: `${demo.heading} | mdocUI`, description: demo.intro })
}

export function DemoPage({ demo }: { demo: DemoConfig }) {
	const { rules, example } = promptDetails(demo.slug)

	return (
		<main className="mx-auto max-w-4xl px-4 py-12 leading-relaxed sm:px-6">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{demo.heading}</h1>
			<p className="mt-4 mb-8 max-w-2xl text-zinc-600 dark:text-zinc-400">{demo.intro}</p>

			<DemoChat demo={demo} />

			<Heading>Components in this demo</Heading>
			<ul className="space-y-2">
				{demo.components.map(({ name, use }) => (
					<li key={name}>
						<Code>{name}</Code> {use}
					</li>
				))}
			</ul>
			<p className="mt-4">
				These are built in. See{' '}
				<Link className={linkClass} href="/docs/components">
					all 24 components
				</Link>
				.
			</p>

			<Heading>What the model writes</Heading>
			<p>
				The reply is markdown with tags in it. This example is part of the system prompt, and the model
				follows its structure with new content.
			</p>
			<Block name="Example reply" code={example} />

			<Heading>Prompt rules</Heading>
			<p>
				<Code>generatePrompt</Code> describes the components to the model. This demo adds its own rules on top:
			</p>
			<Block name="additionalRules" code={rules.map((rule) => `- ${rule}`).join('\n')} />
			<p>
				Read the code: <a className={linkClass} href={`${repo}/app/api/chat/prompts.ts`}>prompts</a>,{' '}
				<a className={linkClass} href={`${repo}/app/api/chat/route.ts`}>API route</a> and{' '}
				<a className={linkClass} href={`${repo}/app/demo/demo-chat.tsx`}>chat</a>.
			</p>

			<Heading>FAQ</Heading>
			<Faq items={demo.faqs} />

			<Heading>More demos</Heading>
			<ul className="list-disc space-y-2 pl-5">
				{demoSlugs
					.filter((slug) => slug !== demo.slug)
					.map((slug) => (
						<li key={slug}>
							<Link className={linkClass} href={`/demo/${slug}`}>
								{demos[slug].heading}
							</Link>
						</li>
					))}
				<li>
					<Link className={linkClass} href="/examples/vercel-ai-sdk-generative-ui">
						Vercel AI SDK generative UI example
					</Link>
				</li>
				<li>
					<Link className={linkClass} href="/examples/ag-ui-generative-ui">
						AG-UI generative UI example
					</Link>
				</li>
				<li>
					<Link className={linkClass} href="/examples/langgraph-generative-ui">
						LangGraph generative UI example
					</Link>
				</li>
			</ul>
		</main>
	)
}
