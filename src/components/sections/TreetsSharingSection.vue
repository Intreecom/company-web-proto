<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'

const features = [
  {
    title: 'Brand safe',
    body: 'Treets are shared from your ambassadors to their network. Offers are only shown to the intended audiences.',
  },
  {
    title: 'Managed network effort',
    body: 'Design your campaign with full control over how many times any Treet can be shared.',
  },
  {
    title: 'Inner-circles to vast networks',
    body: 'Treets are meant to be shared from ambassadors to wide networks. Each share is a personal recommendation from one person to another.',
  },
  {
    title: 'One-click sharing',
    body: 'Treets can be easily shared directly via the Intree app or via link.',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div class="flex flex-col gap-8 lg:flex-row lg:gap-6">
        <div v-reveal class="flex flex-1 flex-col items-start">
          <SectionTitle
            heading="The power of sharing"
            subheading="Treets are designed to be shared from your closest ambassadors to their networks and beyond."
          />
          <div class="mt-6 flex flex-col gap-5 sm:mt-8 sm:gap-6">
            <div
              v-for="feat in features"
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
        </div>
        <div v-reveal="{ delay: 0.15 }" class="flex flex-1 items-center justify-center">
          <div class="flex h-[280px] w-full items-center justify-center rounded-[var(--radius-md)] bg-surface-2 lg:h-[460px]">
            <p class="font-body text-body font-medium text-text-body-muted">[Sharing Diagram]</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
