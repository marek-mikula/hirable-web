import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Requirements from '~/components/position/form/Requirements.vue'
import type { GenerateRequirementsData, RequirementData } from '~/repositories/position/inputs'
import { REQUIREMENT_IMPORTANCE, SCORE_CATEGORY } from '~/types/enums'

const { generateRequirements, showConfirmModalPromise } = vi.hoisted(() => ({
  generateRequirements: vi.fn((_data: unknown) => Promise.resolve({
    _data: {
      data: {
        requirements: [
          { id: null, text: 'Bookkeeping', category: 'experience', mandatory: true, importance: 3 },
        ],
      },
    },
  })),
  showConfirmModalPromise: vi.fn(() => Promise.resolve(true)),
}))

mockNuxtImport('useApi', () => () => ({
  position: {
    generateRequirements,
  },
}))

mockNuxtImport('useModalConfirm', () => () => ({
  showConfirmModalPromise,
}))

const generateData = { name: 'Accountant' } as GenerateRequirementsData

function requirement(text: string): RequirementData {
  return { id: 1, text, category: SCORE_CATEGORY.HARD_SKILLS, mandatory: false, importance: REQUIREMENT_IMPORTANCE.MEDIUM }
}

function mountRequirements(modelValue: RequirementData[]) {
  return mountSuspended(Requirements, {
    props: {
      'modelValue': modelValue,
      'onUpdate:modelValue': (value: RequirementData[]) => modelValue.splice(0, modelValue.length, ...value),
      generateData,
      'firstError': () => null,
    },
  })
}

function findButton(wrapper: Awaited<ReturnType<typeof mountRequirements>>, label: string) {
  return wrapper.findAll('button').find(button => button.text().includes(label))!
}

describe('position form requirements', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('adds and removes requirements', async () => {
    const requirements = [requirement('PHP')]
    const wrapper = await mountRequirements(requirements)

    await findButton(wrapper, 'Add requirement').trigger('click')

    expect(requirements).toHaveLength(2)
    expect(requirements[1]).toEqual({ text: '', category: SCORE_CATEGORY.HARD_SKILLS, mandatory: false, importance: REQUIREMENT_IMPORTANCE.MEDIUM })

    await wrapper.findAll('button').find(button => button.text() === '')!.trigger('click')

    expect(requirements).toHaveLength(1)
    expect(requirements[0]!.text).toBe('')
  })

  it('replaces requirements with the AI suggestion after confirmation', async () => {
    const requirements = [requirement('PHP')]
    const wrapper = await mountRequirements(requirements)

    await findButton(wrapper, 'Suggest with AI').trigger('click')
    await flushPromises()

    expect(showConfirmModalPromise).toHaveBeenCalledOnce()
    expect(generateRequirements).toHaveBeenCalledWith(generateData)
    expect(requirements).toEqual([{ text: 'Bookkeeping', category: SCORE_CATEGORY.EXPERIENCE, mandatory: true, importance: REQUIREMENT_IMPORTANCE.HIGH }])
  })

  it('keeps requirements when the replacement is not confirmed', async () => {
    showConfirmModalPromise.mockResolvedValueOnce(false)

    const requirements = [requirement('PHP')]
    const wrapper = await mountRequirements(requirements)

    await findButton(wrapper, 'Suggest with AI').trigger('click')
    await flushPromises()

    expect(generateRequirements).not.toHaveBeenCalled()
    expect(requirements[0]!.text).toBe('PHP')
  })

  it('suggests requirements without confirmation when there are none', async () => {
    const requirements: RequirementData[] = []
    const wrapper = await mountRequirements(requirements)

    await findButton(wrapper, 'Suggest with AI').trigger('click')
    await flushPromises()

    expect(showConfirmModalPromise).not.toHaveBeenCalled()
    expect(requirements).toHaveLength(1)
  })
})
