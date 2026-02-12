import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import SettingsModal from '~/components/dataGrid/SettingsModal.vue'
import type { Grid, GridColumn } from '~/repositories/resources'
import type { UseSortableOptions } from '~/types/composables/sortable.types'
import { GRID } from '~/types/enums'

const { updateSettings, sortableOptions } = vi.hoisted(() => ({
  updateSettings: vi.fn(),
  sortableOptions: { value: null as UseSortableOptions | null },
}))

mockNuxtImport('useApi', () => () => ({
  gridSetting: { update: updateSettings },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useSortable', () => (_element: unknown, options: UseSortableOptions) => {
  sortableOptions.value = options
})

function column(key: string): GridColumn {
  return { key, label: key, enabled: true, width: null, minWidth: null, maxWidth: null, allowToggle: true, allowSort: false }
}

const grid = {
  identifier: GRID.POSITION,
  columns: [column('id'), column('name'), column('state')],
  perPage: 25,
  stickyHeader: true,
  stickyFooter: true,
} as Grid

describe('data grid settings modal', () => {
  it('saves the column order changed by dragging', async () => {
    updateSettings.mockResolvedValueOnce({ _data: { data: { grid } } })

    const wrapper = await mountSuspended(SettingsModal, {
      props: { grid, open: true },
    })

    sortableOptions.value!.onUpdate!({ item: document.createElement('li'), from: document.createElement('ul'), to: document.createElement('ul'), oldIndex: 2, newIndex: 0 })

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(updateSettings).toHaveBeenCalledWith(GRID.POSITION, expect.objectContaining({
      columns: [{ key: 'state', enabled: true }, { key: 'id', enabled: true }, { key: 'name', enabled: true }],
    }))
  })
})
