import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { source } from '@/lib/source'
import { Block, Code, Heading, linkClass } from '../../doc'
import { Faq } from '../../faq'
import { Chat } from './chat'

export const dynamic = 'force-static'

export const metadata = pageMetadata({
	path: '/examples/ag-ui-generative-ui',
	title: 'AG-UI Generative UI Example with HttpAgent | mdocUI',
	description:
		'A working AG-UI example. The agent streams text message events with charts, tables and buttons written in them, and the page draws each one as it arrives.',
})

const install = 'npm install @ag-ui/client @ag-ui/core @mdocui/ag-ui @mdocui/core @mdocui/web-components'

const events = `data: {"type":"RUN_STARTED","threadId":"t1","runId":"r1"}

data: {"type":"TEXT_MESSAGE_START","messageId":"m1","role":"assistant"}

data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"m1","delta":"Sales are up.\\n\\n{% chart type=\\"line\\" "}

data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"m1","delta":"labels=[\\"Nov\\",\\"Dec\\"] values=[17200,21300] /%}"}

data: {"type":"TEXT_MESSAGE_END","messageId":"m1"}

data: {"type":"RUN_FINISHED","threadId":"t1","runId":"r1"}`

const faqs = [
	{
		q: 'Does my agent need to change?',
		a: 'Only its instructions. Add the text from generatePrompt() to the system prompt so the model knows which components exist. The agent keeps sending normal AG-UI text messages.',
	},
	{
		q: 'What happens to tool calls and state events?',
		a: 'The subscriber ignores them and only draws assistant text. You can still handle them with your own AG-UI subscriber on the same agent.',
	},
	{
		q: 'How do button clicks get back to the agent?',
		a: 'A button with action="send" fires an mdocui:action event with its label. The page adds that text as a user message and runs the agent again.',
	},
	{
		q: 'Do I need React?',
		a: 'No. The code that talks to the agent uses the <mdoc-ui> custom element, so it works in any framework or none.',
	},
]

export default function Page() {
	return (
		<main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">AG-UI generative UI example</h1>
			<p className="mt-4 text-zinc-600 dark:text-zinc-400">
				An agent that speaks the AG-UI protocol and answers with charts, tables and buttons inside its
				text messages. Ask it something, then read the two files that run it.
			</p>

			<section aria-label="Live demo" className="mt-8 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
				<Chat />
			</section>

			<Heading>How it works</Heading>
			<p>
				<a className={linkClass} href="https://docs.ag-ui.com">AG-UI</a> defines the events an agent sends
				to a page while it works. It does not decide what the text in them looks like. Here the model
				writes UI components as tags in that text, so any agent that can send AG-UI text messages can do it.
			</p>
			<Block name="What the agent sends" code={events} />
			<p>
				<Code>agUiSubscriber</Code> follows those events and passes each message to its own{' '}
				<Code>&lt;mdoc-ui&gt;</Code> element, which draws the markdown and the components as they stream in.
			</p>

			<Heading>1. Install</Heading>
			<Block name="Terminal" code={install} />
			<p>
				The agent below also uses the Vercel AI SDK to call the model. If you already have an AG-UI
				agent, skip step 2 and add the generated prompt to it.
			</p>

			<Heading>2. Write the agent</Heading>
			<p>
				<Code>generatePrompt</Code> tells the model which components exist and how to use them. The route
				turns the model stream into AG-UI events.
			</p>
			<Block name="app/api/chat/ag-ui/route.ts" code={source('api/chat/ag-ui/route.ts')} />

			<Heading>3. Connect the page</Heading>
			<p>
				<Code>HttpAgent</Code> keeps the message history, so every question is sent with the ones before it.
			</p>
			<Block name="agent.ts" code={source('examples/ag-ui-generative-ui/agent.ts')} />

			<Heading>FAQ</Heading>
			<Faq items={faqs} />

			<Heading>Next steps</Heading>
			<ul className="list-disc space-y-2 pl-5">
				<li>
					<a className={linkClass} href="https://github.com/mdocui/mdocui/tree/main/packages/ag-ui">
						Read the @mdocui/ag-ui docs
					</a>{' '}
					for raw event streams and use in React.
				</li>
				<li>
					<Link className={linkClass} href="/docs/custom-components">Add your own components</Link>.
				</li>
				<li>
					<Link className={linkClass} href="/examples/langgraph-generative-ui">See the LangGraph example</Link>.
				</li>
			</ul>
		</main>
	)
}
