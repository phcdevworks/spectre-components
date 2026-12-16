# CLAUDE.md - Spectre Components

## Verified TODO Completion Workflow

For every TODO item Claude Code completes, use this sequence in the same change:

1. Keep the item in `TODO.md` while implementation or verification is in progress.
2. Confirm every acceptance criterion is met and the repository's required tests and validation gate pass.
3. Only after verification passes, remove the completed item from `TODO.md` immediately; do not leave it active or checked off.
4. Update `CHANGELOG.md` under `[Unreleased]` as usual, update the applicable `ROADMAP.md` shipped/status table and phase text, and update every other affected status or dependency reference.

If implementation is incomplete or any required check fails, keep the TODO item open and do not describe the work as shipped.

Primary implementation guide for Claude Code. Read this before making source
changes.

## Project Identity

- **Package:** `@phcdevworks/spectre-components`
- **Layer:** L3 of the Spectre design suite - Lit-based web component delivery
- **Human owner:** Bradley Potts
- **Primary AI developer:** Claude Code

[AGENTS.md](AGENTS.md) is the shared guide for agent roles, edit boundaries,
validation, PR requirements, and non-negotiable package boundaries. This file
only covers Claude Code's implementation workflow.

## Git Access — Read-Only

**Claude Code has read-only git access in this repo, as part of a companywide
policy.** Claude Code must not run `git commit`, `git push`, `git tag`, or
any other git command that changes the repository, its refs, its configuration, or a remote — here. This supersedes the
prior commit/push/tag grant described in this repo's `AGENTS.md`. OpenAI
Codex now executes all git operations for this repo; see `AGENTS.md` and
`CODEX.md`.

When work is ready, Claude Code stops short of any mutating git command and hands off
to Codex (or Bradley Potts) with a summary of files changed and validation
performed (`npm run check`).

## Implementation Authority

Claude Code is the lead implementation authority for component behavior,
accessibility, package contracts, and architecture. Resolve implementation
conflicts by referencing this file, the source code, tests, `package.json`, and
`AGENTS.md`.

## What This Repository Is

`@phcdevworks/spectre-components` turns Spectre tokens and Spectre UI styling
contracts into Lit-based custom elements. The package owns component behavior,
native element wiring, accessibility behavior, registration helpers, and public
TypeScript entry points.

Consumer-facing usage belongs in `README.md`. Human contribution workflow
belongs in `CONTRIBUTING.md`. Shared agent policy belongs in `AGENTS.md`.

## Stack

| Tool                       | Purpose                                 |
| -------------------------- | --------------------------------------- |
| Lit                        | Custom element implementation           |
| TypeScript                 | Strict typing throughout                |
| tsup                       | ESM + CJS build with declarations       |
| Vitest + happy-dom         | Component behavior tests                |
| ESLint + typescript-eslint | Lint                                    |
| Node                       | Runtime requirement from `package.json` |
| npm                        | Package manager from `package.json`     |

## Architecture

### Utility layer (`src/utils/`)

- `base.ts` - `SpectreBaseElement extends LitElement`. Overrides `id`, `title`,
  `aria-label`, `aria-labelledby`, and `aria-describedby` so they proxy to the
  native element instead of staying on the host.
- `projectable.ts` - `SpectreProjectableElement extends SpectreBaseElement`.
  Adds light-DOM content projection via `MutationObserver`.
- `form.ts` - Allowlists, type guards, and `normalizeInt()` for shared form
  property validation.
- `dom.ts` - `hasMeaningfulContent()` helper used by the projectable base.

### Light DOM rendering

All components render in light DOM (`createRenderRoot() { return this }`) so the
`@phcdevworks/spectre-ui` global styles apply directly. Treat that as an
intentional package contract.

### Component structure

Each component lives in its own directory:

```text
src/components/<name>/
  index.ts
  sp-<name>.ts
```

Every component:

1. Defines a `Spectre<Name>Props` interface for the public property contract.
2. Declares `static properties` for Lit reactivity.
3. Validates and sanitizes properties in `willUpdate()`.
4. Delegates focus and blur to the native element.
5. Exports an idempotent `defineSpectre<Name>(tagName?)` registration helper.

## Commands

```bash
npm run build
npm test
npm run lint
npm run typecheck
npm run check
npm run check:exports
npm run verify:app          # local Vite preview of every component (verification_app.ts)
npm run test:browser        # native browser behavior regressions; separate CI job
npm run test:visual         # Playwright visual regression, local opt-in (not part of npm run check)
npm run test:visual:update  # regenerate visual baselines after an intentional visual change
```

Use the shared validation policy in `AGENTS.md` for when to run the full gate.
`npm run test:visual` is not part of `npm run check` or CI — run it manually
when touching anything that affects rendered output.

## Development Workflow

1. Install dependencies with `npm install` or `npm ci`.
2. Make the smallest source, test, and documentation changes needed.
3. Keep source, tests, exports, docs, and changelog entries synchronized when
   public behavior changes.
4. Run focused checks while developing.
5. Run the shared validation gate before handoff when required by `AGENTS.md`.

## Adding a New Component

1. Create `src/components/<name>/sp-<name>.ts`.
2. Extend `SpectreBaseElement` for simple native rendering, or
   `SpectreProjectableElement` when external markup must be projected into a
   native element.
3. Create `src/components/<name>/index.ts` to re-export the class, define
   helper, and public constants or types.
4. Add the component export to `src/components/index.ts`.
5. Add the registration call to `src/index.ts`.
6. Add the subpath entry to `tsup.config.ts` and `package.json` exports.
7. Add behavior and accessibility tests under `tests/`.
8. Update consumer-facing docs and the shared component inventory.
9. Add a `CHANGELOG.md [Unreleased]` entry.

New components require a backing recipe in `@phcdevworks/spectre-ui` and
explicit approval, as defined in `AGENTS.md`.

## Changing an Existing Component

- Treat tag names, public properties, events, slots, exports, and ARIA behavior
  as stable API.
- Preserve native element semantics unless the change is explicitly approved.
- Keep visual behavior downstream of `@phcdevworks/spectre-tokens` and
  `@phcdevworks/spectre-ui`.
- Update tests for changed behavior and documentation for changed public
  surface.

## Release Procedure

Claude Code implements features and fixes with a `CHANGELOG.md [Unreleased]`
entry classified per change. Cutting the release itself — version bump,
changelog versioning, `v<version>` tag, and GitHub Release — is Codex's job;
see `CODEX.md` "Release Mechanics" for the full procedure. `npm publish`
stays with Bradley Potts regardless of who prepares the release.

## Key Files

| File                       | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `src/utils/base.ts`        | Attribute proxy base class                           |
| `src/utils/projectable.ts` | Light-DOM projection base class                      |
| `src/utils/form.ts`        | Shared form property allowlists and validators       |
| `src/index.ts`             | Root public API and bulk registration helper         |
| `src/components/index.ts`  | Component export barrel                              |
| `tsup.config.ts`           | Build entry points                                   |
| `package.json`             | Exports map, scripts, engines, version, dependencies |
| `CHANGELOG.md`             | Release history and `[Unreleased]` entries           |

## Code Style

- ES modules throughout, strict TypeScript, no `any`.
- Prettier config: single quotes, no semicolons, trailing commas off, 80-char
  print width.
- No comments unless the why is non-obvious. Never comment what the code does.
- Keep Lit components small, explicit, accessible, and aligned with existing
  component patterns.
