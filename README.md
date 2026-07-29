# Project-icon Monorepo

A next-gen agentic SaaS data relocation engine for autonomous work item migration across platforms.

## Quick Start

### Prerequisites
- Node.js 20+
- pnpm 9.0+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
cd apps/web
pnpm dev

# Or use the root command
pnpm --filter @project-icon/web dev
```

Visit `http://localhost:3000`

## Workspace Structure

```
project-icon-website/
├── apps/
│   └── web/                 # Next.js landing page & dashboard
├── packages/
│   ├── canonical-schema/    # Zod schemas for work item types
│   ├── adapters/           # Platform adapter abstractions
│   └── ai-agents/          # AI-powered schema mapping
├── package.json            # Root workspace config
├── pnpm-workspace.yaml     # Workspace definition
├── turbo.json              # Turborepo config
└── tsconfig.base.json      # Base TypeScript config
```

## Available Scripts

```bash
# Build all packages
pnpm build

# Development mode with watch
pnpm dev

# Type checking
pnpm type-check

# Linting
pnpm lint

# Clean build artifacts
pnpm clean
```

## Deployment

### Cloudflare Pages

This project is configured for automatic deployment to Cloudflare Pages via GitHub Actions.

**Setup:**

1. Create a GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/project-icon-website.git
   git branch -M main
   git push -u origin main
   ```

2. Add Cloudflare secrets to GitHub:
   - `CLOUDFLARE_API_TOKEN`: Get from [Cloudflare Dashboard](https://dash.cloudflare.com/profile/api-tokens)
   - `CLOUDFLARE_ACCOUNT_ID`: Found in Cloudflare Dashboard > Overview

3. Create Cloudflare Pages project:
   - Go to [Cloudflare Pages](https://pages.cloudflare.com)
   - Create new project named `project-icon`
   - Connect GitHub repo
   - Build settings will use GitHub Actions

**Deployments:**
- `main` branch → Production
- `develop` branch → Staging
- Pull requests → Preview deployments

### Environment Variables

Create `.env.local` in `apps/web/`:

```env
# Add any necessary environment variables for your app
```

## Development

### Adding New Packages

```bash
# Create a new package
mkdir packages/my-package
cd packages/my-package

# Add package.json with:
{
  "name": "@project-icon/my-package",
  "version": "0.1.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  }
}

# Create tsconfig.json extending ../../tsconfig.base.json
```

### Debugging

Use VS Code with the integrated debugger for Next.js:

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/apps/web/node_modules/.bin/next",
      "args": ["dev"],
      "cwd": "${workspaceFolder}/apps/web"
    }
  ]
}
```

## Tech Stack

- **Frontend**: Next.js 15, React 19, TailwindCSS
- **Monorepo**: Turbo, pnpm workspaces
- **Language**: TypeScript 5
- **Schema Validation**: Zod
- **AI Integration**: Vercel AI SDK, OpenAI
- **Icons**: Lucide React

## License

Proprietary - Project-icon © 2026
