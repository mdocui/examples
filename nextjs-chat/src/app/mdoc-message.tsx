'use client'

/**
 * MdocMessage: renders a completed assistant message.
 * Parsed once per content value via useMemo; useRenderer is for the live pane.
 */

import { useMemo } from 'react'
import { StreamingParser } from '@mdocui/core'
import { Renderer } from '@mdocui/react'
import type { ActionEvent } from '@mdocui/core'
import { handleComponentError, parserOptions, rendererClassNames, renderProse } from '@/lib/mdocui'

interface MdocMessageProps {
	content: string
	onAction: (event: ActionEvent) => void
}

export function MdocMessage({ content, onAction }: MdocMessageProps) {
	const nodes = useMemo(() => {
		const parser = new StreamingParser(parserOptions)
		parser.write(content)
		parser.flush()
		return parser.getNodes()
	}, [content])

	return (
		<Renderer
			nodes={nodes}
			isStreaming={false}
			onAction={onAction}
			onError={handleComponentError}
			classNames={rendererClassNames}
			renderPendingComponent={null}
			renderProse={renderProse}
		/>
	)
}
