<script setup>
defineProps({
  content: {
    type: Object,
    default: null
  },
  downloadOptions: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="content" class="modal" role="dialog" aria-modal="true" @click.self="emit('close')">
    <div class="modal__panel">
      <button class="modal__close" type="button" aria-label="Закрыть окно" @click="emit('close')">×</button>
      <p class="eyebrow">StudyBuddy</p>
      <h2>{{ content.title || content.name }}</h2>
      <p>{{ content.details || content.text }}</p>
      <div v-if="content.result" class="modal__result">{{ content.result }}</div>
      <div v-if="content.download" class="download-options">
        <button v-for="option in downloadOptions" :key="option" type="button">
          {{ option }}
        </button>
      </div>
    </div>
  </div>
</template>
