import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Web Component Demo: mdocUI',
	description: 'The mdocUI e-commerce demo rendered by the <mdoc-ui> web component instead of React.',
	alternates: { canonical: '/demo/ecommerce-web-component' },
}

export default function WebComponentDemoLayout({ children }: { children: React.ReactNode }) {
	return children
}
