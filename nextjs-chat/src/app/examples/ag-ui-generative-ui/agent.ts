import { HttpAgent } from '@ag-ui/client'
import { agUiSubscriber } from '@mdocui/ag-ui'
import { defineMdocUI } from '@mdocui/web-components'

/** Returns a function that asks the agent and draws its answer in `log`. */
export function connect(log: HTMLElement) {
	defineMdocUI()
	const agent = new HttpAgent({ url: '/api/chat/ag-ui' })

	// One <mdoc-ui> element per assistant message
	const subscriber = agUiSubscriber((messageId) => {
		const el = document.createElement('mdoc-ui')
		el.id = messageId
		log.append(el)
		return el
	})

	return async function ask(text: string) {
		agent.addMessage({ id: crypto.randomUUID(), role: 'user', content: text })
		let failure: string | undefined
		// runAgent() resolves even when the agent reports an error
		const errors = agent.subscribe({
			onRunErrorEvent: ({ event }) => {
				failure = event.message
			},
		})
		try {
			await agent.runAgent({}, subscriber)
		} finally {
			errors.unsubscribe()
		}
		if (failure) throw new Error(failure)
	}
}
