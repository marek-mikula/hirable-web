import { Repository } from '~/repositories/Repository'
import type { DashboardRepositoryInterface } from '~/repositories/dashboard/DashboardRepositoryInterface'
import type {
  MetricIndexResponse,
  MetricPositionCandidateIndexResponse,
  MetricPositionIndexResponse,
} from '~/repositories/dashboard/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { DASHBOARD_METRIC } from '~/types/enums'

export class DashboardRepository extends Repository implements DashboardRepositoryInterface {
  public async metricIndex() {
    return this.client.get<'json', MetricIndexResponse>('/api/dashboard/metrics')
  }

  public async metricPositionCandidateIndex(metric: DASHBOARD_METRIC, gridQuery: GridQueryString) {
    return this.client.get<'json', MetricPositionCandidateIndexResponse>(`/api/dashboard/metrics/${metric}/position-candidates`, { query: gridQuery })
  }

  public async metricPositionIndex(metric: DASHBOARD_METRIC, gridQuery: GridQueryString) {
    return this.client.get<'json', MetricPositionIndexResponse>(`/api/dashboard/metrics/${metric}/positions`, { query: gridQuery })
  }
}
