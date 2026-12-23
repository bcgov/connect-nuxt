---
'@sbc-connect/nuxt-base': minor
---

Accessibility (applies to every app on the layer):

- `ConnectLayout`: adds a "Skip to Main Content" link as the first tab stop; `<main>` gets `id="connect-main"` and `tabindex="-1"`. The `bottomHeaders` slot (tombstone) now renders inside `<main>`, and the body padding (`px-2 sm:px-4`) moves from `<main>` to an inner wrapper so the tombstone band stays full width. Check CSS or tests that target `main` directly. `<main>` now starts above the tombstone, so `scrollIntoView` on `main` lands higher.
- Focus ring: 2px, brand blue (`#003366`), 2px offset on buttons (every variant), links, list-style checkboxes and the `bcGov` input, input menu, select, select menu and textarea variants, which now show a full ring as well as the bottom line. On text fields (input, input menu, textarea) the ring shows for keyboard focus only: a click or tap shows the bottom line alone. This uses the new `keyboard-focus:` Tailwind variant and a client plugin that sets `data-connect-pointer-focus` on `<html>` after a pointer press and removes it on Tab or a key press outside a text field. `secondary` buttons and breadcrumb links keep a white ring for dark backgrounds; the header logo and footer links move from a 2px box-shadow ring to the same white outline with a 2px offset. These theme entries win over a consuming layer's or app's own `app.config` `compoundVariants` for the same utilities (layer arrays merge after the consumer's): override at the call site or with `!`. The `outline-{color}/100` safelist is removed.
- `ConnectButtonControl`: disabled and loading buttons are `aria-disabled="true"` with their click blocked, not natively `disabled`, so they stay in the tab order and a clicked button keeps focus while it loads (`aria-busy="true"`). Tests asserting the `disabled` attribute on these buttons need `aria-disabled`. Buttons with `to` / `href` are unchanged.
- `ConnectSpinner`: the fullscreen spinner announces "Loading" (`role="status"`) and makes the page behind it `inert`, returning focus when it closes; the inline spinner is a labelled status.
- `ConnectPageSection`: the heading no longer wraps a `<div>`, and its icon is `aria-hidden`.
- `ConnectAddressDisplay`: one `<address>` with `<br>` between lines; each line keeps `data-testid="address-line"` (now a `<span>`).
- `ConnectBreadcrumb`: the last crumb has `aria-current="page"` (it was only set when the crumb had a `to` matching the route).
- `ConnectFooter`: the nav is named "Footer" (`connect.footer.navLabel`, was "Useful Links").
