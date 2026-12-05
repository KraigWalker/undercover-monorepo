# UnderCover Storybook

Storybook 11 is the documentation and workbench app for the UI packages. It uses
React with Vite, generated component docs, controls, actions, and the accessibility
addon. It is a private Rush project, `@undercover/storybook`.

## Local development

Use Node.js 24. From the repository root, install dependencies with
`node common/scripts/install-run-rush.js install`, then run `rushx dev` from
`apps/storybook`. Open <http://localhost:6006>. The devcontainer already forwards
this port.

Storybook resolves the UI package imports to their source through Vite aliases
and matching TypeScript paths. Component edits update the preview without a
separate library rebuild. Other apps continue to use the packages' built exports.

## Build

From the repository root:

```sh
node common/scripts/install-run-rush.js build --to @undercover/storybook
```

Rush builds the UI dependencies first, then typechecks the stories and builds
the static site into `apps/storybook/storybook-static`. The existing CI rebuild
includes this project. Hosting is not configured.

Run `rushx typecheck` from this directory for a standalone TypeScript check.

## Adding documentation

- Put component stories in `src/stories` and guides in `src/*.mdx`.
- Import individual components from `@undercover-ui/<component>`. Use
  `@undercover/ui` for composition examples, and declare all imports in this
  app's dependencies.
- Add each new package to the Vite aliases in `.storybook/main.ts` and the paths
  in `tsconfig.json` so source edits remain live.
- The preview enables autodocs. Define controls and describe important behavior
  in each story's metadata. Use `fn()` from `storybook/test` for event actions.
- Use the Accessibility panel alongside manual keyboard and screen reader checks.

Storybook's docgen server uses the `typescript-docgen` alias for TypeScript 6.
The rest of the repo and this app's typecheck use TypeScript 7.0, which does not
provide the API docgen needs. See [Storybook's TypeScript configuration](https://storybook.js.org/docs/api/main-config/main-config-typescript).
