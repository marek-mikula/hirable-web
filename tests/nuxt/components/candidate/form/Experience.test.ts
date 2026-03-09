import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Experience from '~/components/candidate/form/Experience.vue'
import type { CandidateExperience } from '~/repositories/resources'

function mountExperience(experience: CandidateExperience[]) {
  return mountSuspended(Experience, {
    props: {
      'modelValue': experience,
      'onUpdate:modelValue': () => undefined,
      'firstError': () => null,
    },
  })
}

describe('candidate experience form', () => {
  it('adds an empty experience', async () => {
    const experience: CandidateExperience[] = []
    const wrapper = await mountExperience(experience)

    expect(wrapper.text()).toContain('The candidate has no experience filled in.')

    await wrapper.findAllComponents({ name: 'CommonButton' }).at(-1)!.trigger('click')

    expect(experience).toEqual([{ position: '', employer: null, from: null, to: null, description: null }])
  })

  it('removes an experience', async () => {
    const experience: CandidateExperience[] = [
      { position: 'Developer', employer: 'Acme', from: '2020-01-01', to: null, description: null },
      { position: 'Tester', employer: null, from: null, to: null, description: null },
    ]
    const wrapper = await mountExperience(experience)

    await wrapper.findAllComponents({ name: 'CommonButton' }).at(0)!.trigger('click')

    expect(experience.map(item => item.position)).toEqual(['Tester'])
  })
})
