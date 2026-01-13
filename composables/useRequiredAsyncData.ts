import type { Ref } from 'vue'

export const useRequiredAsyncData = async <T>(
  key: MaybeRefOrGetter<string>,
  handler: () => Promise<T>,
) => {
  const { data, error, refresh } = await useAsyncData<T>(key, handler)

  if (error.value) {
    throw createError({ ...error.value, fatal: true })
  }

  return {
    data: data as Ref<T>,
    refresh,
  }
}
