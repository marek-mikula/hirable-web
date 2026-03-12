import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import EvaluationsModal from '~/components/position/candidate/EvaluationsModal.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import type { PositionCandidateEvaluationsModalExpose } from '~/types/components/position/candidate/evaluationsModal.types'

const { indexEvaluations } = vi.hoisted(() => ({
  indexEvaluations: vi.fn(() => Promise.resolve({ _data: { data: { positionCandidateEvaluations: [] } } })),
}))

mockNuxtImport('useApi', () => () => ({
  positionCandidateEvaluation: {
    index: indexEvaluations,
  },
}))

describe('position candidate evaluations modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('loads the evaluations of the position candidate', async () => {
    const wrapper = await mountSuspended(EvaluationsModal, {
      props: {
        position: { id: 7 } as PositionShow,
        positionCandidate: { id: 9, candidate: { id: 3 } } as PositionCandidate,
      },
    })

    ;(wrapper.vm as unknown as PositionCandidateEvaluationsModalExpose).open()
    await flushPromises()

    expect(indexEvaluations).toHaveBeenCalledWith(7, 9)
  })
})
