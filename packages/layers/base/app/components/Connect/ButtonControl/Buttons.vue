<script setup lang="ts">
defineProps<{ buttons: ConnectButton[], position: 'left' | 'right' }>()

const loadingIcon = useAppConfig().ui.icons.loading

// remove alertIcon, alertText and removeAlertSpacing from being added to button html attrs
const removeButtonAttrs = (button: ConnectButton) => {
  const newButton = { ...button }
  delete newButton['alertIcon']
  delete newButton['alertText']
  delete newButton['removeAlertSpacing']
  return newButton
}

// disabled / loading: aria-disabled and a blocked click, so the button keeps its focus and tab stop
const getButtonAttrs = (button: ConnectButton) => {
  const attrs = removeButtonAttrs(button)
  // links: left to UButton
  if (button.to || button.href || !(button.disabled || button.loading)) {
    return attrs
  }
  const blocked: Record<string, unknown> = {
    ...attrs,
    'disabled': false,
    'loading': false,
    'aria-disabled': 'true',
    'onClick': (event: Event) => event.preventDefault()
  }
  if (button.loading) {
    blocked['aria-busy'] = 'true'
    // same icon slot as UButton's own loading state
    const icon = button.loadingIcon || loadingIcon
    if (button.trailing && !button.leadingIcon) {
      blocked.trailingIcon = icon
      blocked.ui = { ...button.ui, trailingIcon: [button.ui?.trailingIcon, 'animate-spin'] }
    } else {
      blocked.leadingIcon = icon
      blocked.ui = { ...button.ui, leadingIcon: [button.ui?.leadingIcon, 'animate-spin'] }
    }
  }
  return blocked
}
</script>

<template>
  <div
    v-for="(button, i) in buttons"
    :key="`${position}-button-${i}`"
    data-testid="button-wrapper"
    class="flex flex-col grow"
  >
    <UButton
      class="grow px-7 py-3 mb-1 justify-center"
      v-bind="getButtonAttrs(button)"
    />
    <!-- contain-inline-size: alert text takes the button's width and never widens it -->
    <p :class="['contain-inline-size text-center', !button.removeAlertSpacing ? 'h-[1.25rem]' : '']">
      <span
        v-if="button.alertText"
        class="error-message-icon error-message-icon-inline text-error"
        role="alert"
        :style="getAlertIconStyle(button.alertIcon)"
      >{{ button.alertText }}</span>
    </p>
  </div>
</template>
