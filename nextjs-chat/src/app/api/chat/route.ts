import Anthropic from '@anthropic-ai/sdk'
import OpenAI from 'openai'
import { z } from 'zod'
import { DEMO_LIMIT_MESSAGE } from '@/lib/demo-message'
import { demoSlugs, type DemoSlug } from '@/lib/demos'
import { systemPrompt } from './prompts'

// Validate request body: prevents malformed/oversized input
const BodySchema = z.object({
	demo: z.enum(demoSlugs).default('ecommerce'),
	messages: z.array(z.discriminatedUnion('role', [
		z.object({ role: z.literal('user'), content: z.string().max(8000) }),
		// Our own reply can be longer. Rejecting it would end the chat, so cut it.
		z.object({ role: z.literal('assistant'), content: z.string().transform((text) => text.slice(0, 8000)) }),
	])).min(1).max(50),
})

type ChatMessage = z.infer<typeof BodySchema>['messages'][number]

export async function POST(req: Request) {
	const result = BodySchema.safeParse(await req.json())
	if (!result.success) return new Response('Invalid request', { status: 400 })
	const { demo, messages } = result.data

	try {
		if (process.env.ANTHROPIC_API_KEY) {
			return await streamAnthropic(demo, messages)
		}
		if (process.env.OPENAI_API_KEY) {
			return await streamOpenAI(demo, messages)
		}
		return Response.json({ error: DEMO_LIMIT_MESSAGE }, { status: 503 })
	} catch (err) {
		console.error('[chat] API error:', err)
		// A spent budget or upstream rate limit reads as the demo limit, not a broken app
		const status = (err as { status?: number }).status
		if (status === 429 || status === 402 || /budget/i.test(String(err))) {
			return Response.json({ error: DEMO_LIMIT_MESSAGE }, { status: 503 })
		}
		return Response.json({ error: 'API request failed. Check your API key and try again.' }, { status: 503 })
	}
}

async function streamAnthropic(demo: DemoSlug, messages: ChatMessage[]) {
	const client = new Anthropic()

	// Not messages.stream(), which reports a spent budget only after the response has started
	const stream = await client.messages.create({
		stream: true,
		model: 'claude-haiku-4-5-20251001',
		max_tokens: 4096,
		system: systemPrompt(demo),
		messages,
	})

	const encoder = new TextEncoder()
	const readable = new ReadableStream({
		async start(controller) {
			for await (const event of stream) {
				if (
					event.type === 'content_block_delta' &&
					event.delta.type === 'text_delta'
				) {
					controller.enqueue(encoder.encode(event.delta.text))
				}
			}
			controller.close()
		},
	})

	return new Response(readable, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	})
}

async function streamOpenAI(demo: DemoSlug, messages: ChatMessage[]) {
	// The SDK reads OPENAI_BASE_URL, so any OpenAI-compatible gateway works
	const client = new OpenAI()

	const stream = await client.chat.completions.create({
		model: process.env.OPENAI_MODEL ?? 'gpt-5.4-nano',
		max_completion_tokens: 4096,
		stream: true,
		messages: [{ role: 'system', content: systemPrompt(demo) }, ...messages],
	})

	const encoder = new TextEncoder()
	const readable = new ReadableStream({
		async start(controller) {
			for await (const chunk of stream) {
				const delta = chunk.choices[0]?.delta?.content
				if (delta) controller.enqueue(encoder.encode(delta))
			}
			controller.close()
		},
	})

	return new Response(readable, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	})
}
