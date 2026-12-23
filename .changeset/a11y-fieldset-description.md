---
'@sbc-connect/nuxt-forms': patch
---

ConnectFieldset: fix the description id (it was the literal `descriptionId`, so `aria-describedby` pointed at nothing and every fieldset on a page shared one id). `aria-describedby` is now set only when there is a description.
