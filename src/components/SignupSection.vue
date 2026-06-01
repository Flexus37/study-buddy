<script setup>
defineProps({
  form: {
    type: Object,
    required: true
  },
  errors: {
    type: Object,
    required: true
  },
  successMessage: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['submit', 'clearError'])
</script>

<template>
  <section id="download" class="section signup-section">
    <div class="signup-copy reveal">
      <p class="eyebrow">Получить доступ</p>
      <h2>Скачайте приложение и начните планировать уже сегодня</h2>
      <p>
        Оставьте имя и email. Мы покажем ранний доступ и пришлем ссылку на установку StudyBuddy.
      </p>
      <div class="signup-notes">
        <span>Без оплаты</span>
        <span>Ответ на email</span>
        <span>Демо-доступ</span>
      </div>
    </div>

    <form class="signup-form reveal" novalidate @submit.prevent="emit('submit')">
      <label>
        <span>Имя</span>
        <input
          v-model="form.name"
          type="text"
          name="name"
          placeholder="Например, Антон"
          :aria-invalid="Boolean(errors.name)"
          @input="emit('clearError', 'name')"
        />
        <small v-if="errors.name">{{ errors.name }}</small>
      </label>

      <label>
        <span>Email</span>
        <input
          v-model="form.email"
          type="email"
          name="email"
          placeholder="student@mail.ru"
          :aria-invalid="Boolean(errors.email)"
          @input="emit('clearError', 'email')"
        />
        <small v-if="errors.email">{{ errors.email }}</small>
      </label>

      <label>
        <span>Статус</span>
        <select v-model="form.education" name="education">
          <option value="">Выберите, если хотите</option>
          <option>бакалавриат</option>
          <option>магистратура</option>
          <option>аспирантура</option>
        </select>
      </label>

      <label class="checkbox-field">
        <input v-model="form.consent" type="checkbox" @change="emit('clearError', 'consent')" />
        <span>Согласен получить письмо с доступом и обработкой заявки</span>
      </label>
      <small v-if="errors.consent" class="field-error">{{ errors.consent }}</small>

      <button class="button button--primary" type="submit">Получить доступ</button>
    </form>
  </section>
</template>
