// @ts-ignore: written by `opennextjs-cloudflare build`
import app from './.open-next/worker.js'

type Env = {
	ASSETS: { fetch(url: URL): Promise<Response> }
	CHAT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> }
}

/** The site, plus a per-visitor limit on the chat routes and Markdown pages for agents that ask for them. */
export default {
	async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
		const url = new URL(request.url)

		// Each chat request costs a model call
		if (request.method === 'POST' && url.pathname.startsWith('/api/chat')) {
			const key = request.headers.get('cf-connecting-ip') ?? 'unknown'
			const { success } = await env.CHAT_LIMIT.limit({ key })
			if (!success) {
				return new Response('Too many requests', { status: 429, headers: { 'Retry-After': '60' } })
			}
		}

		if (request.method === 'GET' && request.headers.get('accept')?.includes('text/markdown')) {
			const path = url.pathname === '/' ? '/index' : url.pathname.replace(/\/$/, '')
			const page = await env.ASSETS.fetch(new URL(`/_md${path}.md`, url))
			if (page.ok) {
				return new Response(page.body, {
					headers: {
						'Content-Type': 'text/markdown; charset=utf-8',
						Vary: 'Accept',
						'X-Content-Type-Options': 'nosniff',
					},
				})
			}
		}

		const response: Response = await app.fetch(request, env, ctx)
		if (!response.headers.get('content-type')?.startsWith('text/html')) return response
		const page = new Response(response.body, response)
		page.headers.append('Vary', 'Accept')
		return page
	},
}
