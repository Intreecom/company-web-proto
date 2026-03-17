<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { useScrollDirection } from '@/composables/useScrollDirection'
import logoSrc from '@/assets/images/intree_logo_dark.svg'

const { isScrollingDown, isScrolled } = useScrollDirection(10)

const isMenuOpen = ref(false)
const isDropdownVisible = ref(false)
const dropdownRef = ref(null)

const navLinks = [
  { label: 'Intree App', href: '#' },
  { label: 'Intree Hub', href: '#' },
]

const productLinks = [
  { label: 'Passes', href: '/product/passes' },
  { label: 'Treets', href: '/product/treets' },
]

const moreLinks = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact us', href: '#' },
  { label: 'Blog', href: '#' },
]

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

watch(isMenuOpen, async (open) => {
  if (open) {
    isDropdownVisible.value = true
    await nextTick()

    if (dropdownRef.value) {
      gsap.fromTo(
        dropdownRef.value,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
      )

      const items = dropdownRef.value.querySelectorAll('.dropdown-item')
      gsap.fromTo(
        items,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.03, ease: 'power2.out', delay: 0.1 },
      )
    }
  } else {
    if (dropdownRef.value) {
      gsap.to(dropdownRef.value, {
        opacity: 0,
        y: -8,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          isDropdownVisible.value = false
        },
      })
    } else {
      isDropdownVisible.value = false
    }
  }
})

function onKeydown(e) {
  if (e.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 z-50 w-full transition-transform duration-400 ease-out"
    :class="[
      isScrollingDown && isScrolled && !isMenuOpen ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <div class="flex justify-center px-4 pt-3 sm:px-6 sm:pt-4">
      <!-- Nav Island -->
      <nav
        class="relative flex h-[54px] w-full max-w-[var(--grid-col-8)] items-center justify-between rounded-[var(--radius-xxl)] px-4 transition-all duration-300 sm:h-[60px] sm:px-5"
        :class="[
          isScrolled || isMenuOpen
            ? 'bg-neutral-0/80 shadow-sm backdrop-blur-2xl'
            : 'bg-neutral-0/50 backdrop-blur-lg',
        ]"
        aria-label="Main navigation"
      >
        <!-- Logo -->
        <a
          href="/"
          class="relative z-10 flex items-center"
          @click="closeMenu"
        >
          <img :src="logoSrc" alt="intree" class="h-[15px] w-auto" />
        </a>

        <!-- Right actions -->
        <div class="relative z-10 flex items-center gap-3">
          <a
            href="#"
            class="nav-cta hidden h-[var(--button-height-sm)] items-center px-[var(--button-padding-md)] rounded-[var(--button-radius)] font-body text-small font-medium text-button-text-primary btn-gradient sm:inline-flex"
          >
            Get started
          </a>

          <!-- Hamburger / Close toggle -->
          <button
            class="relative flex size-9 items-center justify-center"
            aria-label="Toggle menu"
            :aria-expanded="isMenuOpen"
            @click="toggleMenu"
          >
            <div class="flex w-[18px] flex-col items-center gap-[5px]">
              <span
                class="block h-[2px] w-full origin-center rounded-full bg-text-heading transition-all duration-400 ease-out"
                :class="isMenuOpen ? 'translate-y-[7px] rotate-45' : ''"
              />
              <span
                class="block h-[2px] w-full rounded-full bg-text-heading transition-all duration-400 ease-out"
                :class="isMenuOpen ? 'scale-x-0 opacity-0' : ''"
              />
              <span
                class="block h-[2px] w-full origin-center rounded-full bg-text-heading transition-all duration-400 ease-out"
                :class="isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''"
              />
            </div>
          </button>
        </div>
      </nav>
    </div>

    <!-- Dropdown Panel -->
    <div
      v-show="isDropdownVisible"
      ref="dropdownRef"
      class="mx-auto mt-2 max-w-[var(--grid-col-8)] px-4 sm:px-6"
    >
      <div class="rounded-[var(--radius-xxl)] bg-neutral-0 px-5 py-6 shadow-xl sm:px-8 sm:py-8">
        <div class="grid gap-8 sm:grid-cols-3">
          <!-- Column 1 -->
          <div class="space-y-4">
            <a
              v-for="link in navLinks"
              :key="link.label"
              :href="link.href"
              class="dropdown-item block font-body text-lead font-medium text-text-heading transition-colors hover:text-brand-accent"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </div>

          <!-- Column 2: Product -->
          <div class="space-y-4">
            <span class="dropdown-item block font-body text-small font-medium uppercase tracking-wider text-text-body-muted">
              Product
            </span>
            <a
              v-for="link in productLinks"
              :key="link.label"
              :href="link.href"
              class="dropdown-item block font-body text-lead font-medium text-text-heading transition-colors hover:text-brand-accent"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </div>

          <!-- Column 3 -->
          <div class="space-y-4">
            <a
              v-for="link in moreLinks"
              :key="link.label"
              :href="link.href"
              class="dropdown-item block font-body text-lead font-medium text-text-heading transition-colors hover:text-brand-accent"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="mt-8 flex items-center justify-between border-t border-border-default pt-6">
          <a
            href="#"
            class="dropdown-item font-body text-small font-medium text-text-body-muted transition-colors hover:text-text-body"
          >
            Login
          </a>
          <a
            href="#"
            class="dropdown-item inline-flex h-[var(--button-height-sm)] items-center px-[var(--button-padding-md)] rounded-[var(--button-radius)] font-body text-small font-medium text-button-text-primary btn-gradient sm:hidden"
          >
            Get started
          </a>
        </div>
      </div>
    </div>

  </header>
</template>
