import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'

import { SpectreBaseElement } from '../../utils/base'
import {
  isFade,
  isPatternDensity,
  isPatternName,
  isPatternOpacity,
  isPatternWeight,
  isTextVariant,
  sanitizeUtilityClasses,
  type SpectreFade,
  type SpectrePatternDensity,
  type SpectrePatternName,
  type SpectrePatternOpacity,
  type SpectrePatternWeight,
  type SpectreTextVariant
} from '../../utils/form'

import {
  getFadeClasses,
  getPaletteClasses,
  getPatternClasses,
  getShimmerClasses,
  getTextClasses,
  type PaletteColor
} from '@phcdevworks/spectre-ui'

export interface SpectrePatternProps {
  color?: string | undefined
  density?: SpectrePatternDensity | undefined
  fade?: SpectreFade | undefined
  id?: string | null | undefined
  innerClass?: string | undefined
  opacity?: SpectrePatternOpacity | undefined
  pattern?: SpectrePatternName | undefined
  shimmer?: boolean | undefined
  title?: string | null | undefined
  variant?: SpectreTextVariant | undefined
  weight?: SpectrePatternWeight | undefined
}

function paletteClasses(color: string): string | undefined {
  try {
    return getPaletteClasses({ text: color as PaletteColor })
  } catch {
    return undefined
  }
}

// A decorative tile painted in `currentColor` through a CSS mask, so any
// number can share a page without per-instance ids.
export class SpectrePatternElement
  extends SpectreBaseElement
  implements SpectrePatternProps
{
  static properties = {
    color: { type: String, reflect: true },
    density: { type: String, reflect: true },
    fade: { type: String, reflect: true },
    innerClass: { attribute: 'inner-class', type: String },
    opacity: { type: String, reflect: true },
    pattern: { type: String, reflect: true },
    shimmer: { type: Boolean, reflect: true },
    variant: { type: String, reflect: true },
    weight: { type: String, reflect: true }
  }

  color: string | undefined = undefined
  density: SpectrePatternDensity | undefined = undefined
  fade: SpectreFade | undefined = undefined
  innerClass: string | undefined = undefined
  opacity: SpectrePatternOpacity | undefined = undefined
  pattern: SpectrePatternName | undefined = 'dots'
  shimmer: boolean | undefined = false
  variant: SpectreTextVariant | undefined = undefined
  weight: SpectrePatternWeight | undefined = undefined

  override get id(): string {
    return super.id
  }

  override set id(value: string | null | undefined) {
    super.id = value
  }

  override get title(): string {
    return super.title
  }

  override set title(value: string | null | undefined) {
    super.title = value
  }

  override connectedCallback(): void {
    super.connectedCallback()
    this.style.display ||= 'block'
  }

  protected override willUpdate(
    changedProperties: Map<PropertyKey, unknown>
  ): void {
    if (
      changedProperties.has('pattern') &&
      (this.pattern == null || !isPatternName(this.pattern))
    ) {
      this.pattern = 'dots'
    }
    if (
      changedProperties.has('density') &&
      this.density != null &&
      !isPatternDensity(this.density)
    ) {
      this.density = undefined
    }
    if (
      changedProperties.has('weight') &&
      this.weight != null &&
      !isPatternWeight(this.weight)
    ) {
      this.weight = undefined
    }
    if (
      changedProperties.has('opacity') &&
      this.opacity != null &&
      !isPatternOpacity(this.opacity)
    ) {
      this.opacity = undefined
    }
    if (
      changedProperties.has('fade') &&
      this.fade != null &&
      !isFade(this.fade)
    ) {
      this.fade = undefined
    }
    if (
      changedProperties.has('variant') &&
      this.variant != null &&
      !isTextVariant(this.variant)
    ) {
      this.variant = undefined
    }
    if (
      changedProperties.has('color') &&
      this.color != null &&
      !paletteClasses(this.color)
    ) {
      this.color = undefined
    }
    if (changedProperties.has('shimmer') && this.shimmer == null) {
      this.shimmer = false
    }
  }

  // The tile fills whatever box the consumer gives the host.
  private get patternClasses(): string {
    return [
      getPatternClasses({
        pattern: this.pattern ?? 'dots',
        ...(this.density && { density: this.density }),
        ...(this.weight && { weight: this.weight }),
        ...(this.opacity && { opacity: this.opacity })
      }),
      this.fade && getFadeClasses({ fade: this.fade }),
      this.shimmer && getShimmerClasses({ target: 'pattern' }),
      this.variant && getTextClasses({ variant: this.variant }),
      this.color && paletteClasses(this.color),
      'sp-h-full',
      sanitizeUtilityClasses(this.innerClass)
    ]
      .filter(Boolean)
      .join(' ')
  }

  // Pure decoration: it stays out of the accessibility tree.
  override render() {
    return html`<div
      aria-hidden="true"
      class="${this.patternClasses}"
      data-sp-pattern-native
      id="${ifDefined(this.id || undefined)}"
      title="${ifDefined(this.title || undefined)}"
    ></div>`
  }
}

export function defineSpectrePattern(
  tagName = 'sp-pattern'
): typeof SpectrePatternElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectrePatternElement
  }

  customElements.define(tagName, SpectrePatternElement)
  return SpectrePatternElement
}
