const POINTER_FOCUS_ATTR = 'data-connect-pointer-focus'
const TEXT_FIELD = 'input, textarea, [contenteditable]'

// Flags <html> while the last interaction was a pointer, for the `keyboard-focus` variant
export default defineNuxtPlugin({
  name: 'connect-focus-source-plugin',
  parallel: true,
  setup() {
    const root = document.documentElement
    const options = { capture: true, passive: true }

    document.addEventListener('pointerdown', () => root.setAttribute(POINTER_FOCUS_ATTR, ''), options)
    document.addEventListener('keydown', (e) => {
      // typing in a field is not navigation
      const isTyping = e.key !== 'Tab' && e.target instanceof Element && e.target.matches(TEXT_FIELD)
      if (!isTyping) {
        root.removeAttribute(POINTER_FOCUS_ATTR)
      }
    }, options)
  }
})
