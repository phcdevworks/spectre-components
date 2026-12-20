import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import {
  defineSpectreComponents,
  spectreIconBoxVariants,
  spectreSectionBackgrounds,
  spectreSurfaceGradients
} from '../src'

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

describe('spectre-ui 5.13.0 parity', () => {
  beforeAll(() => {
    defineSpectreComponents()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('exports the new allowlist values', () => {
    expect(spectreIconBoxVariants).toContain('brand')
    expect(spectreSurfaceGradients).toContain('wash')
    expect(spectreSectionBackgrounds).toEqual(['plain', 'wash'])
  })

  it('sp-button forwards flat and leaves it off by default', async () => {
    const root = await mount(
      '<sp-button variant="cta" flat>Go</sp-button><sp-button>Go</sp-button>'
    )
    const [flat, plain] = root.querySelectorAll('[data-sp-button-native]')
    expect(flat?.className).toContain('sp-btn--flat')
    expect(plain?.className).not.toContain('sp-btn--flat')
    expect(root.querySelector('sp-button')?.hasAttribute('flat')).toBe(true)
  })

  it('sp-button keeps flat on a link button', async () => {
    const root = await mount(
      '<sp-button href="/start" variant="primary" flat>Start</sp-button>'
    )
    const link = root.querySelector('a[data-sp-button-native]')
    expect(link?.className).toContain('sp-btn--flat')
  })

  it('sp-icon-box accepts the brand variant', async () => {
    const root = await mount('<sp-icon-box variant="brand"></sp-icon-box>')
    const box = root.querySelector('sp-icon-box') as Updatable & {
      variant: string
    }
    expect(box.variant).toBe('brand')
    expect(root.querySelector('.sp-iconbox--brand')).not.toBeNull()
  })

  it('sp-surface paints the wash gradient', async () => {
    const root = await mount(
      '<sp-surface gradient="wash"><p>Hello</p></sp-surface>'
    )
    expect(classesOf(root, '[data-sp-surface-native]')).toContain(
      'sp-bg-gradient-wash'
    )
  })

  it('sp-section forwards background="wash"', async () => {
    const root = await mount(
      '<sp-section background="wash" hero="lg"><p>x</p></sp-section>'
    )
    const section = classesOf(root, '[data-sp-section-native]')
    expect(section).toContain('sp-bg-gradient-wash')
    expect(section).toContain('sp-section--hero-lg')
  })

  it('sp-section paints nothing for plain, omitted, or unknown backgrounds', async () => {
    const root = await mount(
      '<sp-section background="plain"><p>a</p></sp-section>' +
        '<sp-section><p>b</p></sp-section>' +
        '<sp-section background="glow"><p>c</p></sp-section>'
    )
    const sections = root.querySelectorAll('[data-sp-section-native]')
    for (const section of Array.from(sections)) {
      expect(section.className).not.toContain('wash')
    }
    const [plain, , unknown] = Array.from(
      root.querySelectorAll('sp-section')
    ) as Array<Updatable & { background?: string }>
    expect(plain?.background).toBe('plain')
    expect(unknown?.background).toBeUndefined()
    expect(unknown?.hasAttribute('background')).toBe(false)
  })
})
