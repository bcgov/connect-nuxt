import { describe, test, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ConnectButtonControlButtons } from '#components'

describe('ConnectButtonControlButtons Component', () => {
  test('alert text carries the error icon class and follows the inherited setting by default', async () => {
    const wrapper = await mountSuspended(ConnectButtonControlButtons, {
      props: { position: 'left', buttons: [{ label: 'Save', alertText: 'Alert text' }] }
    })

    const alert = wrapper.find('span.text-error')
    expect(alert.text()).toBe('Alert text')
    expect(alert.classes()).toContain('error-message-icon')
    expect(alert.attributes('role')).toBe('alert')
    expect(alert.attributes('style')).toBeUndefined()
  })

  test.each([
    [false, '--connect-error-icon: 0;'],
    [true, '--connect-error-icon: 1;']
  ])('alertIcon %s overrides the icon setting for that button only', async (alertIcon, style) => {
    const wrapper = await mountSuspended(ConnectButtonControlButtons, {
      props: {
        position: 'left',
        buttons: [
          { label: 'Save', alertText: 'First alert', alertIcon },
          { label: 'Submit', alertText: 'Second alert' }
        ]
      }
    })

    const alerts = wrapper.findAll('span.text-error')
    expect(alerts[0]!.attributes('style')).toBe(style)
    expect(alerts[1]!.attributes('style')).toBeUndefined()
    // not passed through to the button element
    expect(wrapper.find('button').attributes('alerticon')).toBeUndefined()
  })

  test('a disabled button is aria-disabled, stays focusable and does not run its click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ConnectButtonControlButtons, {
      props: { position: 'left', buttons: [{ label: 'Save', disabled: true, onClick }] }
    })

    const button = wrapper.find('button')
    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('disabled')).toBeUndefined()
    expect(button.attributes('aria-busy')).toBeUndefined()
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
  })

  test('a loading button is aria-busy with a spinning icon and does not run its click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ConnectButtonControlButtons, {
      props: { position: 'left', buttons: [{ label: 'Save', loading: true, onClick }] }
    })

    const button = wrapper.find('button')
    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('aria-busy')).toBe('true')
    expect(button.attributes('disabled')).toBeUndefined()
    expect(button.find('.animate-spin').exists()).toBe(true)
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
  })

  test('an enabled button runs its click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ConnectButtonControlButtons, {
      props: { position: 'left', buttons: [{ label: 'Save', onClick }] }
    })

    const button = wrapper.find('button')
    expect(button.attributes('aria-disabled')).toBeUndefined()
    await button.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
  })
})
