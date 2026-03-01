import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import MergeForm from '~/components/candidate/MergeForm.vue'
import type { MergeData } from '~/repositories/candidate/inputs'
import type { CandidateShow } from '~/repositories/resources'
import { LANGUAGE } from '~/types/enums'

const { mergeCandidate } = vi.hoisted(() => ({
  mergeCandidate: vi.fn((_id: number, _data: MergeData) => Promise.resolve({ _data: { data: { candidate: { id: 1 } } } })),
}))

mockNuxtImport('useApi', () => () => ({
  candidate: {
    merge: mergeCandidate,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

function candidate(overrides: Partial<CandidateShow> = {}): CandidateShow {
  return {
    id: 1,
    fullName: 'Jan Novák',
    firstname: 'Jan',
    lastname: 'Novák',
    email: 'jan@example.com',
    phone: '+420777123456',
    gender: null,
    language: LANGUAGE.CS,
    linkedin: null,
    instagram: null,
    github: null,
    portfolio: null,
    birthDate: null,
    experience: [],
    tags: [],
    cvs: [],
    otherFiles: [],
    sources: [],
    positionCandidatesCount: 0,
    ...overrides,
  } as unknown as CandidateShow
}

describe('candidate merge form', () => {
  it('lets the user choose only differing values of the merged candidate', async () => {
    const wrapper = await mountSuspended(MergeForm, {
      props: {
        candidate: candidate(),
        mergedCandidate: candidate({ id: 2, email: 'jan.novak@example.com', github: 'https://github.com/jan' }),
      },
    })

    expect(wrapper.findAllComponents({ name: 'FormCheckbox' })).toHaveLength(2)
    expect(wrapper.text()).toContain('jan@example.com')
    expect(wrapper.text()).toContain('their cards are merged into one')
  })

  it('merges the candidate with the chosen attributes', async () => {
    const wrapper = await mountSuspended(MergeForm, {
      props: {
        candidate: candidate(),
        mergedCandidate: candidate({ id: 2, email: 'jan.novak@example.com' }),
      },
    })

    ;(wrapper.findComponent({ name: 'FormCheckbox' }).vm as ComponentPublicInstance).$emit('update:modelValue', true)
    await flushPromises()

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(mergeCandidate).toHaveBeenCalledWith(1, { candidateId: 2, mergedAttributes: ['email'] })
    expect(wrapper.emitted('merge')).toHaveLength(1)
  })
})
