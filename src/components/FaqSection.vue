<script setup>
import { ref } from 'vue'

defineProps({
  faqs: {
    type: Array,
    required: true
  }
})

const activeFaq = ref(0)
</script>

<template>
  <section class="section faq-section">
    <div class="section-heading reveal">
      <p class="eyebrow">Вопросы</p>
      <h2>Коротко о сценариях использования</h2>
    </div>
    <div class="faq-list">
      <article v-for="(item, index) in faqs" :key="item.question" class="faq-item">
        <button type="button" :aria-expanded="activeFaq === index" @click="activeFaq = activeFaq === index ? -1 : index">
          <span>{{ item.question }}</span>
          <b>{{ activeFaq === index ? '−' : '+' }}</b>
        </button>
        <div class="faq-item__answer" :aria-hidden="activeFaq !== index">
          <p>{{ item.answer }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
