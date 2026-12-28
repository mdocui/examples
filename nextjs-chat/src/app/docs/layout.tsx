import pages from '../../../public/docs/pages.json'
import { DocsNav } from './docs-nav'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-8 px-6 py-12 leading-relaxed md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
			<DocsNav pages={pages.map(({ slug, title }) => ({ slug, title }))} />
			<main className="min-w-0">{children}</main>
		</div>
	)
}
