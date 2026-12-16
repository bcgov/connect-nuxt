/** Inline override of --connect-error-icon for one alert message: unset follows the inherited value. */
export function getAlertIconStyle(alertIcon?: boolean) {
  return alertIcon === undefined ? undefined : { '--connect-error-icon': alertIcon ? '1' : '0' }
}
