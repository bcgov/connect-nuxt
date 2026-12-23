<script lang="ts">
// shared by every fullscreen spinner: the page stays inert until the last one is gone
let fullscreenCount = 0
let inertedElements: Element[] = []
let focusedBefore: HTMLElement | null = null

function addPageInert() {
  fullscreenCount++
  if (fullscreenCount > 1) {
    return
  }
  focusedBefore = document.activeElement as HTMLElement | null
  inertedElements = [...document.body.children]
    .filter(el => !el.hasAttribute('inert') && !el.hasAttribute('data-connect-spinner'))
  inertedElements.forEach(el => el.setAttribute('inert', ''))
}

function removePageInert() {
  fullscreenCount = Math.max(fullscreenCount - 1, 0)
  if (fullscreenCount > 0) {
    return
  }
  inertedElements.forEach(el => el.removeAttribute('inert'))
  inertedElements = []
  // inert drops focus to the body: hand it back
  if (focusedBefore?.isConnected && document.activeElement === document.body) {
    focusedBefore.focus()
  }
  focusedBefore = null
}
</script>

<script setup lang="ts">
const {
  fullscreen = false,
  size = 75
} = defineProps<{
  fullscreen?: boolean
  size?: number
}>()

const spinnerStyle = computed(() => ({
  '--spinner-size': `${size}px`,
  '--spinner-margin': `${size / -2}px`
}))

let pageInert = false
function syncPageInert(inert: boolean) {
  if (inert === pageInert) {
    return
  }
  pageInert = inert
  if (inert) {
    addPageInert()
  } else {
    removePageInert()
  }
}

// set after mount: screen readers announce a change to a status region, not one that arrives already filled
const statusText = ref('')
const { t } = useI18n()

onMounted(async () => {
  syncPageInert(fullscreen)
  await nextTick()
  statusText.value = t('connect.label.loading')
})
watch(() => fullscreen, syncPageInert)
onBeforeUnmount(() => syncPageInert(false))
</script>

<template>
  <!-- eslint-disable tailwindcss/no-custom-classname -->
  <Teleport v-if="fullscreen" to="body">
    <div data-connect-spinner class="fixed inset-0 z-[999] h-screen w-screen bg-gray-100 opacity-50" />
    <span
      data-connect-spinner
      role="status"
      class="sr-only"
    >{{ statusText }}</span>
    <svg
      data-connect-spinner
      class="spinner fixed"
      viewBox="0 0 50 50"
      :style="spinnerStyle"
      aria-hidden="true"
    >
      <circle
        class="path"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke-width="5"
      />
    </svg>
  </Teleport>
  <svg
    v-else
    class="spinner absolute"
    viewBox="0 0 50 50"
    :style="spinnerStyle"
    role="status"
    :aria-label="$t('connect.label.loading')"
  >
    <circle
      class="path"
      cx="25"
      cy="25"
      r="20"
      fill="none"
      stroke-width="5"
    />
  </svg>
</template>

<style scoped>
  .spinner {
    animation: rotate 1.5s linear infinite;
    z-index: 10000;
    top: 50%;
    left: 50%;
    margin-top: var(--spinner-margin, -37.5px);
    margin-left: var(--spinner-margin, -37.5px);
    width: var(--spinner-size, 75px);
    height: var(--spinner-size, 75px);
    transform-origin: 50% 50%;
  }

  .spinner .path {
    stroke: #1669bb;
    stroke-linecap: round;
    animation: dash 1.25s ease-in-out infinite;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 150;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -35;
    }
    100% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -124;
    }
  }
</style>
