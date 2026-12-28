// @ts-ignore: written by `opennextjs-cloudflare build`
import app from './.open-next/worker.js'

type Env = { CHAT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> } }

/** The site, with a per-visitor limit on the chat routes because each request costs a model call. */
export default {
	async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
		if (request.method === 'POST' && new URL(request.url).pathname.startsWith('/api/chat')) {
			const key = request.headers.get('cf-connecting-ip') ?? 'unknown'
			const { success } = await env.CHAT_LIMIT.limit({ key })
			if (!success) {
				return new Response('Too many requests', { status: 429, headers: { 'Retry-After': '60' } })
			}
		}
		return app.fetch(request, env, ctx)
	},
}
