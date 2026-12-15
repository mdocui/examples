export const demoSlugs = ['ecommerce', 'analytics', 'booking', 'trip', 'code'] as const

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
	analytics: {
		slug: 'analytics',
		name: 'Product Analytics',
		letter: 'P',
		tagline: 'SaaS Product Analytics',
		description: 'Signups, activation funnels, retention cohorts and feature adoption for a SaaS app.',
		welcome:
			"Ask about your product: signups, activation, retention, feature adoption. I'll answer with stat grids, charts and cohort tables.",
		placeholder: 'Ask about signups, activation or retention...',
		suggestions: [
			{ label: 'Weekly signups overview', icon: '📈' },
			{ label: 'Activation funnel for new users', icon: '🔻' },
			{ label: 'Retention cohorts by signup month', icon: '🗓️' },
			{ label: 'Which features drive adoption?', icon: '🧩' },
			{ label: 'Compare free and paid plans', icon: '⚖️' },
		],
		components: ['stat', 'chart', 'table', 'tabs'],
	},
	booking: {
		slug: 'booking',
		name: 'Booking Assistant',
		letter: 'B',
		tagline: 'Tables and Meeting Slots',
		description: 'Book a restaurant table or a meeting slot with forms, availability badges and confirmations.',
		welcome:
			"Book a restaurant table or a meeting slot. I'll show what's free, give you a form to fill in and confirm the booking.",
		placeholder: 'Book a table or a meeting...',
		suggestions: [
			{ label: 'Book a table for 4 this Friday', icon: '🍽️' },
			{ label: 'Find a 30 minute meeting slot tomorrow', icon: '📅' },
			{ label: 'Show tables free tonight', icon: '🕖' },
			{ label: 'Book a private dining room', icon: '🥂' },
		],
		components: ['form', 'input', 'select', 'toggle', 'badge', 'callout'],
	},
	trip: {
		slug: 'trip',
		name: 'Trip Planner',
		letter: 'T',
		tagline: 'Multi-day Itineraries',
		description: 'Day-by-day itineraries with places to see, a budget tracker and useful links.',
		welcome:
			"Tell me where you want to go and for how long. I'll plan each day, track the budget and suggest places to see.",
		placeholder: 'Where do you want to go?',
		suggestions: [
			{ label: '3 days in Lisbon on a mid budget', icon: '🏙️' },
			{ label: 'A week in Japan for first timers', icon: '🗾' },
			{ label: 'Weekend hiking trip in the Alps', icon: '🥾' },
			{ label: 'Family trip to Barcelona for 5 days', icon: '👨‍👩‍👧' },
		],
		components: ['accordion', 'card', 'image', 'progress', 'link'],
	},
	code: {
		slug: 'code',
		name: 'Code Helper',
		letter: 'C',
		tagline: 'Explain, Fix and Compare Code',
		description: 'Explain, fix and compare code snippets with before and after tabs and difference tables.',
		welcome:
			"Paste a snippet or ask a question. I'll explain it, fix bugs and compare approaches side by side.",
		placeholder: 'Paste code or ask a question...',
		suggestions: [
			{ label: 'Fix a stale closure in a React useEffect', icon: '🐛' },
			{ label: 'Compare map, filter and reduce in JavaScript', icon: '🔁' },
			{ label: 'Explain async/await vs promises', icon: '⏳' },
			{ label: 'Python list comprehension vs a for loop', icon: '🐍' },
			{ label: 'SQL INNER JOIN vs LEFT JOIN', icon: '🗃️' },
		],
		components: ['code-block', 'tabs', 'callout', 'table'],
	},
}
