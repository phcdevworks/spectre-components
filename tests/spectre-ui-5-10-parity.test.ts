import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { defineSpectreComponents } from '../src'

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

describe('spectre-ui 5.10.0 parity', () => {
  beforeAll(() => {
    defineSpectreComponents()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('sp-button accepts the actionOutline and actionGhost variants', async () => {
    const root = await mount(
      '<sp-button variant="actionOutline">A</sp-button><sp-button variant="actionGhost">B</sp-button>'
    )
    const buttons = root.querySelectorAll('button')
    expect(buttons[0]?.className).toContain('sp-btn--action-outline')
    expect(buttons[1]?.className).toContain('sp-btn--action-ghost')
  })

  it('sp-card accepts the action accent colour', async () => {
    const root = await mount(
      '<sp-card accent="left" accent-color="action">Body</sp-card>'
    )
    expect(classesOf(root, '[data-sp-card-native]')).toContain(
      'sp-card--accent-action'
    )
  })

  it('sp-footer accepts the action accent colour and link tone', async () => {
    const root = await mount(
      '<sp-footer accent="top" accent-color="action" link-tone="action"></sp-footer>'
    )
    const classes = classesOf(root, '[data-sp-footer-native]')
    expect(classes).toContain('sp-footer--accent-action')
    expect(classes).toContain('sp-footer--links-action')

    const footer = root.querySelector('sp-footer') as Updatable & {
      linkTone?: string
    }
    footer.setAttribute('link-tone', 'loud')
    await footer.updateComplete
    expect(footer.linkTone).toBeUndefined()
    expect(classesOf(root, '[data-sp-footer-native]')).not.toContain(
      'sp-footer--links-action'
    )
  })

  it('sp-nav accepts the action link tone and drops unknown tones', async () => {
    const root = await mount('<sp-nav link-tone="action"></sp-nav>')
    expect(classesOf(root, 'nav')).toContain('sp-nav--links-action')

    const nav = root.querySelector('sp-nav') as Updatable & {
      linkTone?: string
    }
    nav.setAttribute('link-tone', 'loud')
    await nav.updateComplete
    expect(nav.linkTone).toBeUndefined()
    expect(classesOf(root, 'nav')).not.toContain('sp-nav--links-action')
  })

  it('sp-nav still rejects the action accent colour', async () => {
    const root = await mount(
      '<sp-nav accent="top" accent-color="action"></sp-nav>'
    )
    const nav = root.querySelector('sp-nav') as Updatable & {
      accentColor?: string
    }
    expect(nav.accentColor).toBeUndefined()
  })

  it('sp-switch accepts the action tone and falls back to default', async () => {
    const root = await mount('<sp-switch tone="action"></sp-switch>')
    expect(classesOf(root, 'input')).toContain('sp-switch--action')

    const control = root.querySelector('sp-switch') as Updatable & {
      tone?: string
    }
    control.setAttribute('tone', 'loud')
    await control.updateComplete
    expect(control.tone).toBe('default')
    expect(classesOf(root, 'input')).not.toContain('sp-switch--action')
  })

  it('sp-text accepts the action variant', async () => {
    const root = await mount('<sp-text variant="action">Mark</sp-text>')
    expect(root.innerHTML).toContain('sp-text--action')
  })

  it('sp-link accepts the action tone', async () => {
    const root = await mount('<sp-link href="/" tone="action">Go</sp-link>')
    expect(classesOf(root, 'a')).toContain('sp-link--action')
  })
})
