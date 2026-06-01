import { onMounted, onUnmounted } from 'vue'

export function useRevealOnScroll() {
  let observer

  onMounted(() => {
    const elements = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12
      }
    )

    elements.forEach((element) => observer.observe(element))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
