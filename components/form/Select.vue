<template>
  <div class="space-y-2">
    <!-- label -->
    <FormLabel
      v-if="label"
      :input-id="inputId"
      :label="label"
      :help="help"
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

    <Teleport to="body">
      <ul
        v-if="opened"
        ref="listElement"
        class="floating-panel z-[125] max-h-60 overflow-auto p-1.25 text-sm focus:outline-hidden"
        tabindex="-1"
        role="listbox"
      >
        <!-- search input element -->
        <li class="sticky -top-1.25 z-[125]">
          <input
            v-if="! hideSearch"
            ref="searchElement"
            v-model="search"
            type="text"
            tabindex="0"
            name="q"
            :placeholder="$t('form.select.search')"
            class="sticky -top-1.25 z-[125] -mx-1.25 -mt-1.25 mb-1.25 block min-h-11 w-[calc(100%+0.625rem)] border-0 border-b border-strong bg-overlay px-3.5 py-2 text-base text-content focus:border-accent focus:outline-hidden focus:ring-0 lg:min-h-9 lg:text-control"
          >
        </li>

        <li
          v-if="loading"
          class="px-2.5 py-2 text-control text-muted"
        >
          <CommonLoader />
        </li>

        <template v-else-if="visibleOptions.length > 0">
          <li
            v-for="option in visibleOptions"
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
              <span :class="[isSelected(option) ? 'font-medium text-content' : '', 'flex items-center gap-2']">
                <component
                  :is="option.icon"
                  v-if="option.icon"
                  class="size-4 shrink-0"
                />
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
            v-if="search"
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
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/vue/24/outline'
import type { SelectOption, SelectOptionLoader } from '~/types/common'
import { createPopper } from '@popperjs/core'
import type { Instance, Placement } from '@popperjs/core'
import type { SelectExpose, SelectValue } from '~/types/components/form/select.types'
import type { TooltipBinding } from '~/types/directives/tooltip.types'

const props = withDefaults(defineProps<{
  name: string
  options?: SelectOption[]
  optionLoader?: SelectOptionLoader
  label?: string
  id?: string
  hint?: string
  help?: TooltipBinding
  error?: string | null
  required?: boolean
  disabled?: boolean
  hideSearch?: boolean
  disableEmpty?: boolean
  disableAutofocus?: boolean
  disableScroll?: boolean
  searchIn?: string[]
  emptyLabel?: string
  placement?: Placement
}>(), {
  required: false,
  disabled: false,
  hideSearch: false,
  disableEmpty: false,
  disableAutofocus: false,
  disableScroll: false,
  searchIn: () => ['label'],
  placement: 'bottom',
})

const emit = defineEmits<{
  (e: 'change', value: SelectValue, option: SelectOption | null): void
}>()

const buttonElement = ref<HTMLElement | null>(null)
const listElement = ref<HTMLElement | null>(null)
const searchElement = ref<HTMLElement | null>(null)

const opened = ref<boolean>(false)
const search = ref<null | string>(null)
const popper = ref<Instance | null>(null)
const loading = ref<boolean>(false)
const options = ref<SelectOption[]>(props.options ?? [])
const optionsLoaded = ref<boolean>(false)

const model = defineModel<SelectValue>({ default: null, required: false })

const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

const selectedLabel = computed<string | null>(() => {
  const option = model.value ? options.value.find(item => item.value === model.value) : null
  return option ? translateOption(option) : null
})

const visibleOptions = computed<SelectOption[]>(() => {
  // searching is not enabled or
  // nothing has been searched
  if (props.hideSearch || !search.value) {
    return options.value
  }

  return options.value.filter((option) => {
    return props.searchIn.some(attr => searchInString(_.toString(_.get(option, attr)), search.value!))
  })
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

function handleClick(option: SelectOption): void {
  const selected = isSelected(option)

  // cannot unselect item if empty
  // is disabled
  if (selected && props.disableEmpty) {
    close()

    return
  }

  model.value = selected ? null : option.value

  emit('change', model.value, model.value === null ? null : option)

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

async function loadOptions(loader: SelectOptionLoader): Promise<void> {
  loading.value = true

  await handle(async () => {
    options.value = await loader()
    optionsLoaded.value = true
  }, () => {
    optionsLoaded.value = false

    // close select
    if (opened.value) {
      close()
    }

    return false
  })

  loading.value = false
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
    if (!props.disableAutofocus && !props.hideSearch) {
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

  // if async getter is passed as options, try
  // to load the options
  if (props.optionLoader && !optionsLoaded.value) {
    void loadOptions(props.optionLoader)
  }
}

function close(): void {
  // clear search input
  search.value = null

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

function getOption(value: string | number): SelectOption | null {
  return options.value.find(item => item.value === value) ?? null
}

defineExpose<SelectExpose>({
  getOption,
})
</script>
