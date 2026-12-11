import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { defineSpectreComponents, getCodeTokenClasses } from '../src'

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

describe('spectre-ui 5.12.0 parity', () => {
  beforeAll(() => {
    defineSpectreComponents()
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('sp-stack accepts the xxs and xs gaps without warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const root = await mount(
      '<sp-stack gap="xxs"><span>a</span></sp-stack><sp-stack gap="xs"><span>b</span></sp-stack>'
    )
    const [xxs, xs] = root.querySelectorAll('[data-sp-stack-native]')
    expect(xxs?.className).toContain('sp-stack--gap-xxs')
    expect(xs?.className).toContain('sp-stack--gap-xs')
    expect(warn).not.toHaveBeenCalled()
  })

  it('sp-stack warns on an unsupported gap and keeps the md fallback', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const root = await mount('<sp-stack gap="tiny"><span>a</span></sp-stack>')
    const stack = root.querySelector('sp-stack') as Updatable & { gap: string }
    expect(stack.gap).toBe('md')
    expect(warn).toHaveBeenCalledOnce()
    expect(String(warn.mock.calls[0]?.[0])).toContain('"tiny"')
  })

  it('sp-stack does not warn when gap is omitted', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    await mount('<sp-stack><span>a</span></sp-stack>')
    expect(warn).not.toHaveBeenCalled()
  })

  it('sp-list-group forwards inset="none", alone and with flush', async () => {
    const root = await mount(
      '<sp-list-group inset="none"><sp-list-group-item>One</sp-list-group-item></sp-list-group>' +
        '<sp-list-group inset="none" flush><sp-list-group-item>One</sp-list-group-item></sp-list-group>'
    )
    const [plainList, flushList] = root.querySelectorAll(
      '[data-sp-list-group-native]'
    )
    const plain = plainList?.className ?? ''
    expect(plain).toContain('sp-list-group--inset-none')
    expect(plain).not.toContain('sp-list-group--flush')
    const flush = flushList?.className ?? ''
    expect(flush).toContain('sp-list-group--inset-none')
    expect(flush).toContain('sp-list-group--flush')
  })

  it('sp-list-group keeps padded items by default and drops unknown insets', async () => {
    const root = await mount(
      '<sp-list-group inset="wide"><sp-list-group-item>One</sp-list-group-item></sp-list-group>'
    )
    const group = root.querySelector('sp-list-group') as Updatable & {
      inset?: string
    }
    expect(group.inset).toBeUndefined()
    expect(classesOf(root, '[data-sp-list-group-native]')).not.toContain(
      'inset'
    )
  })

  it('sp-container forwards align="start" and drops unknown values', async () => {
    const root = await mount(
      '<sp-container align="start" max-width="prose"><p>x</p></sp-container>'
    )
    expect(classesOf(root, '[data-sp-container-native]')).toContain(
      'sp-container--align-start'
    )

    const container = root.querySelector('sp-container') as Updatable & {
      align?: string
    }
    container.setAttribute('align', 'end')
    await container.updateComplete
    expect(container.align).toBeUndefined()
    expect(classesOf(root, '[data-sp-container-native]')).not.toContain(
      'sp-container--align'
    )
  })

  it('sp-surface paints the action gradient over a solid fallback', async () => {
    const root = await mount(
      '<sp-surface surface="inverse" gradient="action"><sp-text variant="onGradientAction">Hi</sp-text></sp-surface>'
    )
    const surface = classesOf(root, '[data-sp-surface-native]')
    expect(surface).toContain('sp-bg-gradient-action')
    expect(surface).toContain('inverse')
    expect(classesOf(root, '[data-sp-text-native]')).toContain(
      'sp-text--on-gradient-action'
    )
  })

  it('sp-surface drops an unknown gradient', async () => {
    const root = await mount('<sp-surface gradient="sunset">x</sp-surface>')
    const surface = root.querySelector('sp-surface') as Updatable & {
      gradient?: string
    }
    expect(surface.gradient).toBeUndefined()
    expect(classesOf(root, '[data-sp-surface-native]')).not.toContain(
      'gradient'
    )
  })

  it('re-exports getCodeTokenClasses', () => {
    expect(getCodeTokenClasses({ role: 'keyword' })).toContain(
      'sp-code-token--keyword'
    )
  })

  it('sp-button passes inner-class utilities to the native button', async () => {
    const root = await mount(
      '<sp-button variant="cta" inner-class="sp-shadow-none">Go</sp-button>'
    )
    const button = root.querySelector('sp-button button')
    expect(button?.className).toContain('sp-btn--cta')
    expect(button?.className).toContain('sp-shadow-none')
  })
})

describe('reflected attributes read by the spectre-ui pre-upgrade rules', () => {
  beforeAll(() => {
    defineSpectreComponents()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  const cases: [tag: string, props: Record<string, unknown>][] = [
    ['sp-nav', { accent: 'bottom', accentColor: 'brand' }],
    ['sp-stack', { direction: 'horizontal', gap: 'lg' }],
    ['sp-grid', { gap: 'lg', columnGap: 'sm', rowGap: 'xl' }],
    ['sp-section', { spacing: 'lg', hero: 'md', attached: true, gap: 'lg' }],
    ['sp-container', { padding: 'lg', maxWidth: 'prose' }],
    ['sp-text', { size: 'lg', level: 'h2' }],
    ['sp-button', { size: 'lg', fullWidth: true }],
    ['sp-logo-cloud', { size: 'lg' }]
  ]

  const attributeFor = (prop: string): string =>
    prop.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

  it.each(cases)('%s reflects its layout attributes', async (tag, props) => {
    const element = document.createElement(tag) as Updatable
    Object.assign(element, props)
    document.body.append(element)
    await element.updateComplete

    for (const [prop, value] of Object.entries(props)) {
      const attribute = attributeFor(prop)
      if (value === true) {
        expect(element.hasAttribute(attribute), `${tag}[${attribute}]`).toBe(
          true
        )
      } else {
        expect(element.getAttribute(attribute), `${tag}[${attribute}]`).toBe(
          String(value)
        )
      }
    }
  })

  it('sp-dropdown leaves the trigger child on slot="trigger"', async () => {
    const root = await mount(
      '<sp-dropdown><button slot="trigger">Menu</button><a href="#">One</a></sp-dropdown>'
    )
    expect(root.querySelector('[slot="trigger"]')?.textContent).toBe('Menu')
  })
})
