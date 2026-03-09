import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import MetricTile from '~/components/dashboard/MetricTile.vue'
import type { DashboardMetric } from '~/repositories/resources'
import { DASHBOARD_METRIC, DASHBOARD_SUBJECT } from '~/types/enums'

function mountTile(metric: DASHBOARD_METRIC, count: number) {
  const dashboardMetric: DashboardMetric = { metric, subject: DASHBOARD_SUBJECT.POSITION_CANDIDATE, count }

  return mountSuspended(MetricTile, { props: { metric: dashboardMetric } })
}

describe('dashboard metric tile', () => {
  it('links the count of a metric to its list', async () => {
    const wrapper = await mountTile(DASHBOARD_METRIC.IDLE_CANDIDATES, 3)

    expect(wrapper.find('a').attributes('href')).toBe('/dashboard/idleCandidates')
    expect(wrapper.text()).toContain('Idle candidates')
    expect(wrapper.find('.tabular-nums').text()).toBe('3')
    expect(wrapper.text()).toContain('Nobody has worked on them for 2 days or more')
  })

  it('highlights a metric with items', async () => {
    const wrapper = await mountTile(DASHBOARD_METRIC.NEW_CANDIDATES, 2)

    expect(wrapper.find('.tabular-nums').classes()).toContain('text-gray-900')
  })

  it('alerts on an attention metric with items', async () => {
    const wrapper = await mountTile(DASHBOARD_METRIC.OVERDUE_EVALUATIONS, 1)

    expect(wrapper.find('.tabular-nums').classes()).toContain('text-red-600')
  })

  it('mutes a metric without any item', async () => {
    const wrapper = await mountTile(DASHBOARD_METRIC.OVERDUE_EVALUATIONS, 0)

    expect(wrapper.find('.tabular-nums').classes()).toContain('text-gray-400')
  })
})
