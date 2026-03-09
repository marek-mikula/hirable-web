import { CheckBadgeIcon, ClockIcon } from '@heroicons/vue/24/outline'
import { describe, expect, it } from 'vitest'
import { getDashboardMetricIcon, isDashboardMetricAlert } from '~/functions/dashboard'
import { getEnumValues } from '~/functions/common'
import { DASHBOARD_METRIC } from '~/types/enums'

describe('getDashboardMetricIcon', () => {
  it('returns the icon of a metric', () => {
    expect(getDashboardMetricIcon(DASHBOARD_METRIC.IDLE_CANDIDATES)).toBe(ClockIcon)
    expect(getDashboardMetricIcon(DASHBOARD_METRIC.POSITIONS_TO_APPROVE)).toBe(CheckBadgeIcon)
  })

  it('returns an icon for every metric', () => {
    for (const metric of getEnumValues(DASHBOARD_METRIC)) {
      expect(getDashboardMetricIcon(metric)).toBeDefined()
    }
  })
})

describe('isDashboardMetricAlert', () => {
  it('marks metrics needing attention as alerts', () => {
    expect(isDashboardMetricAlert(DASHBOARD_METRIC.IDLE_CANDIDATES)).toBe(true)
    expect(isDashboardMetricAlert(DASHBOARD_METRIC.OVERDUE_EVALUATIONS)).toBe(true)
    expect(isDashboardMetricAlert(DASHBOARD_METRIC.NEW_CANDIDATES)).toBe(false)
  })
})
