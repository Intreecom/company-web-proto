<script setup>
defineProps({
  label: { type: String, required: true },
})
</script>

<template>
  <span
    class="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-surface-3 px-3 py-1 font-body text-small font-medium leading-[1.5] text-text-heading"
  >
    {{ label }}
  </span>
</template>
