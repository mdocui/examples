'use client'

import '@mdocui/devtools'
import type { MdocDevtoolsElement } from '@mdocui/devtools'
import { type HTMLAttributes, type RefAttributes, useEffect, useRef } from 'react'

declare module 'react' {
	namespace JSX {
		interface IntrinsicElements {
			'mdoc-devtools': HTMLAttributes<HTMLElement> & RefAttributes<MdocDevtoolsElement>
		}
	}
}

export function Devtools({ text }: { text: string }) {
	const ref = useRef<MdocDevtoolsElement>(null)
	useEffect(() => ref.current?.replaceContent(text), [text])
	// Above the footer, so its link stays clickable
	return <mdoc-devtools ref={ref} style={{ bottom: 48 }} />
}
