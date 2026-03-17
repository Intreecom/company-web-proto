<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'
import ArrowLink from '@/components/base/ArrowLink.vue'

const subFeatures = [
  {
    title: 'Treets are better shared',
    body: 'Treets are designed to be shared easily and privately. Each share is a personal recommendation of your brand or products from one person to the next.',
  },
  {
    title: 'Ignite action',
    body: 'Each Treet delivers a custom landing page with instructions, dates, and availability — building a strong brand connection and instilling urgency in every offer.',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div class="flex flex-col gap-8 lg:flex-row lg:gap-6">
        <div v-reveal class="flex flex-1 flex-col items-start">
          <SectionTitle
            badge="Treets"
            heading="Perks that inspire action"
            subheading="Create and customize any perk to fit your brand and strategy. Whether it's event invites, exclusive offers or early access you have full control over the what, when and how, so each Treet inspires action."
          />
          <div class="mt-6 flex flex-col gap-5 sm:mt-8 sm:gap-6">
            <div
              v-for="feat in subFeatures"
              :key="feat.title"
              class="flex flex-col gap-2"
            >
              <h4 class="font-heading text-lead font-semibold leading-[1.3] text-text-heading">
                {{ feat.title }}
              </h4>
              <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
                {{ feat.body }}
              </p>
            </div>
          </div>
          <div class="mt-6 sm:mt-8">
            <ArrowLink label="Read more" href="/product/treets" />
          </div>
        </div>
        <div v-reveal="{ delay: 0.15 }" class="flex flex-1 items-center justify-center">
          <div class="flex h-[280px] w-full items-center justify-center rounded-[var(--radius-md)] bg-surface-2 lg:h-[400px]">
            <p class="font-body text-body font-medium text-text-body-muted">[Treets Screenshot]</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
