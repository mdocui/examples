'use client'

import type { ActionEvent } from '@mdocui/core'
import { useCallback, useEffect, useRef, useState } from 'react'
import { isTooFast, TOO_FAST_MESSAGE } from '@/lib/demo-message'

type Connect = (log: HTMLElement) => (text: string) => Promise<void>

const suggestions = ['How are sales trending?', 'Compare coffee and beans', 'Show a monthly table']

/** The form around the AG-UI and LangGraph examples. `load` imports the agent code in the browser only. */
export function AgentChat({ load }: { load: () => Promise<{ connect: Connect }> }) {
	const log = useRef<HTMLDivElement>(null)
	const ask = useRef<ReturnType<Connect>>(null)
	const running = useRef(false)
	const [input, setInput] = useState('')
	const [state, setState] = useState<'loading' | 'empty' | 'busy' | 'ready'>('loading')
	const [failure, setFailure] = useState<unknown>(null)

	useEffect(() => {
		let current = true
		load().then(
			({ connect }) => {
				if (!current || !log.current) return
				ask.current = connect(log.current)
				setState('empty')
			},
			(error) => current && setFailure(error),
		)
		return () => {
			current = false
		}
	}, [load])

	const send = useCallback(async (text: string) => {
		if (!text.trim() || running.current || !ask.current || !log.current) return
		running.current = true
		setState('busy')
		setFailure(null)
		setInput('')
		const question = document.createElement('p')
		question.className = 'ml-auto w-fit rounded-xl bg-blue-600 px-4 py-2 text-sm text-white'
		question.textContent = text
		log.current.append(question)
		try {
			await ask.current(text)
		} catch (error) {
			console.error(error)
			setFailure(error)
		} finally {
			running.current = false
			setState('ready')
		}
	}, [])

	// Answers fire mdocui:action, which bubbles. A send button carries the next message.
	useEffect(() => {
		const host = log.current
		const onAction = (e: Event) => {
			const event = (e as CustomEvent<ActionEvent>).detail
			if (event.type === 'send') send(event.text)
			else if (event.type === 'form_submit') send(JSON.stringify(event.formState))
		}
		host?.addEventListener('mdocui:action', onAction)
		return () => host?.removeEventListener('mdocui:action', onAction)
	}, [send])

	const blocked = state === 'loading' || state === 'busy'

	return (
		<div className="space-y-4">
			<div ref={log} className="space-y-4 empty:hidden [&>mdoc-ui]:block" />

			{state === 'busy' && <p role="status" className="text-sm text-zinc-500">Working...</p>}
			{failure !== null && (
				<p role="alert" className="text-sm text-red-600 dark:text-red-400">
					{isTooFast(failure)
						? TOO_FAST_MESSAGE
						: 'The demo could not answer. It may have reached its usage limit. You can run it locally with your own key.'}
				</p>
			)}

			{(state === 'loading' || state === 'empty') && (
				<div className="flex flex-wrap gap-2">
					{suggestions.map((text) => (
						<button
							key={text}
							type="button"
							disabled={blocked}
							onClick={() => send(text)}
							className="cursor-pointer rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:border-blue-500 dark:border-zinc-700"
						>
							{text}
						</button>
					))}
				</div>
			)}

			<form
				className="flex gap-2"
				onSubmit={(e) => {
					e.preventDefault()
					send(input)
				}}
			>
				<input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					aria-label="Message"
					placeholder="Ask about sales"
					maxLength={2000}
					className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
				/>
				<button
					type="submit"
					disabled={blocked || !input.trim()}
					className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
				>
					Send
				</button>
			</form>
		</div>
	)
}
