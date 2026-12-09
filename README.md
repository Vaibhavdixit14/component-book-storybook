# component-book-storybook

A **Storybook gallery** for the [`component-book`](https://github.com/zujonow/component-book) design system — a designer-facing catalog of the shared components the dashboard uses, in all of their states, with a live **Controls** panel and a **brand toolbar** (VideoSDK ↔ Zero Runtime).

It is a standalone app (kept out of the `component-book` repo so the library ships no Storybook/build deps). It renders the library exactly like the dashboard does — **Next.js 16 + React 19 + Tailwind v4 + `transpilePackages`** — so what designers see matches production.

## Run locally

```bash
npm install
npm run storybook      # http://localhost:6006
```

Other scripts:

```bash
npm run build-storybook   # static build → storybook-static/
```

## How it's wired

- **`package.json`** depends on the library by release tag: `"component-book": "github:zujonow/component-book#v0.1.72"`.
- **`next.config.js`** — `transpilePackages: ["component-book"]` compiles the library's raw JSX (the same mechanism the dashboard uses).
- **`postcss.config.js`** — Tailwind v4 via `@tailwindcss/postcss`.
- **`.storybook/preview.jsx`** — imports `component-book/styles`, forces `.dark` on `<html>`, wraps every story in `<ComponentBookProvider>`, and exposes the **Brand** toolbar (`videosdk` / `zeroruntime`). The provider sets `data-brand` on `<html>`, which switches the token theme (colours, font, radius).
- **`styles/globals.css`** — a small Tailwind root with `@source "../stories/**"` so utility classes used in story layout wrappers are generated. (Component styling itself comes from `component-book/styles`.)

## Adding a story

Only components the dashboard (`zn-dashboard-website`) actually imports from `component-book` get a story. When the dashboard starts using a new one, add a story next to its category in `stories/`; when it stops using one, delete the story.

```jsx
import { MyComponent } from "component-book";

export default {
  title: "Category/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
  argTypes: { /* from COMPONENT_BOOK.md */ },
  args: { /* sensible defaults */ },
};

export const Default = {};
export const Disabled = { args: { disabled: true } };
```

Prop references live in **`COMPONENT_BOOK.md`** (auto-copied into this repo on install). For story-wrapper styling use layout utilities plus the library's tokens (`text-(--text-tertiary)`, `bg-(--bg-hover)`, `text-(length:--font-size-sm)/(--font-line-height-sm)`), never hex or raw palette classes.

## Developing against unreleased component changes

To preview local, un-tagged edits to the library:

```bash
npm install file:../component-book   # point at the local checkout
# ...iterate, then restore the tag before committing:
npm install github:zujonow/component-book#vX.Y.Z
```

When `component-book` cuts a new release, bump the tag in `package.json` and `npm install`.

## Deploying (Vercel, local prebuilt)

`component-book` is a **private** repo, so Vercel's cloud build can't `npm install` it
(no access to private code without a secret). Instead we **build locally** — where you
already have repo access — and upload the prebuilt output. This means deploys are run
by hand (not auto-on-push), which is fine since the gallery only changes on a new
`component-book` release.

**One-time setup (already done):** `vercel login` + project link (`.vercel/`).
**One-time in the dashboard:** Settings → Deployment Protection → **Vercel Authentication → Disabled**
(so the public URL needs no login to view).

**To publish / update:**

```bash
npx vercel build --prod          # builds Storybook locally into .vercel/output
npx vercel deploy --prebuilt --prod   # uploads it; prints the production URL
```

If `component-book` released a new version first: bump its tag in `package.json`,
`npm install`, then run the two commands above.

Live URL (stable across deploys): https://component-book-storybook.vercel.app

> Tip: `npm i -g vercel` lets you drop the `npx` prefix.

