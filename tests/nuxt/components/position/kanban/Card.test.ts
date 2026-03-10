import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Card from '~/components/position/kanban/Card.vue'
import DetailModal from '~/components/position/candidate/DetailModal.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import { POSITION_CANDIDATE_PRIORITY } from '~/types/enums'

const { navigateToMock } = vi.hoisted(() => ({
  navigateToMock: vi.fn(),
}))

mockNuxtImport('navigateTo', () => navigateToMock)

mockNuxtImport('useAuth', () => () => ({
  user: ref({ id: 1 }),
  isLoggedIn: ref(true),
  hasRole: () => false,
}))

mockNuxtImport('usePolicy', () => () => ({
  positionCandidate: { show: () => true, update: () => false, setPriority: () => false },
  positionCandidateAction: { store: () => false },
  positionCandidateEvaluation: { index: () => false, request: () => false, store: () => false },
  positionCandidateShare: { store: () => false },
  interview: { index: () => true, store: () => false },
}))

mockNuxtImport('useApi', () => () => ({
  candidate: {
    show: () => new Promise(() => {}),
  },
}))

function positionCandidate(id: number, overrides: Partial<PositionCandidate> = {}): PositionCandidate {
  return {
    id,
    positionId: 1,
    totalScore: null,
    priority: POSITION_CANDIDATE_PRIORITY.NONE,
    updatedAt: new Date().toISOString(),
    candidate: { id, fullName: 'John Doe' },
    actions: [],
    evaluations: [],
    sources: [],
    interviewsCount: 0,
    hasUnsubmittedScorecard: false,
    ...overrides,
  } as unknown as PositionCandidate
}

async function mountCard(id: number, route: string, selectable = false, overrides: Partial<PositionCandidate> = {}): Promise<VueWrapper> {
  const wrapper = await mountSuspended(Card, {
    props: {
      position: { id: 1, name: 'Developer' } as PositionShow,
      positionCandidate: positionCandidate(id, overrides),
      disabled: false,
      selectable,
      selected: false,
    },
    route,
  })
  await flushPromises()

  return wrapper
}

function getInterviewsButtonVariant(wrapper: VueWrapper): unknown {
  return wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('label') === 2)?.props('variant')
}

function findDetailModal(wrapper: VueWrapper): VueWrapper {
  return wrapper.findComponent(DetailModal) as VueWrapper
}

function isDetailOpened(wrapper: VueWrapper): boolean {
  return findDetailModal(wrapper).findComponent({ name: 'CommonModal' }).props('open') as boolean
}

describe('position kanban card', () => {
  afterEach(() => {
    navigateToMock.mockClear()
  })

  it('opens the detail of the candidate requested in the url', async () => {
    const wrapper = await mountCard(7, '/positions/1/candidates?positionCandidate=7')

    expect(isDetailOpened(wrapper)).toBe(true)
  })

  it('does not open the detail of another candidate', async () => {
    const wrapper = await mountCard(8, '/positions/1/candidates?positionCandidate=7')

    expect(isDetailOpened(wrapper)).toBe(false)
  })

  it('removes the candidate from the url when the requested detail is closed', async () => {
    const wrapper = await mountCard(7, '/positions/1/candidates?positionCandidate=7')

    findDetailModal(wrapper).vm.$emit('close')
    await flushPromises()

    expect(navigateToMock).toHaveBeenCalledWith({ path: '/positions/1/candidates', query: {} }, { replace: true })
  })

  it('toggles the selection of the candidate in the selection mode', async () => {
    const wrapper = await mountCard(3, '/positions/1/candidates', true)

    await wrapper.find('input[type="checkbox"]').setValue(true)

    expect(wrapper.emitted('event')).toEqual([[{ event: 'positionCandidateSelectionToggled', id: 3 }]])
  })

  it('highlights the interviews of a candidate with an unsubmitted scorecard of the user', async () => {
    const wrapper = await mountCard(3, '/positions/1/candidates', false, { interviewsCount: 2, hasUnsubmittedScorecard: true })

    expect(getInterviewsButtonVariant(wrapper)).toBe('primary')
  })

  it('shows the interviews of a candidate without an unsubmitted scorecard as secondary', async () => {
    const wrapper = await mountCard(3, '/positions/1/candidates', false, { interviewsCount: 2 })

    expect(getInterviewsButtonVariant(wrapper)).toBe('secondary')
  })
})
