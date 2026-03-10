import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Structure from '~/components/interview/Structure.vue'
import type { InterviewAnswer, InterviewStructure } from '~/repositories/resources'
import { INTERVIEW_QUESTION_TYPE, INTERVIEW_SECTION_TYPE, REQUIREMENT_IMPORTANCE } from '~/types/enums'

const structure: InterviewStructure = {
  goal: 'Verify teamwork',
  competencies: [{ key: 'c1', name: 'Teamwork', description: 'Cooperates', requirementIds: [9], importance: REQUIREMENT_IMPORTANCE.HIGH }],
  sections: [
    {
      type: INTERVIEW_SECTION_TYPE.CORE,
      title: 'Core',
      minutes: 30,
      guidance: 'Rate every answer',
      questions: [{ key: 'q1', text: 'Describe a conflict.', type: INTERVIEW_QUESTION_TYPE.BEHAVIORAL, competencyKey: 'c1', purpose: 'Teamwork', probes: ['How did it end?'], anchors: { low: 'Weak answer', mid: 'Expected answer', high: 'Exceptional answer' } }],
    },
    {
      type: INTERVIEW_SECTION_TYPE.VERIFICATION,
      title: 'Verification',
      minutes: 5,
      guidance: 'Verify the CV',
      questions: [{ key: 'q2', text: 'Which tools?', type: INTERVIEW_QUESTION_TYPE.VERIFICATION, competencyKey: null, purpose: 'Tools', probes: [], anchors: null }],
    },
  ],
}

describe('interview structure', () => {
  it('shows competencies with their requirements, questions and anchors', async () => {
    const wrapper = await mountSuspended(Structure, {
      props: { structure, requirements: [{ id: 9, text: 'Team leading', category: 'softSkills', mandatory: false, importance: 3 }] as never },
    })

    expect(wrapper.text()).toContain('Team leading')
    expect(wrapper.text()).toContain('How did it end?')
    expect(wrapper.text()).toContain('Exceptional answer')
    expect(wrapper.findAll('dl')).toHaveLength(1)
  })

  it('labels requirements that no longer exist on the position as removed', async () => {
    const wrapper = await mountSuspended(Structure, {
      props: { structure: { ...structure, competencies: [{ ...structure.competencies[0]!, requirementIds: [9, 10] }] }, requirements: [{ id: 9, text: 'Team leading', category: 'softSkills', mandatory: false, importance: 3 }] as never },
    })

    expect(wrapper.text()).toContain('Team leading · removed requirement')
  })

  it('rates only scored questions in the scorecard', async () => {
    const answers: InterviewAnswer[] = [{ key: 'q1', score: null, note: null }, { key: 'q2', score: null, note: null }]

    const wrapper = await mountSuspended(Structure, {
      props: { structure, 'editable': true, answers, 'onUpdate:answers': () => {} },
    })

    const scoreButtons = wrapper.findAllComponents({ name: 'CommonButton' })

    expect(scoreButtons).toHaveLength(6)

    await scoreButtons.find(button => button.props('label') === '4')!.trigger('click')

    expect(answers[0]!.score).toBe(4)
    expect(wrapper.findAllComponents({ name: 'FormTextarea' })).toHaveLength(2)
  })
})
