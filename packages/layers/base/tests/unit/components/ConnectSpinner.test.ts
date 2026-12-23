import { describe, test, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ConnectSpinner } from '#components'

describe('ConnectSpinner Component', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  test('renders as an absolute positioned spinner by default', async () => {
    const wrapper = await mountSuspended(ConnectSpinner)

    const spinner = wrapper.find('svg')
    expect(spinner.exists()).toBe(true)
    expect(spinner.classes()).toContain('absolute')

    expect(document.body.querySelector('.spinner')).toBeNull()
  })

  test('renders as a fixed overlay when overlay prop is true', async () => {
    const wrapper = await mountSuspended(ConnectSpinner, {
      props: {
        fullscreen: true
      },
      attachTo: document.body
    })

    expect(wrapper.html()).toContain('<!--teleport start-->')
    expect(wrapper.html()).toContain('<!--teleport end-->')
    const htmlSvg = wrapper.find('svg')
    expect(htmlSvg.exists()).toBe(false)

    const overlayDiv = document.body.querySelector('.fixed.inset-0')
    const spinnerSvg = document.body.querySelector('svg.spinner.fixed')

    expect(overlayDiv).not.toBeNull()
    expect(spinnerSvg).not.toBeNull()

    expect(overlayDiv?.classList.contains('bg-gray-100')).toBe(true)

    wrapper.unmount()
  })

  test('does not render when overlay prop is false', async () => {
    const wrapper = await mountSuspended(ConnectSpinner, {
      props: {
        fullscreen: false
      }
    })

    const spinner = wrapper.find('svg')
    expect(spinner.exists()).toBe(true)
    expect(spinner.classes()).toContain('absolute')

    expect(document.body.querySelector('.spinner')).toBeNull()
  })

  test('inline spinner is a labelled status', async () => {
    const wrapper = await mountSuspended(ConnectSpinner)

    const spinner = wrapper.find('svg')
    expect(spinner.attributes('role')).toBe('status')
    expect(spinner.attributes('aria-label')).toBe('Loading')
  })

  test('fullscreen spinner announces loading and makes the page behind it inert', async () => {
    const page = document.createElement('div')
    const button = document.createElement('button')
    page.appendChild(button)
    document.body.appendChild(page)
    button.focus()

    const wrapper = await mountSuspended(ConnectSpinner, {
      props: { fullscreen: true },
      attachTo: document.body
    })

    await nextTick()
    await nextTick()
    expect(document.body.querySelector('[role="status"]')?.textContent).toBe('Loading')
    expect(page.hasAttribute('inert')).toBe(true)
    document.body.querySelectorAll('[data-connect-spinner]').forEach((el) => {
      expect(el.hasAttribute('inert')).toBe(false)
    })

    // happy-dom keeps focus on an inert element: mimic the browser dropping it
    button.blur()
    wrapper.unmount()

    expect(page.hasAttribute('inert')).toBe(false)
    expect(document.activeElement).toBe(button)
  })
})
