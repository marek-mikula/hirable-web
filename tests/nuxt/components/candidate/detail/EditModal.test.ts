import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import EditModal from '~/components/candidate/detail/EditModal.vue'
import type { UpdateData } from '~/repositories/candidate/inputs'
import type { CandidateShow } from '~/repositories/resources'
import { CANDIDATE_SECTION } from '~/types/enums'

const { updateCandidate } = vi.hoisted(() => ({
  updateCandidate: vi.fn((_id: number, _data: UpdateData) => Promise.resolve({ _data: { data: { candidate: { id: 1 } } } })),
}))

mockNuxtImport('useApi', () => () => ({
  candidate: {
    update: updateCandidate,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useDataCollector', () => () => ({
  collect: (data: UpdateData) => ({ ...data }),
}))

const experience = { position: 'Developer', employer: 'Acme', from: '2020-01-01', to: null, description: 'PHP' }

describe('candidate edit modal', () => {
  it('edits the experience of the candidate', async () => {
    const wrapper = await mountSuspended(EditModal, {
      props: {
        candidate: { id: 1, experience: [experience], tags: [] } as unknown as CandidateShow,
        section: null,
      },
    })

    await wrapper.setProps({ section: CANDIDATE_SECTION.EXPERIENCE })
    await flushPromises()

    expect(wrapper.findComponent({ name: 'CandidateFormExperience' }).exists()).toBe(true)

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(updateCandidate).toHaveBeenCalledWith(1, expect.objectContaining({
      keys: ['experience'],
      experience: [experience],
    }))
    expect(wrapper.emitted('update')).toHaveLength(1)
  })
})
