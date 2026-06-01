<script setup>
defineProps({
  reviews: {
    type: Array,
    required: true
  },
  partners: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['openModal'])
</script>

<template>
  <section id="reviews" class="section section--ink">
    <div class="section-heading section-heading--light reveal">
      <p class="eyebrow">Социальное доказательство</p>
      <h2>Студенты уже планируют учебу спокойнее</h2>
    </div>

    <div class="reviews-grid">
      <article v-for="review in reviews" :key="review.name" class="review-card reveal">
        <div class="review-card__top">
          <span>{{ review.tag }}</span>
          <p>“{{ review.text }}”</p>
        </div>
        <div class="review-card__bottom">
          <em>{{ review.result }}</em>
          <button type="button" @click="emit('openModal', review)">Читать отзыв</button>
          <strong>{{ review.name }}</strong>
        </div>
      </article>
    </div>

    <div class="partner-strip reveal" aria-label="Партнерские вузы">
      <span v-for="partner in partners" :key="partner">{{ partner }}</span>
    </div>
  </section>
</template>
