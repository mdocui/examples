import { demos } from '@/lib/demos'
import { DemoPage, demoMetadata } from '../demo-page'

export const metadata = demoMetadata('ecommerce')

export default function Page() {
	return <DemoPage demo={demos.ecommerce} />
}
