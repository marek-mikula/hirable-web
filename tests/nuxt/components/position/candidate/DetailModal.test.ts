import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DetailModal from '~/components/position/candidate/DetailModal.vue'
import type { CandidateShow, PositionCandidate, PositionShow } from '~/repositories/resources'
import type { PositionCandidateDetailModalExpose } from '~/types/components/position/candidate/detailModal.types'

const { canShowCandidate } = vi.hoisted(() => ({
  canShowCandidate: vi.fn(() => true),
}))

mockNuxtImport('useApi', () => () => ({
  candidate: {
    show: () => Promise.resolve({ _data: { data: { candidate: { id: 5, fullName: 'John Doe' } } } }),
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  candidate: {
    show: canShowCandidate,
  },
}))

async function openModal(): Promise<VueWrapper> {
  const wrapper = await mountSuspended(DetailModal, {
    props: { position: { id: 1, name: 'Developer' } as PositionShow },
    global: {
      stubs: {
        CandidateDetailInfo: true,
        PositionCandidateDetailInfo: true,
        CandidateSourceList: true,
      },
    },
  })

  const positionCandidate = { id: 3, candidate: { id: 5, fullName: 'John Doe' } as CandidateShow } as unknown as PositionCandidate
  ;(wrapper.vm as unknown as PositionCandidateDetailModalExpose).open(positionCandidate)
  await flushPromises()

  return wrapper
}

function findCandidateDetailButton(wrapper: VueWrapper) {
  return wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('to') !== undefined)
}

describe('position candidate detail modal', () => {
  afterEach(() => {
    canShowCandidate.mockReset()
  })

  it('links to the candidate detail', async () => {
    canShowCandidate.mockReturnValue(true)

    const wrapper = await openModal()

    expect(findCandidateDetailButton(wrapper)?.props('to')).toBe('/candidates/5')
  })

  it('hides the candidate detail link when the user cannot see the candidate', async () => {
    canShowCandidate.mockReturnValue(false)

    const wrapper = await openModal()

    expect(findCandidateDetailButton(wrapper)).toBeUndefined()
  })
})
