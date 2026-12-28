import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './theme-provider'
import { Nav } from './nav'

const baseUrl = 'https://mdocui.dev'
const ogImage = 'https://raw.githubusercontent.com/mdocui/.github/main/assets/logo.png'

export const metadata: Metadata = {
	title: 'mdocUI: Generative UI for LLMs',
	description: 'LLMs write markdown and drop interactive UI components in the same stream: charts, buttons, forms, tables, cards.',
	metadataBase: new URL(baseUrl),
	alternates: { canonical: '/' },
	verification: { google: '6MG3jeWbvae56OyIAsfZ-_NkA9-36jpv5v8IqBK-dLA' },
	icons: { icon: '/favicon.ico', apple: '/favicon.png' },
	openGraph: {
		title: 'mdocUI: Generative UI for LLMs',
		description: 'LLMs write markdown and drop interactive UI components in the same stream using Markdoc syntax.',
		url: baseUrl,
		siteName: 'mdocUI',
		type: 'website',
		images: [{ url: ogImage, width: 1200, height: 670, alt: 'mdocUI: Generative UI for LLMs' }],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'mdocUI: Generative UI for LLMs',
		description: 'LLMs write markdown and drop interactive UI components in the same stream using Markdoc syntax.',
		images: [ogImage],
	},
	keywords: ['mdocUI', 'generative UI', 'LLM', 'Markdoc', 'React', 'streaming', 'AI components', 'TypeScript'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(){try{var t=localStorage.getItem('mdocui-theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})()`,
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'SoftwareSourceCode',
							name: 'mdocUI',
							description: 'Generative UI library for LLMs using Markdoc tag syntax inline with markdown prose.',
							url: 'https://mdocui.dev',
							sameAs: ['https://mdocui.js.org'],
							codeRepository: 'https://github.com/mdocui/mdocui',
							programmingLanguage: 'TypeScript',
							license: 'https://opensource.org/licenses/MIT',
							author: { '@type': 'Organization', name: 'mdocUI', url: 'https://github.com/mdocui' },
						}),
					}}
				/>
			</head>
			<body className="m-0 min-h-screen font-sans antialiased bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
				<ThemeProvider>
					<Nav />
					{children}
				</ThemeProvider>
			</body>
		</html>
	)
}
