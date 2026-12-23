<script setup lang="ts">
const mainId = 'connect-main'
const mainRef = useTemplateRef<HTMLElement>('main')
</script>

<template>
  <div class="app-container">
    <!-- click handler, not the hash: a hash navigation would re-run route middleware -->
    <a
      :href="`#${mainId}`"
      data-testid="connect-skip-link"
      :class="[
        'sr-only focus:not-sr-only focus:absolute focus:left-1/2 focus:top-2 focus:z-50 focus:-translate-x-1/2',
        'focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-neutral-highlighted',
        'focus:outline-2 focus:outline-offset-2 focus:outline-secondary'
      ]"
      @click.prevent="mainRef?.focus()"
    >
      {{ $t('connect.label.skipToMain') }}
    </a>
    <slot name="header">
      <ConnectHeader />
    </slot>
    <slot name="banner">
      <ConnectSystemBanner />
    </slot>
    <slot name="breadcrumb">
      <ConnectBreadcrumb />
    </slot>
    <main
      :id="mainId"
      ref="main"
      tabindex="-1"
      class="app-body focus:outline-none"
    >
      <slot name="bottomHeaders" />
      <div class="app-body px-2 sm:px-4">
        <slot name="body">
          <div class="app-inner-container grow flex flex-col overflow-clip">
            <slot />
          </div>
        </slot>
      </div>
    </main>
    <slot name="topFooters" />
    <slot name="footer">
      <ConnectFooter />
    </slot>
  </div>
</template>
