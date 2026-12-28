import { CopyButton } from './copy-button'

export const linkClass = 'text-blue-600 dark:text-blue-400 underline underline-offset-2'

export function Heading({ children }: { children: React.ReactNode }) {
	return <h2 className="mt-12 mb-3 text-xl font-semibold">{children}</h2>
}

export function Code({ children }: { children: React.ReactNode }) {
	return <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800">{children}</code>
}

export function Block({ name, code }: { name: string; code: string }) {
	return (
		<figure className="my-4 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
			<figcaption className="relative border-b border-zinc-200 bg-zinc-50 px-4 py-2 pr-12 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
				{name}
				<CopyButton text={code} />
			</figcaption>
			<pre tabIndex={0} className="max-h-[32rem] overflow-auto p-4 text-xs leading-5 sm:text-sm sm:leading-6">
				<code>{code}</code>
			</pre>
		</figure>
	)
}
