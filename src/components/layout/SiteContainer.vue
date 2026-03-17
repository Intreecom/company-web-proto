<script setup>
defineProps({
  tag: { type: String, default: 'div' },
})
</script>

<template>
  <component
    :is="tag"
    class="mx-auto w-full max-w-[var(--grid-container)] px-4 sm:px-5 md:px-6"
  >
    <slot />
  </component>
</template>
