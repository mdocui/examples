import type { Metadata } from 'next'
import pages from '../../../../public/docs/pages.json'
import { DocPage, docMetadata } from '../doc-page'

type Props = { params: Promise<{ slug: string }> }

// Any other slug is a 404
export const dynamicParams = false

export function generateStaticParams() {
	return pages.filter(({ slug }) => slug !== 'index').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	return docMetadata((await params).slug)
}

export default async function Page({ params }: Props) {
	return <DocPage slug={(await params).slug} />
}
