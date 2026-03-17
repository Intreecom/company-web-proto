<script setup>
import { ref } from 'vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const openIndex = ref(-1)

function toggle(index) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <div class="flex flex-col items-start w-full">
    <div
      v-for="(item, i) in items"
      :key="i"
      class="w-full border-b border-border-default"
    >
      <button
        class="flex w-full items-center justify-between py-5 text-left"
        :aria-expanded="openIndex === i"
        @click="toggle(i)"
      >
        <span class="font-body text-body font-medium leading-[1.37] text-text-body pr-6">
          {{ item.question }}
        </span>
        <svg
          class="size-[var(--icon-sm)] shrink-0 text-icon-default transition-transform duration-200"
          :class="{ 'rotate-180': openIndex === i }"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          :stroke-width="1.5"
        >
          <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div
        v-show="openIndex === i"
        class="pb-7 pr-8"
      >
        <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
          {{ item.answer }}
        </p>
      </div>
    </div>
  </div>
</template>
