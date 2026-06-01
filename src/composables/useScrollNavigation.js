import { onMounted, onUnmounted, ref } from 'vue'

export function useScrollNavigation(sectionIds) {
  const isScrolled = ref(false)
  const activeSection = ref('top')
  const scrollProgress = ref(0)

  function updateScrollState() {
    const scrollTop = window.scrollY
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let current = ''

    isScrolled.value = scrollTop > 8
    scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element && element.getBoundingClientRect().top <= 150) {
        current = id
      }
    }

    activeSection.value = current || 'top'
  }

  function scrollToSection(href) {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  onMounted(() => {
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', updateScrollState)
    window.removeEventListener('resize', updateScrollState)
  })

  return {
    isScrolled,
    activeSection,
    scrollProgress,
    scrollToSection
  }
}
