<script setup>
import { ref } from 'vue'

defineProps({
  feature: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['navigate', 'openModal'])
const completion = 75
const mockupSrc = ref('/assets/images/iphone-mockup.png')

function useFallbackMockup() {
  if (mockupSrc.value !== '/assets/images/iPhone%2016%20Pro.png') {
    mockupSrc.value = '/assets/images/iPhone%2016%20Pro.png'
  }
}
</script>

<template>
  <section class="hero section">
    <div class="hero__content reveal">
      <p class="eyebrow">Учебные задачи без хаоса</p>
      <h1>Планируй учебу легко с StudyBuddy</h1>
      <p class="hero__lead">
        Контролируйте задачи, дедлайны и прогресс в одном приложении. План на день собирается за минуту, а важные сроки больше не теряются в чатах.
      </p>
      <div class="hero__actions">
        <a class="button button--primary" href="#download" @click.prevent="emit('navigate', '#download')">
          Скачать сейчас
        </a>
        <button class="button button--ghost" type="button" @click="emit('openModal', feature)">
          Как это работает
        </button>
      </div>
      <div class="hero__stats" aria-label="Показатели StudyBuddy">
        <span><strong>12</strong> задач на неделю</span>
        <span><strong>{{ completion }}%</strong> прогресс</span>
        <span><strong>3</strong> дедлайна сегодня</span>
      </div>
    </div>

    <div class="phone-stage reveal reveal--late" aria-label="Иллюстрация приложения StudyBuddy">
      <div class="phone-glow"></div>
      <div class="iphone-mockup">
        <div class="mockup-screen">
          <div class="app-topbar">
            <span>StudyBuddy</span>
            <b>Неделя 7</b>
          </div>
          <div class="app-card app-card--top">
            <span>Сегодня</span>
            <strong>Фокус: курсовая</strong>
            <small>2 важных дела до 18:00</small>
          </div>
          <div class="progress-ring">
            <span>{{ completion }}%</span>
          </div>
          <div class="task-list">
            <div class="task task--hot">
              <span></span>
              <p>Сдать лабораторную</p>
              <b>18:00</b>
            </div>
            <div class="task task--calm">
              <span></span>
              <p>Повторить лекции</p>
              <b>20 мин</b>
            </div>
            <div class="task task--fresh">
              <span></span>
              <p>Созвон команды</p>
              <b>завтра</b>
            </div>
          </div>
          <div class="app-tabbar">
            <span class="is-current">План</span>
            <span>Дедлайны</span>
            <span>Прогресс</span>
          </div>
        </div>
        <img :src="mockupSrc" alt="" aria-hidden="true" @error="useFallbackMockup" />
      </div>
    </div>
  </section>
</template>
