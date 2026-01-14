<template>
  <FormBasicSelect
    v-model="locale"
    name="locale"
    :options="options"
  />
</template>

<script setup lang="ts">
const { locales, locale: currentLocale, setLocale } = useI18n()
const moment = useMoment()

const options = useLocaleOptions()

const locale = ref<string>(currentLocale.value)

watch(() => locale.value, (code) => {
  const selectedLocale = locales.value.find(item => item.code === code)

  if (selectedLocale) {
    void setLocale(selectedLocale.code)
    moment.locale(selectedLocale.code)
  }
})
</script>
