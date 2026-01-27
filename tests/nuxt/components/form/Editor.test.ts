import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Editor from '~/components/form/Editor.vue'

describe('form editor', () => {
  it('renders the html value and the label', async () => {
    const wrapper = await mountSuspended(Editor, {
      props: { name: 'content', label: 'Text', modelValue: '<p>Hello <strong>world</strong></p>' },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('Text')
    expect(wrapper.find('.ProseMirror strong').text()).toBe('world')
  })

  it('replaces the content when the value changes from outside', async () => {
    const wrapper = await mountSuspended(Editor, {
      props: { name: 'content', modelValue: '<p>First</p>' },
    })
    await flushPromises()

    await wrapper.setProps({ modelValue: '<h2>Second</h2>' })
    await flushPromises()

    expect(wrapper.find('.ProseMirror h2').text()).toBe('Second')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('emits null when the content is cleared', async () => {
    const wrapper = await mountSuspended(Editor, {
      props: { name: 'content', modelValue: '<p>Text</p>' },
    })
    await flushPromises()

    const editor = wrapper.findComponent({ name: 'EditorContent' }).props('editor') as { commands: { clearContent: (emitUpdate: boolean) => boolean } }
    editor.commands.clearContent(true)
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([null])
  })

  it('shows the error instead of the hint', async () => {
    const wrapper = await mountSuspended(Editor, {
      props: { name: 'content', hint: 'Hint', error: 'Required' },
    })

    expect(wrapper.text()).toContain('Required')
    expect(wrapper.text()).not.toContain('Hint')
  })
})
