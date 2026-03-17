<script setup>
import logoSrc from '@/assets/images/intree_logo_dark.svg'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'iOS App', href: '#' },
      { label: 'Android App', href: '#' },
      { label: 'Intree Hub', href: '#' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact us', href: '#' },
      { label: 'Our vision', href: '#' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Delete Account', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '#' },
      { label: 'Moderation Policy', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
]
</script>

<template>
  <footer class="w-full bg-surface-1 py-section">
    <div class="mx-auto max-w-[var(--grid-container)] px-4 sm:px-5 md:px-6">
      <div class="mb-8">
        <a href="/" class="flex items-center">
          <img :src="logoSrc" alt="intree" class="h-[15px] w-auto" />
        </a>
        <p class="mt-4 max-w-[var(--grid-col-4)] font-body text-body font-medium leading-[1.37] text-text-body-muted">
          A space to share and connect. No ads, data-mining or algorithms.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
        <div
          v-for="col in columns"
          :key="col.title"
        >
          <p class="mb-4 font-body text-small font-medium text-text-body-muted">{{ col.title }}</p>
          <ul class="flex flex-col gap-3">
            <li v-for="link in col.links" :key="link.label">
              <a
                :href="link.href"
                class="font-body text-body font-medium text-text-body transition-colors hover:text-brand-accent"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-8 border-t border-border-default pt-6">
        <p class="font-body text-small font-medium text-text-body-muted">
          &copy; 2026 intree.com
        </p>
      </div>
    </div>
  </footer>
</template>
