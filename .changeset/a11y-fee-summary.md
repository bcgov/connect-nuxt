---
'@sbc-connect/nuxt-pay': minor
---

Accessibility (applies to every app on the layer):

- `ConnectLayoutPayBody`: the fee summary column is an `<aside>` named "Fee Summary", and the two-column layout now starts at 1024px (`lg`), not 768px (`md`). Below that the fee summary sits under the content.
- `ConnectFeeWidget`: "Fee Summary" is an `<h2>`. It holds a toggle button only below 1024px, where the widget folds, and the toggle has `aria-expanded` / `aria-controls`. Above that it is plain text (it was a button with `role="title"`). Tests that find the title by `getByRole('button')` at desktop width need `getByRole('heading')`.
- `ConnectFeeWidget` / `ConnectFeeExtraFee`: fees are a description list (`<dl>`, `<dt>` label, `<dd>` amount). `ConnectFeeExtraFee` now renders `<dt>` / `<dd>` and must sit inside a `<dl>`. A fee not yet calculated hides "$ -" from screen readers and reads "Not yet calculated". The total is a polite live region, so it is read out when it is calculated or changes.
