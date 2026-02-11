import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import EditModal from '~/components/position/detail/EditModal.vue'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_SECTION, POSITION_STATE } from '~/types/enums'

const position = {
  id: 3,
  state: POSITION_STATE.OPENED,
  requirements: [],
  languageRequirements: [],
  seniority: [],
  hiringManagers: [],
  recruiters: [],
  tags: [],
} as unknown as PositionShow

describe('position detail edit modal', () => {
  it('opens the evaluation requirements section in fullscreen', async () => {
    const wrapper = await mountSuspended(EditModal, {
      props: { position, section: null },
      global: { stubs: { PositionFormRequirements: true } },
    })

    await wrapper.setProps({ section: POSITION_SECTION.RECRUITMENT })

    expect(wrapper.findComponent({ name: 'CommonModal' }).props('width')).toBe('full')
  })

  it('opens other sections in a regular width', async () => {
    const wrapper = await mountSuspended(EditModal, {
      props: { position, section: null },
      global: { stubs: { PositionFormRequirements: true } },
    })

    await wrapper.setProps({ section: POSITION_SECTION.SHARE })

    expect(wrapper.findComponent({ name: 'CommonModal' }).props('width')).toBe('xl')
  })
})
