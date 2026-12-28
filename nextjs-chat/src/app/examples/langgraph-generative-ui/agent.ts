import { defineMdocUI } from '@mdocui/web-components'

/** Returns a function that asks the agent and draws its answer in `log`. */
export function connect(log: HTMLElement) {
	defineMdocUI()
	const messages: { role: 'user' | 'assistant'; content: string }[] = []

	return async function ask(text: string) {
		messages.push({ role: 'user', content: text })
		const res = await fetch('/api/chat/langgraph', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ messages }),
		})
		if (!res.ok || !res.body) throw new Error(`Request failed (${res.status})`)

		const el = document.createElement('mdoc-ui')
		log.append(el)
		let answer = ''
		const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
		try {
			while (true) {
				const { done, value } = await reader.read()
				if (done) break
				answer += value
				el.push(value)
			}
		} finally {
			el.done()
		}
		messages.push({ role: 'assistant', content: answer })
	}
}
