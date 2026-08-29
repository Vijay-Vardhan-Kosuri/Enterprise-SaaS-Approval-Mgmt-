# Enterprise Approval Console

A polished, dependency-free approval-management dashboard for enterprise SaaS teams. It supports queues, configurable policies, request detail workflows, audit records, search, filters, saved views, keyboard shortcuts, and realistic interactive data.

## Installation

Requires Node.js 20 or later. This project has no runtime dependencies, but install is included for standard Node.js workflows and lockfile verification.

```powershell
npm install
```

## Build

Build the production approval-domain modules and verify source quality:

```powershell
npm run generate
npm run check
npm test
```

## Run locally

```powershell
npm start
```

Open `http://localhost:4173`.

## Package

```powershell
npm run generate
npm run check
npm test
npm run package
```

The final archive is written to `dist/enterprise-approval-console.zip`.

## Architecture

- `index.html` — semantic app shell
- `src/styles.css` — responsive visual system
- `src/app.js` — state, rendering, interaction, and accessibility
- `src/approval-domain/` — production enterprise domain reference modules
- `scripts/` — deterministic generation, validation, local serving, and packaging

No third-party runtime dependencies are required.

## Usage

Open the approval queue, filter by status or request type, search for an approval, review its matched policy, and approve or reject pending requests. Use **New request** to submit a routed request into the queue.

## Dependencies

The application intentionally uses only browser platform APIs and the Node.js standard library. `package-lock.json` is included for reproducible installation metadata.
