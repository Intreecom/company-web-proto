<script setup>
defineProps({
  label: { type: String, required: true },
  href: { type: String, default: '#' },
})
</script>

<template>
  <a
    :href="href"
    class="inline-flex items-center gap-2 font-body text-body font-medium leading-[1.37] text-text-body hover:text-brand-accent transition-colors"
  >
    <span>{{ label }}</span>
    <svg
      class="size-[var(--icon-sm)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      :stroke-width="1.5"
    >
      <path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</template>
