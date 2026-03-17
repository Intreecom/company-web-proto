import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollDirection(threshold = 10) {
  const isScrollingDown = ref(false)
  const isScrolled = ref(false)
  let lastScrollY = 0
  let ticking = false

  function update() {
    const currentScrollY = window.scrollY
    isScrolled.value = currentScrollY > threshold

    if (Math.abs(currentScrollY - lastScrollY) < threshold) {
      ticking = false
      return
    }

    isScrollingDown.value = currentScrollY > lastScrollY
    lastScrollY = currentScrollY
    ticking = false
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update)
      ticking = true
    }
  }

  onMounted(() => {
    lastScrollY = window.scrollY
    isScrolled.value = window.scrollY > threshold
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { isScrollingDown, isScrolled }
}
