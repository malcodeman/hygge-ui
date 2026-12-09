# Hygge UI

A copy-paste React component library built on [Ark UI](https://ark-ui.com) and Tailwind CSS v4, plus the docs site that shows it (TanStack Start, prerendered and deployed to Vercel).

## Layout

- `src/hygge-ui/`: the library. One flat file per component (`button.tsx`, `dialog.tsx`, ...). Users copy these files into their own projects, so each file should stand alone apart from `./cn` and sibling components.
- `src/routes/`: docs pages, one per component (`docs.components.<name>.tsx`). TanStack file-based routing: dots in the filename are URL segments.
- `src/app/`: docs-site chrome only (header, page header, preview/code tabs, sidebar nav). Not part of the library.
- `src/globals.css`: design tokens (`@theme`), dark-mode variant, animations.
- `src/routeTree.gen.ts`: **generated** by the TanStack router plugin. Never edit by hand.

## Imports

`tsconfig.json` sets `baseUrl: ./src`, so:

- `hygge-ui/button` means `src/hygge-ui/button.tsx`, **not** an npm package.
- `app/components/page-header` means `src/app/components/page-header.tsx`.

Inside `src/hygge-ui/`, import siblings relatively (`./cn`, `./button`). In `src/routes/` and `src/app/`, use the `hygge-ui/...` and `app/...` paths.

Ark UI: always import from the per-component subpath, never the package root.

```ts
import { Dialog } from "@ark-ui/react/dialog"; // yes
import { Portal } from "@ark-ui/react/portal"; // yes
import { Dialog } from "@ark-ui/react"; // no
```

Collection helpers (`createListCollection`, `useListCollection`) come from the `select`, `combobox` or `collection` subpaths; `useFilter` comes from `@ark-ui/react/locale`.

Icons come from `react-icons/lu` (Lucide).

## Component conventions

- Plain function components; React 19, so `ref` is a regular prop (no `forwardRef`).
- Variants and sizes go through `cva`. Merge classes with `cn()` from `./cn`, and put the caller's `className` last so it can override.
- Spread `...rest` onto the underlying element.
- Compound components export one function per part, prefixed with the component name: `PopoverRoot`, `PopoverTrigger`, `PopoverContent`, `PopoverTitle`, ... Each part wraps the matching `Ark<Name>.<Part>`.
- Sizes come from the `xs` `sm` `md` `lg` `xl` scale (some components support only part of it). The default is usually `md`.
- Overlays (popover, dialog, menu, tooltip, ...) render inside `<Portal>` from `@ark-ui/react/portal`.

## Styling

- Use the tokens from `src/globals.css`: `fg-default`, `fg-muted`, `bg-default`, `border-subtle`, `border-default`, and `{blue,orange,green,red}-{subtle,fg}`. Each one already switches between light and dark through `light-dark()`.
- **Don't add hardcoded hex colors** (`bg-[#21201c]`). Some are still in the codebase while they're migrated to tokens; don't copy them. If no token fits, add one to `@theme` in `globals.css`.
- Dark mode is `data-theme="dark"` (set by `next-themes`); use the `dark:` variant only when a token can't do the job.
- Prettier sorts Tailwind classes, including inside `cn()` and `cva()`.

## Adding a component

1. `src/hygge-ui/<name>.tsx`: the component.
2. `src/routes/docs.components.<name>.tsx`: the docs page. Copy an existing page such as `docs.components.button.tsx`: `PageHeader` (title, description, GitHub link to the source file), then a `PagePreviewCodeTabs` for each example.
3. `src/app/navigation-groups.tsx`: add the page to the `Components` group, keeping alphabetical order.

The docs pages write each example twice: as JSX in `preview` and as a string in `code`. Keep the two identical when you edit either one.

Leave `PageHeader`'s `verified` prop to the maintainer: don't add or remove it.

## Commands

Package manager: pnpm.

```sh
pnpm dev         # docs site on http://localhost:3000
pnpm typecheck   # tsc --noEmit (CI)
pnpm lint        # oxlint (CI)
pnpm build       # prerenders every docs page; fails if any page throws
```

There is no test suite. Before calling a change done, run `pnpm typecheck` and `pnpm lint`. When docs pages change, also run `pnpm build`. Format with `pnpm exec prettier --write <files>`.

## Known stale bits

- The Charts → Area Chart docs page links to `src/charts/area-chart.tsx`, which doesn't exist yet.
