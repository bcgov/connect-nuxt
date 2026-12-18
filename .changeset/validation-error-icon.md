---
'@sbc-connect/nuxt-base': minor
'@sbc-connect/nuxt-forms': minor
---

Validation errors: Prefix error messages with a red caution icon (`error-message-icon` class), in the `UFormField` error slot, the `ConnectFieldset` / `ConnectFormFieldWrapper` error message and the `ConnectButtonControl` alert text. On by default; set the `--connect-error-icon` CSS variable to `0` to turn it off. `ConnectButtonControl` buttons and groups take an optional `alertIcon` to switch the icon on their own alert text. Alert text under a button now wraps at the button's width instead of widening the button. It also has `role="alert"`, matching the group alert text.
