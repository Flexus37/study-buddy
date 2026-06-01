<script setup>
const emit = defineEmits(['navigate', 'openModal'])

function openPrivacy() {
  emit('openModal', {
    title: 'Политика конфиденциальности',
    text: 'StudyBuddy использует данные формы только для связи по раннему доступу. Данные не передаются третьим лицам и могут быть удалены по запросу пользователя.'
  })
}
</script>

<template>
  <footer class="site-footer">
    <p>© 2026 StudyBuddy</p>
    <div>
      <a href="#top" @click.prevent="emit('navigate', '#top')">VK</a>
      <a href="#top" @click.prevent="emit('navigate', '#top')">Telegram</a>
      <button type="button" @click="openPrivacy">Политика конфиденциальности</button>
    </div>
  </footer>
</template>
