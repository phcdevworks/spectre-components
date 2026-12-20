import { html, nothing, type TemplateResult } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'

import { SpectreProjectableElement } from '../../utils/projectable'
import {
  isButtonType,
  isButtonVariant,
  isInputSize,
  sanitizeUtilityClasses,
  type SpectreButtonType,
  type SpectreButtonVariant,
  type SpectreInputSize
} from '../../utils/form'

import {
  interactionStateProperties,
  interactionStates,
  type SpectreInteractionStateProps
} from '../../utils/states'

import {
  getButtonClasses,
  getInputLabelClasses,
  type ButtonSize,
  type ButtonVariant
} from '@phcdevworks/spectre-ui'

export type SpectreButtonTarget = '_blank' | '_self' | '_parent' | '_top'

export interface SpectreButtonProps extends SpectreInteractionStateProps {
  ariaLabel?: string | null
  ariaLabelledBy?: string | null
  ariaDescribedBy?: string | null
  autofocus?: boolean | null | undefined
  compact?: boolean | undefined
  disabled?: boolean | undefined
  flat?: boolean | undefined
  form?: string | undefined
  fullWidth?: boolean | undefined
  href?: string | undefined
  iconOnly?: boolean | undefined
  id?: string | null | undefined
  innerClass?: string | undefined
  label?: string | undefined
  loading?: boolean | undefined
  loadingLabel?: string | undefined
  name?: string | undefined
  pill?: boolean | undefined
  rel?: string | undefined
  size?: SpectreInputSize | undefined
  target?: SpectreButtonTarget | undefined
  title?: string | null | undefined
  type?: SpectreButtonType | undefined
  variant?: SpectreButtonVariant | undefined
  value?: string | undefined
}

export class SpectreButtonElement
  extends SpectreProjectableElement
  implements SpectreButtonProps
{
  static properties = {
    ...interactionStateProperties,
    compact: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    flat: { type: Boolean, reflect: true },
    form: { type: String },
    fullWidth: { attribute: 'full-width', type: Boolean, reflect: true },
    href: { type: String, reflect: true },
    iconOnly: { attribute: 'icon-only', type: Boolean, reflect: true },
    innerClass: { attribute: 'inner-class', type: String },
    label: { type: String, reflect: true },
    loading: { type: Boolean, reflect: true },
    loadingLabel: { attribute: 'loading-label', type: String, reflect: true },
    name: { type: String, reflect: true },
    pill: { type: Boolean, reflect: true },
    rel: { type: String },
    size: { type: String, reflect: true },
    target: { type: String },
    type: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    value: { type: String }
  }

  active: boolean | undefined = false
  focused: boolean | undefined = false
  hovered: boolean | undefined = false

  compact: boolean | undefined = false
  disabled: boolean | undefined = false
  flat: boolean | undefined = false
  form: string | undefined
  fullWidth: boolean | undefined = false
  href: string | undefined
  iconOnly: boolean | undefined = false
  innerClass: string | undefined = undefined
  label: string | undefined
  loading: boolean | undefined = false
  loadingLabel: string | undefined = 'Loading'
  name: string | undefined
  pill: boolean | undefined = false
  rel: string | undefined
  size: SpectreInputSize | undefined = 'md'
  target: SpectreButtonTarget | undefined
  type: SpectreButtonType | undefined = 'button'
  variant: SpectreButtonVariant | undefined = 'primary'
  value: string | undefined = ''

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

  override get autofocus(): boolean {
    return super.autofocus
  }

  override set autofocus(value: boolean | undefined | null) {
    super.autofocus = value
  }

  private get isLink(): boolean {
    return Boolean(this.href) && !this.isDisabled
  }

  protected override getContentContainer(): Element | null {
    return this.querySelector('[data-sp-button-native]')
  }

  protected override isInternalNode(node: Node): boolean {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return false
    }

    const el = node as Element
    return (
      el.hasAttribute('data-sp-button-native') ||
      el.hasAttribute('data-sp-button-loading-label') ||
      el.hasAttribute('data-sp-button-label-fallback')
    )
  }

  protected override willUpdate(
    changedProperties: Map<PropertyKey, unknown>
  ): void {
    if (changedProperties.has('compact') && this.compact == null) {
      this.compact = false
    }

    if (changedProperties.has('disabled') && this.disabled == null) {
      this.disabled = false
    }

    if (changedProperties.has('flat') && this.flat == null) {
      this.flat = false
    }

    if (changedProperties.has('fullWidth') && this.fullWidth == null) {
      this.fullWidth = false
    }

    if (changedProperties.has('iconOnly') && this.iconOnly == null) {
      this.iconOnly = false
    }

    if (changedProperties.has('loading') && this.loading == null) {
      this.loading = false
    }

    if (changedProperties.has('pill') && this.pill == null) {
      this.pill = false
    }

    if (
      changedProperties.has('variant') &&
      (this.variant == null || !isButtonVariant(this.variant))
    ) {
      this.variant = 'primary'
    }

    if (
      changedProperties.has('size') &&
      (this.size == null || !isInputSize(this.size))
    ) {
      this.size = 'md'
    }

    if (
      changedProperties.has('type') &&
      (this.type == null || !isButtonType(this.type))
    ) {
      this.type = 'button'
    }

    if (changedProperties.has('loadingLabel')) {
      if (this.loadingLabel == null || this.loadingLabel.trim() === '') {
        this.loadingLabel = 'Loading'
      }
    }

    if (changedProperties.has('value') && this.value == null) {
      this.value = ''
    }
  }

  private get buttonClasses(): string {
    const recipeClasses = getButtonClasses({
      ...interactionStates(this),
      compact: this.compact ?? false,
      disabled: this.isDisabled,
      flat: this.flat ?? false,
      fullWidth: this.fullWidth ?? false,
      iconOnly: this.iconOnly ?? false,
      loading: this.loading ?? false,
      pill: this.pill ?? false,
      size: this.size as ButtonSize,
      variant: this.variant as ButtonVariant
    })
    const utilityClasses = sanitizeUtilityClasses(this.innerClass)
    return utilityClasses ? `${recipeClasses} ${utilityClasses}` : recipeClasses
  }

  private get visibleLabelFallback(): string | undefined {
    const trimmedLabel = this.label?.trim()
    return trimmedLabel ? trimmedLabel : undefined
  }

  override focus(options?: FocusOptions): void {
    ;(
      this.getContentContainer() as HTMLButtonElement | HTMLAnchorElement | null
    )?.focus(options)
  }

  override blur(): void {
    ;(
      this.getContentContainer() as HTMLButtonElement | HTMLAnchorElement | null
    )?.blur()
  }

  private renderButtonContent(): TemplateResult | Node[] | typeof nothing {
    if (this.loading) {
      return html`<span
        class="${getInputLabelClasses({ disabled: this.isDisabled })}"
        data-sp-button-loading-label
        >${this.loadingLabel}</span
      >`
    }

    if (this.hasProjectedContent) {
      return this.projectedContent
    }

    return this.visibleLabelFallback
      ? html`<span
          class="${getInputLabelClasses({ disabled: this.isDisabled })}"
          data-sp-button-label-fallback
          >${this.visibleLabelFallback}</span
        >`
      : nothing
  }

  override render() {
    if (this.isLink) {
      return html`<a
        aria-busy="${this.loading ? 'true' : 'false'}"
        aria-describedby="${ifDefined(this.forwardedAriaDescribedBy)}"
        aria-label="${ifDefined(this.forwardedAriaLabel)}"
        aria-labelledby="${ifDefined(this.forwardedAriaLabelledBy)}"
        class="${this.buttonClasses}"
        data-sp-button-native
        href="${ifDefined(this.href)}"
        id="${ifDefined(this.id || undefined)}"
        rel="${ifDefined(this.rel || undefined)}"
        target="${ifDefined(this.target || undefined)}"
        title="${ifDefined(this.title || undefined)}"
      >
        ${this.renderButtonContent()}
      </a>`
    }

    return html`<button
      aria-busy="${this.loading ? 'true' : 'false'}"
      aria-describedby="${ifDefined(this.forwardedAriaDescribedBy)}"
      aria-label="${ifDefined(this.forwardedAriaLabel)}"
      aria-labelledby="${ifDefined(this.forwardedAriaLabelledBy)}"
      ?autofocus="${this.autofocus}"
      aria-disabled="${ifDefined(this.href && this.isDisabled ? 'true' : undefined)}"
      class="${this.buttonClasses}"
      data-sp-button-native
      ?disabled="${this.isDisabled}"
      form="${ifDefined(this.form || undefined)}"
      id="${ifDefined(this.id || undefined)}"
      name="${ifDefined(this.name || undefined)}"
      title="${ifDefined(this.title || undefined)}"
      type="${this.type}"
      value="${ifDefined(this.value)}"
    >
      ${this.renderButtonContent()}
    </button>`
  }
}

export function defineSpectreButton(
  tagName = 'sp-button'
): typeof SpectreButtonElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreButtonElement
  }

  customElements.define(tagName, SpectreButtonElement)
  return SpectreButtonElement
}
