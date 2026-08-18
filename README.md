# Minerva

Minerva is a substantial React research-operations workspace for turning evidence into accountable decisions. It models a realistic product portfolio: projects, source evidence, decision records, planning, risk, operational analytics, team capacity, notifications, preferences, and help content all share one typed domain model.

## Product areas

- Portfolio overview with project health, progress, and team activity
- Project explorer and project-specific evidence, task, decision, and risk context
- Searchable evidence library with method and strength filters
- Decision register with ownership, evidence coverage, and review dates
- Multi-column planning board with task priority and assignee context
- Research operations analytics and ranked portfolio risks
- Team workload, notification inbox, workspace settings, and keyboard help
- Accessible navigation, modal search, live regions, semantic status, focus styles, and reduced-motion support

## Runtime contract

- Node.js 20.19 or newer within the Node 20 release line
- npm with the committed `package-lock.json`
- React 19 and TypeScript
- Vitest and Testing Library for self-contained tests
- Vite 8 and React Router for the application build and client routing

Install dependencies from the frozen lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## Verification

All checks are local and require no credentials, private services, databases, or machine-specific files.

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

The test suite is intentionally layered:

- Core tests cover deterministic formatting, filtering, sorting, permissions, validation, dates, and exports.
- Selector tests cover cross-entity product behavior such as project scoping, evidence coverage, task workload, risk ranking, and dashboard summaries.
- Component tests cover labels, semantic state, keyboard-operable controls, progress announcements, and validation descriptions.
- Hook tests cover functional updates, cleanup-oriented state helpers, selection identity, pagination boundaries, and local preferences.

## Architecture

```text
app/                 Global design system
src/pages/           Route-level application screens
src/domain/          Typed product entities
src/data/            Deterministic, cross-linked development records
src/lib/             Framework-independent helpers
src/selectors/       Derived domain queries
src/hooks/           Reusable client behavior
src/components/      Accessible UI primitives and application shell
src/features/        Product-area compositions
tests/               Vitest, Testing Library, and rendered-output checks
index.html            Production application document
```

Domain data is deterministic so the repository can be installed and tested offline after npm dependencies are available. Client persistence is limited to device-local preferences; no secret or external service is required.

## Contribution discipline

Keep product changes focused. Run tests, lint, type checking, and the production build before proposing a patch. Do not commit secrets, generated output, dependency directories, or local environment files. Preserve semantic controls, visible labels, keyboard behavior, focus visibility, and non-color status cues when changing interactions.
