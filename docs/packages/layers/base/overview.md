# Overview of @sbc-connect/nuxt-base
@sbc-connect/nuxt-base is a foundational Nuxt layer designed to provide a standardized set of configurations, components, and utilities for Connect applications.

## Included Features

### Configuration and Project Setup
This layer provides core configurations and setup elements, including:

- **Nuxt Modules:** Includes @nuxt/ui and @vueuse/nuxt modules.
- **Internationalization (i18n):** Pre-configured setup for multi-language support.
- **Base Alias:** Defines a `#base` alias to import from `base` from anywhere.
- **Runtime Configuration:** Minimum runtime configuration values.
- **Common Assets:** Common icons into the client bundle.
- **App Config:** Predefined NuxtUI defaults and custom Connect config

### BC Government Theme and Styling
Components for BC Government branding and styling:

- **BC Gov Theme:** Integration of the official BC Government theme.
- **Tailwind Presets:** Includes Tailwind CSS presets aligned with BC Gov design.
- **Branding:** Includes BC Gov logos, favicon, and BCSans font family with @font-face rules.

#### Validation Error Icon

Validation error messages are prefixed with a red caution icon (`mdi:alert`), so an error is not signalled by colour alone. The icon is drawn in CSS by the `error-message-icon` class and scales with the message's font size. It is applied to:

- every `UFormField` error (through the `formField` theme in the app config)
- the `ConnectFieldset` and `ConnectFormFieldWrapper` error message (`@sbc-connect/nuxt-forms`)
- the `ConnectButtonControl` alert text

The icon is on by default and controlled by the `--connect-error-icon` CSS variable (`0` = off, `1` or unset = on). To turn it off for a whole app, set the variable in the app's own CSS:

```css
:root {
  --connect-error-icon: 0;
}
```

The variable is inherited, so it can also be set on any element to turn the icon off (or back on) for one page, form or field:

```html
<UForm class="[--connect-error-icon:0]">
  ...
</UForm>
```

The `ConnectButtonControl` alerts can also be switched one at a time with `alertIcon`, on a button (the alert under that button) or on a group (the alert beside that group). Leave it unset to follow `--connect-error-icon`; `false` turns the icon off and `true` turns it on, whatever the variable says:

```ts
useConnectButtonControl().setButtonControl({
  leftGroup: { alertIcon: false, buttons: [{ label: 'Cancel' }] },
  rightGroup: {
    buttons: [
      { label: 'Save', alertIcon: false },
      { label: 'Submit' }
    ]
  }
})
```

To give a hand-rendered error message the same icon, add the class to the element that holds the text. Add `error-message-icon-inline` as well when the text is centred, so the icon stays attached to the first line when the message wraps:

```html
<p class="error-message-icon text-error" role="alert">
  {{ errorMessage }}
</p>
```

Notes:

- With the icon off, a `UFormField` error keeps its original text indent and looks as it did before the icon was added.
- Alert text under a `ConnectButtonControl` button takes the button's width, with or without the icon: a long alert wraps (centred, the icon staying with the first line) instead of widening the button. On a button that keeps its reserved alert spacing, a second line overflows that space; set `removeAlertSpacing` or shorten the text.
- A field-level `:ui="{ error: '...' }"` override keeps the icon. Overriding the whole `formField.slots.error` string in an app config drops it unless the override includes `error-message-icon`.
- A `UFormField` given an `#error` slot always renders its error element, so the icon shows even when there is no error. Turn the icon off on that field, or render the error without the slot.

### Dependencies

- [Iconify MDI Icons](https://www.npmjs.com/package/@iconify/icons-mdi)
- [Nuxt UI](https://ui.nuxt.com/)
- [Nuxt I18n](https://i18n.nuxtjs.org/)
- [Vueuse Core](https://vueuse.org/)
- [Vueuse Nuxt](https://nuxt.com/modules/vueuse)
- [Dompurify](https://github.com/cure53/DOMPurify)
- [ES Toolkit](https://es-toolkit.dev/)
- [LaunchDarkly SDK](https://launchdarkly.com/docs/sdk/client-side/vue)
- [Maska](https://beholdr.github.io/maska/v3/#/vue)
- [Luxon](https://moment.github.io/luxon/#/?id=luxon)

### Components

- ConnectAddressDisplay
- ConnectHeader
- ConnectHeaderLogoHomeLink
- ConnectHeaderWhatsNew
- ConnectHeaderWrapper
- ConnectI18nHelper
- ConnectLayout
- ConnectModal
- ConnectModalError
- ConnectSlideoverWhatsNew
- ConnectTransitionCollapse
- ConnectTransitionFade
- ConnectBCGovLogo
- ConnectBreadcrumb
- ConnectFooter
- ConnectInput
- ConnectInputDatePicker
- ConnectLocaleSelect
- ConnectPageSection
- ConnectSpinner
- ConnectSystemBanner
- ConnectTextarea
- ConnectTombstone
- ConnectContactDisplay

#### ConnectButtonControl

Manage a group of action buttons via composable, find an example [here](../../../../packages/layers/forms/.playground/app/pages/examples/components/ConnectButtonControl/Stacked.vue).

![Screenshot of ButtonControl component in stacked mode.](./img/button-control-stacked.png)

**Child Components**
- ConnectButtonControlWrapper
- ConnectButtonControlButtons

### Composables

- useConnectModal
- useConnectLaunchDarkly
- useConnectTombstone

#### useConnectButtonControl

Manage a group of action buttons via composable, find an example [here](../../../../packages/layers/base/.playground/app/pages/examples/components/ConnectButtonControl/Stacked.vue).

### Layouts

- ConnectBase

### Standardized Pages

- **App.vue:**: App.vue configured with `lang` and `dir` attributes.
- **Error.vue:** An Error.vue page to handle 404 and unhandled errors.
- **Loading Template:** An spa-loading-template.html for application initialization.

### Utils

- appendUrlParam
- logFetchError
- parseSpecialCharacters
- setBreadcrumbs
- getErrorStatus
- getErrorMessage

### Plugins

- [Maska](https://beholdr.github.io/maska/v3/#/vue) input masks.
- HTML sanitizer - `$sanitize` method or `v-sanitize` directive.
- `What's New` Status API items, configurable with App Config.

### App Config

Customize the Connect app with the following App Config options.

```typescript
connect?: {
  header?: {
    localeSelect?: boolean
    whatsNew?: boolean
  }
  footer?: {
    versions?: string[]
  }
}
```

### Page Meta

Additional page meta:

```typescript
{
  breadcrumbs?: ConnectBreadcrumb[]
  hideBreadcrumbs?: boolean
}
```