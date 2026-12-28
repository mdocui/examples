import type { NextConfig } from 'next'

// Pages are prerendered with inline scripts, so script-src cannot use nonces. Images can come from any
// https address because a model reply can include one.
const csp = [
	"default-src 'self'",
	"script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data: https:",
	"connect-src 'self' https://cloudflareinsights.com",
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'self'",
].join('; ')

const headers = [
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	{ key: 'Strict-Transport-Security', value: 'max-age=31536000' },
]
// `next dev` needs eval and a websocket
if (process.env.NODE_ENV === 'production') headers.push({ key: 'Content-Security-Policy', value: csp })

const config: NextConfig = {
	headers: async () => [{ source: '/:path*', headers }],
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'raw.githubusercontent.com',
				pathname: '/mdocui/**',
			},
		],
	},
}

export default config
