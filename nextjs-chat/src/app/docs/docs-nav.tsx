'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function DocsNav({ pages }: { pages: { slug: string; title: string }[] }) {
	const pathname = usePathname()
	return (
		<nav aria-label="Docs" className="text-sm md:sticky md:top-24 md:self-start">
			<ul className="flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2">
				{pages.map(({ slug, title }) => {
					const href = slug === 'index' ? '/docs' : `/docs/${slug}`
					return (
						<li key={slug}>
							<Link
								href={href}
								aria-current={pathname === href ? 'page' : undefined}
								className="text-zinc-600 hover:text-zinc-900 aria-[current]:font-medium aria-[current]:text-blue-600 dark:text-zinc-400 dark:hover:text-zinc-100 dark:aria-[current]:text-blue-400"
							>
								{title}
							</Link>
						</li>
					)
				})}
			</ul>
		</nav>
	)
}
