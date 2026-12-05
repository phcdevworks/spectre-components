import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { defineSpectreComponents, getSpectreThemeScript } from '../src'

type Updatable = HTMLElement & {
  updateComplete: Promise<boolean>
}

async function mount(markup: string): Promise<HTMLElement> {
  const host = document.createElement('div')
  host.innerHTML = markup
  document.body.append(host)
  for (let pass = 0; pass < 3; pass++) {
    const elements = Array.from(host.querySelectorAll('*')).filter(
      (element): element is Updatable => 'updateComplete' in element
    )
    await Promise.all(elements.map((element) => element.updateComplete))
  }
  return host
}

function classesOf(root: ParentNode, selector: string): string {
  return root.querySelector(selector)?.className ?? ''
}

describe('spectre-ui 5.11.0 parity', () => {
  beforeAll(() => {
    defineSpectreComponents()
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete document.documentElement.dataset.spectreTheme
    localStorage.clear()
  })

  it('sp-text forwards pretty, break-anywhere, gradient, and the new roles', async () => {
    const root = await mount(
      '<sp-text pretty break-anywhere gradient family="heading" variant="actionRail">Hi</sp-text>'
    )
    const classes = classesOf(root, '[data-sp-text-native]')
    expect(classes).toContain('sp-text-pretty')
    expect(classes).toContain('sp-break-anywhere')
    expect(classes).toContain('sp-text-gradient')
    expect(classes).toContain('sp-text--heading')
    expect(classes).toContain('sp-text--action-rail')
  })

  it('sp-text accepts the body family', async () => {
    const root = await mount('<sp-text family="body">Hi</sp-text>')
    expect(classesOf(root, '[data-sp-text-native]')).toContain('sp-text--body')
  })

  it('sp-prose accepts the action link tone and drops unknown tones', async () => {
    const root = await mount('<sp-prose link-tone="action"><p>x</p></sp-prose>')
    expect(classesOf(root, '[data-sp-prose-native]')).toContain(
      'sp-prose--links-action'
    )

    const prose = root.querySelector('sp-prose') as Updatable & {
      linkTone?: string
    }
    prose.setAttribute('link-tone', 'loud')
    await prose.updateComplete
    expect(prose.linkTone).toBeUndefined()
    expect(classesOf(root, '[data-sp-prose-native]')).not.toContain(
      'sp-prose--links-action'
    )
  })

  it('sp-pattern renders a hidden decorative tile with every option', async () => {
    const root = await mount(
      '<sp-pattern pattern="grid" density="lg" weight="sm" opacity="strong" fade="topLeft" shimmer variant="actionRail"></sp-pattern>'
    )
    const native = root.querySelector('[data-sp-pattern-native]')
    expect(native?.getAttribute('aria-hidden')).toBe('true')
    const classes = native?.className ?? ''
    for (const expected of [
      'sp-pattern',
      'sp-pattern--grid',
      'sp-pattern--cell-lg',
      'sp-pattern--weight-sm',
      'sp-pattern--strong',
      'sp-fade--top-left',
      'sp-shimmer',
      'sp-text--action-rail'
    ]) {
      expect(classes).toContain(expected)
    }
  })

  it('sp-pattern falls back for unknown values and validates palette colours', async () => {
    const root = await mount(
      '<sp-pattern pattern="nope" density="huge" fade="middle" color="blue-500"></sp-pattern>'
    )
    const pattern = root.querySelector('sp-pattern') as Updatable & {
      color?: string
      density?: string
      fade?: string
      pattern?: string
    }
    expect(pattern.pattern).toBe('dots')
    expect(pattern.density).toBeUndefined()
    expect(pattern.fade).toBeUndefined()
    expect(classesOf(root, '[data-sp-pattern-native]')).toContain(
      'sp-text-blue-500'
    )

    pattern.setAttribute('color', 'bogus')
    await pattern.updateComplete
    expect(pattern.color).toBeUndefined()
    expect(classesOf(root, '[data-sp-pattern-native]')).not.toContain(
      'sp-text-bogus'
    )
  })

  it('sp-shimmer-text renders an inline span with the text shimmer', async () => {
    const root = await mount(
      '<sp-shimmer-text size="xl" gradient>404</sp-shimmer-text>'
    )
    const native = root.querySelector('[data-sp-text-native]')
    expect(native?.tagName).toBe('SPAN')
    expect(native?.className).toContain('sp-text-shimmer')
    expect(native?.className).toContain('sp-text-gradient')
    expect(native?.textContent).toBe('404')
  })

  it('sp-theme-switch sets, saves, and syncs the theme', async () => {
    document.documentElement.dataset.spectreTheme = 'light'
    const root = await mount(
      '<sp-theme-switch></sp-theme-switch><sp-theme-switch storage-key="spectre-theme"></sp-theme-switch>'
    )
    const inputs = root.querySelectorAll<HTMLInputElement>(
      '[data-sp-switch-native]'
    )
    expect(inputs[0]?.checked).toBe(false)
    expect(inputs[0]?.getAttribute('aria-label')).toBe('Dark theme')

    inputs[0]!.click()
    const switches = root.querySelectorAll<Updatable>('sp-theme-switch')
    await Promise.all(Array.from(switches, (el) => el.updateComplete))

    expect(document.documentElement.dataset.spectreTheme).toBe('dark')
    expect(localStorage.getItem('spectre-theme')).toBe('dark')
    expect(inputs[1]?.checked).toBe(true)
  })

  it('sp-theme-switch keeps a consumer label', async () => {
    const root = await mount(
      '<sp-theme-switch aria-label="Night mode"></sp-theme-switch><sp-theme-switch label="Dark"></sp-theme-switch>'
    )
    const inputs = root.querySelectorAll('[data-sp-switch-native]')
    expect(inputs[0]?.getAttribute('aria-label')).toBe('Night mode')
    expect(inputs[1]?.hasAttribute('aria-label')).toBe(false)
  })

  it('getSpectreThemeScript applies a saved theme and escapes the key', () => {
    localStorage.setItem('k', 'dark')
    new Function(getSpectreThemeScript('k'))()
    expect(document.documentElement.dataset.spectreTheme).toBe('dark')
    expect(getSpectreThemeScript('</script>')).not.toContain('</script>')
  })
})
