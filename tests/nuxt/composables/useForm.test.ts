import { describe, expect, it } from 'vitest'
import { useForm } from '~/composables/useForm'

function formWithErrors(errors: Record<string, string[]>) {
  const form = useForm()
  form.errors.value = errors
  return form
}

describe('useForm firstError', () => {
  it('returns the first error of the exact field by default', () => {
    const { firstError } = formWithErrors({ email: ['Invalid email.', 'Too long.'] })

    expect(firstError('email')).toBe('Invalid email.')
  })

  it('returns null when the field has no error', () => {
    const { firstError } = formWithErrors({ email: ['Invalid email.'] })

    expect(firstError('name')).toBeNull()
  })

  it('matches nested array fields by prefix when startsWith is set', () => {
    const { firstError } = formWithErrors({ 'files.1': ['File is too big.'] })

    expect(firstError('files')).toBeNull()
    expect(firstError('files', true)).toBe('File is too big.')
  })
})
