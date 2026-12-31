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
            'field-control relative w-full pr-8 text-left',
            error ? 'field-control-error' : '',
          ]"
          :disabled="disabled"
          @click="toggle"
        >
          <!-- selected text -->
          <span class="block truncate">
            {{ selectedLabel ?? emptyLabel ?? $t('form.select.chooseOption') }}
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
import { CheckIcon, ChevronUpDownIcon, PlusIcon } from '@heroicons/vue/24/outline'
import type { SelectOption, SelectSearcher } from '~/types/common'
import { createPopper } from '@popperjs/core'
import type { Instance, Placement } from '@popperjs/core'
import type { SearchSelectExpose } from '~/types/components/form/searchSelect.types'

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
  (e: 'change', value: null | string | number, option: SelectOption | null): void
}>()

const buttonElement = ref<HTMLElement | null>(null)
const listElement = ref<HTMLElement | null>(null)
const searchElement = ref<HTMLElement | null>(null)

const opened = ref<boolean>(false)
const loading = ref<boolean>(false)
const popper = ref<Instance | null>(null)

const model = defineModel<null | string | number>({ default: null, required: false })
const selectedOption = ref<SelectOption | null>(null)

const inputId = computed<string>(() => props.id || _.kebabCase(props.name))
const search = ref<null | string>(null)
const options = ref<SelectOption[]>(props.options ?? [])
const createdOptions = ref<SelectOption[]>([])

const selectedLabel = computed<string | null>(() => {
  return selectedOption.value ? translateOption(selectedOption.value) : null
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
    options.value = selectedOption.value ? [selectedOption.value] : []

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
  if (selectedOption.value) {
    newOptions = [selectedOption.value, ...newOptions.filter(item => item.value !== selectedOption.value!.value)]
  }

  // prepend created options, so they
  // are not lost when searching, also
  // filter duplicates if any on created
  // options are selected
  if (createdOptions.value.length > 0) {
    newOptions = [...createdOptions.value.filter(item => item.value !== selectedOption.value!.value), ...newOptions]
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

  // cannot unselect item if empty
  // is disabled
  if (selected && props.disableEmpty) {
    close()

    return
  }

  model.value = selected ? null : option.value
  selectedOption.value = selected ? null : option

  emit('change', model.value, selectedOption.value)

  close()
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

function isSelected(option: SelectOption): boolean {
  return option.value === model.value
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

function setValue(option: SelectOption | null): void {
  if (option === null) {
    model.value = null
    selectedOption.value = null
  }
  else {
    model.value = option.value
    selectedOption.value = option
  }
}

function getValue(): SelectOption | null {
  return selectedOption.value
}

watch(() => search.value, performSearch)
watch(() => opened.value, (val) => {
  if (val) {
    performSearch(null)
  }
}, { once: true })

defineExpose<SearchSelectExpose>({
  setValue,
  getValue,
})
</script>
