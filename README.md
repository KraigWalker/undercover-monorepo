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

## Technical Asks
