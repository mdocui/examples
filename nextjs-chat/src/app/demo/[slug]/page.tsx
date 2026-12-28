import type { Metadata } from 'next'
import { demos, demoSlugs, type DemoSlug } from '@/lib/demos'
import { DemoPage, demoMetadata } from '../demo-page'

type Props = { params: Promise<{ slug: DemoSlug }> }

// Any other slug is a 404
export const dynamicParams = false

export function generateStaticParams() {
	return demoSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	return demoMetadata((await params).slug)
}

export default async function Page({ params }: Props) {
	return <DemoPage demo={demos[(await params).slug]} />
}
