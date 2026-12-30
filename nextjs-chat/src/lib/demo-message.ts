// Shown when no key is set or the key's budget is spent.
export const DEMO_LIMIT_MESSAGE =
	'This is a live demo and it has reached its usage limit for now.\n\nClone the [example repo](https://github.com/mdocui/examples) and add your own `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` to run it locally, or [sponsor the project](https://github.com/sponsors/pnutmath) to support development.'

// Cloudflare blocks an IP for 10 seconds after 10 chat requests in 10 seconds.
export const TOO_FAST_MESSAGE =
	"Hold on, agents! This demo is for humans. If you are one, you're just fast: try again in 10 seconds."

/** Clients report a blocked request by its status, or by Cloudflare's reply, "error code: 1015". */
export function isTooFast(error: unknown) {
	return error instanceof Error && /\b429\b|error code: 1015/.test(error.message)
}

export function demoErrorText(error: unknown) {
	if (isTooFast(error)) return TOO_FAST_MESSAGE
	if (error instanceof Error && error.message === DEMO_LIMIT_MESSAGE) return DEMO_LIMIT_MESSAGE
	return 'Something went wrong. Please try again.'
}
