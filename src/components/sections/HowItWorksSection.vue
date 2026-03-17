<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'

const steps = [
  {
    number: 1,
    title: 'Create community',
    body: "Craft private communities tailored to every audience — whether loyal customers, dedicated employees, or select partners, you can design unique experiences.",
  },
  {
    number: 2,
    title: 'Build a pass',
    body: 'Create exclusive access for every member and ambassador. Deliver real value with unique rewards, special events, and shareable offers.',
  },
  {
    number: 3,
    title: 'Enjoy and share',
    body: "Give ambassadors perks they'll love to share, making every recommendation impactful and opening doors to connect with new audiences.",
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div v-reveal>
        <SectionTitle
          badge="Steps"
          heading="How it works"
          subheading="Our tool helps you build a community, create membership programs with perks to enjoy and share."
          :center-on-mobile="true"
        />
      </div>
      <div v-reveal="{ stagger: 0.12 }" class="mt-title-gap flex flex-col gap-[var(--bento-grid-gap,4px)] md:flex-row">
        <div
          v-for="step in steps"
          :key="step.number"
          class="flex flex-1 flex-col gap-5 rounded-[var(--radius-md)] bg-surface-2 p-box-padding md:gap-6"
        >
          <div class="flex size-8 items-center justify-center rounded-[var(--radius-sm)] bg-surface-3">
            <span class="font-heading text-body font-semibold text-text-heading">{{ step.number }}</span>
          </div>
          <div class="flex flex-col gap-3">
            <h3 class="font-heading text-h5 font-semibold leading-[1.25] text-text-heading">
              {{ step.title }}
            </h3>
            <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
              {{ step.body }}
            </p>
          </div>
          <div class="mt-auto flex h-[160px] items-center justify-center rounded-[var(--radius-sm)] bg-surface-3 md:h-[200px]">
            <p class="font-body text-body font-medium text-text-body-muted">[Step {{ step.number }} Image]</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
