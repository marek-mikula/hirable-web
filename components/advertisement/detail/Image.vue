<template>
  <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
    <div class="p-3 bg-gray-100 border-b border-gray-200">
      <h2 class="font-semibold text-gray-900">
        {{ $t('model.advertisement.image') }}
      </h2>
    </div>
    <div class="bg-gray-50 flex items-center justify-center min-h-24">
      <CommonSpinner
        v-if="isLoading"
        variant="primary"
        size="size-8"
      />
      <img
        v-else-if="imageUrl"
        :src="imageUrl"
        :alt="alt"
        class="max-h-80 w-full object-contain"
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
