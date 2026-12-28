import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { source } from '@/lib/source'
import { Block, Code, Heading, linkClass } from '../../doc'
import { Faq } from '../../faq'
import { Chat } from './chat'

export const dynamic = 'force-static'

export const metadata = pageMetadata({
	path: '/examples/langgraph-generative-ui',
	title: 'LangGraph Generative UI Example in TypeScript | mdocUI',
	description:
		'A working LangChain and LangGraph example. The agent calls a tool, then writes charts, tables and buttons in its answer, and the page draws them as they stream.',
})

const install = 'npm install langchain @langchain/core @langchain/openai zod @mdocui/core @mdocui/langchain @mdocui/web-components'

const output = `Beans grew the fastest this half.

{% chart type="line" labels=["Oct","Nov","Dec"] values=[1900,2600,4100] /%}

{% button action="send" label="Compare with coffee" /%}`

const server = `import { Client } from '@langchain/langgraph-sdk'
import { pipeToRenderer } from '@mdocui/langchain'

const client = new Client({ apiUrl: 'http://localhost:2024' })
const { thread_id } = await client.threads.create()

await pipeToRenderer(
  client.runs.stream(thread_id, 'agent', {
    input: { messages: [{ type: 'human', content: 'How are sales trending?' }] },
    streamMode: 'messages-tuple',
  }),
  document.querySelector('mdoc-ui'),
)`

const faqs = [
	{
		q: 'Does it work with my own StateGraph?',
		a: 'Yes. Stream it with streamMode "messages" and pass the stream to pipeToRenderer(). Subgraphs work too.',
	},
	{
		q: 'Can I use a Python LangGraph agent?',
		a: 'Yes, if it runs on a LangGraph server. Connect from the browser with @langchain/langgraph-sdk, and add the component prompt to your agent. Run npx @mdocui/cli init, then npx @mdocui/cli generate, to write that prompt to a file.',
	},
	{
		q: 'Are tool calls shown to the user?',
		a: 'No. pipeToRenderer() skips tool calls, tool results and reasoning, and passes on only the text of the answer.',
	},
	{
		q: 'What if two nodes stream at the same time?',
		a: 'Their text would mix, because one renderer shows one answer. Filter the stream to one node first, using langgraph_node in the metadata of each item.',
	},
]

export default function Page() {
	return (
		<main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
			<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">LangGraph generative UI example</h1>
			<p className="mt-4 text-zinc-600 dark:text-zinc-400">
				A LangChain agent, running on LangGraph, that looks up data with a tool and answers with charts,
				tables and buttons. Ask it something, then read the two files that run it.
			</p>

			<section aria-label="Live demo" className="mt-8 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
				<Chat />
			</section>

			<Heading>How it works</Heading>
			<p>
				The{' '}
				<a className={linkClass} href="https://docs.langchain.com/langsmith/generative-ui-react">
					LangGraph guide
				</a>{' '}
				has graph nodes send React components to the page. This example handles it differently: the graph
				streams text as usual, and the model writes the UI as tags inside that text.
			</p>
			<Block name="What the model writes" code={output} />

			<Heading>1. Install</Heading>
			<Block name="Terminal" code={install} />
			<p>
				Set <Code>OPENAI_API_KEY</Code>. To use another provider, replace <Code>ChatOpenAI</Code> with its
				LangChain chat model.
			</p>

			<Heading>2. Add the agent</Heading>
			<p>
				<Code>generatePrompt</Code> writes the system prompt that describes the components.{' '}
				<Code>pipeToRenderer</Code> picks the answer text out of the graph stream.
			</p>
			<Block name="app/api/chat/langgraph/route.ts" code={source('api/chat/langgraph/route.ts')} />

			<Heading>3. Draw the answer</Heading>
			<p>
				Each answer gets its own <Code>&lt;mdoc-ui&gt;</Code> element, which works in any framework. Push
				the text into it as it arrives.
			</p>
			<Block name="agent.ts" code={source('examples/langgraph-generative-ui/agent.ts')} />

			<Heading>Using a LangGraph server</Heading>
			<p>
				If your graph already runs on a LangGraph server, you do not need the route. Read the run from the
				browser and pipe it straight into the element.
			</p>
			<Block name="browser.ts" code={server} />

			<Heading>FAQ</Heading>
			<Faq items={faqs} />

			<Heading>Next steps</Heading>
			<ul className="list-disc space-y-2 pl-5">
				<li>
					<a className={linkClass} href="https://github.com/mdocui/mdocui/tree/main/packages/langchain">
						Read the @mdocui/langchain docs
					</a>{' '}
					for every stream type it accepts.
				</li>
				<li>
					<Link className={linkClass} href="/docs/custom-components">Add your own components</Link>.
				</li>
				<li>
					<Link className={linkClass} href="/examples/ag-ui-generative-ui">See the AG-UI example</Link>.
				</li>
			</ul>
		</main>
	)
}
