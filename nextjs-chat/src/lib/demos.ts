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
	components: { name: string; use: string }[]
	heading: string
	intro: string
	faqs: { q: string; a: string }[]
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
		components: [
			{ name: 'stat', use: 'Revenue, orders and average order value, with the change and trend' },
			{ name: 'chart', use: 'Daily revenue and channel breakdowns' },
			{ name: 'table', use: 'Best sellers with units, revenue and margin' },
			{ name: 'callout', use: 'Low stock and churn warnings' },
			{ name: 'image', use: 'Product photos in a card grid' },
		],
		heading: 'E-commerce analytics chat demo',
		intro: 'Ask about a store and get a dashboard back. The model writes revenue stats, charts, product tables and stock alerts as it answers.',
		faqs: [
			{
				q: 'Is this real store data?',
				a: 'No. The prompt asks the model for fictional numbers, so they change with each answer.',
			},
			{
				q: 'How would I use my own store data?',
				a: 'Load it on the server and give it to the model, in the prompt or through a tool call. mdocUI only renders what the model writes, so nothing changes in the browser code.',
			},
			{
				q: 'What do the buttons at the end do?',
				a: 'They use action="send". Clicking one sends its label as your next message.',
			},
		],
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
		components: [
			{ name: 'stat', use: 'Signups, activation rate and time to value' },
			{ name: 'chart', use: 'Funnels, trends and shares of a whole' },
			{ name: 'table', use: 'Retention cohorts, one row per signup group' },
			{ name: 'tabs', use: 'Switching between weekly and monthly, or between plans' },
		],
		heading: 'Product analytics dashboard demo',
		intro: 'Ask about signups, activation or retention for a SaaS app. The model answers with stat grids, funnels and cohort tables instead of paragraphs of numbers.',
		faqs: [
			{
				q: 'Is this real product data?',
				a: 'No. The model makes up realistic numbers for each answer.',
			},
			{
				q: 'How does the model choose between a chart and a table?',
				a: 'The prompt tells it: line charts for trends, bar charts for funnels, donuts for shares and tables for cohorts. You can read those rules above.',
			},
			{
				q: 'Do tabs need another request?',
				a: 'No. Every tab is in the same reply, so switching happens in the browser.',
			},
		],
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
		components: [
			{ name: 'form', use: 'Groups the fields and submits them together' },
			{ name: 'input', use: 'Name, party size and a date picker' },
			{ name: 'select', use: 'Times that are still free' },
			{ name: 'toggle', use: 'Extras such as a reminder' },
			{ name: 'badge', use: 'Free, few left or full' },
			{ name: 'callout', use: 'The confirmation with a reference code' },
		],
		heading: 'Booking form chat demo',
		intro: 'Ask for a table or a meeting room. The model shows what is free, writes a form for the missing details and confirms the booking after you submit it.',
		faqs: [
			{
				q: 'Does it make a real booking?',
				a: 'No. The restaurant, rooms and reference codes are made up.',
			},
			{
				q: 'What happens when I submit the form?',
				a: 'The renderer calls onAction with a form_submit event that holds the field values. This demo sends them back to the model as a message. In your app you could call your booking API there.',
			},
			{
				q: 'How does the date picker work?',
				a: 'The model writes an input tag with type="date", and the browser shows its own date picker. The prompt asks for min and max, so only the next 30 days can be picked.',
			},
		],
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
		components: [
			{ name: 'accordion', use: 'One section per day, with the first one open' },
			{ name: 'card', use: 'Places to see and the trip overview' },
			{ name: 'image', use: 'A picture slot for each place' },
			{ name: 'progress', use: 'Share of the budget for lodging, food and transport' },
			{ name: 'link', use: 'Official tourism and transport sites' },
		],
		heading: 'Trip planner chat demo',
		intro: 'Name a place and a number of days. The model writes a day-by-day plan with places to see, a budget split and links to official sites.',
		faqs: [
			{
				q: 'Are the prices accurate?',
				a: 'No. They are rough estimates written by the model, so check them before you book anything.',
			},
			{
				q: 'Why are the pictures plain blocks?',
				a: 'The demo uses placeholder images. In your app, give the model real image URLs to use.',
			},
			{
				q: 'Can I change the plan?',
				a: 'Yes. Use the buttons under the plan or type a follow-up such as "make it cheaper".',
			},
		],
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
		components: [
			{ name: 'code-block', use: 'Code with a language and file name' },
			{ name: 'tabs', use: 'Before and after, or one tab per approach' },
			{ name: 'callout', use: 'The bug, the reason the fix works and any gotchas' },
			{ name: 'table', use: 'Differences between approaches' },
		],
		heading: 'Code helper chat demo',
		intro: 'Paste a snippet or ask a question. The model explains the bug, shows the code before and after in tabs, and compares the options in a table.',
		faqs: [
			{
				q: 'Does it run my code?',
				a: 'No. Code is only sent to the model and shown as text.',
			},
			{
				q: 'Why not use markdown code fences?',
				a: 'A code-block tag can sit inside tabs and cards and carry a title, so the model can show two versions side by side in one component.',
			},
			{
				q: 'Should I trust the fixes?',
				a: 'Test them first. The answers come from a language model and can be wrong.',
			},
		],
	},
}
