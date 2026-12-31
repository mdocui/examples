'use client'

import { useChat } from '@ai-sdk/react'
import type { ActionEvent } from '@mdocui/core'
import { MdocMessage } from '@mdocui/ai-sdk'
import { DefaultChatTransport } from 'ai'
import { useState } from 'react'
import { isTooFast, TOO_FAST_MESSAGE } from '@/lib/demo-message'

const suggestions = ['How are sales trending?', 'Compare coffee and beans', 'Show a monthly table']

export function Chat() {
	const [input, setInput] = useState('')
	const { messages, status, error, sendMessage } = useChat({
		transport: new DefaultChatTransport({ api: '/api/chat/ai-sdk' }),
	})
	const busy = status === 'submitted' || status === 'streaming'

	function onAction(event: ActionEvent) {
		if (event.type === 'form_submit') {
			sendMessage({ text: JSON.stringify(event.formState) })
		} else if (event.type === 'link_click' && event.href) {
			window.open(event.href, '_blank', 'noopener,noreferrer')
		}
	}

	return (
		<div className="space-y-4">
			{messages.map((message, i) =>
				message.role === 'user' ? (
					<p key={message.id} className="ml-auto w-fit rounded-xl bg-blue-600 px-4 py-2 text-sm text-white">
						{message.parts.map((part) => (part.type === 'text' ? part.text : null))}
					</p>
				) : (
					<MdocMessage
						key={message.id}
						message={message}
						status={i === messages.length - 1 ? status : undefined}
						sendMessage={sendMessage}
						onAction={onAction}
					/>
				),
			)}

			{busy && <p role="status" className="text-sm text-zinc-500">Working...</p>}
			{error && (
				<p role="alert" className="text-sm text-red-600 dark:text-red-400">
					{isTooFast(error)
						? TOO_FAST_MESSAGE
						: 'The demo could not answer. It may have reached its usage limit. You can run it locally with your own key.'}
				</p>
			)}

			{messages.length === 0 && (
				<div className="flex flex-wrap gap-2">
					{suggestions.map((text) => (
						<button
							key={text}
							type="button"
							onClick={() => sendMessage({ text })}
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
					if (!input.trim() || busy) return
					sendMessage({ text: input })
					setInput('')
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
					disabled={busy || !input.trim()}
					className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
				>
					Send
				</button>
			</form>
		</div>
	)
}
