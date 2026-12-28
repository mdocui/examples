import type { MetadataRoute } from 'next'
import docs from '../../public/docs/pages.json'

const baseUrl = 'https://mdocui.dev'

// Kept next to the routes rather than as a static file in public/, so adding a
// page here is one edit instead of two, and lastmod tracks the build.
const routes: { path: string; priority: number }[] = [
	{ path: '/', priority: 1.0 },
	{ path: '/demo', priority: 0.9 },
	{ path: '/demo/ecommerce', priority: 0.8 },
	{ path: '/demo/ecommerce-web-component', priority: 0.8 },
	{ path: '/demo/analytics', priority: 0.8 },
	{ path: '/demo/booking', priority: 0.8 },
	{ path: '/demo/trip', priority: 0.8 },
	{ path: '/demo/code', priority: 0.8 },
	{ path: '/examples/vercel-ai-sdk-generative-ui', priority: 0.8 },
	{ path: '/examples/ag-ui-generative-ui', priority: 0.8 },
	{ path: '/examples/langgraph-generative-ui', priority: 0.8 },
	{ path: '/playground', priority: 0.8 },
	...docs.map(({ slug }) => ({ path: slug === 'index' ? '/docs' : `/docs/${slug}`, priority: 0.8 })),
]

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date()
	return routes.map(({ path, priority }) => ({
		url: `${baseUrl}${path}`,
		lastModified,
		changeFrequency: 'weekly',
		priority,
	}))
}
