import { ChatOpenAI } from '@langchain/openai'
import { createRegistry, defaultGroups, generatePrompt } from '@mdocui/core'
import { pipeToRenderer } from '@mdocui/langchain'
import { createAgent, tool } from 'langchain'
import { z } from 'zod'
import { sales } from '../sales'

const systemPrompt = generatePrompt(createRegistry(), {
	preamble: 'You answer questions about the sales of a small coffee shop.',
	additionalRules: [
		'Call get_sales before you state any number, and only use numbers it returns.',
		'End with one or two buttons using action="send" that suggest a follow-up question.',
	],
	groups: defaultGroups,
})

const getSales = tool(() => JSON.stringify(sales), {
	name: 'get_sales',
	description: 'Sales for the last six months, in US dollars',
	schema: z.object({}),
})

const Body = z.object({
	messages: z
		.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(8000) }))
		.min(1)
		.max(30),
})

export async function POST(req: Request) {
	const body = Body.safeParse(await req.json().catch(() => null))
	if (!body.success) return new Response('Invalid request', { status: 400 })

	// createAgent returns a LangGraph graph; one you built with StateGraph streams the same way
	const agent = createAgent({
		model: new ChatOpenAI({
			model: process.env.OPENAI_MODEL ?? 'gpt-5.4-nano',
			maxTokens: 2048,
			configuration: { baseURL: process.env.OPENAI_BASE_URL },
		}),
		tools: [getSales],
		systemPrompt,
	})
	const events = await agent.stream(body.data, {
		streamMode: 'messages',
		recursionLimit: 8,
		signal: req.signal,
	})

	const encoder = new TextEncoder()
	const stream = new ReadableStream({
		async start(controller) {
			try {
				// Skips tool calls and tool results, so only the answer is sent
				await pipeToRenderer(events, {
					push: (text) => controller.enqueue(encoder.encode(text)),
					done() {},
					reset() {},
				})
				controller.close()
			} catch (error) {
				controller.error(error)
			}
		},
	})
	return new Response(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
