# AGENTS.md: mdocUI Examples

## Structure

- `nextjs-chat/`: ShopMetrics: e-commerce analytics demo with Next.js 16

## Running

```bash
cd nextjs-chat
cp .env.example .env.local  # add API key
pnpm install
pnpm dev
```

## Key files

- `src/app/api/chat/route.ts`: system prompt + LLM streaming (Zod validated)
- `src/lib/mdocui.tsx`: shared known tags, classNames, prose renderer and error handler
- `src/app/mdoc-message.tsx`: StreamingParser + Renderer integration with theme-aware classNames
- `src/app/demo/ecommerce/page.tsx`: chat UI with `useRenderer`, action handling, streaming indicator
- `src/app/demo/ecommerce-web-component/page.tsx`: the same chat rendered by the `<mdoc-ui>` custom element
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
- Docs: https://mdocui.github.io
