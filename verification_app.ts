import '@phcdevworks/spectre-tokens/index.css'
import '@phcdevworks/spectre-ui/index.css'

import { html, render } from 'lit'
import { defineSpectreComponents } from './src'

defineSpectreComponents()

const template = html`
  <section>
    <h2>sp-button</h2>
    <div class="row">
      <sp-button
        variant="primary"
        title="Submit your data"
        name="submit-btn"
        value="save"
      >
        Button with Title
      </sp-button>
      <sp-button variant="primary" loading loading-label="Processing...">
        Content to be preserved
      </sp-button>
    </div>
  </section>

  <section>
    <h2>sp-input</h2>
    <div class="row">
      <sp-input placeholder="Pill Input" pill></sp-input>
      <sp-input value="Success state" success title="Success input"></sp-input>
      <sp-input value="Loading state" loading title="Loading input"></sp-input>
    </div>
  </section>

  <section>
    <h2>sp-select</h2>
    <div class="row">
      <sp-select name="plan">
        <option value="free">Free</option>
        <option value="pro" selected>Pro</option>
      </sp-select>
      <sp-select name="state" invalid>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </sp-select>
      <sp-select name="size" loading>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
      </sp-select>
    </div>
  </section>

  <section>
    <h2>sp-textarea</h2>
    <div class="row">
      <sp-textarea placeholder="Standard Textarea"></sp-textarea>
      <sp-textarea placeholder="Disabled Textarea" disabled></sp-textarea>
      <sp-textarea
        placeholder="Readonly Textarea"
        readonly
        value="Read only content"
      ></sp-textarea>
      <sp-textarea placeholder="Invalid Textarea" invalid></sp-textarea>
    </div>
  </section>

  <section>
    <h2>sp-label</h2>
    <div class="row">
      <sp-label for="verification-name">Project name</sp-label>
      <sp-input id="verification-name" value="Spectre Components"></sp-input>
    </div>
  </section>

  <section>
    <h2>sp-checkbox</h2>
    <div class="row">
      <sp-checkbox label="Accept terms" name="terms"></sp-checkbox>
      <sp-checkbox label="Subscribe to updates" checked></sp-checkbox>
      <sp-checkbox label="Required option" invalid required></sp-checkbox>
      <sp-checkbox>
        <span>Accept <strong>Rich Terms</strong></span>
      </sp-checkbox>
    </div>
  </section>

  <section>
    <h2>sp-radio</h2>
    <div class="row">
      <sp-radio label="Free" name="plan" value="free"></sp-radio>
      <sp-radio label="Pro" name="plan" value="pro" checked></sp-radio>
      <sp-radio label="Enterprise" name="plan" value="enterprise"></sp-radio>
      <sp-radio name="plan" value="rich">
        <span>Custom <strong>Pro</strong> Plan</span>
      </sp-radio>
    </div>
  </section>

  <section>
    <h2>sp-fieldset</h2>
    <sp-fieldset legend="Contact preferences" aria-describedby="contact-help">
      <div class="row">
        <sp-checkbox label="Email updates" name="contact-email"></sp-checkbox>
        <sp-checkbox label="Product news" name="contact-news"></sp-checkbox>
      </div>
      <p id="contact-help">Choose how you would like to hear from us.</p>
    </sp-fieldset>

    <sp-fieldset legend="  ">
      <p>
        This fieldset has a whitespace legend and should not render a legend
        tag.
      </p>
    </sp-fieldset>

    <sp-fieldset legend="Autofocus Fieldset" autofocus>
      <p>This fieldset should have autofocus.</p>
    </sp-fieldset>
  </section>

  <section>
    <h2>sp-badge</h2>
    <div class="row">
      <sp-badge variant="primary">New</sp-badge>
      <sp-badge variant="danger">3</sp-badge>
      <sp-badge variant="success" loading>Syncing</sp-badge>
    </div>
  </section>

  <section>
    <h2>sp-tag</h2>
    <div class="row">
      <sp-tag>Default</sp-tag>
      <sp-tag variant="success">Active</sp-tag>
      <sp-tag aria-label="Featured item">Featured</sp-tag>
    </div>
  </section>

  <section>
    <h2>sp-card / sp-pricing-card</h2>
    <div class="row">
      <sp-card>
        <h3>Card title</h3>
        <p>Card body content.</p>
      </sp-card>
      <sp-card interactive>
        <h3>Interactive card</h3>
        <a href="#">View details</a>
      </sp-card>
      <sp-pricing-card>
        <h3>Pro plan</h3>
        <p>$19/mo</p>
      </sp-pricing-card>
    </div>
  </section>

  <section>
    <h2>sp-alert</h2>
    <div class="row">
      <sp-alert variant="info">Heads up — this is an alert.</sp-alert>
      <sp-alert variant="danger">Something went wrong.</sp-alert>
    </div>
  </section>

  <section>
    <h2>sp-testimonial</h2>
    <div class="row">
      <sp-testimonial>
        <blockquote>Great product.</blockquote>
        <cite>Jane Doe</cite>
      </sp-testimonial>
    </div>
  </section>

  <section>
    <h2>sp-avatar / sp-icon-box / sp-rating / sp-spinner</h2>
    <div class="row">
      <sp-avatar aria-label="Bradley Potts">BP</sp-avatar>
      <sp-icon-box aria-label="Feature icon">
        <svg width="24" height="24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
        </svg>
      </sp-icon-box>
      <sp-rating></sp-rating>
      <sp-rating value="4" label="4 out of 5 stars"></sp-rating>
      <sp-spinner></sp-spinner>
    </div>
  </section>

  <section>
    <h2>Layout: sp-container / sp-grid / sp-section / sp-stack</h2>
    <sp-container max-width="prose">
      <sp-section>
        <sp-stack direction="horizontal" align="center">
          <sp-badge variant="primary">A</sp-badge>
          <sp-badge variant="secondary">B</sp-badge>
          <sp-badge variant="success">C</sp-badge>
        </sp-stack>
        <sp-grid columns="3" gap="md">
          <sp-card><p>Grid item 1</p></sp-card>
          <sp-card><p>Grid item 2</p></sp-card>
          <sp-card><p>Grid item 3</p></sp-card>
        </sp-grid>
      </sp-section>
    </sp-container>
  </section>

  <section>
    <h2>sp-text</h2>
    <sp-text level="h1">Heading 1</sp-text>
    <sp-text level="h2">Heading 2</sp-text>
    <sp-text level="p">Default paragraph text</sp-text>
    <sp-text level="span" variant="muted">Muted inline text</sp-text>
    <sp-text variant="brand" size="lg">Brand-colored large text</sp-text>
    <sp-text family="mono" size="sm">Monospace small text</sp-text>
  </section>

  <section>
    <h2>sp-nav / sp-nav-item</h2>
    <sp-nav aria-label="Primary navigation" bordered>
      <sp-nav-item href="#home">Home</sp-nav-item>
      <sp-nav-item href="#about">About</sp-nav-item>
      <sp-nav-item dropdown label="Products">
        <a href="#components">Components</a>
        <a href="#tokens">Tokens</a>
      </sp-nav-item>
    </sp-nav>
  </section>

  <section>
    <h2>sp-sidebar / sp-sidebar-toggle</h2>
    <sp-sidebar-toggle for="verification-sidebar"></sp-sidebar-toggle>
    <sp-sidebar id="verification-sidebar" hide-toggle>
      <sp-sidebar-link data-verify="sidebar-link" href="#dashboard" active
        >Dashboard</sp-sidebar-link
      >
      <sp-sidebar-link href="#settings">Settings</sp-sidebar-link>
      <sp-sidebar-link href="#billing" level="child">Billing</sp-sidebar-link>
    </sp-sidebar>
  </section>

  <section>
    <h2>sp-dropdown / sp-tooltip / sp-modal / sp-toast</h2>
    <sp-dropdown data-verify="dropdown" accent="top">
      <span slot="trigger">Account</span>
      <a href="#profile">Profile</a>
      <a href="#settings">Settings</a>
    </sp-dropdown>
    <sp-tooltip data-verify="tooltip" placement="bottom">
      <sp-button variant="ghost">Hover for help</sp-button>
      <span slot="tooltip">Opens the help center</span>
    </sp-tooltip>
    <sp-button
      variant="secondary"
      @click=${() => {
        const modal = document.querySelector('[data-verify="modal"]')
        if (modal) (modal as HTMLElement & { open: boolean }).open = true
      }}
      >Open modal</sp-button
    >
    <sp-modal
      data-verify="modal"
      aria-label="Confirm deletion"
      @sp-close=${(event: Event) => {
        ;(event.currentTarget as HTMLElement & { open: boolean }).open = false
      }}
    >
      <p>Delete this item?</p>
      <sp-button variant="danger">Delete</sp-button>
    </sp-modal>
    <sp-toast data-verify="toast" variant="success">Settings saved.</sp-toast>
    <sp-toast variant="warning" accent="left" accent-color="warning"
      >Session expires soon.</sp-toast
    >
  </section>

  <section>
    <h2>sp-alert (dismissible / icon)</h2>
    <sp-alert variant="brand" dismissible>
      <svg slot="icon" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6" />
      </svg>
      A new version is available.
    </sp-alert>
  </section>

  <section>
    <h2>sp-tabs / sp-tab-panel</h2>
    <sp-tabs aria-label="Account settings">
      <sp-tab-panel label="Profile">Profile settings</sp-tab-panel>
      <sp-tab-panel label="Security">Security settings</sp-tab-panel>
      <sp-tab-panel label="Billing" disabled>Billing settings</sp-tab-panel>
    </sp-tabs>
    <sp-tabs variant="pill" vertical aria-label="Vertical pills">
      <sp-tab-panel label="One">First panel</sp-tab-panel>
      <sp-tab-panel label="Two">Second panel</sp-tab-panel>
    </sp-tabs>
  </section>

  <section>
    <h2>sp-accordion / sp-accordion-item</h2>
    <sp-accordion data-verify="accordion">
      <sp-accordion-item label="Shipping" open
        >Ships in 2 days.</sp-accordion-item
      >
      <sp-accordion-item label="Returns">30 day returns.</sp-accordion-item>
      <sp-accordion-item label="Warranty" disabled>One year.</sp-accordion-item>
    </sp-accordion>
  </section>

  <section>
    <h2>sp-breadcrumb</h2>
    <sp-breadcrumb data-verify="breadcrumb">
      <a href="#home">Home</a>
      <a href="#library">Library</a>
      <span>Data</span>
    </sp-breadcrumb>
  </section>

  <section>
    <h2>sp-list-group / sp-list-group-item</h2>
    <sp-list-group
      data-verify="list-group"
      accent="left"
      aria-label="Mailboxes"
    >
      <sp-list-group-item href="#inbox" active>Inbox</sp-list-group-item>
      <sp-list-group-item interactive>Archive</sp-list-group-item>
      <sp-list-group-item interactive disabled>Spam</sp-list-group-item>
    </sp-list-group>
  </section>

  <section>
    <h2>sp-offcanvas</h2>
    <sp-offcanvas data-verify="offcanvas" label="Filters" placement="end">
      <p>Filter content</p>
      <sp-button slot="footer" variant="primary">Apply</sp-button>
    </sp-offcanvas>
  </section>

  <section>
    <h2>sp-carousel</h2>
    <sp-carousel data-verify="carousel" aria-label="Featured">
      <sp-card><p>Slide one</p></sp-card>
      <sp-card><p>Slide two</p></sp-card>
      <sp-card><p>Slide three</p></sp-card>
    </sp-carousel>
  </section>

  <section>
    <h2>sp-table</h2>
    <sp-table data-verify="table" striped hoverable aria-label="Team">
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ada</td>
            <td>Engineer</td>
          </tr>
          <tr>
            <td>Grace</td>
            <td>Admiral</td>
          </tr>
        </tbody>
      </table>
    </sp-table>
  </section>

  <section>
    <h2>sp-pagination</h2>
    <sp-pagination total="20" page="10"></sp-pagination>
  </section>

  <section>
    <h2>sp-stepper</h2>
    <sp-stepper data-verify="stepper" aria-label="Checkout" current="1">
      <span>Cart</span>
      <span>Shipping</span>
      <span>Payment</span>
    </sp-stepper>
  </section>
  <section>
    <h2>Form controls: sp-switch / sp-range / sp-file-input</h2>
    <sp-switch data-verify="switch" checked>Email alerts</sp-switch>
    <sp-range data-verify="range" aria-label="Volume" value="25"></sp-range>
    <sp-file-input aria-label="Attachment"></sp-file-input>
  </section>

  <section>
    <h2>sp-input-group</h2>
    <sp-input-group data-verify="input-group" aria-label="Handle">
      <span slot="addon">@</span>
      <input aria-label="Username" />
      <button type="button">Check</button>
    </sp-input-group>
  </section>

  <section>
    <h2>sp-choice-card</h2>
    <sp-choice-card name="ship" value="std" checked
      >Standard shipping</sp-choice-card
    >
    <sp-choice-card name="ship" value="exp">Express shipping</sp-choice-card>
  </section>

  <section>
    <h2>sp-progress</h2>
    <sp-progress
      data-verify="progress"
      label="Uploading"
      value="40"
    ></sp-progress>
    <sp-progress
      aria-label="Loading"
      indeterminate
      variant="info"
    ></sp-progress>
  </section>

  <section>
    <h2>sp-popover</h2>
    <sp-popover data-verify="popover" label="Details">
      <span slot="trigger">Info</span>
      <p>Popover body</p>
    </sp-popover>
  </section>

  <section>
    <h2>sp-datepicker</h2>
    <sp-datepicker data-verify="datepicker" value="2026-09-15"></sp-datepicker>
  </section>

  <section>
    <h2>sp-external-auth-button / sp-card-bleed / sp-prose</h2>
    <sp-external-auth-button>Continue with Example</sp-external-auth-button>
    <sp-card>
      <sp-card-bleed edges="top" padded><p>Bleed band</p></sp-card-bleed>
      <p>Card body</p>
    </sp-card>
    <sp-prose
      ><h3>Prose</h3>
      <p>Body with <code>code</code>.</p></sp-prose
    >
  </section>

  <section>
    <h2>sp-logo-cloud</h2>
    <sp-logo-cloud data-verify="logo-cloud" size="sm" muted>
      <a href="#a" aria-label="Partner A"
        ><svg viewBox="0 0 10 10" aria-hidden="true">
          <circle cx="5" cy="5" r="5" fill="currentColor" /></svg
      ></a>
      <a href="#b" aria-label="Partner B"
        ><svg viewBox="0 0 10 10" aria-hidden="true">
          <rect width="10" height="10" fill="currentColor" /></svg
      ></a>
    </sp-logo-cloud>
  </section>

  <section>
    <h2>sp-skeleton</h2>
    <div aria-busy="true" aria-label="Loading profile" role="region">
      <sp-grid data-verify="skeleton" columns="3" align="stretch">
        <sp-skeleton shape="circle"></sp-skeleton>
        <sp-skeleton shape="rect" animated></sp-skeleton>
        <sp-stack align="stretch" gap="sm">
          <sp-skeleton animated></sp-skeleton>
          <sp-skeleton></sp-skeleton>
          <sp-skeleton></sp-skeleton>
        </sp-stack>
      </sp-grid>
    </div>
  </section>

  <section>
    <h2>Layout fixes (spectre-ui 5.4.0)</h2>
    <sp-stack data-verify="stack-text"><p>Left-aligned text</p></sp-stack>
    <sp-grid data-verify="nested-grid" columns="3">
      <sp-grid columns="2" .span=${2}
        ><p>A</p>
        <p>B</p></sp-grid
      >
      <p>C</p>
    </sp-grid>
    <sp-stack data-verify="text-spans" gap="sm" align="stretch">
      <sp-text level="span" size="xs">First</sp-text>
      <sp-text level="span" size="xs">Second</sp-text>
    </sp-stack>
    <sp-section data-verify="hero-section" hero="sm" attached
      ><p>Hero band</p></sp-section
    >
    <sp-footer data-verify="footer-light" appearance="light" surface="subtle">
      <p>Light footer</p>
      <sp-footer-link data-verify="footer-link" href="#privacy"
        >Privacy</sp-footer-link
      >
      <sp-footer-link href="#terms" active>Terms</sp-footer-link>
      <sp-footer-link disabled>Archive</sp-footer-link>
      <sp-footer-chip data-verify="footer-chip">v1.28.0</sp-footer-chip>
    </sp-footer>
  </section>

  <section>
    <h2>Content recipes (spectre-ui 5.5.0)</h2>
    <sp-section-head data-verify="section-head" layout="split">
      <sp-text slot="eyebrow" size="sm" variant="accent" transform="uppercase"
        >Work</sp-text
      >
      <sp-text slot="title" level="h2" preset="heading" leading="tight"
        >Selected projects</sp-text
      >
      <sp-text preset="lead">Case studies from the last year.</sp-text>
      <sp-button slot="actions" variant="accentOutline">All work</sp-button>
    </sp-section-head>
    <sp-quote data-verify="quote" size="lg" surface="subtle" accent="mark">
      <p>They shipped the redesign in a week.</p>
      <span slot="name">Ada Lovelace</span>
      <span slot="role">CTO</span>
      <span slot="organization">Analytical Co</span>
    </sp-quote>
    <sp-grid data-verify="stats" columns="3">
      <sp-stat
        >98<span slot="unit">%</span><span slot="label">Uptime</span></sp-stat
      >
      <sp-stat size="lg" align="center"
        >4<span slot="unit">x</span><span slot="label">Faster</span></sp-stat
      >
      <sp-stat align="end">120<span slot="unit">k+</span></sp-stat>
    </sp-grid>
    <sp-stepper data-verify="stepper-tone" current="1" tone="accent">
      <span>Brief</span>
      <span>Build</span>
      <span>Launch</span>
    </sp-stepper>
    <sp-prose data-verify="prose-markers" accent-markers
      ><ul>
        <li>Accent markers</li>
      </ul></sp-prose
    >
  </section>

  <section>
    <h2>Recipe parity (spectre-ui 5.7.0)</h2>
    <sp-text
      data-verify="text-57"
      size="9xl"
      font-size="48"
      tracking="tight"
      balance
      >Balanced display line</sp-text
    >
    <sp-text tabular-nums>0123456789</sp-text>
    <sp-grid data-verify="grid-responsive" columns='{"base":1,"md":2,"lg":4}'>
      <div>One</div>
      <div>Two</div>
      <div>Three</div>
      <div>Four</div>
    </sp-grid>
    <p>
      Read the
      <sp-link
        data-verify="link"
        href="#"
        decoration="thick"
        underline-offset="lg"
        >docs</sp-link
      >.
    </p>
    <sp-divider data-verify="divider"></sp-divider>
    <sp-surface
      data-verify="surface"
      surface="inverse"
      as="section"
      inner-class="sp-p-8"
    >
      <sp-text variant="onInverse">Inverse surface</sp-text>
      <sp-link href="#" tone="onInverse" current>Current page</sp-link>
    </sp-surface>
    <ul>
      <sp-surface as="li" surface="subtle" hover>Hoverable item</sp-surface>
      <sp-surface as="li" surface="subtle" selected>Selected item</sp-surface>
    </ul>
  </section>

  <section>
    <h2>Patterns and theme (spectre-ui 5.11.0)</h2>
    <sp-surface
      data-verify="pattern"
      surface="subtle"
      inner-class="sp-relative sp-p-8"
    >
      <sp-pattern
        pattern="dots"
        fade="radial"
        variant="actionRail"
        shimmer
        inner-class="sp-absolute sp-inset-0"
      ></sp-pattern>
      <sp-shimmer-text level="p" size="5xl" gradient>404</sp-shimmer-text>
    </sp-surface>
    <sp-text pretty break-anywhere family="heading">Wordmark</sp-text>
    <sp-prose link-tone="action"
      ><p>A <a href="#">plain link</a>.</p></sp-prose
    >
    <sp-theme-switch data-verify="theme-switch" size="sm"></sp-theme-switch>
  </section>

  <section>
    <h2>Action colour (spectre-ui 5.10.0)</h2>
    <sp-button variant="action">Primary action</sp-button>
    <sp-button variant="actionOutline">Outline action</sp-button>
    <sp-button variant="actionGhost">Ghost action</sp-button>
    <sp-switch data-verify="switch-action" tone="action" checked
      >Action switch</sp-switch
    >
    <sp-text variant="action">Action text</sp-text>
    <sp-link href="#" tone="action">Action link</sp-link>
    <sp-card accent="left" accent-color="action">Action rail card</sp-card>
    <sp-nav aria-label="Action nav" link-tone="action" accent="bottom">
      <a href="#" aria-current="page">Home</a>
      <a href="#">Docs</a>
    </sp-nav>
    <sp-footer
      data-verify="footer-action"
      accent="top"
      accent-color="action"
      link-tone="action"
    >
      <a href="#">Footer link</a>
    </sp-footer>
  </section>
`

render(template, document.body)
