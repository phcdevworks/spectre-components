import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'

import { SpectreProjectableElement } from '../../utils/projectable'
import {
  isContainerAlign,
  isContainerMaxWidth,
  isSpacingStep,
  sanitizeUtilityClasses,
  type SpectreContainerAlign,
  type SpectreContainerMaxWidth,
  type SpectreSpacingStep
} from '../../utils/form'

import {
  getContainerClasses,
  type ContainerAlign,
  type ContainerMaxWidth,
  type ContainerPadding
} from '@phcdevworks/spectre-ui'

export interface SpectreContainerProps {
  align?: SpectreContainerAlign | undefined
  ariaLabel?: string | null
  ariaLabelledBy?: string | null
  ariaDescribedBy?: string | null
  id?: string | null | undefined
  innerClass?: string | undefined
  maxWidth?: SpectreContainerMaxWidth | undefined
  padding?: SpectreSpacingStep | undefined
  title?: string | null | undefined
}

export class SpectreContainerElement
  extends SpectreProjectableElement
  implements SpectreContainerProps
{
  static properties = {
    // Not reflected: an `align` host attribute is a legacy presentational
    // hint, and the pre-upgrade layout rules do not read it.
    align: { type: String },
    innerClass: { attribute: 'inner-class', type: String },
    maxWidth: { attribute: 'max-width', type: String, reflect: true },
    padding: { type: String, reflect: true }
  }

  align: SpectreContainerAlign | undefined = undefined
  innerClass: string | undefined = undefined
  maxWidth: SpectreContainerMaxWidth | undefined = undefined
  padding: SpectreSpacingStep | undefined = undefined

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
    return this.querySelector('[data-sp-container-native]')
  }

  protected override isInternalNode(node: Node): boolean {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return false
    }
    const el = node as Element
    return el.hasAttribute('data-sp-container-native')
  }

  protected override willUpdate(
    changedProperties: Map<PropertyKey, unknown>
  ): void {
    if (
      changedProperties.has('align') &&
      this.align != null &&
      !isContainerAlign(this.align)
    ) {
      this.align = undefined
    }
    if (
      changedProperties.has('maxWidth') &&
      this.maxWidth != null &&
      !isContainerMaxWidth(this.maxWidth)
    ) {
      this.maxWidth = undefined
    }
    if (
      changedProperties.has('padding') &&
      this.padding != null &&
      !isSpacingStep(this.padding)
    ) {
      this.padding = undefined
    }
  }

  private get containerClasses(): string {
    const recipeClasses = getContainerClasses({
      ...(this.align != null && { align: this.align as ContainerAlign }),
      ...(this.maxWidth != null && {
        maxWidth: this.maxWidth as ContainerMaxWidth
      }),
      ...(this.padding != null && {
        padding: this.padding as ContainerPadding
      })
    })
    const utilityClasses = sanitizeUtilityClasses(this.innerClass)
    return utilityClasses ? `${recipeClasses} ${utilityClasses}` : recipeClasses
  }

  override render() {
    return html`<div
      aria-describedby="${ifDefined(this.forwardedAriaDescribedBy)}"
      aria-label="${ifDefined(this.forwardedAriaLabel)}"
      aria-labelledby="${ifDefined(this.forwardedAriaLabelledBy)}"
      class="${this.containerClasses}"
      data-sp-container-native
      id="${ifDefined(this.id || undefined)}"
      title="${ifDefined(this.title || undefined)}"
    >
      ${this.hasProjectedContent ? this.projectedContent : nothing}
    </div>`
  }
}

export function defineSpectreContainer(
  tagName = 'sp-container'
): typeof SpectreContainerElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreContainerElement
  }

  customElements.define(tagName, SpectreContainerElement)
  return SpectreContainerElement
}
