import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ConnectFieldset } from '#components'

describe('ConnectFieldset.vue', () => {
  it('is described by its description', async () => {
    const wrapper = await mountSuspended(ConnectFieldset, {
      props: { label: 'Folio', description: 'For your own tracking.' }
    })

    const describedBy = wrapper.find('fieldset').attributes('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(wrapper.find(`[id="${describedBy}"]`).text()).toBe('For your own tracking.')
  })

  it('is described by the description slot', async () => {
    const wrapper = await mountSuspended(ConnectFieldset, {
      props: { label: 'Folio' },
      slots: { description: '<p>Slot description</p>' }
    })

    const describedBy = wrapper.find('fieldset').attributes('aria-describedby')
    expect(wrapper.find(`[id="${describedBy}"]`).text()).toBe('Slot description')
  })

  it('has no aria-describedby without a description', async () => {
    const wrapper = await mountSuspended(ConnectFieldset, { props: { label: 'Folio' } })

    expect(wrapper.find('fieldset').attributes('aria-describedby')).toBeUndefined()
  })
})
