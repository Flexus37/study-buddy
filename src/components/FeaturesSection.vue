<script setup>
import { ref } from 'vue'

defineProps({
  features: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['openModal'])
const activeFeature = ref(0)
</script>

<template>
  <section id="features" class="section section--soft">
    <div class="section-heading reveal">
      <p class="eyebrow">Основные функции</p>
      <h2>Все, что нужно для спокойной учебной недели</h2>
      <p>Быстро планируйте задачи, отслеживайте сроки и держите учебную нагрузку под контролем.</p>
    </div>

    <div class="features-grid">
      <article
        v-for="(feature, index) in features"
        :key="feature.title"
        class="feature-card"
        :class="{ 'feature-card--open': activeFeature === index }"
      >
        <button
          class="feature-card__button"
          type="button"
          :aria-expanded="activeFeature === index"
          @click="activeFeature = activeFeature === index ? -1 : index"
        >
          <span class="feature-card__icon">{{ feature.icon }}</span>
          <span>
            <strong>{{ feature.title }}</strong>
            <small>{{ feature.lead }}</small>
          </span>
          <b>{{ activeFeature === index ? '−' : '+' }}</b>
        </button>
        <div class="feature-card__details" :aria-hidden="activeFeature !== index">
          <div class="feature-card__details-inner">
            <p>{{ feature.details }}</p>
            <div class="feature-result">{{ feature.result }}</div>
            <button type="button" @click="emit('openModal', feature)">Подробнее</button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
