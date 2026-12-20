# Changelog

All notable changes to this project will be documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the versioning
reflects package releases published to npm.

## [Unreleased]

## [1.29.0] - 2026-12-21

**Release Title:** Brand and Wash Parity

Contract change type: additive

### Added

- Full `@phcdevworks/spectre-ui` 5.13.0 / `spectre-tokens` 4.20.0 parity:
  - `sp-button` `flat` drops the resting shadow of a `primary` or `cta` button
    and keeps its focus ring (`sp-btn--flat`). Requested by this package on
    2026-12-11.
  - `sp-icon-box` `variant="brand"`, the brand icon-box pair.
  - `sp-surface` `gradient="wash"`, the soft action-tinted glow, which carries
    the on-page text roles.
  - `sp-section` `background="plain" | "wash"`. Unknown values are dropped.
  - `spectreSectionBackgrounds` allowlist with `SpectreSectionBackground`;
    `spectreIconBoxVariants` gains `brand` and `spectreSurfaceGradients` gains
    `wash`.
  - `sp-icon` renders the new Lucide `EggCrack` and `Leather` icons through
    `spectre-ui/icons` with no change here.

### Changed

- Raised `@phcdevworks/spectre-tokens` to `^4.20.0` and
  `@phcdevworks/spectre-ui` to `^5.13.0`; dev tooling bumped (`@playwright/test`
  1.66.1, `@typescript/native` 7.1.2).

- Brought the repo to the companywide repo standard (`REPO_STANDARD.md` in both
  HQ roots, 2026-12-15): standard `.editorconfig`, `.gitattributes`, and
  `.claude/settings.json`, Dependabot config, and issue templates; every agent
  guide carries the required sections; guides name Claude Code without a model
  ID. Retired issue templates `docs_request.md`; their standard replacements
  cover them.
- Google Antigravity replaces Google Jules as the bounded automated-maintenance
  agent (Bradley Potts, 2026-12-15), with the same scope and commit authority:
  `JULES.md` is now `ANTIGRAVITY.md`, and every agent guide names Antigravity.
- The `Publish to npm` workflow now matches the companywide copy
  (`actions/checkout@v7`, a 15-minute timeout).
- CI uses `actions/checkout@v7`, matching the other npm packages.
- Claude Code now has read-only git access here, as companywide (Bradley Potts,
  2026-12-12): it may read status, diffs, and history, and every mutating git
  command stays denied in the agent guides and `.claude/settings.json`. Codex
  still executes all commits and pushes.

### Documentation

- README usage examples for `sp-dropdown`, `sp-modal`, `sp-toast`, `sp-tooltip`,
  and `sp-footer-chip`, which had none. The README's AI section no longer says
  Claude Code has commit authority.
- The local verification app (`npm run verify:app`) now covers every component:
  added `sp-dropdown`, `sp-tooltip`, `sp-modal`, `sp-toast`, `sp-footer-link`,
  `sp-footer-chip`, and `sp-sidebar-link` demos.

## [1.28.0] - 2026-12-11

**Release Title:** Layout and Surface Parity

Contract change type: additive

### Added

- Full `@phcdevworks/spectre-ui` 5.12.0 / `spectre-tokens` 4.19.0 parity:
  - `sp-stack` `gap="xxs"` and `gap="xs"`, on the 2px and 4px stack steps for a
    title and its subtitle. Requested by a downstream integration.
  - `sp-list-group` `inset="none"` drops the items' inline padding, so a list in
    a padded card lines up with the card's heading. It works with and without
    `flush`. Unknown values are dropped. Requested by a downstream integration.
  - `sp-container` `align="start"` keeps the max width but sits at the start
    edge. Not reflected to the host. Unknown values are dropped.
  - `sp-surface` `gradient="action"` paints the action surface gradient over the
    `surface` fallback, and `sp-text` accepts `variant="onGradientAction"` as
    its text pairing.
  - `getCodeTokenClasses` re-exported from the root with `CodeTokenRole` and
    `CodeTokenRecipeOptions`.
  - `spectreContainerAligns`, `spectreListGroupInsets`, and
    `spectreSurfaceGradients` allowlists with their types.

### Changed

- `sp-stack` logs a `console.warn` naming the value and the supported gaps when
  `gap` is set to an unsupported value. It still falls back to `md`. Before, the
  fallback was silent.
- Tests now fail if a host attribute that the `spectre-ui` 5.12.0 pre-upgrade
  layout rules read is renamed or stops reflecting: `sp-nav`, `sp-stack`,
  `sp-grid`, `sp-section`, `sp-container`, `sp-text`, `sp-button`,
  `sp-logo-cloud`, and the `sp-dropdown` trigger slot. Requested by
  `spectre-ui`.
- README notes that `inner-class="sp-shadow-none"` removes the focus ring of a
  `cta` button as well as its shadow, so it is not a working flat CTA. The flat
  CTA request is routed to `spectre-ui`.

## [1.27.0] - 2026-12-05

**Release Title:** Patterns and Theme Controls

Contract change type: additive

### Added

- Full `@phcdevworks/spectre-ui` 5.11.0 parity, matching `spectre-ui-astro`
  4.16.0:
  - `sp-pattern` renders the decorative pattern layer: an `aria-hidden` element
    on `getPatternClasses` (`pattern`, `density`, `weight`, `opacity`), with
    `fade` through `getFadeClasses`, `shimmer` through
    `getShimmerClasses({ target: 'pattern' })`, and colour through `variant` (a
    text role, such as `actionRail`) or `color` (a palette hue). Unknown
    patterns fall back to `dots`; other unknown values are dropped.
  - `sp-shimmer-text` is `sp-text` with the upstream text shimmer
    (`getShimmerClasses({ target: 'text' })`), defaulting to an inline `<span>`.
    It stops for reduced motion and shows plain text in forced-colors mode.
  - `sp-theme-switch`, an `sp-switch` that sets `data-spectre-theme` on
    `<html>`, saves the choice in `localStorage` (`storage-key`, default
    `spectre-theme`), and follows the OS theme until the visitor chooses.
    Switches on one page, and in other tabs, stay in step. It is labelled "Dark
    theme" when no label is given. `getSpectreThemeScript(storageKey?)` returns
    the matching inline `<head>` script body that applies a saved choice before
    first paint.
  - `sp-text` `pretty`, `break-anywhere`, and `gradient`; `family="heading"` and
    `family="body"`; and `variant="actionRail"`.
  - `sp-prose` `link-tone` (`default` | `action`) paints plain links in the
    theme action colour. Unknown values are dropped.
  - `getPatternClasses`, `getFadeClasses`, `getShimmerClasses`, and
    `getPrintClasses` re-exported from the root with their option and scale
    types (`PatternName`, `PatternDensity`, `PatternWeight`, `PatternOpacity`,
    `Fade`, `ShimmerTarget`, `ProseLinkTone`, and the `*RecipeOptions`
    interfaces).
- New exports: `spectrePatternNames`, `spectrePatternDensities`,
  `spectrePatternWeights`, `spectrePatternOpacities`, `spectreFades`, and
  `spectreProseLinkTones` with their matching types, and
  `spectreThemeStorageKey`. New `./pattern`, `./shimmer-text`, and
  `./theme-switch` subpath entry points.

### Changed

- `@phcdevworks/spectre-ui` is now `^5.11.0` and `@phcdevworks/spectre-tokens`
  `^4.17.0`, for the decorative pattern layer and the role font families.
  Consumers also pick up the upstream `[hidden]` rule, base `text-wrap: pretty`,
  and accordion panels that print open, with no component change.
- Development dependencies refreshed.

## [1.26.0] - 2026-12-02

**Release Title:** Action Theme Parity

Contract change type: additive

### Added

- `spectre-ui` 5.10.0 `action` colour options, so components that sit beside an
  action button follow the theme's `data-spectre-action` colour:
  - `sp-button` `variant="actionOutline"` and `variant="actionGhost"`.
  - `sp-card` and `sp-footer` `accent-color="action"` for the accent rail.
  - `sp-footer` and `sp-nav` `link-tone` (`default` | `action`): link (and
    footer chip) hovers and the active nav link in the action colour. Unknown
    values are dropped.
  - `sp-switch` `tone` (`default` | `action`) paints the checked track in the
    action colour. Unknown values fall back to `default`.
  - `sp-text` `variant="action"` and `sp-link` `tone="action"`.
- New exports: `spectreSwitchTones`/`SpectreSwitchTone`,
  `spectreNavLinkTones`/`SpectreNavLinkTone`,
  `spectreFooterLinkTones`/`SpectreFooterLinkTone`, and
  `spectreFooterAccentColors`/`SpectreFooterAccentColor`.
  `spectreCardAccentColors`, `spectreButtonVariants`, `spectreTextVariants`, and
  `spectreLinkTones` list the new values. `sp-nav` `accent-color` still rejects
  `action`, matching `getNavClasses`.

- A manual `Publish to npm` GitHub Actions workflow publishes a tagged release
  through npm Trusted Publishing (OIDC), so no npm token is stored. It refuses
  to publish a version without a `v<version>` tag or one already on npm.
- `npm publish` now runs the full `npm run check` gate first through a
  `prepublishOnly` script.

### Changed

- Dependencies move to `@phcdevworks/spectre-ui` `^5.10.0` and
  `@phcdevworks/spectre-tokens` `^4.16.0`. Consumers pick up the 5.10.0 dark
  mode fixes (ghost and link buttons, neutral icon box and card rail), rendered
  footer and nav accent rails, `appearance="system"` footers that follow the
  nearest `data-spectre-theme`, and outlined dark-mode secondary buttons from
  tokens 4.16.0 with no component change.

## [1.25.0] - 2026-10-23

**Release Title:** Icons and Action Parity

Contract change type: additive

### Added

- `sp-icon` renders a glyph by name from the icon sets `@phcdevworks/spectre-ui`
  5.8.0 ships at `@phcdevworks/spectre-ui/icons`. `registerIconSet()` registers
  a whole entry under its `iconSet.id` (`lucide`, `mdi`, `brands`, `fa-solid`,
  `fa-regular`, `fa-brands`), and `registerIcons(set, icons)` registers only the
  icons a page uses, so nothing ships by default. Lucide is the default outline
  set; `set="fa-solid"` covers filled icons. Attributes: `name`, `set`, `size`
  (`xs`–`3xl`, through `getIconSizeClasses`; omitted follows the font size), and
  `label` (omitted renders the icon decorative). The registry is shared across
  entry points. Own `./icon` entry point. Requested by a downstream integration.
- `spectre-ui` 5.8.0 `action` colour options, so a child theme recolours them
  with `data-spectre-action` on `<html>`: `sp-button` `variant="action"`,
  `sp-stat` `unit-tone` (`accent` | `action`), `sp-quote`
  `accent-color="action"`, and `sp-footer` `surface="action"`. New exports:
  `spectreStatUnitTones`, `SpectreStatUnitTone`; `spectreQuoteAccentColors` and
  `SpectreQuoteAccentColor` now list `action`.
- `sp-sidebar` groups use the 5.8.0 group recipes: each `<details slot="group">`
  summary gets a disclosure chevron (`getSidebarGroupIconClasses`) that turns
  when the group opens, and a child with `slot="content"` gets
  `getSidebarGroupContentClasses`.
- `sp-sidebar-toggle` `hovered` and `focused` force the hover and focus look
  through `getSidebarToggleClasses`.
- `sp-prose` `size` (`md` | `lg` | `xl`) sets the body text size through
  `getProseClasses({ size })`. New exports: `spectreProseSizes`,
  `SpectreProseSize`.
- `sp-icon-box` `icon-size` (`xs`–`3xl`) sizes the projected glyph through
  `getIconBoxClasses({ iconSize })` (`spectre-ui` 5.8.0). New exports:
  `spectreIconBoxIconSizes`, `SpectreIconBoxIconSize`.

### Fixed

- `sp-rating` stars rendered empty, so only the label showed. Each star now
  draws Lucide's star glyph, filled with `currentColor` at 1em of the rating
  size, so `.sp-rating-star` and `.sp-rating-star--filled` colour it from
  `--sp-component-rating-star-empty` and `-filled`. Requested by a downstream
  integration.

### Changed

- `@phcdevworks/spectre-tokens` range moves to `^4.15.0` and
  `@phcdevworks/spectre-ui` to `^5.8.0`.
- Through `spectre-ui` 5.8.0, component text no longer drops below the 16px
  minimum. Existing `sp-label`, `sp-fieldset` legends, helper and error text,
  tabs, table text, breadcrumb text, accordion panels, footer text, and prose
  captions that used 12px or 14px roles now render at 16px with the matching
  line height. Visual regression baselines reflect the larger form text.

## [1.24.0] - 2026-10-17

**Release Title:** Recipe and Utility Parity

Contract change type: additive

### Added

- `@phcdevworks/spectre-ui` 5.7.0 parity, matching `spectre-ui-astro` 4.13.0:
  - `sp-link` on `getLinkClasses`, with `tone` (`default` | `onInverse`),
    `decoration`, `underline-offset`, `current` (`aria-current="page"`), `href`,
    `target`, and `rel`. Own `./link` entry point.
  - `sp-divider` on `getDividerClasses`, rendering an `<hr>`, with
    `inner-class`. Own `./divider` entry point.
  - `sp-surface` on `getSurfaceClasses`, with every `--sp-surface-*` role, the
    `hover`, `selected`, and `active` states, `as` (`div` | `section` |
    `article` | `aside` | `header` | `footer` | `li`), and `inner-class`. With
    `as="li"` the host is `display: contents`. Own `./surface` entry point.
  - `sp-text` `font-size` (numeric `12`–`128` scale), `tracking`, `decoration`,
    `underline-offset`, `tabular-nums`, and `balance`, passed to
    `getTextClasses` like `weight` and `leading`. A `preset` ignores them.
    `size` takes `7xl`, `8xl`, and `9xl`.
  - `sp-grid` `columns` takes `auto` and per-breakpoint `{ base, md, lg }`
    values, as a property or a JSON attribute. Numeric attributes read as
    before.
  - Exported allowlists: `spectreLinkTones`, `spectreLinkDecorations`,
    `spectreLinkUnderlineOffsets`, `spectreSurfaces`, `spectreSurfaceTags`,
    `spectreTextFontSizes`, `spectreTextTrackings`, `spectreTextDecorations`,
    and `spectreTextUnderlineOffsets`, with their types, plus
    `SpectreGridColumnsOptions` and `SpectreGridResponsiveColumns`.
- The root entry re-exports the `spectre-ui` 5.7.0 utility recipes unchanged,
  with their option and scale types, as `spectre-ui-astro` does:
  `getSpacingClasses`, `getLayoutClasses`, `getColorClasses`,
  `getPaletteClasses`, `getBorderClasses`, `getShadowClasses`,
  `getOpacityClasses`, `getZIndexClasses`, `getIconSizeClasses`,
  `getAspectRatioClasses`, `getElevationClasses`, `getMotionClasses`, and
  `getChartColorClasses`. They have no element; pass their output to
  `inner-class`. `spectreThemeModes` and `spectreDensityModes` are re-exported
  too.

### Changed

- Dependency ranges raised to `@phcdevworks/spectre-ui@^5.7.0` and
  `@phcdevworks/spectre-tokens@^4.14.0`. Through `spectre-ui` 5.6.0, the
  `sp-text` `lg`–`6xl` sizes follow the Tailwind-aligned font scale, so each
  renders one step smaller than before (`lg` is 18px instead of 20px). Use the
  next size up to keep a previous size. Components that used those steps
  internally render unchanged.

## [1.23.0] - 2026-10-11

**Release Title:** Child-Theme Components and Recipe Parity

Contract change type: additive

### Added

- `@phcdevworks/spectre-ui` 5.5.0 parity, requested by a downstream integration
  (2026-10-11) so a child theme no longer restyles component internals:
  - `sp-text` `leading` (`none` | `tight` | `snug` | `normal` | `relaxed` |
    `loose`), passed through to `getTextClasses({ leading })`, and the `accent`,
    `onSurfaceAccent`, `onInverseBrand`, and `onInverseAccent` variants. Like
    `weight`, `leading` applies to the text recipe only; a `preset` keeps its
    own line height.
  - `sp-button` `variant="accentOutline"`.
  - `sp-stepper` `tone` (`brand` | `accent`) on the active and done steps.
    Without `tone` the step classes are unchanged.
  - `accent-color="accent"` on every component with an accent rail.
  - `sp-quote` on `getQuoteClasses` and its text and attribution recipes, with
    `size` (`sm` to an `xl` statement), `surface` (`plain` | `subtle` |
    `inverse`), `accent` (`edge` | `mark` | `none`), `accent-color`, `align`,
    and `cite`. Unslotted content is the quote; the `avatar`, `name`, `role`,
    and `organization` slots build the `<figcaption>`. It is a new component
    rather than an `sp-testimonial` option because the recipe is a separate
    family. It has its own `./quote` subpath entry point.
  - `sp-stat` on `getStatClasses` and its figure, unit, and label recipes, with
    `size`, `align`, and `surface` (`page` | `surface` | `inverse`). The `unit`
    slot takes the surface's accent colour. Own `./stat` entry point.
  - `sp-section-head` on `getSectionHeadClasses`, with `layout` (`stacked` |
    `split`) and `align`. The `eyebrow` and `title` slots fill the title part;
    the lead and the `actions` slot fill the lead part. Own `./section-head`
    entry point. Every `spectre-ui` 5.5.0 recipe now has a component consumer.
  - Exported allowlists: `spectreTextLeadings`, `spectreStepperTones`,
    `spectreQuoteSizes`, `spectreQuoteSurfaces`, `spectreQuoteAccents`,
    `spectreQuoteAccentColors`, `spectreQuoteAligns`, `spectreStatSizes`,
    `spectreStatAligns`, `spectreStatSurfaces`, `spectreSectionHeadLayouts`, and
    `spectreSectionHeadAligns`, with their types.
- Phase 17 element roles (`spectre-tokens` 4.13.0, styled by `spectre-ui`
  5.5.0): `sp-prose` `accent-markers` colours list markers with the accent role.
  `sp-table` captions and footer rows, `sp-select` option states, link
  underlines, bold weights, `<meter>`, and code syntax colours need no component
  change, because the recipe CSS styles the native elements these components
  already render. Tests cover the `sp-table` caption and footer. No component
  was added for `<meter>` or code blocks, because `spectre-ui` has no recipe for
  either.

- `sp-grid` `explicit-template` accepts the `fluid-fixed` template with its
  `count` (1–4 fixed tracks, default 2), and per-breakpoint `{ base, md, lg }`
  values for `template`, `weight`, and `count`, matching `getGridClasses`. A
  responsive `weight` or `count` applies only where `template` is also set.
  Exports `spectreGridTemplates` and the `SpectreGridTemplate`,
  `SpectreGridTemplateOptions`, `SpectreGridFixedTrackCountOptions`, and
  `SpectreGridExplicitTemplateOptions` types.

### Fixed

- `npm run build` and `npm run dev` no longer run out of memory
  (`ERR_WORKER_OUT_OF_MEMORY`). The `rollup-plugin-dts` copy bundled in tsup
  only puts entries into one TypeScript program when they share a directory, so
  declaration builds created a full program for each component entry (about 65
  MB each) and passed the 4 GB heap limit at 61 entries. The new
  `scripts/build.ts` builds declarations from one-line re-export stubs in one
  temporary directory. Peak memory drops from 5.2 GB to 1.3 GB and stays flat as
  components are added. The published declarations are unchanged except that
  root re-exports are now listed alphabetically. `tsup.config.ts` remains the
  source of entry points. `npm run dev` runs the same script with `--watch`,
  which keeps the stubs until the watcher exits.

## [1.22.0] - 2026-10-04

**Release Title:** Child Themes and Layout Parity

Contract change type: additive

### Added

- `@phcdevworks/spectre-ui` 5.4.0 parity, requested by a downstream integration
  (2026-09-24 to 2026-10-01):
  - `sp-footer` `appearance` (`dark` | `light` | `system`, default `dark`) and
    `surface` (`page` | `card` | `subtle` | `inverse` | `hero`), passed through
    to `getFooterClasses`. A site can switch the footer palette or put it on a
    published surface role without selecting `.sp-footer` or
    `[data-sp-footer-native]`.
  - `sp-section` `hero` (`sm` | `md` | `lg`) for asymmetric hero padding, and a
    boolean `attached` that drops the top padding of a band belonging to the
    section above. Both pass through to `getSectionClasses`. The hero size is an
    attribute on `sp-section` rather than a separate `sp-hero`, and it uses the
    recipe's own option name.
  - `xl`, `2xl`, `3xl`, and `4xl` steps on `sp-section` `spacing`/`gap`,
    `sp-stack` `gap`, `sp-grid` `gap`/`row-gap`/`column-gap`, and `sp-container`
    `padding`. The README documents the 8px layout grid rule.
  - `sp-text` `weight` (`400`–`900`), passed through to
    `getTextClasses({ weight })`.
  - `sp-logo-cloud` on `getLogoCloudClasses`/`getLogoCloudItemClasses`, with
    `size`, `fill`, and `muted`. Each direct child becomes a tile. It has its
    own `./logo-cloud` subpath entry point.
  - `sp-skeleton` on `getSkeletonClasses`, with `shape` (`text` | `rect` |
    `circle`) and `animated`. The placeholder is `aria-hidden`, a `rect` fills
    the box its host is given, and the shimmer stops under reduced motion. It
    has its own `./skeleton` subpath entry point. Every `spectre-ui` 5.4.0
    recipe now has a component consumer.
  - Exported allowlists: `spectreFooterAppearances`, `spectreFooterSurfaces`,
    `spectreSectionHeroSizes`, `spectreTextWeights`, `spectreLogoCloudSizes`,
    `spectreLogoCloudFills`, and `spectreSkeletonShapes`, with their types.
- Browser regression coverage (`browser-tests/layout-fixes.spec.ts`) for stack
  text alignment, nested grid placement, inline text line boxes, and logo cloud
  tiles, plus `browser-tests/skeleton.spec.ts` for skeleton shapes and reduced
  motion.

### Changed

- Regenerated the Playwright visual baselines for `spectre-ui` 5.4.0's
  documented visual changes: control heights and padding, badge and tag padding
  on the 8px grid, and the 16px `md` stack and grid gap.

### Fixed

- `sp-stack` no longer centers its text by default. `align` is no longer
  reflected, so the default stops writing an `align="center"` host attribute,
  which browsers treat as the legacy `text-align: center` hint. `sp-grid` and
  `sp-nav` stop reflecting `align` for the same reason. An authored `align`
  attribute is still read.
- `span`, `offset`, `col-start`, `row-span`, `row-offset`, and `order` now take
  effect on a nested `sp-grid`. When the host is a child of a grid, those
  placement classes go on the host instead of the inner `<div>`. Classes
  authored on the host are left alone.
- An `sp-text` with `level="span"` renders its host as `display: contents`, so
  its line box comes from its own size recipe instead of the inherited body
  line-height. An inline `display` set on the host still wins.

## [1.21.0] - 2026-09-26

**Release Title:** Expanded Components and Recipe Parity

Contract change type: additive

### Added

- Broad component inventory (TODO.md "Requested by Downstream", approved by
  Bradley Potts on 2026-09-24), backed by the matching `@phcdevworks/spectre-ui`
  5.3.0 recipes. Each implements the established behavior contract, not another
  system's visuals, and has its own subpath entry point:
  - `sp-tabs` / `sp-tab-panel` — WAI-ARIA tabs with automatic activation, roving
    `tabindex`, arrow/`Home`/`End` keys (vertical-aware), disabled-tab skipping,
    `line`/`pill` variants, `vertical`, `full-width`, and a `selected-index`
    property with an `sp-change` event.
  - `sp-accordion` / `sp-accordion-item` — button/region disclosure items with
    `open`, `disabled`, a `slot="header"` override, `sp-open`/`sp-close` events,
    single-open behavior unless `multiple`, and `flush`.
  - `sp-breadcrumb` — `<nav>`/`<ol>` trail from projected children, with
    `aria-current="page"` on the last item and an optional decorative
    `separator`.
  - `sp-list-group` / `sp-list-group-item` — static `<li>`, link, or button rows
    with `active`, `selected`, and `disabled` states, `flush`, `horizontal`,
    `accent`/`accent-color`, and an `sp-select` event.
  - `sp-offcanvas` — slide-in dialog with `start`/`end`/`top`/`bottom`
    placement, a header title and close button, header/footer slots, focus trap,
    `Esc`/backdrop dismissal, focus restoration, and `sp-close`.
  - `sp-carousel` — WAI-ARIA carousel over the native scroll-snap viewport
    (swipe stays in sync), with previous/next controls, indicators, arrow keys,
    `loop`, `fade`, and `sp-change`. No autoplay.
  - `sp-table` — styles an authored `<table>` (`size`, `striped`, `hoverable`,
    `bordered`) inside the scroll wrapper, which becomes a focusable region when
    labelled.
  - `sp-pagination` — page range with ellipses (`page`, `total`, `siblings`),
    `sm`/`md`/`lg` sizes, button or `href-template` link modes, and `sp-change`.
  - `sp-stepper` — `<ol>` of steps from projected children with
    done/active/pending states derived from `current`, and `horizontal`/
    `vertical` orientation.
- `sp-alert` gains the `brand` variant, a `dismissible` close button
  (`dismiss-label`, `sp-dismiss` event), and a `slot="icon"` leading icon slot,
  backed by `getAlertIconClasses`/`getAlertDismissClasses`.
- Browser regression coverage (`npm run test:browser`) for the new components'
  structural recipe styles (item dividers, step connectors, breadcrumb
  separators), carousel scrolling, and offcanvas focus.
- Full `@phcdevworks/spectre-ui` 5.3.0 recipe parity. Every published recipe
  helper now has a component consumer:
  - New components: `sp-switch`, `sp-range`, `sp-file-input`, `sp-input-group`,
    `sp-choice-card`, `sp-progress`, `sp-popover`, `sp-datepicker` (inline
    calendar with WAI-ARIA date-grid keyboard support and a hidden form input),
    `sp-external-auth-button`, `sp-card-bleed`, and `sp-prose`, each with its
    own subpath entry point.
  - New values: `sp-button` `warning`/`link`/`light`/`dark`, `sp-badge` `brand`,
    `sp-spinner` `inverse`, `sp-toast` `neutral`, `sp-text` `onSurface*`
    variants, `sp-container` `max-width="none|wide"`, and `sp-stack`
    `basis="none"`.
  - New options: `sp-badge` `dot`/`interactive`; `sp-rating`
    `interactive`/`pill`/`full-width`; `sp-alert` `interactive`; `sp-container`
    `padding`; `sp-section` `spacing`/`gap`; `sp-grid` `col-start`;
    `sp-nav-item` `active` (with `aria-current="page"`) and `disabled`, plus its
    dropdown's `viewport`, `full-width`, and `accent`/`accent-color`.
  - `sp-text` typography presets: `preset="heading|display|lead"` with
    `heading-level` and `display-level`.
  - Forced `hovered`/`focused`/`active` interaction states on every component
    whose recipe supports them (`hovered`/`focused` only where the recipe has no
    pressed state, and `focused` alone on `sp-select`/`sp-textarea`).
  - Sub-part slots matching `spectre-ui-astro`: `sp-pricing-card`
    `badge`/`price`/`description`/`header`/`footer`, `sp-testimonial`
    `quote`/`author-image`/`author-name`/`author-title`, and `sp-input`
    `label`/`helper-text`/`error-message`. The field wrapper renders only when
    one of these is set, and an error message sets the error state and
    `aria-invalid`.
  - Opt-in `slot` part markers that apply class-only recipe parts in place:
    `sp-footer` (`heading`, `text`, `muted`, `links`, `divider`), `sp-nav`
    (`links`), `sp-sidebar` (`header`, `group` on a `<details>`), dropdown and
    nav-item menus (`item`, `header`, `divider`), `sp-list-group-item`
    (`heading`, `text`), and `sp-carousel` captions. `sp-table` rows opt in to
    contextual colors with `data-variant`.
- Browser regression coverage for input-group seams, the calendar grid, range
  fill, progress width, popover visibility, and datepicker keyboard focus.

### Changed

- `sp-pricing-card` and `sp-testimonial` render slotted sub-parts; unslotted
  content renders exactly as before.

- Dependencies are now `@phcdevworks/spectre-tokens` `^4.11.0` and
  `@phcdevworks/spectre-ui` `^5.3.0`. Checked `sp-checkbox` and `sp-radio`
  controls now draw the upstream checkmark and dot; their visual baselines were
  regenerated.
- `sp-modal` uses the shared focus-trap helpers that `sp-offcanvas` also uses;
  behavior is unchanged.

## [1.20.0] - 2026-09-20

**Release Title:** Accent Rails and Viewport Menus

Contract change type: additive

### Added

- `sp-badge` gains an `innerClass`/`inner-class` public property, matching the
  existing sanitized utility-hook pattern on `sp-card` and other projectable
  components. Only accepted `sp-*` utility classes reach the native badge
  element; the host class is untouched.
- `sp-card` gains `accent`/`accentColor` (`accent-color` attribute) public
  properties for an optional decorative edge-rail, backed by `getCardClasses`'s
  `accent`/`accentColor` options (`@phcdevworks/spectre-ui` 5.1.0). Omitting
  `accent` renders no rail and leaves existing card output unchanged; an invalid
  `accent` or `accentColor` value falls back to no rail / the `brand` default
  rather than throwing.
- Accent-rail parity sweep: `sp-nav`, `sp-footer`, `sp-modal`, `sp-toast`,
  `sp-tooltip`, `sp-dropdown` (applied to the menu), `sp-testimonial`, and
  `sp-pricing-card` all gain the same `accent`/`accentColor` (`accent-color`
  attribute) properties as `sp-card`, backed by each component's matching
  `spectre-ui` 5.2.0 recipe option. `sp-badge` gains the equivalent
  `accentRail`/`accentRailColor` (`accent-rail`/`accent-rail-color` attributes)
  properties instead — named distinctly because `variant: 'accent'` already
  names badge's unrelated single-tone brand-accent fill. All nine follow the
  same top/right/bottom/left edge and
  neutral/brand/info/success/warning/danger/cta color contract; omission renders
  no rail and an invalid value falls back rather than throwing.
- `sp-dropdown` gains a `viewport` boolean property, backed by
  `getDropdownClasses`/`getDropdownMenuClasses`'s `viewport` option
  (`@phcdevworks/spectre-ui` 5.2.0): a third menu-width tier alongside the
  default (trigger width) and `mega` (nearest positioned ancestor width) that
  breaks the menu out to the full browser viewport width, fixing a wide `mega`
  menu overflowing past the edge of a width-constrained nav. Takes precedence
  over `mega` if both are set.

### Changed

- Standardized the package summary against the approved PHCDevworks product
  description.

## [1.19.0] - 2026-09-05

**Release Title:** Content Lifecycle and Form Reliability

Contract change type: behavioral change

### Fixed

- `sp-dropdown` no longer reprojects its own wrapper when content is appended
  after rendering. Existing trigger and menu nodes survive appends and
  reconnection.
- `sp-tooltip` preserves its trigger and tooltip nodes when content is appended
  or the element reconnects and updates.
- `sp-radio` synchronizes checked state only among same-named radios with the
  same native form owner, including explicit `form` associations and changes.
- Contract validation totals now count each reported check once.

### Added

- Regression coverage for dropdown and tooltip content lifecycle and radio form
  ownership, including a native browser test in a separate CI job.
- Packed-package validation of all 36 entry points through ESM and CommonJS
  resolution, including declared runtime exports and declaration targets.
- Regression coverage confirming that `sp-grid` preserves consumer-authored
  `role="row"`, `role="columnheader"`, and `role="cell"` on projected children.
  The existing plain-HTML pattern requires no additional component API.

### Changed

- Update Spectre dependencies to `spectre-tokens@^4.8.0` and
  `spectre-ui@^5.0.1`, and refresh development dependencies, including Vitest 5.
- Override the build dependency `esbuild` to `0.28.2` to address the affected
  Windows development-server versions. Package and browser validation pass with
  the patched build dependency.
- Refresh the textarea screenshot baseline for the upgraded browser’s native
  resize handles; the remaining visual baselines are unchanged.
- Separate optional screenshot tests from browser behavior tests and document
  the updated contributor validation workflow.

## [1.18.0] - 2026-08-31

**Release Title:** Card, Grid, and Inverse Surface Variants

Contract change type: additive

### Added

- `sp-button` and `sp-badge` — `variant` now also accepts `'inverse'`, surfacing
  `getButtonClasses()`'s `.sp-btn--inverse` and `getBadgeClasses()`'s
  `.sp-badge--inverse`, published in `spectre-ui@5.0.0`.
- `sp-text` — `variant` now also accepts `'onInverse'`/`'onInverseMuted'`,
  surfacing `getTextClasses()`'s `.sp-text--on-inverse`/`-muted`, published in
  `spectre-ui@5.0.0`.

  All three close a runtime-allowlist gap reported by a downstream integration:
  the generated CSS and upstream recipe types already supported these
  inverse/on-dark values, but this package's `src/utils/form.ts` allowlists
  rejected them at runtime. `.sp-link--on-inverse` and `.sp-surface--inverse`
  remain bare utility classes with no dedicated component — consistent with
  `.sp-prose`, they're applied via the existing `inner-class` prop rather than
  needing their own wrapper.

- `sp-card` — `padded` now also accepts `'sm'`/`'md'`/`'lg'` (in addition to
  `boolean`), surfacing the `component.card.padding` size-scale token and the
  `getCardClasses()` change published in `spectre-ui@5.0.0`. `true`/`'md'`
  render the existing `.sp-card--padded` class (no visual change); `'sm'`/
  `'lg'` render new `.sp-card--padded-sm`/`-lg` classes. Requested by a
  downstream integration.
- `sp-grid` — new `role` attribute/property, reflected directly onto the native
  `<div>` container. Unblocks a table-shaped grid (e.g. a comparison matrix)
  using `role="table"`; row/cell roles on projected children remain the
  consumer's responsibility since `sp-grid` renders all light-DOM children into
  a single native container. Requested by a downstream integration.

### Changed

- Refreshed the TypeScript ESLint development tooling and lockfile entries.
- Bumped `@phcdevworks/spectre-tokens` to `^4.7.0` and `@phcdevworks/spectre-ui`
  to `^5.0.0`. `spectre-ui@5.0.0` shipped two breaking recipe changes —
  `getCardClasses()`/`getSpinnerClasses()` now add their `padded`/`loading`
  modifier class only when the option is explicitly passed instead of defaulting
  it, and `getTestimonialClasses()` now defaults `variant` to `'elevated'` (was
  `'outline'`) — neither requires a source change here: `sp-card`, `sp-spinner`,
  and `sp-testimonial` already resolve their own property defaults and pass
  explicit values into every recipe call, per this repo's existing
  component-owns-defaults contract. Verified with the full `npm run check` gate.

## [1.17.0] - 2026-08-20

**Release Title:** Layout and Utility Contract Parity

Contract change type: additive

### Added

- Bumped `@phcdevworks/spectre-tokens` to `^4.5.0` and `@phcdevworks/spectre-ui`
  to `^4.3.0`, and caught up to the new recipe surface those releases shipped:
  - `sp-grid` — new `align` property (`start`/`center`/`end`/`baseline`/
    `stretch`), surfacing `getGridClasses`' `align` option added in `spectre-ui`
    4.2.0. Requested by `spectre-ui`.
  - `sp-button` and `sp-card` — new `inner-class` property, matching the
    existing `sp-grid`/`sp-stack`/`sp-section`/`sp-container`/`sp-nav`/
    `sp-footer` coverage. Requested by a downstream integration.
  - `sp-stack` — new `gap` property (`sm`/`md`/`lg`, default `md`), surfacing
    `getStackClasses`' `gap` option added in `spectre-ui` 4.3.0. Filed by this
    repo against `spectre-ui`.
- `spectreGridAligns`/`SpectreGridAlign` are now re-exported from `./grid` and
  the package root (previously defined in `src/utils/form.ts` and used
  internally by `sp-grid`, but never re-exported alongside the other grid
  constants/types — a gap from the `align` prop's original landing).
- `inner-class`'s sanitizer now accepts one `__element` and one `--modifier` BEM
  segment after the base utility token (e.g. `sp-dropdown__menu--mega`,
  `sp-btn--primary`), previously silently dropped. Requested by a downstream
  integration.

### Fixed

- `sp-card`'s `padded` property now uses a custom attribute converter instead of
  the stock boolean converter, so `<sp-card padded="false">` is honored from
  markup. Previously any present `padded` attribute — including the literal
  string `"false"` — coerced to `true`, the standard HTML boolean-attribute
  behavior but not what the attribute's own documented default implied. Property
  usage (`element.padded = false`) already worked and is unchanged. Requested by
  a downstream integration.

## [1.16.0] - 2026-08-19

**Release Title:** Expanded Layout and Semantic Links

Contract change type: additive

### Added

- Bumped `@phcdevworks/spectre-tokens` to `^4.4.0` and `@phcdevworks/spectre-ui`
  to `^4.1.1`, and caught `sp-grid`, `sp-nav`, and `sp-button` up to the fuller
  recipe surface those releases shipped:
  - `sp-grid` — new `column-gap`, `row-gap`, `offset`, `row-span`, `row-offset`,
    `order`, `leading-tracks`, `fixed-tracks`, and `explicit-template`
    properties, covering the rest of `getGridClasses`' option surface
    (asymmetric/fixed/leading column templates, per-axis gap, and item
    reordering) that `columns`/`gap`/`span` alone didn't reach.
  - `sp-nav` — new `align` property (`start`/`center`/`end`), surfacing
    `getNavClasses`' `align` option added in `spectre-ui` 4.1.0.
  - `sp-button` — new `compact` property, surfacing `getButtonClasses`'
    `compact` option.
- `sp-footer-link` and `sp-footer-chip` — new components wrapping
  `getFooterLinkClasses`/`getFooterChipClasses` (added to `spectre-ui` in
  4.0.0's Footer Semantic Alignment work), which previously had no component
  surfacing them. `sp-footer-link` renders an `<a>` with `active`/`disabled`
  state (and drops `href`/sets `tabindex="-1"` when disabled); `sp-footer-chip`
  renders a `<span>` with `disabled` state.
- `sp-sidebar-link` — new component wrapping `getSidebarLinkClasses`, with
  `active`/`disabled`/`level` (`parent`/`child`) properties, following the same
  link pattern as `sp-footer-link`.

## [1.15.0] - 2026-08-09

**Release Title:** Layout and Navigation Contracts

Contract change type: behavioral change

### Added

- `sp-dropdown` and `sp-nav-item` — new `mega` boolean property, surfacing the
  `mega` flag added to `getDropdownClasses`/`getDropdownMenuClasses` in
  `@phcdevworks/spectre-ui` 4.0.0. Anchors the menu to the nearest positioned
  ancestor (typically `sp-nav`) instead of the trigger wrapper, spanning that
  ancestor's full width, for mega-menu content combined with a projected
  `sp-grid` panel. Simple dropdown/nav-item behavior is unchanged when `mega` is
  unset. Closes Phase 12 (Mega-Menu Delivery Contract) in `TODO.md`.
- `sp-container`, `sp-grid`, `sp-section`, `sp-stack`, `sp-footer`, and `sp-nav`
  — new `inner-class` attribute (`innerClass` JS property) that applies
  consumer-supplied Spectre utility classes (`sp-*` tokens only, anything else
  is silently dropped) to the native inner element the component's recipe
  classes render on, without touching the host's own `class` attribute. Closes
  the Phase 11 (Inner Layout Utility Forwarding) gap in `TODO.md` where
  consumers had to target generated inner elements (`> .sp-stack`, `> .sp-grid`,
  and similar selectors) directly.
- `sp-sidebar-toggle` — new component, backed by `getSidebarToggleClasses` in
  `@phcdevworks/spectre-ui`. A standalone trigger button that opens/closes a
  remote `sp-sidebar` via a `for` id reference, staying in sync (via
  `sp-open`/`sp-close`) with the target's own built-in toggle, backdrop, `Esc`,
  or a second `sp-sidebar-toggle` targeting the same sidebar. Closes the last
  gap in a downstream component-parity plan.
- `sp-sidebar` — new `hide-toggle` boolean property to suppress the built-in
  toggle button, for use alongside a standalone `sp-sidebar-toggle` placed
  elsewhere on the page.

### Changed

- Aligned the component layer with `@phcdevworks/spectre-tokens` 4.3 and
  `@phcdevworks/spectre-ui` 4.0, and refreshed compatible development tooling
  and lockfile entries.
- `sp-container`, `sp-grid`, `sp-section`, `sp-stack`, `sp-footer`, and `sp-nav`
  now default their host element to `display: block` (set via inline style in
  `connectedCallback`, so a consumer's own inline `display` always wins) instead
  of the browser's default inline custom-element box. Inline primitives
  (`sp-badge`, `sp-tag`, `sp-tooltip`, etc.) are unaffected.

## [1.14.0] - 2026-08-06

**Release Title:** Recipe Surface Alignment

Contract change type: additive

### Added

- `sp-text` — new `transform` property
  (`none | uppercase | lowercase | capitalize`), surfacing the `transform`
  option added to `getTextClasses` in `@phcdevworks/spectre-ui` 3.2.0.
- `sp-grid` — new `span` property (`1`-`12` or `'full'`, or a per-breakpoint
  `{ base?, md?, lg? }` object; JS property only, not attribute-reflected),
  surfacing the `span` option added to `getGridClasses` in
  `@phcdevworks/spectre-ui` 3.2.0.

### Changed

- Bumped `@phcdevworks/spectre-tokens` to `^4.1.0` and `@phcdevworks/spectre-ui`
  to `^3.2.0`.

## [1.13.0] - 2026-08-04

**Release Title:** Button Link Semantics

Contract change type: additive

### Added

- `sp-button` — new `href`, `target`, and `rel` properties. When `href` is set
  (and the button is not disabled/loading), `sp-button` renders a native `<a>`
  styled with the same `getButtonClasses` recipe instead of a `<button>`,
  matching the polymorphic `as="a"` behavior already available in
  `SpButton.astro`. Disabled or loading still renders a native
  `<button disabled>` even if `href` is set, since a disabled anchor has no
  reliable native semantics.

## [1.12.0] - 2026-07-30

**Release Title:** Navigation Composition

Contract change type: additive

### Added

- `sp-nav-item` — dropdown-capable nav link for use inside `sp-nav`. Renders a
  plain `<a>` by default, or a dropdown trigger + menu (backed by the existing
  `getDropdownClasses`/`getDropdownMenuClasses` recipes) when `dropdown` is set.
  The menu accepts arbitrary projected content, including `sp-grid`, so a single
  nav link can open either a simple link list or a full mega-menu grid.

## [1.11.0] - 2026-07-29

**Release Title:** Text Primitive

Contract change type: additive

### Added

- `sp-text` — new text primitive backed by `getTextClasses` in
  `@phcdevworks/spectre-ui`. Renders `h1`–`h6`, `p`, or `span` via the `level`
  property (defaults to `p`) with `size`, `variant`, and `family` properties
  mapped to the recipe's options. Requested by a downstream integration while
  converting PHP templates off hand-rolled CSS onto `sp-*` components.

## [1.10.0] - 2026-07-27

**Release Title:** Spectre 4 Alignment

Contract change type: behavioral change

### Changed

- Aligned the component layer with the current Spectre styling contract by
  upgrading `@phcdevworks/spectre-tokens` to `^4.0.0` and
  `@phcdevworks/spectre-ui` to `^3.0.0`.
- Removed the direct Tailwind development dependency because Spectre UI 3 no
  longer exposes or requires its former Tailwind integration.
- Refreshed Playwright, ESLint, happy-dom, Prettier, Rollup, and related
  lockfile entries to their current compatible releases.
- Normalized repository metadata, CI Node coverage, workspace tasks, and agent
  release guidance without changing component tags, properties, events, slots,
  exports, or accessibility behavior.

### Fixed

- Removed the retired `@phcdevworks/spectre-ui/tailwind` entry from the
  ecosystem manifest so declared upstream exports match Spectre UI 3.

## [1.9.0] - 2026-07-21

**Release Title:** TypeScript 7 Compatibility

Contract change type: additive

### Changed

- Widened the `typescript` peer dependency range to add TypeScript 7 support:
  `^5.9 || ^6.0` → `^5.0 || ^6.0 || ^7.0`. Internal tooling
  (ESLint/typescript-eslint) runs against TypeScript 6 via an
  `npm:@typescript/typescript6` alias since `typescript-eslint` does not yet
  support TypeScript 7's programmatic API; TypeScript 7's native compiler is
  available via the `@typescript/native` devDependency alias.

### Fixed

- Added the existing `./footer` package export to `spectre.manifest.json`,
  restoring parity between the ecosystem manifest and the public exports map.

## [1.8.0] - 2026-07-07

**Release Title:** Footer Parity

Contract change type: additive

### Added

- `sp-footer` - thin wrapper backed by `getFooterClasses`. Supports `bordered`
  and `full-width`. Closes the final gap identified by a downstream integration.

## [1.7.0] - 2026-07-02

**Release Title:** Interaction Parity

Contract change type: additive

### Added

- `sp-nav` - thin wrapper backed by `getNavClasses`. Supports `bordered`,
  `sticky`, and `full-width`.

- `sp-sidebar` - off-canvas sidebar backed by `getSidebarClasses`,
  `getSidebarBackdropClasses`, and `getSidebarToggleClasses`. Renders a toggle
  button and backdrop, and manages `open` state as native Lit element
  interactivity (click, backdrop click, `Esc`) instead of a ported script.
  Reflects open/closed state via `data-sidebar-open` on the host to match the
  Spectre CSS selector contract. Dispatches `sp-open` and `sp-close`.

- `sp-dropdown` - trigger + menu backed by `getDropdownClasses` and
  `getDropdownMenuClasses`. Supports `placement`
  (bottom-start/bottom-end/top-start/top-end, default `bottom-start`) and
  `full-width`. Projects `slot="trigger"` content into the trigger button and
  all other children into the menu. Closes on outside click or `Esc` and returns
  focus to the trigger. Dispatches `sp-open` and `sp-close`.

- `sp-modal` - overlay + dialog backed by `getModalClasses` and
  `getModalOverlayClasses`. Supports `open` and `full-width`. Implements
  focus-trap (`Tab`/`Shift+Tab`), `Esc`-to-close, backdrop-click-to-close,
  initial focus on open, and focus restoration on close. Dispatches `sp-close`.

- `sp-toast` - notification backed by `getToastClasses` and
  `getToastIconClasses`. Supports `variant` (info/success/warning/danger,
  default `info`), `dismissed`, `full-width`, and `auto-dismiss` (ms). Exposes
  imperative `show()`/`dismiss()` methods and dispatches `sp-show` and
  `sp-dismiss`. Projects `slot="icon"` content into an icon container only when
  present.

- `sp-tooltip` - hover/focus-triggered tooltip backed by `getTooltipClasses`.
  Supports `placement` (top/bottom/left/right, default `top`) and `visible`.
  Shows on trigger `mouseenter`/`focusin` and hides on `mouseleave`/`focusout`.
  Dispatches `sp-show` and `sp-hide`.

  These six close the remaining component-coverage gap identified by a
  downstream integration, using its adapters as the reference for recipe options
  and markup structure, with interactivity implemented as native Lit element
  state rather than ported scripts.

## [1.6.0] - 2026-07-01

**Release Title:** Layout and Recipe Alignment

Contract change type: additive

### Added

- `sp-container` - layout component backed by `getContainerClasses`. Supports
  `max-width` (`prose`). Exports `spectreContainerMaxWidths` and
  `SpectreContainerMaxWidth`.

- `sp-grid` - layout component backed by `getGridClasses`. Supports `columns`
  (1/2/3/4/6/12, default `1`) and `gap` (sm/md/lg, default `md`). Exports
  `spectreGridColumns`, `spectreGridGaps`, `SpectreGridColumns`, and
  `SpectreGridGap`.

- `sp-section` - layout wrapper backed by `getSectionClasses`. Renders a
  `<section>` with no additional variant props.

- `sp-stack` - layout component backed by `getStackClasses`. Supports
  `direction` (vertical/horizontal, default `vertical`), `basis` (`sidebar`),
  and `align` (center/stretch, default `center`). Exports `spectreStackAligns`,
  `spectreStackBases`, `spectreStackDirections`, `SpectreStackAlign`,
  `SpectreStackBasis`, and `SpectreStackDirection`.

  These four close part of the component-coverage gap identified by a downstream
  integration, using its adapters as the reference for recipe options and markup
  structure (interactivity, where applicable in later additions, is implemented
  as native Lit element state rather than ported scripts).

### Fixed

- `sp-badge`, `sp-card`, `sp-icon-box`, `sp-testimonial`, `sp-avatar`,
  `sp-pricing-card`, and `sp-tag` now render `role="group"` on their native
  element whenever an `aria-label` or `aria-labelledby` is forwarded. These
  components wrap a roleless `<div>`/`<span>`, and ARIA forbids `aria-label`/
  `aria-labelledby` on an element with no role - axe-core's
  `aria-prohibited-attr` rule flagged this as a violation. The role is omitted
  when no label is forwarded, so unlabeled instances are unaffected. Found while
  extending `tests/accessibility.test.ts` coverage (Phase 5 P1).

- `sp-checkbox` and `sp-radio` indicator spans now call `getCheckboxClasses`/
  `getRadioClasses` from `@phcdevworks/spectre-ui` instead of a hardcoded
  literal class string. Previously the `--checked`/`--disabled` modifier classes
  were never applied, so the indicator's visual state never changed on toggle or
  disable, regardless of the native `<input>`'s actual state.

- `sp-fieldset`'s root `<fieldset>` element now calls `getFieldsetClasses` from
  `@phcdevworks/spectre-ui`. Previously it rendered with no `class` attribute at
  all, so `@phcdevworks/spectre-ui`'s border/padding styling for `.sp-fieldset`
  never applied.

### Changed

- `sp-fieldset`'s legend now calls the purpose-built `getFieldsetLegendClasses`
  (`.sp-fieldset__legend`, themed via `--sp-fieldset-legend-text`) instead of
  the generic `getInputLabelClasses` (`.sp-label`, themed via
  `--sp-component-input-role-text`) it borrowed before
  `@phcdevworks/spectre-ui@2.6.0` published a fieldset-specific recipe.

- `sp-label` now calls `getLabelClasses` (`.sp-form-label`, themed via
  `--sp-label-*`) instead of `getInputLabelClasses` (`.sp-label`, themed via
  `--sp-component-input-role-text`) - the same kind of borrowed-recipe situation
  as `sp-fieldset`'s legend, now that a label-specific recipe exists. Added a
  `required` property, which `getLabelClasses` supports (renders
  `sp-form-label--required`) but the previous recipe did not.

  **Rendered class name change**: any external CSS that happened to target
  `sp-fieldset`'s legend or `sp-label`'s native `<label>` via the `.sp-label`
  class will no longer match - neither was a supported public styling hook, but
  this is called out explicitly since the class name itself is visible in the
  DOM.

- `sp-select` and `sp-textarea` now call the purpose-built
  `getSelectClasses`/`getTextareaClasses` recipes instead of borrowing
  `getInputClasses`, now that `@phcdevworks/spectre-tokens@3.3.1` and
  `@phcdevworks/spectre-ui@2.7.0` added `invalid`/`success`/`loading` state
  support to those recipes. `disabled` and `loading` are now forwarded as
  independent options instead of being collapsed into one `state` value, so each
  now renders its own modifier class.

  **Rendered class name change**: `sp-select`/`sp-textarea` previously rendered
  `sp-input--*` modifier classes (e.g. `sp-input--lg`, `sp-input--error`); they
  now render `sp-select--*`/`sp-textarea--*` (e.g. `sp-select--lg`,
  `sp-select--invalid`). `sp-input--*` was never a supported public styling hook
  on these elements, but this is called out explicitly since the class names are
  visible in the DOM.

- Bumped `@phcdevworks/spectre-tokens` to `^3.3.1` and `@phcdevworks/spectre-ui`
  to `^2.7.0`, closing dependency drift against the current published
  `project-design` versions.

### Testing

- Phase 5 P1 hardening pass (no other source changes required):
  - Keyboard interaction audit for `sp-select`, `sp-radio`, and `sp-checkbox`
    confirmed no custom `keydown` handling exists anywhere in the package -
    native browser keyboard semantics (space/enter activation, native radio
    group navigation) pass through untouched. Added tests asserting native
    keydown events are never intercepted or `preventDefault()`-ed, and that
    native input/change events correctly update host properties.
  - Form-association audit for `sp-input`, `sp-textarea`, `sp-select`,
    `sp-checkbox`, and `sp-radio` confirmed native form participation
    (`FormData`, `checkValidity()`, ancestor `form.checkValidity()`) works
    correctly without `ElementInternals`/`formAssociated`, since each component
    renders a real native form control as a light-DOM descendant. Added
    end-to-end tests submitting through an ancestor `<form>`.
  - Extended `tests/accessibility.test.ts` with axe-core scenarios covering
    populated, empty, and slot-projection states for `sp-badge`, `sp-card`,
    `sp-icon-box`, `sp-rating`, and `sp-testimonial` - this surfaced the
    `role="group"` fix above.
  - Audited `sp-card` and `sp-testimonial` for slotted-content edge cases
    (whitespace-only text, empty slotted elements, nested interactive elements,
    long-text overflow). Confirmed `hasMeaningfulContent()` and
    `SpectreProjectableElement` already handle all four correctly; added
    regression tests locking in the behavior.
  - Added Playwright-based visual regression coverage
    (`visual-tests/components.visual.spec.ts`) snapshotting all 21 components
    via the existing `verification_app.ts` page. Run with `npm run test:visual`;
    regenerate baselines with `npm run test:visual:update`. Local opt-in only -
    not wired into `npm run check` or CI, since cross-runner font/rendering
    differences make CI-gated pixel diffs a separate decision.

## [1.5.0] - 2026-06-11

**Release Title:** Display Surface Expansion

Contract change type: additive

### Added

- `sp-alert` - display component backed by `getAlertClasses`. Supports `variant`
  (info/success/warning/danger/neutral), `size` (sm/md/lg), `dismissed`,
  `disabled`, `loading`, and `full-width`. Renders with `role="alert"` and
  `aria-busy` reflecting the loading state. Exports `spectreAlertVariants`,
  `spectreAlertSizes`, `SpectreAlertVariant`, `SpectreAlertSize`, and
  `SpectreAlertProps`.

- `sp-avatar` - display component backed by `getAvatarClasses`. Supports `size`
  (xs/sm/md/lg/xl), `shape` (circle/square), `interactive`, `disabled`,
  `loading`, `full-width`, and `placeholder`. Reflects the `loading` state to
  `aria-busy`. Exports `spectreAvatarShapes`, `spectreAvatarSizes`,
  `SpectreAvatarShape`, `SpectreAvatarSize`, and `SpectreAvatarProps`.

- `sp-spinner` - loading indicator backed by `getSpinnerClasses`. Supports
  `variant` (primary/secondary/success/warning/danger/info/neutral/accent/cta),
  `size` (sm/md/lg), `disabled`, and `loading` (defaults to `true`). Renders
  with `role="status"`, reflects the `loading` state to `aria-busy`, and
  defaults `aria-label` to `Loading`. Exports `spectreSpinnerVariants`,
  `spectreSpinnerSizes`, `SpectreSpinnerVariant`, `SpectreSpinnerSize`, and
  `SpectreSpinnerProps`.

- `sp-tag` - display component backed by `getTagClasses`. Supports `variant`
  (default/primary/secondary/success/warning/danger/info/neutral/accent/cta/outline/ghost),
  `size` (sm/md/lg), `interactive`, `selected`, `dismissible`, `disabled`,
  `loading`, and `full-width`. Reflects the `loading` state to `aria-busy`.
  Exports `spectreTagVariants`, `spectreTagSizes`, `SpectreTagVariant`,
  `SpectreTagSize`, and `SpectreTagProps`.

- `sp-pricing-card` - display container backed by `getPricingCardClasses`.
  Supports `featured`, `interactive`, `disabled`, `loading`, and `full-height`.
  Reflects the `loading` state to `aria-busy`. Exports
  `SpectrePricingCardProps`.

## [1.4.0] - 2026-06-07

**Release Title:** Display Component Expansion and Ecosystem Manifest Gate

Contract change type: additive

### Added

- Added `@phcdevworks/spectre-manifest` as a devDependency.
  `spectre.manifest.json` at the repo root declares this package's ecosystem
  role, layer, exports, and allowed dependency targets. `check:ecosystem`
  validates it in the check pipeline.
- `sp-badge` - display component backed by `getBadgeClasses`. Supports `variant`
  (11 values), `size` (sm/md/lg), `disabled`, `loading`, and `full-width`.
  Exports `spectreBadgeVariants`, `spectreBadgeSizes`, `SpectreBadgeVariant`,
  `SpectreBadgeSize`, and `SpectreBadgeProps`.
- `sp-card` - display container backed by `getCardClasses`. Supports `variant`
  (elevated/flat/outline/ghost), `padded`, `full-height`, `interactive`,
  `disabled`, and `loading`. Exports `spectreCardVariants`,
  `SpectreCardVariant`, and `SpectreCardProps`.
- `sp-icon-box` - display component backed by `getIconBoxClasses`. Supports
  `variant` (11 values), `size` (sm/md/lg), `disabled`, `loading`,
  `interactive`, `pill`, and `full-width`. Exports `spectreIconBoxVariants`,
  `spectreIconBoxSizes`, `SpectreIconBoxVariant`, `SpectreIconBoxSize`, and
  `SpectreIconBoxProps`.
- `sp-rating` - display component backed by `getRatingClasses`. Renders star
  spans programmatically from `value` and `max` with a `role="img"` container
  and a computed accessible label. Supports `size` (sm/md/lg), `disabled`,
  `loading`, and a `label` text property. Exports `spectreRatingSizes`,
  `SpectreRatingSize`, and `SpectreRatingProps`.
- `sp-testimonial` - display container backed by `getTestimonialClasses`.
  Supports `variant` (elevated/flat/outline/ghost), `full-height`,
  `interactive`, `disabled`, and `loading`. Exports
  `spectreTestimonialVariants`, `SpectreTestimonialVariant`, and
  `SpectreTestimonialProps`.
- Added subpath exports for all five new components in `package.json` and
  `tsup.config.ts`.
- Extended `components.contract.json` with entries for all five new components.
- Added new variant and type-guard helpers to `src/utils/form.ts`:
  `spectreBadgeVariants`, `spectreCardVariants`, `spectreIconBoxVariants`, and
  `spectreTestimonialVariants`.

### Changed

- Updated `@phcdevworks/spectre-tokens` to `^2.8.0` and
  `@phcdevworks/spectre-ui` to `^1.8.0`.
- Aligned `engines.node` requirement with upstream styling contract.

## [1.3.0] - 2026-06-04

**Release Title:** Contract Validation and Accessibility Audit Gate

Contract change type: additive

### Added

- `components.contract.json` - machine-readable manifest anchoring the public
  component surface: tags, element classes, entry points, exported value
  symbols, exported types, and per-component rendering contracts (`renderMode`,
  `shadowDomApproved`).
- `scripts/check-contract.ts` - export-snapshot validator that reads
  `components.contract.json` and fails if actual dist exports drift from the
  declared contract. Runs as `npm run check:contract`.
- `scripts/check-invariants.ts` - thin-adapter invariant checker that fails on
  hardcoded hex colors, hardcoded spacing values in template literals, local
  Spectre CSS custom property redefinitions, and Shadow DOM usage without
  explicit approval in the manifest. Runs as `npm run check:invariants`.
- Both new checks are wired into `npm run check` after the build step.

- `axe-core` devDependency added to support runtime ARIA and accessibility
  validation in tests.
- `tests/accessibility.test.ts` - axe-core audit tests for all eight components
  (`sp-button`, `sp-input`, `sp-textarea`, `sp-select`, `sp-checkbox`,
  `sp-radio`, `sp-label`, `sp-fieldset`). Covers default, invalid, loading, and
  aria-label/legend scenarios. Runs as part of `npm test` and the full
  `npm run check` gate.

## [1.2.0] - 2026-05-23

**Release Title:** Styling Contract Alignment and Export Validation

Contract change type: additive

### Added

- `sp-button`: added `icon-only` property to align with updated styling contract
  in `@phcdevworks/spectre-ui`.
- `sp-label`: added `disabled` property to align with updated styling contract
  in `@phcdevworks/spectre-ui`.
- `scripts/check-exports.ts` - post-build export resolution check that imports
  each subpath entry point and verifies the expected registration functions and
  element classes are present.
- `check:exports` npm script wired into `npm run check` after the build step, so
  CI now validates exports on every push and PR.
- README: "Why this package exists alongside spectre-ui" architectural
  explanation covering the L1–L4 Spectre layer model.
- README: per-component API reference tables covering all attributes, events,
  content projection behavior, and internal CSS targeting hooks for all eight
  components.
- README: Accessibility section documenting ARIA forwarding, focus delegation,
  state-to-ARIA mapping, and label association patterns.
- README: Light DOM rendering explanation and CSS targeting guidance
  (`data-sp-*-native` attribute selectors as stable hooks).
- README: Framework integration notes for React 19+, React 18, Vue 3, and Astro
  with minimal working examples.
- AGENTS.md: AI Hard Limits section with explicit unconditional rules covering
  scope, design system boundaries, architecture, and API stability.
- CLAUDE.md: "What not to do" expanded with framework-specific examples and
  explicit component scope and stability rules.
- Added Codex companion operating and release review documentation.
- Added workspace GitHub Copilot instruction, scoped repository guidance, and a
  reusable release-readiness prompt for standardized AI collaboration.

### Changed

- Updated `@phcdevworks/spectre-tokens` to `^2.6.0` and
  `@phcdevworks/spectre-ui` to `^1.6.0`.
- `sp-button`: updated `getButtonClasses` call to include `iconOnly` state.
- `sp-input` and `sp-textarea`: expanded native attribute support and reinforced
  coverage for standard form-control attributes.
- `sp-label`, `sp-fieldset`, `sp-checkbox`, `sp-radio`: updated internal labels
  and legends to use `getInputLabelClasses` recipe from
  `@phcdevworks/spectre-ui`, ensuring consistent typography and disabled states.
- Bumped `lit` to `^3.3.3`.
- Bumped dev dependency ranges and updated lockfile.
- Aligned AI guidance, PR checklist language, and package validation so
  `npm run check` consistently covers lint, typecheck, tests, build, and export
  validation.
- Updated contributor-facing validation notes to match the full `npm run check`
  gate.
- Fixed existing TypeScript test and CSS side-effect import typing drift exposed
  by the restored typecheck gate.
- Added root Copilot support guidance to match the Spectre AI instruction
  structure used by `@phcdevworks/spectre-tokens`.
- Corrected README automation wording so Jules' bounded maintenance commit
  authority matches `JULES.md`.
- Updated shared agent guidance to reference the root Copilot support file.
- Migrated `scripts/check-exports` and `scripts/propose-version` to TypeScript
  and updated npm script invocations to run the `.ts` files directly.

### Fixed

- `sp-button`: added missing `sp-label` class to property-based label fallbacks
  and loading labels for typography consistency with other form controls.
- `sp-textarea`: reflect `rows` property to the host attribute so HTML
  serialization stays consistent with the declared value.
- `sp-fieldset`: added missing `aria-invalid` attribute to the native
  `<fieldset>` element.
- `sp-fieldset`: tightened legend rendering to avoid empty legend output.
- `sp-radio`: synchronized programmatic checked-state changes across radio
  groups.
- Refactored form utility normalization helpers for tighter property validation
  across `rows`, `maxlength`, and `minlength` inputs.

## [1.1.0] - 2026-05-05

**Release Title:** Foundation API Tightening and Component Documentation

Contract change type: additive

### Added

- `form` association support for `sp-input`, `sp-select`, and `sp-textarea`.
- Rich label content support for checkbox and radio controls while preserving
  their native input behavior.
- Shared light-DOM projection and attribute proxying utilities for foundation
  components.
- Focused coverage for attribute forwarding, projected content synchronization,
  form association, and label rendering behavior.
- Contributor, security, code of conduct, and expanded component usage
  documentation.

### Changed

- Bumped the package release version to `1.1.0`.
- Refactored foundation components around shared base/projectable behavior while
  keeping their public custom element contracts explicit.
- Standardized label rendering, property accessors, optional property typing,
  and form-control implementation details across the current component set.
- Tightened package exports and removed unnecessary public type re-exports from
  the select entry point.
- Updated Spectre, TypeScript, ESLint, Vitest, Prettier, and related dependency
  ranges and lockfile entries.

### Fixed

- Unified forwarding for `id`, `title`, ARIA attributes, and native control
  attributes across form components.
- Improved projected light-DOM content synchronization so external content is
  preserved more predictably during updates.
- Improved checkbox, radio, select, label, and fieldset accessibility behavior
  and DOM hygiene.
- Fixed exact optional property type compliance across component classes.

## [1.0.0] - 2026-04-26

**Release Title:** Foundation Stabilization and Package Release

Contract change type: N/A

### Added

- `form` association support for `sp-input`, `sp-select`, and `sp-textarea`.
- Rich label content support for checkbox and radio controls.
- Shared base and projectable utilities for light-DOM component rendering and
  content projection.
- Contributor documentation and TypeScript-based ESLint configuration.
- Focused tests for select, label, fieldset, checkbox, radio, projected content,
  and form-control behavior.

### Changed

- Bumped the package release version to `1.0.0`.
- Updated Spectre dependency ranges to `@phcdevworks/spectre-tokens` `^2.4.0`
  and `@phcdevworks/spectre-ui` `^1.4.0`.
- Standardized foundation component implementation patterns across the current
  public component set.
- Refactored components to use shared light-DOM projection and base behavior
  instead of duplicating component plumbing.
- Tightened label rendering, select sizing, fieldset behavior, and form
  component APIs.
- Updated TypeScript, ESLint, Vitest, Prettier, Rollup, and related lockfile
  entries.

### Fixed

- Improved projected content synchronization in light-DOM components.
- Improved checkbox, radio, select, label, and fieldset accessibility behavior.
- Improved DOM hygiene for checkbox and radio label rendering.
- Fixed linting and build issues around the tightened `sp-select` API.

## [0.0.1] - 2026-04-13

**Release Title:** Initial Component Foundations

Contract change type: N/A

### Added

- Initial package scaffold for `@phcdevworks/spectre-components`.
- Root package export plus explicit subpath exports for component-level
  registration and consumption.
- `defineSpectreComponents()` helper for opt-in registration of the current
  component set.
- Initial public component set:
  - `sp-button`
  - `sp-input`
  - `sp-textarea`
  - `sp-select`
  - `sp-checkbox`
  - `sp-radio`
  - `sp-label`
  - `sp-fieldset`
- Vitest coverage for the initial component surface.
- Repository and editor setup files for contributing and release readiness.

### Changed

- Tightened component APIs to better align form control behavior across button,
  input, textarea, and select patterns.
- Consolidated package CSS import expectations for release packaging.
- Updated package metadata, exports, and dependency ranges for the first npm
  release.

### Fixed

- Improved ARIA reactivity and accessibility fallbacks across the early form
  control components.
- Improved slotted content handling, content persistence, and loading behavior
  in foundational controls.
- Tightened property validation and control consistency for early public APIs.

[unreleased]:
  https://github.com/phcdevworks/spectre-components/compare/v1.29.0...HEAD
[1.29.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.28.0...v1.29.0
[1.28.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.27.0...v1.28.0
[1.27.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.26.0...v1.27.0
[1.26.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.25.0...v1.26.0
[1.25.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.24.0...v1.25.0
[1.24.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.23.0...v1.24.0
[1.23.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.22.0...v1.23.0
[1.22.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.21.0...v1.22.0
[1.21.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.20.0...v1.21.0
[1.20.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.19.0...v1.20.0
[1.19.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.18.0...v1.19.0
[1.18.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.17.0...v1.18.0
[1.17.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.16.0...v1.17.0
[1.16.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.15.0...v1.16.0
[1.15.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.14.0...v1.15.0
[1.14.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.13.0...v1.14.0
[1.13.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.12.0...v1.13.0
[1.12.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.11.0...v1.12.0
[1.11.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.10.0...v1.11.0
[1.10.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.9.0...v1.10.0
[1.9.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.8.0...v1.9.0
[1.8.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.7.0...v1.8.0
[1.7.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.6.0...v1.7.0
[1.6.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.5.0...v1.6.0
[1.5.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.4.0...v1.5.0
[1.4.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.3.0...v1.4.0
[1.3.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.2.0...v1.3.0
[1.2.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.1.0...v1.2.0
[1.1.0]:
  https://github.com/phcdevworks/spectre-components/compare/v1.0.0...v1.1.0
[1.0.0]:
  https://github.com/phcdevworks/spectre-components/compare/v0.0.1...v1.0.0
[0.0.1]: https://github.com/phcdevworks/spectre-components/tree/v0.0.1
