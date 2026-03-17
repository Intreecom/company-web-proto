<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'

const features = [
  {
    title: 'Customized just for your brand',
    body: 'Create a branded experience that reflects your identity and resonates with every member.',
  },
  {
    title: 'Decide access and privacy',
    body: 'Create communities that are fully open or invite only.',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div class="flex flex-col gap-8 lg:flex-row lg:gap-6">
        <div v-reveal class="flex flex-1 flex-col items-start">
          <SectionTitle
            badge="Community"
            heading="Build a home for every group"
            subheading="Create a unique, private space for each audience — delivering tailored experiences that keep you relevant and connected."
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
          <div class="flex h-[280px] w-full items-center justify-center rounded-[var(--radius-md)] bg-surface-2 lg:h-[400px]">
            <p class="font-body text-body font-medium text-text-body-muted">[Community Screenshot]</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
