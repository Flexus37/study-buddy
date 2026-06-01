<script setup>
import { onMounted, onUnmounted } from 'vue'
import AppModal from './components/AppModal.vue'
import BenefitsSection from './components/BenefitsSection.vue'
import FaqSection from './components/FaqSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import FinalCta from './components/FinalCta.vue'
import HeroSection from './components/HeroSection.vue'
import ReviewsSection from './components/ReviewsSection.vue'
import SignupSection from './components/SignupSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import {
  benefits,
  downloadOptions,
  faqs,
  features,
  navItems,
  partners,
  reviews
} from './constants/studyBuddy'
import { useModal } from './composables/useModal'
import { useRevealOnScroll } from './composables/useRevealOnScroll'
import { useScrollNavigation } from './composables/useScrollNavigation'
import { useSignupForm } from './composables/useSignupForm'

const {
  isScrolled,
  activeSection,
  scrollProgress,
  scrollToSection
} = useScrollNavigation(['features', 'benefits', 'reviews', 'download'])

const { modalContent, openModal, openDownloadModal, closeModal } = useModal()
const { form, errors, successMessage, submitForm, clearError } = useSignupForm()
useRevealOnScroll()

function handleDownloadClick() {
  openDownloadModal()
}

function handleSignupSubmit() {
  const message = submitForm()

  if (message) {
    openModal({
      title: 'Заявка успешно отправлена',
      text: message,
      result: 'Мы пришлем ссылку на ранний доступ на указанный email.'
    })
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('is-locked')
})
</script>

<template>
  <div class="page-shell">
    <SiteHeader
      :nav-items="navItems"
      :is-scrolled="isScrolled"
      :active-section="activeSection"
      :scroll-progress="scrollProgress"
      @navigate="scrollToSection"
      @download="handleDownloadClick"
    />

    <main id="top">
      <HeroSection
        :feature="features[0]"
        @navigate="scrollToSection"
        @open-modal="openModal"
      />
      <FeaturesSection :features="features" @open-modal="openModal" />
      <BenefitsSection :benefits="benefits" />
      <ReviewsSection :reviews="reviews" :partners="partners" @open-modal="openModal" />
      <FaqSection :faqs="faqs" />
      <SignupSection
        :form="form"
        :errors="errors"
        :success-message="successMessage"
        @submit="handleSignupSubmit"
        @clear-error="clearError"
      />
      <FinalCta @navigate="scrollToSection" @download="handleDownloadClick" />
    </main>

    <SiteFooter @navigate="scrollToSection" @open-modal="openModal" />

    <button
      v-show="isScrolled"
      class="back-to-top"
      type="button"
      aria-label="Вернуться наверх"
      @click="scrollToSection('#top')"
    >
      ↑
    </button>

    <AppModal
      :content="modalContent"
      :download-options="downloadOptions"
      @close="closeModal"
    />
  </div>
</template>
