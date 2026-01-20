import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Badge from '~/components/position/candidate/score/Badge.vue'
import type { PositionCandidate } from '~/repositories/resources'
import { HURDLE_RESULT } from '~/types/enums'

function mountBadge(totalScore: number, hurdleResult: HURDLE_RESULT) {
  return mountSuspended(Badge, {
    props: { positionCandidate: { totalScore, hurdleResult } as PositionCandidate },
  })
}

describe('position candidate score badge', () => {
  it.each([
    [85, HURDLE_RESULT.PASSED, 'Strong fit · 85', 'text-green-700'],
    [65, HURDLE_RESULT.UNVERIFIED, 'Good fit · 65', 'text-blue-700'],
    [45, HURDLE_RESULT.PASSED, 'Partial fit · 45', 'text-yellow-800'],
    [20, HURDLE_RESULT.PASSED, 'Weak fit · 20', 'text-red-700'],
    [90, HURDLE_RESULT.FAILED, 'Strong fit · 90', 'text-red-700'],
  ])('shows score %i with hurdle %s', async (totalScore, hurdleResult, label, colorClass) => {
    const wrapper = await mountBadge(totalScore, hurdleResult)

    expect(wrapper.text()).toContain(label)
    expect(wrapper.html()).toContain(colorClass)
  })
})
