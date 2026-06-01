<script setup>
defineProps({
  benefits: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section id="benefits" class="section benefits-section">
    <div class="section-heading reveal">
      <p class="eyebrow">Преимущества</p>
      <h2>Меньше стресса, больше понятного прогресса</h2>
    </div>

    <div class="benefits-grid">
      <article v-for="benefit in benefits" :key="benefit.title" class="benefit-card reveal">
        <span>{{ benefit.metric }}</span>
        <h3>{{ benefit.title }}</h3>
        <p>{{ benefit.text }}</p>
      </article>
    </div>
  </section>
</template>
