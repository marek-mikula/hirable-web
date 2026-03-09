import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Info from '~/components/candidate/detail/Info.vue'
import type { CandidateShow } from '~/repositories/resources'
import { LANGUAGE } from '~/types/enums'

mockNuxtImport('usePolicy', () => () => ({
  candidate: {
    update: () => true,
  },
}))

const candidate = {
  id: 1,
  language: LANGUAGE.CS,
  gender: null,
  firstname: 'Jan',
  lastname: 'Novák',
  fullName: 'Jan Novák',
  email: 'jan@example.com',
  phone: '+420777123456',
  linkedin: null,
  linkedinUsername: null,
  instagram: null,
  github: null,
  portfolio: null,
  birthDate: null,
  experience: [],
  tags: [],
  cvs: [],
  otherFiles: [],
} as unknown as CandidateShow

describe('candidate detail info', () => {
  it('keeps the edit modal out of the spaced sections', async () => {
    const wrapper = await mountSuspended(Info, {
      props: { candidate },
    })

    const sections = wrapper.find('.space-y-3')

    expect(wrapper.classes()).not.toContain('space-y-3')
    expect(sections.element.parentElement).toBe(wrapper.element)
    expect(sections.text()).toContain('Jan')
  })

  it('renders an empty state of the experience', async () => {
    const wrapper = await mountSuspended(Info, {
      props: { candidate },
    })

    expect(wrapper.text()).toContain('The candidate has no experience filled in.')
  })

  it('renders the experience of the candidate', async () => {
    const wrapper = await mountSuspended(Info, {
      props: { candidate: { ...candidate, experience: [{ position: 'Developer', employer: 'Acme', from: null, to: null, description: null }] } },
    })

    expect(wrapper.text()).toContain('Developer')
    expect(wrapper.text()).toContain('@Acme')
    expect(wrapper.text()).not.toContain('The candidate has no experience filled in.')
  })
})
