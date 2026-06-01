import { ref } from 'vue'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useSignupForm() {
  const form = ref({ name: '', email: '', education: '', consent: false })
  const errors = ref({})
  const successMessage = ref('')

  function clearError(field) {
    errors.value[field] = ''
  }

  function validateForm() {
    const nextErrors = {}
    const trimmedName = form.value.name.trim()
    const trimmedEmail = form.value.email.trim()

    if (trimmedName.length < 2) {
      nextErrors.name = 'Введите имя минимум из 2 символов'
    }

    if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Введите корректный email'
    }

    if (!form.value.consent) {
      nextErrors.consent = 'Подтвердите согласие на обработку заявки'
    }

    errors.value = nextErrors
    return Object.keys(nextErrors).length === 0
  }

  function submitForm() {
    successMessage.value = ''

    if (!validateForm()) {
      return null
    }

    const education = form.value.education ? ` (${form.value.education})` : ''
    successMessage.value = `${form.value.name.trim()}${education}, доступ оформлен. Проверьте почту для следующего шага.`
    const submittedMessage = successMessage.value
    form.value = { name: '', email: '', education: '', consent: false }
    return submittedMessage
  }

  return {
    form,
    errors,
    successMessage,
    clearError,
    submitForm
  }
}
