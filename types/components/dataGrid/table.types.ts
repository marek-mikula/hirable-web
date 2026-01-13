import type { Promisable } from '~/types/common'
import type { RouteLocationRaw } from 'vue-router'
import type { PaginatedResource } from '~/repositories/resources'

export type DataGridTableExpose = {
  refresh: () => Promise<void>
}

export type GridQueryString = Record<string, string>

export type DataGridClicker<T extends object> = (item: T) => (RouteLocationRaw | void)

export type DataGridItemKey = string | number

export type DataGridActionHandler = (keys: DataGridItemKey[]) => Promisable<void>

export type DataGridCallee<T extends object> = (query: GridQueryString) => Promisable<PaginatedResource<T>>
