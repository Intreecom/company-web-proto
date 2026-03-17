<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'

const cards = [
  {
    heading: 'Inspire personal recommendations through meaningful perks.',
    body: 'Give your ambassadors rewards and opportunities to reach new audiences with exclusive perks made for sharing.',
    placeholder: '[Phone App Screenshot]',
  },
  {
    heading: '1 recommendation = 50 ads.',
    body: "People trust people, not ads. A personal recommendation is up to 50x more powerful than ads. Authentic and unbeatable.",
    placeholder: '[Graph / Chart Image]',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div v-reveal="{ stagger: 0.15 }" class="flex flex-col gap-[var(--bento-grid-gap,4px)] md:flex-row">
        <div
          v-for="card in cards"
          :key="card.heading"
          class="flex flex-1 flex-col gap-6 rounded-[var(--radius-md)] bg-surface-2 p-box-padding md:gap-8"
        >
          <div class="flex flex-col gap-3 md:gap-4">
            <h3 class="font-heading text-h4 font-semibold leading-[1.2] text-text-heading">
              {{ card.heading }}
            </h3>
            <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
              {{ card.body }}
            </p>
          </div>
          <div class="flex h-[180px] items-center justify-center rounded-[var(--radius-sm)] bg-surface-3 md:h-[240px]">
            <p class="font-body text-body font-medium text-text-body-muted">{{ card.placeholder }}</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
