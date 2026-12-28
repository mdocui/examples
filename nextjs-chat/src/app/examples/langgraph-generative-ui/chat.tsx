'use client'

import { AgentChat } from '../agent-chat'

const load = () => import('./agent')

export function Chat() {
	return <AgentChat load={load} />
}
