<script setup>
import { ref } from 'vue'

defineProps({
  navItems: {
    type: Array,
    required: true
  },
  isScrolled: {
    type: Boolean,
    default: false
  },
  activeSection: {
    type: String,
    default: 'top'
  },
  scrollProgress: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['navigate', 'download'])
const isMenuOpen = ref(false)

function navigate(href) {
  isMenuOpen.value = false
  emit('navigate', href)
}

function download() {
  isMenuOpen.value = false
  emit('download')
}
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': isScrolled }">
    <div class="scroll-meter" :style="{ width: `${scrollProgress}%` }"></div>
    <a class="brand" href="#top" aria-label="StudyBuddy" @click.prevent="navigate('#top')">
      <span class="brand__mark">S</span>
      <span class="brand__text">StudyBuddy</span>
    </a>

    <button
      class="menu-button"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-label="Открыть меню"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav class="main-nav" :class="{ 'main-nav--open': isMenuOpen }" aria-label="Основная навигация">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        :class="{ 'is-active': activeSection === item.href.slice(1) }"
        @click.prevent="navigate(item.href)"
      >
        {{ item.label }}
      </a>
      <button class="nav-cta" type="button" @click="download">Скачать приложение</button>
    </nav>
  </header>
</template>
