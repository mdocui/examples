export const demoSlugs = ['ecommerce'] as const

export type DemoSlug = (typeof demoSlugs)[number]

export interface DemoConfig {
	slug: DemoSlug
	name: string
	letter: string
	tagline: string
	description: string
	welcome: string
	placeholder: string
	suggestions: { label: string; icon: string }[]
	components: string[]
}

export const demos: Record<DemoSlug, DemoConfig> = {
	ecommerce: {
		slug: 'ecommerce',
		name: 'ShopMetrics',
		letter: 'S',
		tagline: 'E-commerce Analytics',
		description: 'Store analytics with revenue dashboards, product tables and inventory alerts.',
		welcome:
			"Ask me anything about your store: revenue, products, customers, inventory. I'll respond with rich interactive dashboards.",
		placeholder: 'Ask about your store...',
		suggestions: [
			{ label: "Today's dashboard", icon: '📊' },
			{ label: 'Top selling products this month', icon: '🏆' },
			{ label: 'Customer retention analysis', icon: '👥' },
			{ label: 'Inventory alerts', icon: '📦' },
			{ label: 'Revenue by channel breakdown', icon: '💰' },
		],
		components: ['stat', 'chart', 'table', 'callout', 'image'],
	},
}
