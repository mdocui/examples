import type { Metadata } from 'next'

const site = 'https://mdocui.dev'

/** Title, description, canonical and share image. Images are in public/og. */
export function pageMetadata({ path, title, description, image }: {
	path: string
	title: string
	description: string
	image?: string
}): Metadata {
	const url = `/og/${image ?? path.slice(1).replaceAll('/', '-')}.png`
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			title,
			description,
			url: `${site}${path}`,
			siteName: 'mdocUI',
			type: 'website',
			images: [{ url, width: 1200, height: 630, alt: title }],
		},
		twitter: { card: 'summary_large_image', title, description, images: [url] },
	}
}
