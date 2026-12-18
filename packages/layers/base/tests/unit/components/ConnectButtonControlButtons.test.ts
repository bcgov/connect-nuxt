import { describe, test, expect } from 'vitest'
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
})
