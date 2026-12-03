# UnderCover Monorepo

UnderCover is a ficticious insurance provider, specialising in Umbrellas.

UnderCover operate a public facing brochurware & sales site, an onboarding journey, and customer dashboard app.

In addition to this there is also an internal Storybook site for documentation.

## Repository Structure

```
undercover-monorepo/
├── .devcontainer/
│   ├── Dockerfile
│   └── devcontainer.json
├── apps/
│   ├── website/          # Public marketing and sales site
│   ├── onboarding/       # Quote and signup journey
│   ├── dashboard/        # Customer account portal
│   ├── studio/           # Sanity content editor
│   └── storybook/        # Component documentation
├── packages/
│   ├── ui/               # Shared React components
│   ├── content/          # Sanity client and queries
│   └── contracts/        # Shared API schemas and types
├── services/
│   └── api/              # Lambda handlers
├── infrastructure/       # AWS infrastructure definitions
├── common/               # Generated Rush configuration and scripts
├── rush.json
└── README.md
```

## Local development

Open the repository in the Node.js 24 devcontainer. From an app directory, run `rushx dev` for HTTP. This works without certificate setup.

| App        | Directory         | HTTP port | HTTPS port |
| ---------- | ----------------- | --------- | ---------- |
| Website    | `apps/website`    | `3000`    | `3443`     |
| Onboarding | `apps/onboarding` | `3001`    | `3444`     |
| Dashboard  | `apps/dashboard`  | `3002`    | `3445`     |

### Optional local HTTPS

1. Install the [Rush Stack Debug Certificate Manager extension](https://marketplace.visualstudio.com/items?itemName=ms-RushStack.debug-certificate-manager) in desktop VS Code on the host.
2. With the devcontainer open, run **Debug Certificate Manager: Ensure and Sync TLS Certificates** from the Command Palette. Choose **Create and Trust** if prompted and approve the host trust prompt. The extension syncs the certificate and server key into the ignored `.certificates/` directory. All three apps use the same files. On a Linux host, follow the extension's instructions to trust the CA in your browser or system trust store.
3. Stop the app's HTTP server if it is running. From the same app directory, run `rushx dev:https`. Open the app from the VS Code **Ports** view using the row labelled **HTTPS**, or visit its HTTPS address directly. The website uses [https://localhost:3443](https://localhost:3443).

Run the sync command again if the files are missing or the certificate expires. To return to HTTP, stop the HTTPS server and run `rushx dev`.

## AWS Amplify preview

Website, onboarding, and dashboard each have an `amplify.jsonc` for AWS Amplify Gen 3. Create a separate Amplify app for each site and set its root directory to `apps/website`, `apps/onboarding`, or `apps/dashboard`. Each config installs dependencies from the shared Rush lockfile, then runs the app's `build:amplify` script with the locked Next.js adapter. Amplify builds and runs server-side code on Node.js 24.

To build an Amplify bundle locally, run `rush install` at the repository root, then `rushx build:amplify` from the app directory in the devcontainer.

To configure a preview in AWS, follow the [Amplify Next.js guide](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-next.html). When creating an app from the repository root, pass its directory with `--filter`, for example `--filter apps/onboarding`. The [Amplify CLI reference](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/app/create.html) explains how the filter sets the build directory.

## Technical Asks
