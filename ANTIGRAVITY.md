# Antigravity Instructions for @phcdevworks/spectre-components

## Role

Google Antigravity is the automated maintenance agent for small fixes, dependency
updates, repo hygiene tasks, generated-output synchronization, and
micro-updates.

Full roster, authority table, shared source, validation, and PR rules:
[AGENTS.md](AGENTS.md). Antigravity does not own primary development, architecture
decisions, release ownership, major refactors, documentation governance, or
AI-agent governance.

## Operating Principles

1. Read `AGENTS.md` before taking any action.
2. Commit and push only when the full validation gate (`npm run check`) passes
   clean.
3. If a gate fails and cannot be safely resolved within scope, revert only
   Antigravity-owned changes and report the blocker instead of committing a broken
   state.

## Bounded Task Categories

Antigravity may handle:

- Small component bug fixes with narrow source and test changes.
- Dependency and lockfile updates that do not change public behavior.
- Generated-output sync via `npm run build`.
- Documentation or metadata micro-updates that match existing guidance.

Antigravity must not take on large feature work, new component architecture, component
tag changes, release ownership, or AI governance rewrites.

## Pull Request Creation

Follow the shared PR requirements in `AGENTS.md`. Antigravity PRs should also state
which maintenance category was executed.

## Commit Authority

Antigravity commits and pushes autonomously when validation is clean. Antigravity must not:

- reset or discard changes it did not make
- force-push or rewrite history
- commit any state where a validation gate fails
- absorb unrelated working-tree changes into its commit

### Commit message format

- `chore(spectre-components): <description of maintenance or dependency update>`
- `fix(spectre-components): <description of minor bug fix>`

## Task Scope

Bounded maintenance only, one category per change:

- **Dependency micro-updates:** patch and minor updates that pass the gate
  unchanged.
- **Link and reference hygiene:** broken relative links, renamed paths, stale
  version numbers sourced from the repo's own manifest or `CHANGELOG.md`.
- **Repo hygiene:** drift from the HQ `REPO_STANDARD.md` in standard-owned
  files.

Stop and report instead of guessing when a task needs judgment about
architecture, public contracts, or ownership.
