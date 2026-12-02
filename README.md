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

Open the repository in the devcontainer. From an app directory, run `rushx dev` for HTTP. This works without certificate setup.

| App | Directory | HTTP port | HTTPS port |
| --- | --- | --- | --- |
| Website | `apps/website` | `3000` | `3443` |
| Onboarding | `apps/onboarding` | `3001` | `3444` |
| Dashboard | `apps/dashboard` | `3002` | `3445` |

### Optional local HTTPS

1. Install the [Rush Stack Debug Certificate Manager extension](https://marketplace.visualstudio.com/items?itemName=ms-RushStack.debug-certificate-manager) in desktop VS Code on the host.
2. With the devcontainer open, run **Debug Certificate Manager: Ensure and Sync TLS Certificates** from the Command Palette. Choose **Create and Trust** if prompted and approve the host trust prompt. The extension syncs the certificate and server key into the ignored `.certificates/` directory. All three apps use the same files. On a Linux host, follow the extension's instructions to trust the CA in your browser or system trust store.
3. Stop the app's HTTP server if it is running. From the same app directory, run `rushx dev:https`. Open the app from the VS Code **Ports** view using the row labelled **HTTPS**, or visit its HTTPS address directly. The website uses [https://localhost:3443](https://localhost:3443).

Run the sync command again if the files are missing or the certificate expires. To return to HTTP, stop the HTTPS server and run `rushx dev`.

## Technical Asks
