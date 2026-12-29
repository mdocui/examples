<p align="center">
  <img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/logo.png" alt="mdocUI" width="400">
</p>

<p align="center">
  <a href="https://github.com/mdocui/mdocui"><img src="https://img.shields.io/github/stars/mdocui/mdocui?style=social" alt="GitHub stars"></a>
  <a href="https://www.npmjs.com/package/@mdocui/core"><img src="https://img.shields.io/npm/v/@mdocui/core?label=%40mdocui%2Fcore&color=blue" alt="npm core"></a>
  <a href="https://www.npmjs.com/package/@mdocui/react"><img src="https://img.shields.io/npm/v/@mdocui/react?label=%40mdocui%2Freact&color=blue" alt="npm react"></a>
</p>

# mdocUI Examples

Example apps demonstrating [mdocUI](https://github.com/mdocui/mdocui): generative UI for LLMs using Markdoc `{% %}` tag syntax.

<p align="center">
  <img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo-ecommerce.gif" alt="mdocUI demo: streaming dashboard with charts, stats, and tables" width="800">
</p>

<table>
<tr><td align="center" width="50%"><a href="https://mdocui.dev/demo/analytics"><img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo-analytics.gif" alt="mdocUI Product analytics demo: stat grids, charts and cohort tables" width="400"></a><br><sub><b>Product analytics</b>: stat grids, charts and cohort tables</sub></td><td align="center" width="50%"><a href="https://mdocui.dev/demo/booking"><img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo-booking.gif" alt="mdocUI Booking assistant demo: forms, selects and availability badges" width="400"></a><br><sub><b>Booking assistant</b>: forms, selects and availability badges</sub></td></tr>
<tr><td align="center" width="50%"><a href="https://mdocui.dev/demo/trip"><img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo-trip.gif" alt="mdocUI Trip planner demo: day-by-day cards, budget bars and links" width="400"></a><br><sub><b>Trip planner</b>: day-by-day cards, budget bars and links</sub></td><td align="center" width="50%"><a href="https://mdocui.dev/demo/code"><img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo-code.gif" alt="mdocUI Code helper demo: code blocks, before and after tabs, callouts" width="400"></a><br><sub><b>Code helper</b>: code blocks, before and after tabs, callouts</sub></td></tr>
</table>

## Examples

| Example | Stack | Description |
|---------|-------|-------------|
| [Demo gallery](./nextjs-chat) | Next.js 16, React 19, Tailwind v4 | ShopMetrics e-commerce analytics plus product analytics, booking, trip planner and code helper demos |

## Quick start

```bash
cd nextjs-chat
cp .env.example .env.local
# Add your API key (Anthropic or OpenAI)
pnpm install
pnpm dev
```

Open http://localhost:3000

### Playground

Visit `/playground` in the running app to experiment with mdocUI tags interactively. The [devtools](https://mdocui.dev/docs/devtools) panel in the corner shows how your markup is parsed and replays it chunk by chunk.

### Built on mdocUI 0.11

- **`component()`**: custom or restyled components are a list passed to `useRenderer({ components })` and `<Renderer components={components} />`; the built-ins are always included
- **`createRegistry()`**: the built-ins plus your definitions, for `generatePrompt(registry, options)`
- **Typed actions**: `onAction` receives an `ActionEvent` union; a button with `action="send"` fires `{ type: 'send', text }` with its label
- **Shimmer placeholders**: animated loading state while components stream in (`ComponentShimmer` or custom `renderPendingComponent`)
- **Devtools**: `<mdoc-devtools>` from `@mdocui/devtools` shows parse errors and wrong props, and replays a reply
- **`contextData`**: pass arbitrary app data to components via the Renderer prop
- **Verbosity prompt modes**: `generatePrompt(registry, { verbosity: 'minimal' | 'default' | 'detailed' })` controls system prompt size

Upgrading your own app from 0.8? See [Upgrading from 0.8](https://github.com/mdocui/mdocui#upgrading-from-08).

## Links

- [Live Demo](https://mdocui.dev)
- [mdocUI GitHub](https://github.com/mdocui/mdocui)
- [Documentation](https://mdocui.dev/docs)
- [@mdocui/core](https://www.npmjs.com/package/@mdocui/core) | [@mdocui/react](https://www.npmjs.com/package/@mdocui/react) | [@mdocui/devtools](https://www.npmjs.com/package/@mdocui/devtools) | [@mdocui/cli](https://www.npmjs.com/package/@mdocui/cli)
