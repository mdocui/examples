import { DocPage, docMetadata } from './doc-page'

export const metadata = docMetadata('index')

export default function Page() {
	return <DocPage slug="index" />
}
