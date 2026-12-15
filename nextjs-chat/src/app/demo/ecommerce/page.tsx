import { demos } from '@/lib/demos'
import { DemoChat } from '../demo-chat'

export default function Page() {
	return <DemoChat demo={demos.ecommerce} />
}
