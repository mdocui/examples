import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
	path: '/playground',
	title: 'Generative UI Playground: Try mdocUI Live',
	description: 'Write mdocUI markup and see it render live. Interactive playground for Markdoc generative UI components: charts, tables, forms, cards, and more.',
})

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
	return children
}
