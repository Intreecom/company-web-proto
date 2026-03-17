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
        class="group flex w-full cursor-pointer items-center justify-between py-5 text-left transition-opacity duration-300 hover:opacity-60"
        :aria-expanded="openIndex === i"
        @click="toggle(i)"
      >
        <span class="pr-6 font-body text-body font-medium leading-[1.37] text-text-body">
          {{ item.question }}
        </span>
        <svg
          class="size-[var(--icon-sm)] shrink-0 text-icon-default transition-all duration-200"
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
        class="grid transition-[grid-template-rows] duration-300 ease-out"
        :class="openIndex === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <div class="pb-5 pr-8 sm:pb-7">
            <p class="font-body text-body font-medium leading-[1.37] text-text-body">
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
