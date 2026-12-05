import { getShimmerClasses } from '@phcdevworks/spectre-ui'

import { SpectreTextElement } from '../text/sp-text'

// `sp-text` with the text shimmer, which stops for reduced motion and shows
// plain text in forced-colors mode. It defaults to an inline `<span>`.
export class SpectreShimmerTextElement extends SpectreTextElement {
  constructor() {
    super()
    this.level = 'span'
  }

  protected override get textClasses(): string {
    return `${super.textClasses} ${getShimmerClasses({ target: 'text' })}`
  }
}

export function defineSpectreShimmerText(
  tagName = 'sp-shimmer-text'
): typeof SpectreShimmerTextElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreShimmerTextElement
  }

  customElements.define(tagName, SpectreShimmerTextElement)
  return SpectreShimmerTextElement
}
