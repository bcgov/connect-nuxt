<script setup lang="ts">
const { t } = useI18n()
const {
  feeOptions,
  fees,
  placeholderFeeItem,
  total,
  totalServiceFees,
  totalFutureEffectiveFees,
  totalPriorityFees,
  totalProcessingFees,
  totalGst,
  totalPst,
  userSelectedPaymentMethod,
  allowedPaymentMethods,
  userPaymentAccount,
  allowAlternatePaymentMethod,
  loading
} = storeToRefs(useConnectFeeStore())

const isPlaceholderActive = ref(false)

watch(fees, (v) => {
  if (v && (Object.keys(v).length > 0)) {
    isPlaceholderActive.value = false
  } else {
    isPlaceholderActive.value = true
  }
}, { immediate: true, deep: true })

const feeItems = computed<ConnectFeeItem[]>(() => {
  if (!isPlaceholderActive.value) {
    return Object.values(fees.value)
  }
  return [placeholderFeeItem.value]
})

const serviceFee = computed(() => {
  return isPlaceholderActive.value
    ? placeholderFeeItem.value.serviceFees
    : totalServiceFees.value
})

// folding stuff
const folded = ref(false)

// below the two-column breakpoint (lg) of ConnectLayoutPayBody
const isFoldable = useMediaQuery('(max-width: 1023.98px)')
const bodyId = useId()
watch(isFoldable, (val) => {
  if (!val) {
    folded.value = false
  }
})

const toggleFolded = () => {
  if (isFoldable.value) {
    folded.value = !folded.value
  }
}

const showSkeleton = computed(() => loading.value && !isPlaceholderActive.value)

const getItemFee = (feeItem: ConnectFeeItem) => {
  const total = (feeItem.filingFees * (feeItem.quantity || 1)).toFixed(2)
  if (feeItem.waived || total === '0.00') {
    return t('connect.label.noFee')
  }
  return `$${total}`
}
</script>

<template>
  <div
    data-testid="fee-widget"
    class="z-10 rounded bg-white lg:shadow-sm"
  >
    <h2>
      <UButton
        v-if="isFoldable"
        class="flex w-full bg-brand py-2 pl-3 text-lg font-bold transition-all"
        :class="folded ? 'rounded' : 'rounded-b-none rounded-t'"
        :aria-expanded="!folded"
        :aria-controls="bodyId"
        :label="$t('connect.label.feeSummary')"
        @click="toggleFolded"
      >
        <template #trailing>
          <div class="flex grow justify-end pr-1">
            <UIcon
              class="size-7"
              :name="folded ? 'i-mdi-chevron-down' : 'i-mdi-chevron-up'"
            />
          </div>
        </template>
      </UButton>
      <span
        v-else
        class="flex w-full items-center rounded-t bg-brand py-2 pl-3 pr-7 text-lg font-bold text-white"
      >
        {{ $t('connect.label.feeSummary') }}
      </span>
    </h2>
    <ConnectTransitionCollapse>
      <div v-if="!folded" :id="bodyId">
        <dl class="divide-y divide-line-muted text-sm">
          <div v-if="showSkeleton" class="flex justify-between p-3">
            <dt class="w-1/2 max-w-[150px]">
              <USkeleton class="h-5" />
            </dt>
            <dd class="w-1/4 max-w-[100px]">
              <USkeleton class="h-5" />
            </dd>
          </div>
          <template v-else>
            <div
              v-for="feeItem in feeItems"
              :key="feeItem.filingTypeCode"
              data-testid="fee-item"
              class="flex justify-between p-3"
            >
              <dt>
                <span class="flex items-center gap-1 font-bold text-highlighted">{{ feeItem.label }}</span>
                <span
                  v-if="feeItem.quantity !== undefined && feeItem.quantityDesc"
                  class="block pl-4 text-neutral-toned"
                >
                  x {{ feeItem.quantity }} {{ feeItem.quantityDesc }}
                </span>
              </dt>
              <dd class="text-highlighted whitespace-nowrap">
                <template v-if="feeItem.isPlaceholder">
                  <span aria-hidden="true">$ -</span>
                  <span class="sr-only">{{ $t('connect.label.notYetCalculated') }}</span>
                </template>
                <template v-else>
                  {{ getItemFee(feeItem) }}
                </template>
              </dd>
            </div>
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showFutureEffectiveFee || (!!feeOptions.showAllActiveFees && totalFutureEffectiveFees)"
              data-testid="future-effective-fee"
              :description="$t('connect.label.futureEffectiveFee')"
              :fee="totalFutureEffectiveFees"
              show-fee-value
            />
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showPriorityFee || (!!feeOptions.showAllActiveFees && totalPriorityFees)"
              data-testid="priority-fee"
              :description="$t('connect.label.priorityFee')"
              :fee="totalPriorityFees"
              show-fee-value
            />
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showProcessingFee || (!!feeOptions.showAllActiveFees && totalProcessingFees)"
              data-testid="processing-fee"
              :description="$t('connect.label.processingFee')"
              :fee="totalProcessingFees"
              show-fee-value
            />
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showServiceFee || (!!feeOptions.showAllActiveFees && serviceFee)"
              data-testid="service-fee"
              :description="$t('connect.label.serviceFee')"
              :fee="serviceFee"
              show-fee-value
            />
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showPst || (!!feeOptions.showAllActiveFees && totalPst)"
              data-testid="pst-fee"
              :description="$t('connect.label.pst')"
              :fee="totalPst"
              show-fee-value
            />
            <ConnectFeeExtraFee
              v-if="!!feeOptions.showGst || (!!feeOptions.showAllActiveFees && totalGst)"
              data-testid="gst-fee"
              :description="$t('connect.label.gst')"
              :fee="totalGst"
              show-fee-value
            />
          </template>
          <!-- live region: the total is read out once it is calculated, and when it changes -->
          <div
            data-testid="total-fee"
            class="flex flex-row items-end justify-between p-3"
            aria-live="polite"
            aria-atomic="true"
          >
            <dt :class="showSkeleton ? 'w-1/3 max-w-[100px]' : 'mb-1 text-base font-bold text-highlighted'">
              <USkeleton v-if="showSkeleton" class="h-8" />
              <template v-else>
                {{ $t("connect.label.totalFees") }}
              </template>
            </dt>
            <dd :class="showSkeleton ? 'w-1/3 max-w-[100px]' : 'flex items-end text-neutral'">
              <USkeleton v-if="showSkeleton" class="h-8" />
              <template v-else>
                <span class="mb-1">{{ $t("connect.label.cad") }}</span>
                <b class="ml-[5px] flex items-end text-2xl text-black">
                  <template v-if="isPlaceholderActive">
                    <span aria-hidden="true">$ -</span>
                    <span class="sr-only">{{ $t('connect.label.notYetCalculated') }}</span>
                  </template>
                  <template v-else>
                    {{ `$${total.toFixed(2)}` }}
                  </template>
                </b>
              </template>
            </dd>
          </div>
        </dl>
        <USelect
          v-if="allowAlternatePaymentMethod && allowedPaymentMethods.length > 1"
          v-model="userSelectedPaymentMethod"
          :items="allowedPaymentMethods"
          variant="none"
          :content="{ sideOffset: -1 }"
          :ui="{
            base: 'rounded-none px-4 py-2 w-full focus-visible:ring-2 focus-visible:ring-primary',
            content: 'rounded-t-none',
            trailingIcon: 'ml-auto',
            itemTrailingIcon: 'hidden'
          }"
        >
          <span class="text-xs text-left">
            {{
              $t(`connect.payMethod.text.${userSelectedPaymentMethod}`, {
                account: userPaymentAccount?.cfsAccount?.bankAccountNumber }
              )
            }}
          </span>
        </USelect>
      </div>
    </ConnectTransitionCollapse>
  </div>
</template>
