<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'ghost'].includes(v),
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  tag: {
    type: String,
    default: 'button',
  },
  href: {
    type: String,
    default: undefined,
  },
})
</script>

<template>
  <component
    :is="href ? 'a' : tag"
    :href="href"
    class="inline-flex items-center justify-center font-body font-medium whitespace-nowrap rounded-[var(--button-radius)]"
    :class="[
      size === 'sm'
        ? 'h-[var(--button-height-sm)] px-[var(--button-padding-md)] text-small'
        : 'h-[var(--button-height-md)] px-[var(--button-padding-lg)] text-body',
      variant === 'primary' && 'btn-gradient text-button-text-primary',
      variant === 'secondary' && 'bg-surface-3 text-text-heading',
      variant === 'ghost' && 'border border-border-default text-text-heading',
    ]"
  >
    <slot />
  </component>
</template>
