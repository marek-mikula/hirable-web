import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import File from '~/components/common/File.vue'
import type { File as FileResource } from '~/repositories/resources'
import { FILE_TYPE } from '~/types/enums'

function file(mime: string): FileResource {
  return { id: 1, type: FILE_TYPE.CANDIDATE_OTHER, extension: 'bin', name: 'file', mime, size: 100, data: {} }
}

describe('file', () => {
  it.each([
    ['application/pdf', 2],
    ['image/jpeg', 2],
    ['image/png', 2],
    ['image/webp', 2],
    ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 1],
  ])('offers a preview of %s files only when the browser can display them', async (mime, buttonCount) => {
    const wrapper = await mountSuspended(File, { props: { file: file(mime), disableEdit: true } })

    expect(wrapper.findAll('button')).toHaveLength(buttonCount)
  })
})
