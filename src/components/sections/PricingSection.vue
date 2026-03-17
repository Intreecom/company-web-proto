<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const plans = [
  {
    name: 'Basic',
    price: 'Free',
    description: 'Create a paid benefits program for your community.',
    features: [
      'Unlimited claims on Basic Passes',
      'Member payments (12% fee)',
      '1x Community',
      'Community Control Panel',
      'Partnership feature',
    ],
    buttonVariant: 'secondary',
    popular: false,
  },
  {
    name: 'Standard',
    price: '€100/monthly',
    description: 'Establish an ambassador and customer loyalty program.',
    features: [
      'Everything in Basic +',
      'Advanced reporting and analytics',
      '50 Standard Pass claims',
      '2x Community',
      'Free Pass option',
      'Shareable Treets',
    ],
    buttonVariant: 'primary',
    popular: true,
  },
  {
    name: 'Pro',
    price: '€400/monthly',
    description: 'Accelerate your large ambassador & customer loyalty programs.',
    features: [
      'Everything in Standard +',
      'Advanced sharing features',
      '400 Standard/Pro Pass claims',
      '5x Community',
      'Hide/Unhide members',
      'Personalised + priority service',
    ],
    buttonVariant: 'secondary',
    popular: false,
  },
]
</script>

<template>
  <section id="pricing" class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div v-reveal>
        <SectionTitle
          badge="Pricing"
          heading="Choose the best plan for you"
          subheading="Simple, transparent pricing that grows with you. Try the Free plan and upgrade as per your needs."
          :center-on-mobile="true"
        />
      </div>
      <div v-reveal="{ stagger: 0.12 }" class="mt-title-gap flex flex-col gap-[var(--bento-grid-gap,4px)] md:flex-row">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="relative flex flex-1 flex-col overflow-clip rounded-[var(--radius-md)]"
        >
          <div
            v-if="plan.popular"
            class="btn-gradient h-[6px] w-full"
          />
          <div class="flex flex-1 flex-col gap-6 bg-surface-2 p-box-padding md:gap-8">
            <div class="flex flex-col">
              <div class="flex items-center justify-between">
                <h3 class="font-heading text-h4 font-semibold leading-[1.2] text-text-heading">
                  {{ plan.name }}
                </h3>
                <BaseBadge v-if="plan.popular" label="Popular" />
              </div>
              <p class="font-heading text-h4 font-semibold leading-[1.2] text-text-body-muted">
                {{ plan.price }}
              </p>
            </div>
            <p class="font-body text-body font-medium leading-[1.37] text-text-body-muted">
              {{ plan.description }}
            </p>
            <div class="flex flex-col gap-3">
              <div
                v-for="feat in plan.features"
                :key="feat"
                class="flex items-center gap-4"
              >
                <span class="size-[6px] shrink-0 rounded-full bg-brand-primary" />
                <span class="font-body text-body font-medium leading-[1.37] text-text-body">{{ feat }}</span>
              </div>
            </div>
            <div class="mt-auto pt-4">
              <BaseButton :variant="plan.buttonVariant" class="w-full">Get started</BaseButton>
            </div>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
