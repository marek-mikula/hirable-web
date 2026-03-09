import type { Response } from '~/types/request'
import type {
  MetricIndexResponse,
  MetricPositionCandidateIndexResponse,
  MetricPositionIndexResponse,
} from '~/repositories/dashboard/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { DASHBOARD_METRIC } from '~/types/enums'

export interface DashboardRepositoryInterface {
  metricIndex(): Promise<Response<'json', MetricIndexResponse>>
  metricPositionCandidateIndex(metric: DASHBOARD_METRIC, gridQuery: GridQueryString): Promise<Response<'json', MetricPositionCandidateIndexResponse>>
  metricPositionIndex(metric: DASHBOARD_METRIC, gridQuery: GridQueryString): Promise<Response<'json', MetricPositionIndexResponse>>
}
