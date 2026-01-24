<template>
  <div class="space-y-2">
    <FormLabel
      v-if="label"
      :input-id="inputId"
      :label="label"
      :required="required"
      class="block"
    />

    <div
      :class="[
        'rounded-md shadow-xs ring-1 ring-inset focus-within:ring-2 focus-within:ring-inset',
        error ? 'ring-red-300 focus-within:ring-red-600' : 'ring-gray-300 focus-within:ring-primary-600',
        disabled ? 'opacity-75 cursor-not-allowed' : '',
      ]"
    >
      <div class="flex flex-wrap items-center gap-1 border-b border-gray-200 p-1">
        <button
          v-for="tool in tools"
          :key="tool.key"
          v-tooltip="$t(tool.label)"
          type="button"
          :class="[
            'rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed',
            tool.isActive() ? 'bg-gray-100 text-primary-600' : '',
          ]"
          :disabled="disabled || !editor"
          @click="tool.handler"
        >
          <component
            :is="tool.icon"
            class="size-5"
          />
        </button>
      </div>

      <div
        v-if="linkFormOpened"
        class="flex items-center gap-2 border-b border-gray-200 p-2"
      >
        <input
          ref="linkInput"
          v-model="linkUrl"
          type="url"
          name="editorLink"
          :placeholder="$t('form.editor.linkPlaceholder')"
          class="block w-full rounded-md border-0 py-1 shadow-xs ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary-600 text-sm"
          @keydown.enter.prevent="applyLink"
        >
        <CommonButton
          variant="primary"
          :size="1"
          :label="$t('common.action.confirm')"
          @click="applyLink"
        />
        <CommonButton
          variant="secondary"
          :size="1"
          :label="$t('common.action.cancel')"
          @click="closeLinkForm"
        />
      </div>

      <EditorContent
        :id="inputId"
        :editor="editor"
        :class="['px-3 py-2 overflow-y-auto', height]"
      />
    </div>

    <p
      v-if="error"
      class="text-xs text-red-400"
    >
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      class="text-xs text-gray-400"
    >
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  BoldIcon,
  H2Icon,
  H3Icon,
  ItalicIcon,
  LinkIcon,
  ListBulletIcon,
  NumberedListIcon,
  UnderlineIcon,
} from '@heroicons/vue/24/outline'
import type { EditorTool } from '~/types/components/form/editor.types'

const props = withDefaults(defineProps<{
  name: string
  label?: string
  id?: string
  hint?: string
  error?: string | null
  height?: string
  required?: boolean
  disabled?: boolean
}>(), {
  height: 'min-h-48 max-h-96',
  required: false,
  disabled: false,
})

const model = defineModel<string | null>({ default: null, required: false })

const editor = useEditor({
  content: model.value ?? '',
  editable: !props.disabled,
  extensions: [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      blockquote: false,
      code: false,
      codeBlock: false,
      horizontalRule: false,
      strike: false,
      link: {
        openOnClick: false,
        autolink: true,
        defaultProtocol: 'https',
      },
    }),
  ],
  editorProps: {
    attributes: {
      class: 'rich-text min-h-40 focus:outline-hidden',
    },
  },
  onUpdate: ({ editor: currentEditor }) => {
    model.value = currentEditor.isEmpty ? null : currentEditor.getHTML()
  },
})

const linkFormOpened = ref<boolean>(false)
const linkUrl = ref<string>('')

const linkInput = useTemplateRef<HTMLInputElement>('linkInput')

const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

const tools = computed<EditorTool[]>(() => [
  {
    key: 'bold',
    label: 'form.editor.bold',
    icon: BoldIcon,
    isActive: () => !!editor.value?.isActive('bold'),
    handler: () => editor.value?.chain().focus().toggleBold().run(),
  },
  {
    key: 'italic',
    label: 'form.editor.italic',
    icon: ItalicIcon,
    isActive: () => !!editor.value?.isActive('italic'),
    handler: () => editor.value?.chain().focus().toggleItalic().run(),
  },
  {
    key: 'underline',
    label: 'form.editor.underline',
    icon: UnderlineIcon,
    isActive: () => !!editor.value?.isActive('underline'),
    handler: () => editor.value?.chain().focus().toggleUnderline().run(),
  },
  {
    key: 'heading2',
    label: 'form.editor.heading2',
    icon: H2Icon,
    isActive: () => !!editor.value?.isActive('heading', { level: 2 }),
    handler: () => editor.value?.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    key: 'heading3',
    label: 'form.editor.heading3',
    icon: H3Icon,
    isActive: () => !!editor.value?.isActive('heading', { level: 3 }),
    handler: () => editor.value?.chain().focus().toggleHeading({ level: 3 }).run(),
  },
  {
    key: 'bulletList',
    label: 'form.editor.bulletList',
    icon: ListBulletIcon,
    isActive: () => !!editor.value?.isActive('bulletList'),
    handler: () => editor.value?.chain().focus().toggleBulletList().run(),
  },
  {
    key: 'orderedList',
    label: 'form.editor.orderedList',
    icon: NumberedListIcon,
    isActive: () => !!editor.value?.isActive('orderedList'),
    handler: () => editor.value?.chain().focus().toggleOrderedList().run(),
  },
  {
    key: 'link',
    label: 'form.editor.link',
    icon: LinkIcon,
    isActive: () => !!editor.value?.isActive('link'),
    handler: openLinkForm,
  },
  {
    key: 'undo',
    label: 'form.editor.undo',
    icon: ArrowUturnLeftIcon,
    isActive: () => false,
    handler: () => editor.value?.chain().focus().undo().run(),
  },
  {
    key: 'redo',
    label: 'form.editor.redo',
    icon: ArrowUturnRightIcon,
    isActive: () => false,
    handler: () => editor.value?.chain().focus().redo().run(),
  },
])

function openLinkForm(): void {
  linkUrl.value = (editor.value?.getAttributes('link').href as string | undefined) ?? ''
  linkFormOpened.value = true

  void nextTick(() => linkInput.value?.focus())
}

function closeLinkForm(): void {
  linkFormOpened.value = false
  linkUrl.value = ''
}

function applyLink(): void {
  const url = linkUrl.value.trim()
  const chain = editor.value?.chain().focus().extendMarkRange('link')

  if (url === '') {
    chain?.unsetLink().run()
  }
  else {
    chain?.setLink({ href: url }).run()
  }

  closeLinkForm()
}

watch(model, (value) => {
  if (!editor.value || value === (editor.value.isEmpty ? null : editor.value.getHTML())) {
    return
  }

  editor.value.commands.setContent(value ?? '', { emitUpdate: false })
})

watch(() => props.disabled, (disabled) => {
  editor.value?.setEditable(!disabled)
})
</script>
