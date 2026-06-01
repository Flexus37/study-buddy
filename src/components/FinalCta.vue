<script setup>
const emit = defineEmits(['navigate', 'download'])
</script>

<template>
  <section class="final-cta section">
    <div class="final-cta__icon" aria-hidden="true">S</div>
    <h2>Скачать приложение и начни планировать</h2>
    <p>StudyBuddy помогает держать учебу, дедлайны и прогресс в одном понятном ритме.</p>
    <div class="final-cta__actions">
      <button class="button button--dark" type="button" @click="emit('download')">Скачать приложение</button>
      <a class="button button--light" href="#features" @click.prevent="emit('navigate', '#features')">Посмотреть функции</a>
    </div>
  </section>
</template>
