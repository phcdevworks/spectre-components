import { SpectreSwitchElement } from '../switch/sp-switch'

export const spectreThemeStorageKey = 'spectre-theme'

const themeChangeEvent = 'sp-theme-change'

export interface SpectreThemeSwitchProps {
  storageKey?: string | undefined
}

function prefersDark(): boolean {
  return (
    typeof matchMedia === 'function' &&
    matchMedia('(prefers-color-scheme: dark)').matches
  )
}

function isDarkTheme(): boolean {
  const theme = document.documentElement.dataset.spectreTheme
  return theme === 'dark' || (theme !== 'light' && prefersDark())
}

// An `sp-switch` that sets `data-spectre-theme` on `<html>`, saves the choice,
// and follows the OS theme until the visitor chooses. Switches on one page and
// in other tabs stay in step.
export class SpectreThemeSwitchElement
  extends SpectreSwitchElement
  implements SpectreThemeSwitchProps
{
  static override properties = {
    ...SpectreSwitchElement.properties,
    storageKey: { attribute: 'storage-key', type: String }
  }

  storageKey: string | undefined = spectreThemeStorageKey

  private systemQuery: MediaQueryList | undefined

  private readonly sync = (): void => {
    this.checked = isDarkTheme()
  }

  private readonly handleStorage = (event: StorageEvent): void => {
    if (
      event.key !== this.resolvedStorageKey ||
      (event.newValue !== 'light' && event.newValue !== 'dark')
    ) {
      return
    }
    document.documentElement.dataset.spectreTheme = event.newValue
    this.sync()
  }

  private readonly handleThemeChange = (event: Event): void => {
    if (!(event.target instanceof HTMLInputElement)) {
      return
    }
    const theme = event.target.checked ? 'dark' : 'light'
    document.documentElement.dataset.spectreTheme = theme
    try {
      localStorage.setItem(this.resolvedStorageKey, theme)
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the
      // choice then lasts for this page only.
    }
    document.dispatchEvent(new Event(themeChangeEvent))
  }

  private get resolvedStorageKey(): string {
    return this.storageKey?.trim() || spectreThemeStorageKey
  }

  protected override get forwardedAriaLabel(): string | undefined {
    const own = super.forwardedAriaLabel
    if (own || this.forwardedAriaLabelledBy || this.label) {
      return own
    }
    return this.textContent?.trim() ? undefined : 'Dark theme'
  }

  override connectedCallback(): void {
    super.connectedCallback()
    this.addEventListener('change', this.handleThemeChange)
    document.addEventListener(themeChangeEvent, this.sync)
    window.addEventListener('storage', this.handleStorage)
    if (typeof matchMedia === 'function') {
      this.systemQuery = matchMedia('(prefers-color-scheme: dark)')
      this.systemQuery.addEventListener('change', this.sync)
    }
    this.sync()
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('change', this.handleThemeChange)
    document.removeEventListener(themeChangeEvent, this.sync)
    window.removeEventListener('storage', this.handleStorage)
    this.systemQuery?.removeEventListener('change', this.sync)
    this.systemQuery = undefined
  }
}

// An inline `<head>` script body that applies a saved choice before first
// paint, so the page never flashes the OS theme first.
export function getSpectreThemeScript(
  storageKey: string = spectreThemeStorageKey
): string {
  const key = JSON.stringify(storageKey).replace(/</g, '\\u003c')
  return `(()=>{try{const t=localStorage.getItem(${key});if(t==='light'||t==='dark')document.documentElement.dataset.spectreTheme=t}catch{}})()`
}

export function defineSpectreThemeSwitch(
  tagName = 'sp-theme-switch'
): typeof SpectreThemeSwitchElement {
  const existingElement = customElements.get(tagName)

  if (existingElement) {
    return existingElement as unknown as typeof SpectreThemeSwitchElement
  }

  customElements.define(tagName, SpectreThemeSwitchElement)
  return SpectreThemeSwitchElement
}
