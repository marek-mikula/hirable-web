import type { Component } from 'vue'

export type AnyComponent = string | Component

export type Promisable<T> = T | Promise<T>

export type CallbackFn = () => void

export type SelectOption<V extends (string | number) = string | number> = { value: V, icon?: AnyComponent } & ({ label: Translation, translate: true } | { label: string, translate?: false })
export type SelectOptionLoader = () => Promisable<SelectOption[]>
export type SelectSearcher = (q: string | null) => Promisable<SelectOption[]>

export type Translation = string | { key: string, values?: unknown[] | Record<string, unknown> }

export type HandleResult<T> = { success: true, result: T } | { success: false, error: unknown }

export type FormValue = string | number | boolean | null | undefined | { [key in string]: FormValue } | File | FormValue[]
export type FormObject = Record<string, FormValue>

export type ValidityInterval = { validFrom: string | null, validTo: string | null }

export type PublicationValidity = ValidityInterval & { isLimitedByAdvertisement: boolean }

export type HighlightedPart = { text: string, highlighted: boolean }
