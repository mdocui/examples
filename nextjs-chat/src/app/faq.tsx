export interface FaqItem {
	q: string
	a: string
}

export function Faq({ items }: { items: FaqItem[] }) {
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a },
		})),
	}

	return (
		<div className="space-y-6">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }}
			/>
			{items.map((faq) => (
				<details key={faq.q} className="group border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
					<summary className="flex items-center justify-between px-6 py-4 cursor-pointer text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
						{faq.q}
						<span aria-hidden="true" className="text-zinc-400 group-open:rotate-45 transition-transform text-lg ml-4">+</span>
					</summary>
					<div className="px-6 pb-4 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
						{faq.a}
					</div>
				</details>
			))}
		</div>
	)
}
