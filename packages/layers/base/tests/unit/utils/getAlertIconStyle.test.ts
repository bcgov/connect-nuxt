import { describe, it, expect } from 'vitest'

describe('getAlertIconStyle', () => {
  it('should return no style when unset, so the inherited value applies', () => {
    expect(getAlertIconStyle()).toBeUndefined()
  })

  it('should turn the icon off when false', () => {
    expect(getAlertIconStyle(false)).toEqual({ '--connect-error-icon': '0' })
  })

  it('should turn the icon on when true', () => {
    expect(getAlertIconStyle(true)).toEqual({ '--connect-error-icon': '1' })
  })
})
