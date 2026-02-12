import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import type { Ref } from 'vue'
import { defineComponent, h } from 'vue'

type Settings = { hideEmpty: boolean, sort: string }

async function mountWithState(): Promise<Ref<Settings>> {
  let state: Ref<Settings> | null = null

  await mountSuspended(defineComponent({
    setup() {
      state = useLocalStorageState<Settings>('settings', { hideEmpty: false, sort: 'default' })

      return () => h('div')
    },
  }))
  await flushPromises()

  return state!
}

describe('useLocalStorageState', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('restores the stored state over the default value', async () => {
    localStorage.setItem('settings', JSON.stringify({ hideEmpty: true }))

    const state = await mountWithState()

    expect(state.value).toEqual({ hideEmpty: true, sort: 'default' })
  })

  it('stores changes of the state', async () => {
    const state = await mountWithState()

    state.value.sort = 'name'
    await flushPromises()

    expect(JSON.parse(localStorage.getItem('settings')!)).toEqual({ hideEmpty: false, sort: 'name' })
  })

  it('keeps the default value when the stored value is invalid', async () => {
    localStorage.setItem('settings', '{invalid')

    const state = await mountWithState()

    expect(state.value).toEqual({ hideEmpty: false, sort: 'default' })
  })
})
