# UnderCover UI

`@undercover/ui` is the umbrella package for UnderCover's React components. It
depends on the individual component packages and re-exports their public APIs.
Individual components use the `@undercover-ui` scope, such as `@undercover-ui/button`.
This follows [React Spectrum's package model](https://react-spectrum.adobe.com/v3/getting-started.html).

| Rush project | Directory | Purpose |
| --- | --- | --- |
| `@undercover/ui` | `packages/ui` | Convenient entry point for all components |
| `@undercover-ui/button` | `packages/button` | Native button with a default `type="button"` |
| `@undercover-ui/text` | `packages/text` | Native span for inline text |

The initial components forward native props and React 19 refs. They have no
library styles yet; consumers can pass `className` and `style`.

The [Storybook app](../../apps/storybook/README.md) provides documentation and a
workbench for component states. Run `rushx dev` in `apps/storybook` to open it
on port 6006; source edits update its previews directly.

## Using components

Add the umbrella to a consuming Rush project's `dependencies`:

```json
{
  "@undercover/ui": "workspace:^"
}
```

```tsx
import { Button, Text } from "@undercover/ui";
import type { ButtonProps } from "@undercover/ui";

export function ContinueButton(props: ButtonProps) {
  return <Button {...props}><Text>Continue</Text></Button>;
}
```

Alternatively, declare `"@undercover-ui/button": "workspace:^"` and import
`Button` and `ButtonProps` from `@undercover-ui/button`. Declare every package
you import as a direct dependency, even if the umbrella also installs it.

React is a peer dependency so applications provide their React instance. These
packages target React 19 and emit JavaScript ESM and TypeScript declarations.
Native components can render on the server. Add a `"use client"` boundary to
consumer code that supplies event handlers, or to future components that use
client hooks or browser APIs.

## Building

From the repository root:

```sh
node common/scripts/install-run-rush.js update
node common/scripts/install-run-rush.js build --to @undercover/ui
```

Rush builds the component packages before the umbrella using the dependencies
declared in `package.json`. For an individual component, use
`build --to @undercover-ui/button`. After dependencies have been built, run
`rushx build` from a package directory to build only that project.

Imports resolve to `dist`, so rebuild affected UI packages after editing them.
For an app that depends on the UI library, `rush build --to <app-package-name>`
builds its UI dependencies first. Build UI dependencies before starting an app's
development server. Storybook consumes the library; the website, onboarding, and
dashboard apps do not consume it yet.

## Adding a component

1. Create `packages/<component>` using `button` as the package template.
   Name it `@undercover-ui/<component>` and give it its own version, source
   exports, and build script.
2. Register it as a project in `rush.json`. Keep packages two directories below
   the repository root to match Rush's project layout.
3. Add it to this package's `dependencies` with `workspace:^` and explicitly
   re-export its components and public types from `src/index.ts`.
4. Add its directory to `.github/dependabot.yml` and run `rush update`.
5. Build the umbrella to check the component and its public re-exports together.

Components may depend on other component packages when needed. They must never
import the umbrella, which would create a dependency cycle. If shared tokens,
themes, or utilities become necessary, put them in separate foundation packages
that component packages can depend on.

Each package owns its version; there is no lockstep version policy. The packages
are currently private workspace packages. Registry publishing and release
automation are not configured. Before publishing, remove `private`, configure
Rush publishing and change files, and verify that packed manifests replace
workspace ranges with release versions.

`sideEffects: false` allows bundlers to remove unused JavaScript exports. If a
component later imports CSS, list its CSS files in `sideEffects` so bundlers
retain those styles.
