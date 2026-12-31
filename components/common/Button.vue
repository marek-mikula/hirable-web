<template>
  <button
    :class="classList"
    :type="type"
    :disabled="disabled || loading"
    @click="onClick"
  >
    <template v-if="label && icon">
      <CommonSpinner
        v-if="loading"
        :variant="spinnerVariant"
        :size="iconSize"
      />
      <component
        :is="icon"
        v-else
        :class="iconSize"
      />
      <span>{{ label }}</span>
    </template>

    <template v-else-if="label">
      <CommonSpinner
        v-if="loading"
        :variant="spinnerVariant"
        :size="iconSize"
      />
      <span v-if="loading">{{ $t('common.loading') }}</span>
      <span v-else>{{ label }}</span>
    </template>

    <template v-else-if="icon">
      <CommonSpinner
        v-if="loading"
        :variant="spinnerVariant"
        :size="iconSize"
      />
      <component
        :is="icon"
        v-else
        :class="iconSize"
      />
    </template>
  </button>
</template>

<script setup lang="ts">
import type { ButtonSize, ButtonType, ButtonVariant } from '~/types/components/common/button.types'
import type { AnyComponent } from '~/types/common'
import type { SpinnerVariant } from '~/types/components/common/spinner.types'
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(defineProps<{
  label?: string | number
  icon?: AnyComponent
  type?: ButtonType
  variant?: ButtonVariant
  size?: ButtonSize
  to?: RouteLocationRaw
  loading?: boolean
  disabled?: boolean
}>(), {
  type: 'button',
  variant: 'primary',
  size: 3,
  loading: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'click', event: Event): void
}>()

const spinnerVariant = computed<SpinnerVariant>(() => {
  return ['primary', 'danger', 'success'].includes(props.variant) ? 'solid' : 'secondary'
})

const iconSize = computed<string>(() => {
  return {
    1: 'size-3.5',
    2: 'size-4',
    3: 'size-4',
    4: 'size-4.5',
    5: 'size-4.5',
  }[props.size]
})

const classList = computed<string>(() => {
  const symmetrical = props.icon && !props.label

  const items = [
    'touch-target flex items-center justify-center gap-1.5 whitespace-nowrap rounded-control border font-medium transition-colors disabled:cursor-not-allowed',
  ]

  switch (props.size) {
    case 1:
      items.push('h-6 text-xs')
      items.push(symmetrical ? 'w-6' : 'px-2.25')
      break
    case 2:
      items.push('h-7 text-control')
      items.push(symmetrical ? 'w-7' : 'px-2.5')
      break
    case 3:
      items.push('h-8 text-control')
      items.push(symmetrical ? 'w-8' : 'px-3')
      break
    case 4:
      items.push('h-9 text-sm')
      items.push(symmetrical ? 'w-9' : 'px-3.5')
      break
    case 5:
      items.push('h-10 text-sm')
      items.push(symmetrical ? 'w-10' : 'px-4')
      break
  }

  if (props.disabled && !props.loading) {
    items.push(props.variant === 'blank' ? 'border-transparent text-subtle' : 'border-strong bg-raised text-subtle')

    return items.join(' ')
  }

  switch (props.variant) {
    case 'primary':
      items.push('border-transparent bg-primary text-on-solid hover:bg-primary-hover')
      break
    case 'secondary':
      items.push('border-strong bg-surface text-content hover:bg-raised')
      break
    case 'danger':
      items.push('border-transparent bg-danger-solid text-on-solid hover:bg-danger-solid-hover')
      break
    case 'success':
      items.push('border-transparent bg-success-solid text-on-solid hover:bg-success-solid-hover')
      break
    case 'dangerOutline':
      items.push('border-danger/30 text-danger hover:bg-danger/15')
      break
    case 'warningOutline':
      items.push('border-warning/35 text-warning hover:bg-warning/15')
      break
    case 'blank':
      items.push('border-transparent text-muted hover:bg-raised hover:text-content')
      break
  }

  return items.join(' ')
})

async function onClick(e: PointerEvent): Promise<void> {
  if (props.to) {
    await navigateTo(props.to)
  }

  emit('click', e)
}

onMounted(() => {
  if (!props.label && !props.icon) {
    throw new Error('Either label or icon must be set in Button.')
  }
})
</script>
