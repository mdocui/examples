import { anthropic } from '@ai-sdk/anthropic'
import { openai } from '@ai-sdk/openai'
import { createRegistry, defaultGroups, generatePrompt } from '@mdocui/core'
import {
	convertToModelMessages,
	createUIMessageStreamResponse,
	isStepCount,
	streamText,
	tool,
	toUIMessageStream,
} from 'ai'
import { z } from 'zod'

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
	execute: async () => ({
		months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
		coffee: [8200, 7900, 8800, 9600, 10400, 11900],
		pastries: [3100, 3000, 3400, 3900, 4200, 5300],
		beans: [1200, 1300, 1500, 1900, 2600, 4100],
	}),
})

// Only the text of user and assistant messages is accepted from the client.
const Body = z.object({
	messages: z
		.array(
			z.object({
				role: z.enum(['user', 'assistant']),
				parts: z
					.array(z.object({ type: z.string(), text: z.string().max(8000).default('') }))
					.max(50)
					.transform((parts) =>
						parts
							.filter((part) => part.type === 'text')
							.map(({ text }) => ({ type: 'text' as const, text })),
					),
			}),
		)
		.min(1)
		.max(30),
})

export async function POST(req: Request) {
	const body = Body.safeParse(await req.json().catch(() => null))
	if (!body.success) return new Response('Invalid request', { status: 400 })

	const result = streamText({
		model,
		instructions,
		messages: await convertToModelMessages(body.data.messages),
		tools: { getSales },
		stopWhen: isStepCount(3),
		maxOutputTokens: 2048,
		abortSignal: req.signal,
	})

	return createUIMessageStreamResponse({
		stream: toUIMessageStream({ stream: result.stream }),
	})
}
