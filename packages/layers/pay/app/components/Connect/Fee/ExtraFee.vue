<script setup lang="ts">
const { t } = useI18n()

const props = defineProps<{ description: string, fee: number, showFeeValue: boolean }>()

const itemFee = computed(() => {
  const total = props.fee.toFixed(2)
  if (total === '0.00') {
    return t('connect.label.noFee')
  }
  return `$${total}`
})
</script>

<template>
  <div class="flex justify-between pl-9 pr-3 py-3">
    <dt class="font-bold text-highlighted">
      {{ description }}
    </dt>
    <dd class="text-highlighted">
      <template v-if="showFeeValue">
        {{ itemFee }}
      </template>
      <template v-else>
        <span aria-hidden="true">$ -</span>
        <span class="sr-only">{{ $t('connect.label.notYetCalculated') }}</span>
      </template>
    </dd>
  </div>
</template>
