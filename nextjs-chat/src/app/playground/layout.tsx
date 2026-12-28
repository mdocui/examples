import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
	path: '/playground',
	title: 'Playground: mdocUI',
	description: 'Write mdocUI markup and see it render live. Interactive playground for Markdoc generative UI components: charts, tables, forms, cards, and more.',
})

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
	return children
}
