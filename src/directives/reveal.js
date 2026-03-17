import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * v-reveal directive — scroll-triggered entrance animation.
 *
 * Usage:
 *   v-reveal                                 fade up (default)
 *   v-reveal="{ from: 'left' }"             fade from left
 *   v-reveal="{ delay: 0.2 }"               with delay
 *   v-reveal="{ stagger: 0.1 }"             stagger direct children
 *   v-reveal="{ distance: 40 }"             travel distance in px
 *   v-reveal="{ duration: 0.8 }"            animation duration
 *   v-reveal="{ start: 'top 90%' }"         custom trigger point
 */
export const reveal = {
  mounted(el, binding) {
    const opts = {
      from: 'bottom',
      delay: 0,
      duration: 0.6,
      distance: 30,
      stagger: false,
      start: 'top 85%',
      ...binding.value,
    }

    const fromVars = { opacity: 0 }
    if (opts.from === 'bottom') fromVars.y = opts.distance
    else if (opts.from === 'top') fromVars.y = -opts.distance
    else if (opts.from === 'left') fromVars.x = -opts.distance
    else if (opts.from === 'right') fromVars.x = opts.distance

    const targets = opts.stagger ? el.children : el

    el._revealTween = gsap.fromTo(targets, fromVars, {
      opacity: 1,
      x: 0,
      y: 0,
      delay: opts.delay,
      duration: opts.duration,
      stagger: opts.stagger ? (typeof opts.stagger === 'number' ? opts.stagger : 0.1) : 0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: opts.start,
        toggleActions: 'play none none none',
      },
    })
  },

  unmounted(el) {
    if (el._revealTween) {
      if (el._revealTween.scrollTrigger) el._revealTween.scrollTrigger.kill()
      el._revealTween.kill()
    }
  },
}
