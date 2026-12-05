import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'

import { SpectreBaseElement } from '../../utils/base'
import {
  isLinkToneOption,
  isProseSize,
  type SpectreLinkToneOption,
  type SpectreProseSize
} from '../../utils/form'
import { ProjectionController } from '../../utils/projection'

import { getProseClasses } from '@phcdevworks/spectre-ui'

export interface SpectreProseProps {
  accentMarkers?: boolean | undefined
  ariaLabel?: string | null
  id?: string | null | undefined
  linkTone?: SpectreLinkToneOption | undefined
  size?: SpectreProseSize | undefined
  title?: string | null | undefined
}

// Styles authored long-form HTML (headings, lists, code, quotes, rules).
export class SpectreProseElement
  extends SpectreBaseElement
  implements SpectreProseProps
{
  static properties = {
    accentMarkers: {
      attribute: 'accent-markers',
      type: Boolean,
      reflect: true
    },
    linkTone: { attribute: 'link-tone', type: String, reflect: true },
    size: { type: String, reflect: true }
  }

  accentMarkers: boolean | undefined = false
  linkTone: SpectreLinkToneOption | undefined
  size: SpectreProseSize | undefined

  private readonly projection = new ProjectionController(this, [
    'data-sp-prose-native'
  ])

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
      changedProperties.has('size') &&
      this.size != null &&
      !isProseSize(this.size)
    ) {
      this.size = undefined
    }
    if (
      changedProperties.has('linkTone') &&
      this.linkTone != null &&
      !isLinkToneOption(this.linkTone)
    ) {
      this.linkTone = undefined
    }
  }

  override render() {
    return html`<div
      aria-label="${ifDefined(this.forwardedAriaLabel)}"
      class="${getProseClasses({
        accentMarkers: this.accentMarkers ?? false,
        ...(this.linkTone ? { linkTone: this.linkTone } : {}),
        ...(this.size ? { size: this.size } : {})
      })}"
      data-sp-prose-native
      id="${ifDefined(this.id || undefined)}"
      role="${ifDefined(this.forwardedAriaLabel ? 'region' : undefined)}"
      title="${ifDefined(this.title || undefined)}"
    >
      ${this.projection.nodes()}
    </div>`
  }
}

export function defineSpectreProse(
  tagName = 'sp-prose'
): typeof SpectreProseElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreProseElement
  }

  customElements.define(tagName, SpectreProseElement)
  return SpectreProseElement
}
