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
  <img src="https://raw.githubusercontent.com/mdocui/.github/main/assets/demo.gif" alt="mdocUI demo: streaming dashboard with charts, stats, and tables" width="800">
</p>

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

Visit `/playground` in the running app to experiment with mdocUI tags interactively.

### Built on mdocUI 0.9

- **`component()`**: custom or restyled components are a list passed to `useRenderer({ components })` and `<Renderer components={components} />`; the built-ins are always included
- **`createRegistry()`**: the built-ins plus your definitions, for `generatePrompt(registry, options)`
- **Typed actions**: `onAction` receives an `ActionEvent` union; a button with `action="send"` fires `{ type: 'send', text }` with its label
- **Shimmer placeholders**: animated loading state while components stream in (`ComponentShimmer` or custom `renderPendingComponent`)
- **`contextData`**: pass arbitrary app data to components via the Renderer prop
- **Verbosity prompt modes**: `generatePrompt(registry, { verbosity: 'minimal' | 'default' | 'detailed' })` controls system prompt size

Upgrading your own app from 0.8? See [Upgrading from 0.8](https://github.com/mdocui/mdocui#upgrading-from-08).

## Links

- [Live Demo](https://mdocui.vercel.app)
- [mdocUI GitHub](https://github.com/mdocui/mdocui)
- [Documentation](https://mdocui.github.io)
- [@mdocui/core](https://www.npmjs.com/package/@mdocui/core) | [@mdocui/react](https://www.npmjs.com/package/@mdocui/react) | [@mdocui/cli](https://www.npmjs.com/package/@mdocui/cli)
