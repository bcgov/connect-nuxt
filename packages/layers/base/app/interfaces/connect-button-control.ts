import type { ButtonProps } from '@nuxt/ui'

export interface ConnectButton extends ButtonProps {
  /** caution icon before this button's alertText: unset follows --connect-error-icon */
  alertIcon?: boolean
  alertText?: string
  removeAlertSpacing?: boolean
}

export interface ConnectButtonGroup {
  /** caution icon before the group's alertText: unset follows --connect-error-icon */
  alertIcon?: boolean
  alertText?: string
  buttons: ConnectButton[]
  class?: string
  stacked?: boolean
}

export interface ConnectButtonControl {
  leftGroup: ConnectButtonGroup
  rightGroup: ConnectButtonGroup
}

export interface ConnectButtonControlOptions {
  handleLoading: boolean
  clearAlertTextOnClick: boolean
}
