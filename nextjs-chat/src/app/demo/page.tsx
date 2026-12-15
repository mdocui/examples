import type { Metadata } from 'next'
import Link from 'next/link'
import { demos, demoSlugs } from '@/lib/demos'

const description =
	'Live chat demos built with mdocUI: analytics dashboards, booking forms, trip itineraries and code explanations streamed as interactive UI.'
const image = 'https://raw.githubusercontent.com/mdocui/.github/main/assets/logo.png'

export const metadata: Metadata = {
	title: 'Demos | mdocUI',
	description,
	alternates: { canonical: '/demo' },
	openGraph: {
		title: 'Demos | mdocUI',
		description,
		url: 'https://mdocui.vercel.app/demo',
		images: [{ url: image, width: 1200, height: 670, alt: 'mdocUI Demos' }],
	},
	twitter: { card: 'summary_large_image', title: 'Demos | mdocUI', description, images: [image] },
}

const variants = [
	{ href: '/demo/ecommerce-react', label: 'React' },
	{ href: '/demo/ecommerce-web-component', label: 'Web component' },
]

const focusRing =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'

export default function DemoGallery() {
	return (
		<main className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
			<section className="px-6 pt-16 pb-10 max-w-5xl mx-auto text-center">
				<h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Demos</h1>
				<p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
					Each demo is a chat where the model streams markdown with mdocUI components. Pick one and
					try a suggested question.
				</p>
			</section>

			<section className="px-6 pb-20 max-w-5xl mx-auto">
				<ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{demoSlugs.map((slug) => {
						const demo = demos[slug]
						const href = `/demo/${slug}`
						return (
							<li
								key={slug}
								className="flex flex-col p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
							>
								<div className="flex items-center gap-3 mb-3">
									<span
										aria-hidden="true"
										className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-sm font-bold"
									>
										{demo.letter}
									</span>
									<h2 className="text-base font-semibold">{demo.name}</h2>
								</div>
								<p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed flex-1">
									{demo.description}
								</p>
								<ul aria-label="Components shown" className="mt-4 flex flex-wrap gap-1.5">
									{demo.components.map((name) => (
										<li
											key={name}
											className="px-2 py-0.5 rounded-md font-mono text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-200/60 dark:bg-zinc-800"
										>
											{name}
										</li>
									))}
								</ul>
								<Link
									href={href}
									aria-label={`Open the ${demo.name} demo`}
									className={`mt-5 self-start text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline rounded-sm ${focusRing}`}
								>
									Open demo<span aria-hidden="true"> &rarr;</span>
								</Link>
								{slug === 'ecommerce' && (
									<p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
										Variants:{' '}
										{variants.map((v, i) => (
											<span key={v.href}>
												{i > 0 && ' · '}
												<Link
													href={v.href}
													className={`underline underline-offset-2 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-sm ${focusRing}`}
												>
													{v.label}
												</Link>
											</span>
										))}
									</p>
								)}
							</li>
						)
					})}
				</ul>
			</section>
		</main>
	)
}
