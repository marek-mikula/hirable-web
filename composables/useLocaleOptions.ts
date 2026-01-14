import type { SelectOption } from '~/types/common'

export const useLocaleOptions = (): SelectOption[] => {
  const { locales } = useI18n()

  return locales.value.map(locale => ({
    value: locale.code,
    label: locale.name ?? locale.code,
  }))
}
