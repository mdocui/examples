import { EventType, type AGUIEvent } from '@ag-ui/core'
import { anthropic } from '@ai-sdk/anthropic'
import { openai } from '@ai-sdk/openai'
import { createRegistry, defaultGroups, generatePrompt } from '@mdocui/core'
import { isStepCount, streamText, tool } from 'ai'
import { z } from 'zod'
import { sales } from '../sales'

const model = process.env.ANTHROPIC_API_KEY
	? anthropic('claude-haiku-4-5')
	: openai.chat(process.env.OPENAI_MODEL ?? 'gpt-5.4-nano')

const instructions = generatePrompt(createRegistry(), {
	preamble: 'You answer questions about the sales of a small coffee shop.',
	additionalRules: [
		'Call getSales before you state any number, and only use numbers it returns.',
		'End with one or two buttons using action="send" that suggest a follow-up question.',
	],
	groups: defaultGroups,
})

const getSales = tool({
	description: 'Sales for the last six months, in US dollars',
	inputSchema: z.object({}),
	execute: async () => sales,
})

// The parts of an AG-UI RunAgentInput this agent reads
const Input = z.object({
	threadId: z.string().max(100),
	runId: z.string().max(100),
	messages: z
		.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(8000).default('') }))
		.min(1)
		.max(30),
})

async function* run({ threadId, runId, messages }: z.infer<typeof Input>, abortSignal: AbortSignal): AsyncGenerator<AGUIEvent> {
	yield { type: EventType.RUN_STARTED, threadId, runId }
	const result = streamText({
		model,
		instructions,
		messages,
		tools: { getSales },
		stopWhen: isStepCount(3),
		maxOutputTokens: 2048,
		abortSignal,
	})
	// A text id can repeat in a later step, so each message gets its own
	let messageId = ''
	for await (const part of result.stream) {
		if (part.type === 'text-start') {
			messageId = crypto.randomUUID()
			yield { type: EventType.TEXT_MESSAGE_START, messageId, role: 'assistant' }
		} else if (part.type === 'text-delta' && part.text) {
			yield { type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta: part.text }
		} else if (part.type === 'text-end') {
			yield { type: EventType.TEXT_MESSAGE_END, messageId }
		} else if (part.type === 'error') {
			yield { type: EventType.RUN_ERROR, message: 'The model could not answer' }
			return
		}
	}
	yield { type: EventType.RUN_FINISHED, threadId, runId }
}

export async function POST(req: Request) {
	const input = Input.safeParse(await req.json().catch(() => null))
	if (!input.success) return new Response('Invalid request', { status: 400 })

	const events = run(input.data, req.signal)
	const encoder = new TextEncoder()
	const body = new ReadableStream({
		async pull(controller) {
			const { done, value } = await events.next()
			if (done) controller.close()
			else controller.enqueue(encoder.encode(`data: ${JSON.stringify(value)}\n\n`))
		},
	})
	return new Response(body, {
		headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
	})
}
