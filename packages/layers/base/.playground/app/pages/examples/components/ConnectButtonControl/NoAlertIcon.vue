<script setup lang="ts">
definePageMeta({
  breadcrumbs: [
    { label: 'Examples', to: '/' },
    { label: 'Connect Button Control Component (no alert icon)' }
  ]
})

const buttonControl = useConnectButtonControl()

const handleClick = async (position: 'left' | 'right', index: number) => {
  if (position === 'left') {
    await buttonControl.setAlertText('Alert text left side', 'left')
  } else if (index === 0) {
    await buttonControl.setAlertText('Alert text right side', 'right')
  } else {
    await buttonControl.setAlertText('Alert text underneath', 'right', index)
  }
}
// alertIcon: false removes the caution icon from that group's / button's alert text
buttonControl.setButtonControl({
  leftGroup: {
    alertIcon: false,
    buttons: [
      { label: 'Left 1', onClick: () => handleClick('left', 0) }
    ]
  },
  rightGroup: {
    alertIcon: false,
    buttons: [
      { label: 'Right 1', color: 'error', variant: 'outline', onClick: () => handleClick('right', 0) },
      {
        label: 'Right 2',
        alertIcon: false,
        color: 'success',
        trailingIcon: 'i-mdi-chevron-right',
        onClick: () => handleClick('right', 1)
      }
    ]
  }
})
</script>

<template>
  <div>
    <ConnectPageSection :heading="{ label: 'Connect Button Control (no alert icon example)' }">
      <div class="p-10 space-y-4">
        <p>
          Alert text is prefixed with a caution icon by default. Set `alertIcon: false` on a group or a button
          to show its alert text without the icon.
        </p>
        <ConnectButtonControl class="bg-shade-new" />
      </div>
    </ConnectPageSection>
  </div>
</template>
