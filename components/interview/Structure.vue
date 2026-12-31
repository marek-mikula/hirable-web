<template>
  <div class="space-y-4 text-sm">
    <p class="text-muted">
      {{ structure.goal }}
    </p>

    <section class="space-y-2">
      <h3 class="text-section font-semibold text-content">
        {{ $t('model.interview.competencies') }}
      </h3>
      <ul class="grid gap-2 lg:grid-cols-2">
        <li
          v-for="competency in structure.competencies"
          :key="competency.key"
          class="space-y-1 rounded-card border border-line bg-surface p-3.5"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-medium text-content">{{ competency.name }}</span>
            <span class="shrink-0 text-xs text-muted">
              {{ $t(`model.positionRequirement.importances.${competency.importance}`) }}
              <template v-if="getCompetencyScore(competency.key) !== undefined">
                · {{ formatInterviewScore(getCompetencyScore(competency.key) ?? null) }}
              </template>
            </span>
          </div>
          <p class="text-muted">
            {{ competency.description }}
          </p>
          <p
            v-if="getRequirementTexts(competency.requirementIds).length > 0"
            class="text-xs text-subtle"
          >
            {{ getRequirementTexts(competency.requirementIds).join(' · ') }}
          </p>
        </li>
      </ul>
    </section>

    <section
      v-for="section in structure.sections"
      :key="section.type"
      class="space-y-2"
    >
      <div class="flex items-center gap-2">
        <h3 class="flex-1 text-section font-semibold text-content">
          {{ section.title }}
        </h3>
        <CommonBadge
          v-if="isScoredSection(section)"
          :label="$t('model.interview.scored')"
          variant="info"
        />
        <span class="text-xs text-muted">{{ $t('model.interview.durationMinutes', { minutes: section.minutes }) }}</span>
      </div>
      <p class="text-muted italic">
        {{ section.guidance }}
      </p>

      <ol class="space-y-3">
        <li
          v-for="question in section.questions"
          :key="question.key"
          class="space-y-2 rounded-card border border-line bg-surface p-3.5"
        >
          <div class="flex flex-wrap items-center gap-2">
            <CommonBadge
              :label="$t(`model.interview.questionTypes.${question.type}`)"
              variant="secondary"
            />
            <span
              v-if="question.competencyKey"
              class="text-xs text-muted"
            >
              {{ getCompetencyName(question.competencyKey) }}
            </span>
            <span
              v-if="getQuestionResult(question.key)"
              class="ml-auto flex items-center gap-2 text-xs text-muted"
            >
              <CommonBadge
                v-if="getQuestionResult(question.key)!.isDiscrepant"
                :label="$t('model.interview.discrepant')"
                variant="warning"
              />
              {{ formatInterviewScore(getQuestionResult(question.key)!.score) }}
            </span>
          </div>

          <p class="font-medium text-content">
            {{ question.text }}
          </p>
          <p class="text-xs text-muted">
            {{ question.purpose }}
          </p>

          <ul
            v-if="question.probes.length > 0"
            class="list-disc pl-5 text-muted"
          >
            <li
              v-for="(probe, probeIndex) in question.probes"
              :key="probeIndex"
            >
              {{ probe }}
            </li>
          </ul>

          <dl
            v-if="question.anchors"
            class="grid gap-2 text-xs lg:grid-cols-3"
          >
            <div
              v-for="anchor in getAnchors(question.anchors)"
              :key="anchor.score"
              class="rounded-control border border-strong bg-raised p-2.5"
            >
              <dt class="font-medium text-muted">
                {{ anchor.score }}
              </dt>
              <dd class="text-muted">
                {{ anchor.text }}
              </dd>
            </div>
          </dl>

          <div
            v-if="editable && getAnswer(question.key)"
            class="space-y-2 border-t border-line pt-2"
          >
            <div
              v-if="question.anchors"
              class="flex flex-wrap items-center gap-1.5"
            >
              <CommonButton
                v-for="score in interviewConfig.scores"
                :key="score"
                :variant="getAnswer(question.key)!.score === score ? 'primary' : 'secondary'"
                :size="1"
                :label="String(score)"
                :disabled="disabled"
                @click="getAnswer(question.key)!.score = score"
              />
              <CommonButton
                :variant="getAnswer(question.key)!.score === null ? 'primary' : 'secondary'"
                :size="1"
                :label="$t('model.interview.notScored')"
                :disabled="disabled"
                @click="getAnswer(question.key)!.score = null"
              />
            </div>
            <FormTextarea
              v-model="getAnswer(question.key)!.note"
              :name="`answers.${question.key}.note`"
              height="h-20"
              :placeholder="$t('model.interview.answerNote')"
              :maxlength="interviewConfig.maxAnswerNoteLength"
              :disabled="disabled"
              hide-counter
            />
          </div>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
import type {
  InterviewAnchors,
  InterviewAnswer,
  InterviewResult,
  InterviewSection,
  InterviewStructure,
  PositionRequirement,
} from '~/repositories/resources'
import { INTERVIEW_SECTION_TYPE } from '~/types/enums'
import { formatInterviewScore } from '~/functions/interview'
import { interviewConfig } from '~/config/interview'

const props = withDefaults(defineProps<{
  structure: InterviewStructure
  requirements?: PositionRequirement[]
  result?: InterviewResult | null
  editable?: boolean
  disabled?: boolean
}>(), {
  requirements: () => [],
  result: null,
  editable: false,
  disabled: false,
})

const { t } = useI18n()

const answers = defineModel<InterviewAnswer[]>('answers', { default: () => [] })

function isScoredSection(section: InterviewSection): boolean {
  return section.type === INTERVIEW_SECTION_TYPE.CORE
}

function getCompetencyName(key: string): string {
  return props.structure.competencies.find(competency => competency.key === key)?.name ?? ''
}

function getCompetencyScore(key: string): number | null | undefined {
  return props.result?.competencies.find(competency => competency.key === key)?.score
}

function getRequirementTexts(requirementIds: number[]): string[] {
  return requirementIds.map(requirementId => props.requirements.find(requirement => requirement.id === requirementId)?.text ?? t('model.interview.removedRequirement'))
}

function getQuestionResult(key: string): InterviewResult['questions'][number] | null {
  return props.result?.questions.find(question => question.key === key) ?? null
}

function getAnswer(key: string): InterviewAnswer | undefined {
  return answers.value.find(answer => answer.key === key)
}

function getAnchors(anchors: InterviewAnchors): { score: number, text: string }[] {
  return [
    { score: 1, text: anchors.low },
    { score: 3, text: anchors.mid },
    { score: 5, text: anchors.high },
  ]
}
</script>
