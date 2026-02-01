import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Publications from '~/components/advertisement/form/Publications.vue'
import type { PublicationData } from '~/repositories/advertisement/inputs'
import type { ValidityInterval } from '~/types/common'
import { advertisementPublication } from '../fixtures'

function publicationData(overrides: Partial<PublicationData> = {}): PublicationData {
  return {
    id: 20,
    channel: 'Facebook',
    label: null,
    validFrom: null,
    validTo: null,
    ...overrides,
  }
}

async function mountPublications(modelValue: PublicationData[], advertisementValidity: ValidityInterval = { validFrom: null, validTo: null }) {
  return mountSuspended(Publications, {
    props: {
      modelValue,
      advertisementValidity,
      publications: [advertisementPublication()],
      firstError: () => null,
    },
  })
}

describe('advertisement form publications', () => {
  it('warns when the advertisement validity cuts the publication validity', async () => {
    const wrapper = await mountPublications(
      [publicationData({ validTo: '2026-12-31' })],
      { validFrom: null, validTo: '2026-12-15' },
    )

    expect(wrapper.text()).toContain('Validity limited by the advertisement')
  })

  it('does not warn when the publication lies inside the advertisement validity', async () => {
    const wrapper = await mountPublications(
      [publicationData({ validTo: '2026-12-10' })],
      { validFrom: null, validTo: '2026-12-15' },
    )

    expect(wrapper.text()).not.toContain('Validity limited by the advertisement')
  })

  it('requires labels when the same channel is used more than once', async () => {
    const wrapper = await mountPublications([
      publicationData(),
      publicationData({ id: undefined, channel: ' facebook ' }),
    ])

    const labelInputs = wrapper.findAllComponents({ name: 'FormInput' }).filter(input => String(input.props('name')).endsWith('[label]'))

    expect(labelInputs.map(input => input.props('required') as boolean)).toEqual([true, true])
  })

  it('shows the link of a saved publication', async () => {
    const wrapper = await mountPublications([publicationData()])

    expect(wrapper.find('a[href="http://localhost:3000/apply?token=ad.abc"]').exists()).toBe(true)
  })

  it('adds an empty publication without an id', async () => {
    const modelValue: PublicationData[] = []
    const wrapper = await mountPublications(modelValue)

    await wrapper.findAllComponents({ name: 'CommonButton' }).at(-1)!.trigger('click')

    expect(modelValue).toEqual([{ channel: null, label: null, validFrom: null, validTo: null }])
  })
})
