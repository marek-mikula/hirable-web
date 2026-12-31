<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <h2 class="text-section font-semibold text-content">
        {{ $t('model.advertisement.image') }}
      </h2>
    </div>
    <div class="bg-raised flex items-center justify-center min-h-24">
      <CommonSpinner
        v-if="isLoading"
        variant="primary"
        size="size-8"
      />
      <img
        v-else-if="imageUrl"
        :src="imageUrl"
        :alt="alt"
        class="max-h-80 w-full bg-paper object-contain"
      >
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { File } from '~/repositories/resources'

const props = defineProps<{
  image: File
  alt: string
}>()

const api = useApi()

const imageUrl = ref<string | null>(null)
const isLoading = ref<boolean>(false)

async function loadImage(): Promise<void> {
  isLoading.value = true

  const result = await handle(() => api.file.show(props.image.id))

  isLoading.value = false

  if (!result.success) {
    return
  }

  imageUrl.value = URL.createObjectURL(result.result._data!)
}

function revokeImage(): void {
  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value)
  }

  imageUrl.value = null
}

onMounted(() => {
  void loadImage()
})

onBeforeUnmount(() => {
  revokeImage()
})
</script>
