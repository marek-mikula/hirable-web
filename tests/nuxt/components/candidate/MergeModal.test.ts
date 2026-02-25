import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import MergeModal from '~/components/candidate/MergeModal.vue'
import type { MergeData } from '~/repositories/candidate/inputs'
import type { Candidate } from '~/repositories/resources'
import type { CandidateMergeModalExpose } from '~/types/components/candidate/mergeModal.types'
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

function candidate(overrides: Partial<Candidate> = {}): Candidate {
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
    ...overrides,
  } as Candidate
}

describe('candidate merge modal', () => {
  it('merges the candidate with the chosen attributes', async () => {
    const wrapper = await mountSuspended(MergeModal, {
      props: { candidate: candidate() },
    })

    ;(wrapper.vm as unknown as CandidateMergeModalExpose).open(candidate({ id: 2, fullName: 'Jan Novák', email: 'jan.novak@example.com', github: 'https://github.com/jan' }))
    await flushPromises()

    const checkboxes = wrapper.findAllComponents({ name: 'FormCheckbox' })

    expect(checkboxes).toHaveLength(2)

    ;(checkboxes[0]!.vm as ComponentPublicInstance).$emit('update:modelValue', true)
    await flushPromises()

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(mergeCandidate).toHaveBeenCalledWith(1, { candidateId: 2, mergedAttributes: ['email'] })
    expect(wrapper.emitted('merge')).toHaveLength(1)
  })
})
