<template>
  <form
    :id="id"
    :action="action"
    :method="method"
    @submit.prevent="onSubmit"
  >
    <slot
      :is-loading="isLoading"
      :first-error="firstError"
    />
  </form>
</template>

<script setup lang="ts">
import type { FormHandler, FormExpose } from '~/types/components/common/form.types'
import type { InvalidDataResponse } from '~/repositories/responses'
import { RESPONSE_CODE } from '~/types/enums'

const props = withDefaults(defineProps<{
  id: string
  handler: FormHandler
  action?: string
  method?: string
}>(), {
  action: '#',
  method: 'POST',
})

const toaster = useToaster()
const {
  isLoading,
  setIsLoading,
  errors,
  clearErrors,
  parseErrors,
  firstError,
  setError,
} = useForm()

async function onSubmit(event: SubmitEvent): Promise<void> {
  // start loading
  setIsLoading(true)

  // clear errors
  clearErrors()

  await handle(async () => {
    await props.handler.onSubmit({
      isLoading,
      setIsLoading,
      errors,
      clearErrors,
      parseErrors,
      firstError,
      setError,
    }, event)
  }, async (e: any) => {
    // rethrow error which is not connected
    // to the request
    if (!isJsonResponseError(e)) {
      return false
    }

    if (!e.response || !e.response._data) {
      return false
    }

    // invalid content response
    if (e.response!._data!.code === RESPONSE_CODE.INVALID_CONTENT) {
      await handleInvalidData(e.response!._data as InvalidDataResponse)

      return true
    }

    let status = false

    // custom error handler for some specific cases
    if (props.handler.onError) {
      status = await props.handler.onError(e.response!, {
        isLoading,
        setIsLoading,
        errors,
        clearErrors,
        parseErrors,
        firstError,
        setError,
      }, event)
    }

    return status
  })

  setIsLoading(false)
}

async function handleInvalidData(response: InvalidDataResponse) {
  // parse errors from response
  parseErrors(response)

  // show notification message
  await toaster.error({
    title: 'toast.common.formErrors',
  })
}

function validate(): boolean {
  return (document.getElementById(props.id) as HTMLFormElement).checkValidity()
}

defineExpose<FormExpose>({
  validate,
})
</script>
