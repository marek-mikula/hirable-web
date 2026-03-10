import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { describe, expect, it } from 'vitest'
import List from '~/components/interview/List.vue'
import type { Interview, PositionCandidate, PositionShow } from '~/repositories/resources'
import { INTERVIEW_SCORECARD_STATE } from '~/types/enums'

const draftInterview = { id: 4, name: 'HR round', interviewType: { value: 'hr', label: 'HR' }, duration: 60, myScorecardState: INTERVIEW_SCORECARD_STATE.DRAFT, submittedScorecardsCount: 0 } as Interview

mockNuxtImport('useApi', () => () => ({
  interview: {
    index: () => Promise.resolve({ _data: { data: { interviews: [draftInterview] } } }),
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  interview: { store: () => false },
}))

async function mountList(): Promise<VueWrapper> {
  const wrapper = await mountSuspended(List, {
    props: {
      position: { id: 3, requirements: [] } as unknown as PositionShow,
      positionCandidate: { id: 5, actions: [] } as unknown as PositionCandidate,
    },
  })
  await flushPromises()

  return wrapper
}

function emitSaved(wrapper: VueWrapper, interview: Interview): void {
  ;(wrapper.findComponent({ name: 'InterviewDetailModal' }).vm as ComponentPublicInstance).$emit('update', interview)
}

describe('interview list', () => {
  it('reports a submitted scorecard of the user', async () => {
    const wrapper = await mountList()

    emitSaved(wrapper, { ...draftInterview, myScorecardState: INTERVIEW_SCORECARD_STATE.SUBMITTED })

    expect(wrapper.emitted('update')).toEqual([[1]])
  })

  it('does not report a saved interview that changes neither the count nor the unsubmitted scorecards', async () => {
    const wrapper = await mountList()

    emitSaved(wrapper, { ...draftInterview, name: 'Renamed' })

    expect(wrapper.emitted('update')).toBeUndefined()
  })
})
