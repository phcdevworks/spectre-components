import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'

import { SpectreProjectableElement } from '../../utils/projectable'
import {
  isStackAlign,
  isStackBasis,
  isStackDirection,
  isStackGap,
  sanitizeUtilityClasses,
  spectreStackGaps,
  type SpectreStackAlign,
  type SpectreStackBasis,
  type SpectreStackDirection,
  type SpectreStackGap
} from '../../utils/form'

import {
  getStackClasses,
  type StackAlign,
  type StackBasis,
  type StackDirection,
  type StackGap
} from '@phcdevworks/spectre-ui'

export interface SpectreStackProps {
  align?: SpectreStackAlign | undefined
  ariaLabel?: string | null
  ariaLabelledBy?: string | null
  ariaDescribedBy?: string | null
  basis?: SpectreStackBasis | undefined
  direction?: SpectreStackDirection | undefined
  gap?: SpectreStackGap | undefined
  id?: string | null | undefined
  innerClass?: string | undefined
  title?: string | null | undefined
}

export class SpectreStackElement
  extends SpectreProjectableElement
  implements SpectreStackProps
{
  static properties = {
    // Not reflected: an `align="center"` host attribute is the legacy HTML
    // presentational hint for `text-align: center`.
    align: { type: String },
    basis: { type: String, reflect: true },
    direction: { type: String, reflect: true },
    gap: { type: String, reflect: true },
    innerClass: { attribute: 'inner-class', type: String }
  }

  align: SpectreStackAlign | undefined = 'center'
  basis: SpectreStackBasis | undefined = undefined
  direction: SpectreStackDirection | undefined = 'vertical'
  gap: SpectreStackGap | undefined = 'md'
  innerClass: string | undefined = undefined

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

  protected override getContentContainer(): Element | null {
    return this.querySelector('[data-sp-stack-native]')
  }

  protected override isInternalNode(node: Node): boolean {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return false
    }
    const el = node as Element
    return el.hasAttribute('data-sp-stack-native')
  }

  protected override willUpdate(
    changedProperties: Map<PropertyKey, unknown>
  ): void {
    if (
      changedProperties.has('direction') &&
      (this.direction == null || !isStackDirection(this.direction))
    ) {
      this.direction = 'vertical'
    }
    if (
      changedProperties.has('basis') &&
      this.basis != null &&
      !isStackBasis(this.basis)
    ) {
      this.basis = undefined
    }
    if (
      changedProperties.has('align') &&
      (this.align == null || !isStackAlign(this.align))
    ) {
      this.align = 'center'
    }
    if (
      changedProperties.has('gap') &&
      (this.gap == null || !isStackGap(this.gap))
    ) {
      if (this.gap != null) {
        console.warn(
          `sp-stack: unsupported gap "${String(this.gap)}"; using "md". Supported: ${spectreStackGaps.join(', ')}.`
        )
      }
      this.gap = 'md'
    }
  }

  private get stackClasses(): string {
    const recipeClasses = getStackClasses({
      align: this.align as StackAlign,
      direction: this.direction as StackDirection,
      gap: this.gap as StackGap,
      ...(this.basis != null ? { basis: this.basis as StackBasis } : {})
    })
    const utilityClasses = sanitizeUtilityClasses(this.innerClass)
    return utilityClasses ? `${recipeClasses} ${utilityClasses}` : recipeClasses
  }

  override render() {
    return html`<div
      aria-describedby="${ifDefined(this.forwardedAriaDescribedBy)}"
      aria-label="${ifDefined(this.forwardedAriaLabel)}"
      aria-labelledby="${ifDefined(this.forwardedAriaLabelledBy)}"
      class="${this.stackClasses}"
      data-sp-stack-native
      id="${ifDefined(this.id || undefined)}"
      title="${ifDefined(this.title || undefined)}"
    >
      ${this.hasProjectedContent ? this.projectedContent : nothing}
    </div>`
  }
}

export function defineSpectreStack(
  tagName = 'sp-stack'
): typeof SpectreStackElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreStackElement
  }

  customElements.define(tagName, SpectreStackElement)
  return SpectreStackElement
}
