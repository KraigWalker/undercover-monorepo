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
│   ├── ui/               # Umbrella package re-exporting UI components
│   ├── button/           # @undercover-ui/button component package
│   ├── text/             # @undercover-ui/text component package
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

The shared UI library uses separate Rush projects for each component and an
umbrella `@undercover/ui` package. See [UI package development](packages/ui/README.md)
for imports, builds, and adding components.

Open the repository in the Node.js 24 devcontainer. From an app directory, run `rushx dev` for HTTP. This works without certificate setup.

| App        | Directory         | Path         | HTTP port | HTTPS port |
| ---------- | ----------------- | ------------ | --------- | ---------- |
| Website    | `apps/website`    | `/`          | `3000`    | `3443`     |
| Onboarding | `apps/onboarding` | `/signup`    | `3001`    | `3444`     |
| Dashboard  | `apps/dashboard`  | `/dashboard` | `3002`    | `3445`     |

Storybook 11 is the UI documentation and workbench hub, with live component
previews, controls, and accessibility checks. Run `rushx dev` in `apps/storybook`
and open <http://localhost:6006>. See [Storybook development](apps/storybook/README.md)
for builds and adding stories.

### Optional local HTTPS

1. Install the [Rush Stack Debug Certificate Manager extension](https://marketplace.visualstudio.com/items?itemName=ms-RushStack.debug-certificate-manager) in desktop VS Code on the host.
2. With the devcontainer open, run **Debug Certificate Manager: Ensure and Sync TLS Certificates** from the Command Palette. Choose **Create and Trust** if prompted and approve the host trust prompt. The extension syncs the certificate and server key into the ignored `.certificates/` directory. All three apps use the same files. On a Linux host, follow the extension's instructions to trust the CA in your browser or system trust store.
3. Stop the app's HTTP server if it is running. From the same app directory, run `rushx dev:https`. Open the app from the VS Code **Ports** view using the row labelled **HTTPS**, or visit its HTTPS address directly. The website uses [https://localhost:3443](https://localhost:3443).

Run the sync command again if the files are missing or the certificate expires. To return to HTTP, stop the HTTPS server and run `rushx dev`.

## Dependency updates

Dependabot checks app dependencies, GitHub Actions, and devcontainer features weekly. It groups version updates for the same npm package across apps so you can review shared dependency changes together.

Rush owns the shared `common/config/rush/pnpm-lock.yaml`. If a Dependabot PR needs a lockfile refresh, CI runs `rush update` and builds the apps. The **Publish Rush lockfile** workflow then commits the verified files to that Dependabot branch and starts CI on the new commit. Human PRs still use `rush install` to check the committed lockfile. Run `rush update` locally for your own dependency changes.

Check that all affected app manifests use the same version before updating the lockfile. Review related packages together when they need compatible versions, such as `react` and `react-dom`.

## AWS Amplify deployment

Use three Amplify Gen 3 apps on **Basic**. Each uses the built-in `preview` environment to test releases and `production` for live traffic. These are the two environments included per app on Basic. [Amplify environments](https://docs.aws.amazon.com/amplify/latest/userguide/multi-environments.html)

| Amplify environment | Git branch | Public website hostname           |
| ------------------- | ---------- | --------------------------------- |
| `preview`           | `preview`  | `preview.undercover.kraig.social` |
| `production`        | `main`     | `undercover.kraig.social`         |

Both domains attach to the `website` app. Its Next.js rewrites forward `/signup` and `/dashboard`, including nested paths and assets, to the other apps. The browser keeps the website hostname.

1. Confirm you are on **Amplify Gen 3 → Basic** in the intended AWS account. Rebuild the devcontainer to install AWS CLI v2, then run `aws amplifygen3 help` inside it. Sign in to the intended account when you're ready to create the apps. [Amplify Next.js setup](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-next.html)
2. From the repository root, run the following to create each app with its own build directory. You may need to authorise the GitHub connection.

   ```bash
   for app in website onboarding dashboard; do
     aws amplifygen3 create --name "undercover-$app" --git . --filter "apps/$app" --git-branch main
   done
   ```

3. Publish a `preview` branch on GitHub. In each app's environment settings, set `preview` to track only that branch and `production` to track `main`. Keep pull request builds off to conserve the shared build allowance. Deploy onboarding and dashboard to both environments first. Check `/signup` and `/dashboard` on their direct Amplify URLs.
4. In the **website app's** environment variables, set `UNDERCOVER_ONBOARDING_ORIGIN` and `UNDERCOVER_DASHBOARD_ORIGIN` to the respective stable Amplify environment URLs. Include `https://` and omit the path. Use the preview origins for `preview` and the production origins for `production`. Deploy the website after setting them, because Next.js reads these values at build time. `aws amplifygen3 env get` shows the stable environment URL. [Amplify environment URLs](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-serving-traffic.html)
5. Add `preview.undercover.kraig.social` to the website's `preview` environment and `undercover.kraig.social` to its `production` environment. Choose **Manually managed** DNS. Add the validation and routing records that Amplify returns to the existing `kraig.social` zone in Cloudflare as **DNS only**. Amplify provisions the HTTPS certificates. Check all three paths on the preview domain before adding the production domain. [Amplify custom domains](https://docs.aws.amazon.com/amplify/latest/userguide/custom-domains.html)

Basic is $0 per month with no overage option. The build and compute allowances are shared across all three apps. Keep DNS in Cloudflare to avoid a new Route 53 hosted zone. CloudWatch runtime logs are billed separately above their free allowance. Keep optional access and firewall logging off if you don't need it, and check AWS billing as well as Amplify usage. [Amplify pricing and limits](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html)

To build an Amplify bundle locally, run `rush install` at the repository root, then `rushx build:amplify` from an app directory in the devcontainer. To exercise the website rewrites locally, start all three apps and set the website's origin variables to `http://localhost:3001` and `http://localhost:3002`.
