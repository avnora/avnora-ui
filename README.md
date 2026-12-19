<div align="center" style="margin: 24px 0 72px; padding: 0 0 40px;">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
    <img alt="Avnora" src=".github/assets/logo-light.svg" height="56">
  </picture>
</div>

<h2>About AvnoraUI</h2>

> **Note:** This repository contains the shared UI layer used by AvnoraJavaScript and AvnoraMobile applications. Start with the [Quick Start](#quick-start) to use the components.

**AvnoraUI is the design system and UI component toolkit for building ambitious Avnora applications.**

It provides official Avnora design tokens and zero-dependency UI primitives shared across Avnora applications.

---

## Quick Start

```sh
npm test
```

## Core Capabilities

- **Design Tokens:** Official dark and light themes, colors, typography, product accents, and spacing.
- **Components:** `UI.button`, `UI.badge`, `UI.card`, `UI.input`, `UI.alert`, and `UI.table`.
- **Shared Layer:** Consistent visual language across AvnoraJS and AvnoraMobile.
- **Zero Dependencies:** Lightweight primitives that work in browsers and cross-platform runtimes.
- **Application Structure:** Standard model and middleware entrypoints for framework integration.

## Project Structure

```text
app/
  models/            Shared model primitives
  middlewares/       Middleware integration helpers
core/                Components, tokens, and exports
migrations/          Initial settings migration
tests/               UI tests
```

## License

MIT ? see [LICENSE](LICENSE).
