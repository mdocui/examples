import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
	title: 'Page not found | mdocUI',
	robots: { index: false },
}

const links = [
	{ href: '/', label: 'Home' },
	{ href: '/playground', label: 'Playground' },
	{ href: '/demo/ecommerce', label: 'Shop demo' },
]

export default function NotFound() {
	return (
		<main className="min-h-[70vh] px-6 py-24 flex flex-col items-center justify-center text-center">
			<p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
				<span className="text-blue-600 dark:text-blue-400">{'{%'}</span> page status=
				<span className="text-emerald-600 dark:text-emerald-400">404</span>{' '}
				<span className="text-blue-600 dark:text-blue-400">{'/%}'}</span>
			</p>
			<h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight">This tag never closed</h1>
			<p className="mt-4 max-w-md text-zinc-600 dark:text-zinc-400">
				The page you asked for is not here. It may have moved, or the link has a typo.
			</p>
			<nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-3">
				{links.map(({ href, label }) => (
					<Link
						key={href}
						href={href}
						className="px-5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors"
					>
						{label}
					</Link>
				))}
			</nav>
		</main>
	)
}
