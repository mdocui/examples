import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { demos, type DemoConfig } from '@/lib/demos'
import { DemoChat } from '../demo-chat'

// The shop demo keeps its own route and variants under /demo/ecommerce*
const gallerySlugs = ['analytics', 'booking', 'trip', 'code'] as const

const image = 'https://raw.githubusercontent.com/mdocui/.github/main/assets/logo.png'

function findDemo(slug: string): DemoConfig | undefined {
	return (gallerySlugs as readonly string[]).includes(slug) ? demos[slug as (typeof gallerySlugs)[number]] : undefined
}

export const dynamicParams = false

export function generateStaticParams() {
	return gallerySlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const demo = findDemo((await params).slug)
	if (!demo) return {}
	const title = `${demo.name} Demo | mdocUI`
	return {
		title,
		description: demo.description,
		alternates: { canonical: `/demo/${demo.slug}` },
		openGraph: {
			title,
			description: demo.description,
			url: `https://mdocui.vercel.app/demo/${demo.slug}`,
			images: [{ url: image, width: 1200, height: 670, alt: `mdocUI ${demo.name} Demo` }],
		},
		twitter: { card: 'summary_large_image', title, description: demo.description, images: [image] },
	}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
	const demo = findDemo((await params).slug)
	if (!demo) notFound()
	return <DemoChat demo={demo} />
}
