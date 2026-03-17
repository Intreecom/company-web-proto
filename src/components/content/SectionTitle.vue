<script setup>
import BaseBadge from '@/components/base/BaseBadge.vue'

defineProps({
  badge: { type: String, default: '' },
  heading: { type: String, required: true },
  subheading: { type: String, default: '' },
  headingSize: { type: String, default: 'h2' },
  align: { type: String, default: 'left' },
  centerOnMobile: { type: Boolean, default: false },
  maxWidth: { type: String, default: '' },
})
</script>

<template>
  <div
    class="flex flex-col gap-4 sm:gap-6"
    :class="[
      centerOnMobile && align === 'left'
        ? 'items-center text-center md:items-start md:text-left'
        : align === 'center'
          ? 'items-center text-center'
          : 'items-start text-left',
    ]"
  >
    <BaseBadge v-if="badge" :label="badge" />
    <h2
      class="font-heading font-semibold text-text-heading"
      :class="[
        headingSize === 'h1' && 'text-h1 leading-[1.2] tracking-[-1px]',
        headingSize === 'h2' && 'text-h2 leading-[1.3]',
        headingSize === 'h3' && 'text-h3 leading-[1.2]',
        maxWidth,
      ]"
    >
      {{ heading }}
    </h2>
    <p
      v-if="subheading"
      class="font-body text-lead font-medium leading-[1.3] text-text-body-muted"
      :class="[maxWidth || 'max-w-[var(--grid-col-8)]']"
    >
      {{ subheading }}
    </p>
    <slot />
  </div>
</template>
