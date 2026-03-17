<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'
import ArrowLink from '@/components/base/ArrowLink.vue'

const cards = [
  {
    title: 'For ambassadors & sharing',
    body: 'Grant your trusted ambassadors a special pass with exclusive perks to enjoy and share beyond your community.',
  },
  {
    title: 'For employee appreciation',
    body: 'Reward employees with tailored and meaningful perks — whether from your own offerings or sourced from trusted partners.',
  },
  {
    title: 'For loyalty & frequent visits',
    body: 'Build lasting loyalty with perks designed to reward frequent visits and keep your customers coming back.',
  },
  {
    title: 'For eventful moments',
    body: 'Craft unforgettable experiences with event passes that unlock exclusive perks, perfect for special occasions.',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div v-reveal>
        <SectionTitle
          badge="Passes"
          heading="Design unique experiences"
          subheading="Configure any kind of membership pass with customisable design and deepen the relationship with those that matter to your business."
          :center-on-mobile="true"
        />
      </div>
      <div v-reveal="{ stagger: 0.1 }" class="mt-title-gap flex flex-wrap gap-[var(--bento-grid-gap,4px)]">
        <div
          v-for="card in cards"
          :key="card.title"
          class="flex w-full flex-col gap-4 rounded-[var(--radius-md)] bg-surface-2 p-box-padding sm:w-[calc(50%-2px)]"
        >
          <h3 class="font-heading text-h5 font-semibold leading-[1.25] text-text-heading">
            {{ card.title }}
          </h3>
          <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
            {{ card.body }}
          </p>
        </div>
      </div>
      <div class="mt-6 sm:mt-8">
        <ArrowLink label="Read more" href="/product/passes" />
      </div>
    </SiteContainer>
  </section>
</template>
