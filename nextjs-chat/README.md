# mdocUI ShopMetrics: E-commerce Analytics Demo

[![npm core](https://img.shields.io/npm/v/@mdocui/core?label=%40mdocui%2Fcore&color=blue)](https://www.npmjs.com/package/@mdocui/core)
[![npm react](https://img.shields.io/npm/v/@mdocui/react?label=%40mdocui%2Freact&color=blue)](https://www.npmjs.com/package/@mdocui/react)
[![GitHub](https://img.shields.io/github/stars/mdocui/mdocui?style=social)](https://github.com/mdocui/mdocui)

An e-commerce analytics chat assistant that streams interactive dashboards, charts, tables, and KPIs using [mdocUI](https://github.com/mdocui/mdocui) generative UI components.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [Tailwind v4](https://tailwindcss.com/)
- [`@mdocui/core`](https://www.npmjs.com/package/@mdocui/core): streaming parser, component registry, prompt generator
- [`@mdocui/react`](https://www.npmjs.com/package/@mdocui/react): 24 theme-neutral components, Renderer, useRenderer hook
- Native [Anthropic SDK](https://www.npmjs.com/package/@anthropic-ai/sdk) or [OpenAI SDK](https://www.npmjs.com/package/openai)

## Setup

```bash
cp .env.example .env.local
# Add your Anthropic or OpenAI API key
pnpm install
pnpm dev
```

Open http://localhost:3000

## Demo gallery

Open `/demo` for the gallery. Besides ShopMetrics there are four more demos, each with its own system prompt and suggestions:

- `/demo/analytics`: SaaS product analytics with stat grids, charts, cohort tables and tabs
- `/demo/booking`: table and meeting bookings with forms, availability badges and confirmations
- `/demo/trip`: day-by-day itineraries with accordions, image cards, budget progress and links
- `/demo/code`: code explanations and fixes with code blocks, before and after tabs and difference tables

Demo configs live in `src/lib/demos.ts` and prompts in `src/app/api/chat/prompts.ts`. The page sends `demo` in the request body to pick the prompt.

## Playground

`/playground` renders markup as you type. The [`@mdocui/devtools`](https://www.npmjs.com/package/@mdocui/devtools) panel in the corner is `src/app/playground/devtools.tsx`.

## Vercel AI SDK example

`/examples/vercel-ai-sdk-generative-ui` runs the same idea with `useChat`, `streamText` and [`@mdocui/ai-sdk`](https://www.npmjs.com/package/@mdocui/ai-sdk). The route is `src/app/api/chat/ai-sdk/route.ts` and the client is `src/app/examples/vercel-ai-sdk-generative-ui/chat.tsx`. The page prints both files, so edit them with readers in mind.

`/examples/ag-ui-generative-ui` and `/examples/langgraph-generative-ui` do the same for an AG-UI agent and a LangChain agent on LangGraph, with [`@mdocui/ag-ui`](https://www.npmjs.com/package/@mdocui/ag-ui) and [`@mdocui/langchain`](https://www.npmjs.com/package/@mdocui/langchain). Each page prints its API route and `agent.ts`. The LangGraph example needs `OPENAI_API_KEY`.

## Docs

`/docs` and `/llms.txt` come from [mdocui/mdocui.github.io](https://github.com/mdocui/mdocui.github.io). `scripts/sync-docs.mjs` pulls them before `dev` and `build`, and each `##` section of `index.md` becomes a page. Edit the text there, then deploy this site.

## What it demonstrates

- **Nested composition**: `card > grid > stat` for KPI dashboards
- **Multi-view data**: `tabs > tab` with tables and charts inside
- **Data visualization**: charts, tables, stats, progress bars
- **Alerts**: callouts for low stock, churn risk, anomalies
- **Interactivity**: `action="send"` buttons post follow-up questions, forms submit filters
- **Theme switching**: light/dark mode via Tailwind `classNames`
- **Prompt merging**: library auto-generates syntax/component docs, app adds domain rules

## Try these queries

- "Show me today's dashboard"
- "Top selling products this month"
- "Customer retention analysis"
- "Inventory alerts"
- "Revenue by channel breakdown"

## Supported providers

| Provider | Key | Model |
|----------|-----|-------|
| Anthropic | `ANTHROPIC_API_KEY` | claude-haiku-4-5 |
| OpenAI | `OPENAI_API_KEY` | gpt-5.4-nano |

Any OpenAI-compatible gateway works too: set `OPENAI_BASE_URL` to its `/v1` URL and `OPENAI_MODEL` to the model name.

## Links

- [mdocUI GitHub](https://github.com/mdocui/mdocui)
- [mdocUI Documentation](https://mdocui.dev/docs)
- [@mdocui/core on npm](https://www.npmjs.com/package/@mdocui/core)
- [@mdocui/react on npm](https://www.npmjs.com/package/@mdocui/react)
- [@mdocui/devtools on npm](https://www.npmjs.com/package/@mdocui/devtools)
- [@mdocui/cli on npm](https://www.npmjs.com/package/@mdocui/cli)
