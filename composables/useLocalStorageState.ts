import type { Ref } from 'vue'

export const useLocalStorageState = <T extends object>(key: MaybeRefOrGetter<string>, defaultValue: T): Ref<T> => {
  const state = ref(defaultValue) as Ref<T>

  function restore(): void {
    try {
      const storedValue = localStorage.getItem(toValue(key))

      if (storedValue !== null) {
        Object.assign(state.value, JSON.parse(storedValue) as Partial<T>)
      }
    }
    catch {
      // the storage may be unavailable or contain an invalid value, defaults are used then
    }
  }

  function persist(value: T): void {
    try {
      localStorage.setItem(toValue(key), JSON.stringify(value))
    }
    catch {
      // the storage may be unavailable or full, the state lives only in memory then
    }
  }

  onMounted(() => {
    restore()

    watch(state, persist, { deep: true })
  })

  return state
}
