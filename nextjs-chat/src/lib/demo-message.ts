// Shown when no key is set or the key's budget is spent.
export const DEMO_LIMIT_MESSAGE =
	'This is a live demo and it has reached its usage limit for now.\n\nClone the [example repo](https://github.com/mdocui/examples) and add your own `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` to run it locally, or [sponsor the project](https://github.com/sponsors/pnutmath) to support development.'

// Each visitor gets 10 chat requests per 10 seconds (Cloudflare rule) and per minute (worker.ts).
export const TOO_FAST_MESSAGE =
	"Hold on, agents! This demo is for humans. If you are one, you're just fast: try again in a minute."

/** Clients report a blocked request by its status, or by the reply from Cloudflare or worker.ts. */
export function isTooFast(error: unknown) {
	return error instanceof Error && /\b429\b|error code: 1015|Too many requests/.test(error.message)
}

export function demoErrorText(error: unknown) {
	if (isTooFast(error)) return TOO_FAST_MESSAGE
	if (error instanceof Error && error.message === DEMO_LIMIT_MESSAGE) return DEMO_LIMIT_MESSAGE
	return 'Something went wrong. Please try again.'
}
