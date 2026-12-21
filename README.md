<div align="center">

<img src="public/icon.png" width="80" height="80" alt="Obsync" />

# Obsync

**Obsidian Sync for Android. Fixed.**

Obsync keeps your Obsidian vault in sync with GitHub on Android using real, bundled native Git. Pull on open, push on leave, zero background polling.

[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.1-black?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

[![Tailwind](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vitest](https://img.shields.io/badge/Vitest-5-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![pnpm](https://img.shields.io/badge/pnpm-12-f69220?logo=pnpm&logoColor=white)](https://pnpm.io)

</div>

Landing site for [Obsync](https://github.com/Hypr-Software/obsync), live at [obsync.mdelarue.dev](https://obsync.mdelarue.dev).

## Quick start

Requires Node.js 24 and pnpm 12.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's in the site

- 📱 **Download section**: Play Store badge, QR code and product screenshots, with a beta testing phase banner when `betaTestingUrl` is set.
- 🔁 **Product sections**: hero, vault folder, how-it-works, WebGL sync engine, comparison table and security shield.
- 📝 **Blog**: guides on syncing an Obsidian vault on Android, with article pages and table of contents.
- ⚖️ **Legal**: privacy policy, terms of service and contact.
- 🔍 **Crawlers**: robots, sitemap and `llms.txt`.
- ⚡ **Next.js 16 + React 19**: App Router, Cache Components, PPR, partial prefetching and the React Compiler.
- 🛡️ **TypeScript 7**: ES2024 target, strict mode, `noUncheckedIndexedAccess` and path aliases.
- 🎨 **Tailwind 4 + Shadcn**: CSS-first tokens, Lucide icons and shadcn lint rules.
- <img src="https://oxc.rs/logo-without-border.svg" height="18" alt="" /> **Oxlint + Oxfmt**: type-aware linting and formatting built for speed.
- 🎬 **Motion + Lenis**: reduced-motion aware primitives and smooth scroll behind a flag.
- 🤖 **Agentic development**: `AGENTS.md` plus `pnpm lint:agent` and `pnpm test:agent` reporters.
  |

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request targeting `main` and every push to `main`:

1. `pnpm install --frozen-lockfile`
2. `next typegen` — generates the route types (`PageProps<...>`) that type-aware linting needs on a fresh checkout
3. `pnpm fmt:check`
4. `pnpm lint:ci`
5. `pnpm build`

## Contributing

Issues and pull requests are welcome. Before opening a pull request, run the same checks as CI:

```bash
pnpm fmt:check
pnpm exec next typegen
pnpm lint:ci
pnpm build
```

Keep a pull request focused on one change, and describe the behavior that changed rather than the files you touched.

## License

MIT. See [LICENSE](LICENSE).
