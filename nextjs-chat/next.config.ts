import type { NextConfig } from 'next'

const config: NextConfig = {
	headers: async () => [
		{ source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }] },
	],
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
