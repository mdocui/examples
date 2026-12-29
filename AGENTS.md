# AGENTS.md: mdocUI Examples

## Structure

- `nextjs-chat/`: demo gallery with Next.js 16: ShopMetrics plus analytics, booking, trip and code demos

## Running

```bash
cd nextjs-chat
cp .env.example .env.local  # add API key
pnpm install
pnpm dev
```

## Key files

- `src/app/api/chat/route.ts`: LLM streaming (Zod validated), picks the prompt from the `demo` field
- `src/app/api/chat/prompts.ts`: per-demo system prompts, built once and cached
- `src/lib/demos.ts`: demo configs (name, suggestions, placeholder, components shown, page text and FAQ)
- `src/lib/mdocui.tsx`: shared known tags, classNames, prose renderer and error handler
- `src/app/mdoc-message.tsx`: StreamingParser + Renderer integration with theme-aware classNames
- `src/app/demo/demo-chat.tsx`: chat UI with `useRenderer`, action handling, streaming indicator, shared by every demo
- `src/app/demo/page.tsx`: the `/demo` gallery; `src/app/demo/[slug]/page.tsx` serves each demo through `src/app/demo/demo-page.tsx`, which puts the chat above its components, example reply, prompt rules and FAQ
- `src/app/doc.tsx`, `src/app/faq.tsx`: headings, code blocks and FAQ shared by the content pages
- `public/demos/`: gallery screenshots
- `src/app/demo/ecommerce-web-component/page.tsx`: the same chat rendered by the `<mdoc-ui>` custom element
- `src/app/playground/`: live editor; `devtools.tsx` is the `<mdoc-devtools>` panel in React
- `src/app/examples/vercel-ai-sdk-generative-ui/`: Vercel AI SDK example page; it prints its own `chat.tsx` and `src/app/api/chat/ai-sdk/route.ts`
- `src/app/examples/ag-ui-generative-ui/`, `src/app/examples/langgraph-generative-ui/`: agent examples; each prints its own `agent.ts` and API route, and shares `src/app/examples/agent-chat.tsx`
- `scripts/sync-docs.mjs`: runs before `dev` and `build`, pulls `index.md` from `mdocui/mdocui.github.io` and splits it into `public/docs/` (not in git). Edit the docs in that repo
- `src/app/docs/`: renders those files; each is also served as Markdown at `/docs/<page>.md`
- `src/lib/metadata.ts`: title, description, canonical and share image for every page; images are in `public/og/`
- `src/app/globals.css`: chart/progress color overrides via data-* attributes
- `src/app/theme-provider.tsx`: light/dark theme context with localStorage persistence

## Implementation pattern

1. Build the prompt registry with `createRegistry()` from `@mdocui/core` (the 24 built-ins; pass your own definitions to add them)
2. Call `generatePrompt(registry, options)` to build system prompt: library auto-generates syntax/component docs, app adds domain rules and examples
3. Stream LLM response as `text/plain` using native Anthropic/OpenAI SDK
4. Parse on client with `useRenderer` from `@mdocui/react` (or `StreamingParser` from `@mdocui/core` for finished messages)
5. Render with `<Renderer>` + `classNames` for theming; built-ins are always included, custom ones go in `components` via `component()`
6. Handle actions via `onAction`, narrowing on `event.type`: `send` buttons post their label as the next message, `form_submit` carries form state

## Publishing

Always use `pnpm publish` not `npm publish` for the library packages. See AGENTS.md in the main repo.

## mdocUI library

- GitHub: https://github.com/mdocui/mdocui
- Skill file: https://github.com/mdocui/mdocui/blob/main/SKILL.md
- npm: https://www.npmjs.com/org/mdocui
- Docs: https://mdocui.dev/docs
