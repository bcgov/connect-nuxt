<script setup lang="ts">
const props = defineProps<{
  address: Partial<ConnectAddress>
  omitCountry?: boolean
  separateCity?: boolean
  textDecor?: boolean
}>()

const getAddressDisplayParts = (
  address: Partial<ConnectAddress>,
  separateCity = false,
  addTextDecor = false,
  omitCountry = false
): string[] => {
  const regionNamesInEnglish = new Intl.DisplayNames(['en'], { type: 'region' })
  const textDecor = addTextDecor ? ',' : ''

  const getLine1 = () => {
    return (
      address.street || [
        [address.unitNumber, address.streetNumber].filter(val => !!val).join('-'),
        address.streetName
      ].filter(val => !!val).join(' ') || ''
    ) + textDecor
  }

  const getLine2 = () => {
    return (address.streetAdditional || '') + textDecor
  }

  const getCity = () => {
    return (address.city || '') + textDecor
  }

  const getRegion = () => {
    return address.region
      ? address.region + (addTextDecor ? '\u00A0' : '')
      : ''
  }

  const getCountry = () => {
    try {
      return address.country && !omitCountry ? (regionNamesInEnglish.of(address.country) || address.country) : ''
    } catch {
      return address.country || ''
    }
  }
  return [
    getLine1(),
    getLine2(),
    separateCity ? getCity() : '',
    [!separateCity ? getCity() : '', getRegion(), address.postalCode].filter(val => !!val).join(' ') || '',
    getCountry()
  ].filter(val => !!val && val !== ',')
}

const addressDisplay = computed<string[]>(() =>
  getAddressDisplayParts(props.address, props.separateCity, props.textDecor, props.omitCountry)
)
</script>

<template>
  <div
    data-testid="address-display"
    class="flex flex-col gap-2"
  >
    <address class="not-italic">
      <template
        v-for="addressLine, i in addressDisplay"
        :key="addressLine + i"
      >
        <br v-if="i > 0">
        <span data-testid="address-line">{{ addressLine }}</span>
      </template>
    </address>
    <span
      v-if="address.locationDescription"
      data-testid="location-description"
      class="italic"
    >
      {{ address.locationDescription }}
    </span>
  </div>
</template>
