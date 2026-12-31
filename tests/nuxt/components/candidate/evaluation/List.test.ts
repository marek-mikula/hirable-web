import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import List from '~/components/candidate/evaluation/List.vue'
import type { PositionCandidateEvaluationList, User } from '~/repositories/resources'
import { EVALUATION_STATE, POSITION_STATE } from '~/types/enums'

function evaluation(overrides: Partial<PositionCandidateEvaluationList> = {}): PositionCandidateEvaluationList {
  const user = { id: 7, label: 'Petr Svoboda' } as User

  return {
    id: 1,
    creatorId: 7,
    positionCandidateId: 3,
    userId: 7,
    state: EVALUATION_STATE.WAITING,
    evaluation: null,
    stars: null,
    fillUntil: null,
    createdAt: '2026-11-14T10:00:00+01:00',
    updatedAt: '2026-11-14T10:00:00+01:00',
    creator: user,
    user,
    positionId: 5,
    position: {
      id: 5,
      name: 'Backend developer',
      department: null,
      state: POSITION_STATE.OPENED,
      approveUntil: null,
      createdAt: '2026-11-01T10:00:00+01:00',
    },
    ...overrides,
  }
}

describe('candidate evaluation list', () => {
  it('renders evaluations with a link to the candidate on the position', async () => {
    const wrapper = await mountSuspended(List, {
      props: { evaluations: [evaluation()] },
    })

    expect(wrapper.text()).toContain('Petr Svoboda')
    expect(wrapper.text()).toContain('Waiting')

    const link = wrapper.find('a')

    expect(link.text()).toBe('Backend developer')
    expect(link.attributes('href')).toBe('/positions/5/candidates?positionCandidate=3')
  })

  it('renders the result of a filled evaluation', async () => {
    const wrapper = await mountSuspended(List, {
      props: { evaluations: [evaluation({ state: EVALUATION_STATE.FILLED, stars: 3, evaluation: 'Strong communicator' })] },
    })

    expect(wrapper.text()).toContain('Filled')
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toBe('3/5')
    expect(wrapper.findAll('[role="img"] svg')).toHaveLength(3)
    expect(wrapper.text()).toContain('Strong communicator')
    expect(wrapper.text()).toContain('Evaluated on')
  })

  it('renders an empty state without evaluations', async () => {
    const wrapper = await mountSuspended(List, {
      props: { evaluations: [] },
    })

    expect(wrapper.text()).toContain('The candidate has no evaluations yet.')
  })
})
