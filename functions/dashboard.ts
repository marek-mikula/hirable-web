import {
  CalendarDaysIcon,
  CheckBadgeIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  StarIcon,
  UserPlusIcon,
} from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'
import { DASHBOARD_METRIC } from '~/types/enums'

const metricIcons: Record<DASHBOARD_METRIC, AnyComponent> = {
  [DASHBOARD_METRIC.NEW_CANDIDATES]: UserPlusIcon,
  [DASHBOARD_METRIC.IDLE_CANDIDATES]: ClockIcon,
  [DASHBOARD_METRIC.OVERDUE_EVALUATIONS]: ExclamationTriangleIcon,
  [DASHBOARD_METRIC.WAITING_OFFERS]: DocumentTextIcon,
  [DASHBOARD_METRIC.UPCOMING_ACTIONS]: CalendarDaysIcon,
  [DASHBOARD_METRIC.CANDIDATES_TO_EVALUATE]: StarIcon,
  [DASHBOARD_METRIC.UNSUBMITTED_SCORECARDS]: ClipboardDocumentListIcon,
  [DASHBOARD_METRIC.POSITIONS_TO_APPROVE]: CheckBadgeIcon,
}

export function getDashboardMetricIcon(metric: DASHBOARD_METRIC): AnyComponent {
  return metricIcons[metric]
}

export function isDashboardMetricAlert(metric: DASHBOARD_METRIC): boolean {
  return [DASHBOARD_METRIC.IDLE_CANDIDATES, DASHBOARD_METRIC.OVERDUE_EVALUATIONS].includes(metric)
}
