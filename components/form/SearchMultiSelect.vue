<template>
  <div class="space-y-2">
    <!-- label -->
    <FormLabel
      v-if="label"
      :input-id="inputId"
      :label="label"
      :required="required"
      class="block"
    />

    <!-- input wrapper -->
    <div class="space-x-2 flex items-center">
      <!-- main input element -->
      <div class="relative min-w-0 flex-1">
        <!-- select for native input validation -->
        <select
          v-model="model"
          class="absolute inset-0 size-full opacity-0"
          tabindex="-1"
          :required="required"
          :disabled="disabled"
          @focus="underlyingSelectFocused"
        >
          <option :value="model || 'none'">
            -
          </option>
        </select>

        <button
          :id="inputId"
          ref="buttonElement"
          :name="name"
          type="button"
          :class="[
            'field-control relative flex w-full items-center gap-1.5 pr-8 text-left',
            error ? 'field-control-error' : '',
          ]"
          :disabled="disabled"
          @click="toggle"
        >
          <!-- selected text -->
          <span class="block truncate flex-1">
            {{ selectedLabel ?? emptyLabel ?? $t('form.select.chooseOption') }}
          </span>

          <!-- selected options counter -->
          <span
            v-if="model.length > 1"
            v-tooltip="$t('form.select.numSelectedOptions')"
            class="rounded-full bg-raised px-2 text-xs font-medium text-muted"
          >
            {{ model.length }}
          </span>

          <!-- select-like icon -->
          <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronUpDownIcon :class="[error ? 'text-danger' : 'text-muted', 'size-5']" />
          </span>
        </button>
      </div>

      <slot name="after" />
    </div>

    <FormMessage
      :error="error"
      :hint="hint"
    />

    <teleport to="body">
      <ul
        v-if="opened"
        ref="listElement"
        class="floating-panel absolute z-[125] mt-1 max-h-60 w-full overflow-auto p-1.25 text-sm focus:outline-hidden"
        tabindex="-1"
        role="listbox"
      >
        <!-- search input element -->
        <li class="sticky -top-1.25 z-[125]">
          <input
            ref="searchElement"
            v-model="search"
            type="text"
            tabindex="0"
            name="q"
            :placeholder="minQuery ? $t('form.select.searchMin', { n: minQuery }) : $t('form.select.search')"
            class="sticky -top-1.25 z-[125] -mx-1.25 -mt-1.25 mb-1.25 block min-h-11 w-[calc(100%+0.625rem)] border-0 border-b border-strong bg-overlay px-3.5 py-2 text-base text-content focus:border-accent focus:outline-hidden focus:ring-0 lg:min-h-9 lg:text-control"
          >
        </li>

        <!-- create option -->
        <li
          v-if="allowCreate && search"
          class="group/option relative cursor-pointer select-none rounded-item px-2.5 py-3.25 pr-7 text-control text-muted hover:bg-raised hover:text-content lg:py-2"
          @click="handleCreate"
        >
          <span class="block">
            {{ $t('form.select.create', { item: search }) }}
          </span>
          <span class="absolute inset-y-0 right-0 flex items-center pr-2">
            <PlusIcon class="size-5" />
          </span>
        </li>

        <li
          v-if="! props.disableEmpty && model.length > 1 && !search"
          class="flex cursor-pointer select-none items-center gap-1.5 rounded-item px-2.5 py-3.25 pr-7 text-control text-muted hover:bg-raised hover:text-content lg:py-2"
          @click="unselectAll"
        >
          <XMarkIcon class="size-4" />
          <span>{{ $t('form.select.unselectAll') }}</span>
        </li>

        <li
          v-if="loading"
          class="px-2.5 py-2 text-control text-muted"
        >
          <CommonLoader />
        </li>

        <template v-else-if="options.length > 0">
          <li
            v-for="option in options"
            :key="option.value"
            class="group/option relative cursor-pointer select-none rounded-item px-2.5 py-3.25 pr-7 text-control text-muted hover:bg-raised hover:text-content lg:py-2"
            role="option"
            @click="handleClick(option)"
          >
            <slot
              name="option"
              :option="option"
              :is-selected="isSelected"
            >
              <span :class="[isSelected(option) ? 'font-medium text-content' : '', 'block']">
                {{ translateOption(option) }}
              </span>
            </slot>

            <!-- selected checkmark -->
            <span
              v-show="isSelected(option)"
              class="text-accent absolute inset-y-0 right-0 flex items-center pr-2"
            >
              <CheckIcon class="size-5" />
            </span>
          </li>
        </template>

        <!-- empty states, either for search or options -->
        <template v-else>
          <li
            v-if="search && (! minQuery || search.length >= minQuery)"
            class="px-2.5 py-2 text-control text-muted"
          >
            {{ $t('form.select.noOptionsQuery', { q: search }) }}
          </li>
          <li
            v-else
            class="px-2.5 py-2 text-control text-muted"
          >
            {{ $t('form.select.noOptions') }}
          </li>
        </template>
      </ul>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { XMarkIcon, CheckIcon, ChevronUpDownIcon, PlusIcon } from '@heroicons/vue/24/outline'
import type { SelectOption, SelectSearcher } from '~/types/common'
import { createPopper } from '@popperjs/core'
import type { Instance, Placement } from '@popperjs/core'
import type { SearchMultiSelectExpose } from '~/types/components/form/searchMultiSelect.types'

const props = withDefaults(defineProps<{
  name: string
  searcher: SelectSearcher
  options?: SelectOption[]
  label?: string
  id?: string
  hint?: string
  error?: string | null
  required?: boolean
  disabled?: boolean
  disableEmpty?: boolean
  disableAutofocus?: boolean
  disableScroll?: boolean
  max?: number
  allowCreate?: boolean
  minQuery?: number
  emptyLabel?: string
  placement?: Placement
}>(), {
  required: false,
  disabled: false,
  disableEmpty: false,
  disableAutofocus: false,
  disableScroll: false,
  allowCreate: false,
  placement: 'bottom',
})

const emit = defineEmits<{
  (e: 'create', value: string): void
  (e: 'change', value: (string | number)[], options: SelectOption[]): void
}>()

const buttonElement = ref<HTMLElement | null>(null)
const listElement = ref<HTMLElement | null>(null)
const searchElement = ref<HTMLElement | null>(null)

const opened = ref<boolean>(false)
const loading = ref<boolean>(false)
const popper = ref<Instance | null>(null)

const model = defineModel<(string | number)[]>({ default: () => [] })
const selectedOptions = ref<SelectOption[]>([])

const inputId = computed<string>(() => props.id || _.kebabCase(props.name))
const search = ref<null | string>(null)
const options = ref<SelectOption[]>(props.options ?? [])
const createdOptions = ref<SelectOption[]>([])

const selectedLabel = computed<string | null>(() => {
  if (selectedOptions.value.length === 0) {
    return null
  }

  return selectedOptions.value
    .map(option => translateOption(option))
    .join(', ')
})

function handleClickOutside(e: MouseEvent): void {
  const target = e.target as HTMLElement

  if (
    target !== listElement.value
    && target !== buttonElement.value
    && !listElement.value?.contains(target)
    && !buttonElement.value?.contains(target)
  ) {
    close()
  }
}

function handleEscape(e: KeyboardEvent): void {
  if (e.key === 'Escape' && opened.value) {
    close()
  }
}

function performSearch(q: string | null): void {
  // query does not satisfy the minQuery prop,
  // remove all options and keep only the selected one
  if (props.minQuery && (!q || q.length < props.minQuery)) {
    options.value = selectedOptions.value

    return
  }

  // start loading immediately, it
  // will end when debounced fn ends
  loading.value = true

  void debouncedHandleSearch(q)
}

async function handleSearch(q: string | null): Promise<void> {
  let newOptions = await loadOptions(q)

  // user already selected a value, and we need
  // to keep this value visible, prepend it to
  // the start of the list and filter duplicates
  // out of the API results
  if (selectedOptions.value.length > 0) {
    newOptions = [...selectedOptions.value, ...newOptions.filter(item => !selectedOptions.value.some(i => i.value === item.value))]
  }

  // prepend created options, so they
  // are not lost when searching, also
  // filter duplicates if any on created
  // options are selected
  if (createdOptions.value.length > 0) {
    newOptions = [...createdOptions.value.filter(item => !selectedOptions.value.some(i => i.value === item.value)), ...newOptions]
  }

  options.value = newOptions
}

const debouncedHandleSearch = _.debounce(handleSearch, 500)

async function loadOptions(q: string | null): Promise<SelectOption[]> {
  const result = await handle(async () => {
    return props.searcher(q)
  })

  loading.value = false

  return result.success ? result.result : []
}

function handleClick(option: SelectOption): void {
  const selected = isSelected(option)

  // cannot unselect the last item
  // if empty is disabled
  if (selected && props.disableEmpty && model.value.length === 1) {
    return
  }

  if (selected) {
    model.value = model.value.filter(item => item !== option.value)
    selectedOptions.value = selectedOptions.value.filter(item => item.value !== option.value)
  }
  else if (props.max && model.value.length >= props.max) {
    model.value = [...model.value.slice(1), option.value]
    selectedOptions.value = [...selectedOptions.value.slice(1), option]
  }
  else {
    model.value = [...model.value, option.value]
    selectedOptions.value = [...selectedOptions.value, option]
  }

  emit('change', model.value, selectedOptions.value)
}

function initPopper(): Instance {
  return createPopper(buttonElement.value!, listElement.value!, {
    placement: props.placement,
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, 5],
        },
      },
      {
        // this modifier handles the width
        // matching between the list and
        // the button
        name: 'width',
        enabled: true,
        phase: 'beforeWrite',
        fn({ state }) {
          state.styles.popper!.width = `${state.rects.reference.width}px`
        },
        effect({ state }) {
          state.elements.popper.style.width = `${buttonElement.value!.clientWidth}px`
        },
      },
    ],
  })
}

function toggle(): void {
  // user should not be able to toggle
  // the list when select is disabled
  if (props.disabled) {
    return
  }

  if (opened.value) {
    close()
  }
  else {
    open()
  }
}

function open(): void {
  // show list
  opened.value = true

  // add event listener for clicking outside
  document.addEventListener('click', handleClickOutside, true)

  // add event listener for esc key
  document.addEventListener('keydown', handleEscape, true)

  // wait for list to render and then
  // create popper instance and focus
  // search field if needed and scroll
  // to view
  void nextTick(() => {
    popper.value = initPopper()

    // focus search element if needed
    if (!props.disableAutofocus) {
      searchElement.value?.focus()
    }

    // scroll into view
    if (!props.disableScroll) {
      listElement.value?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  })
}

function close(): void {
  // close list
  opened.value = false

  // remove event listener for clicking outside
  document.removeEventListener('click', handleClickOutside, true)

  // remove event listener for esc key
  document.removeEventListener('keydown', handleEscape, true)

  // destroy popper instance
  popper.value?.destroy()
}

function unselectAll(): void {
  if (props.disableEmpty) {
    return
  }

  model.value = []
  selectedOptions.value = []

  emit('change', [], [])
}

function isSelected(option: SelectOption): boolean {
  return model.value.includes(option.value)
}

function underlyingSelectFocused(): void {
  buttonElement.value?.focus()
}

function handleCreate(): void {
  const value = search.value

  if (!value) {
    return
  }

  const exists = options.value.findIndex(item => item.value === value)

  // value already exists in the array
  if (exists > -1) {
    return
  }

  const option = { value, label: value }

  // push the value to the created options array
  createdOptions.value.push(option)

  // push the value to the options array
  options.value = [option, ...options.value]

  // emit create event
  emit('create', value)
}

function setValue(options: SelectOption[]): void {
  model.value = _.map(options, 'value')
  selectedOptions.value = options
}

function getValue(): SelectOption[] {
  return selectedOptions.value
}

watch(() => search.value, performSearch)
watch(() => opened.value, (val) => {
  if (val) {
    performSearch(null)
  }
}, { once: true })

defineExpose<SearchMultiSelectExpose>({
  setValue,
  getValue,
})
</script>
