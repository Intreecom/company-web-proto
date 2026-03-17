<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import BaseButton from '@/components/base/BaseButton.vue'
</script>

<template>
  <section class="w-full bg-surface-1 pt-[calc(var(--spacing-section)+70px)] pb-section sm:pt-[calc(var(--spacing-section)+76px)]">
    <SiteContainer>
      <div class="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-6">
        <div v-reveal="{ duration: 0.8 }" class="flex flex-1 flex-col items-center gap-6 text-center sm:gap-8 lg:items-start lg:text-left">
          <h1 class="font-heading text-display font-bold leading-[1.1] tracking-[-1px] text-text-heading">
            Discover the power of sharing
          </h1>
          <p class="max-w-[var(--grid-col-5)] font-body text-lead font-medium leading-[1.3] text-text-body-muted">
            Invite ambassadors to share perks that ignite action, spark connection, and leave a lasting personal impression.
          </p>
          <div class="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <BaseButton variant="primary">Get started</BaseButton>
            <BaseButton variant="secondary">Talk to Sales</BaseButton>
          </div>
        </div>
        <div v-reveal="{ delay: 0.3, duration: 0.8 }" class="flex w-full flex-1 items-center justify-center">
          <div class="flex h-[320px] w-[220px] items-center justify-center rounded-[var(--radius-xxl)] bg-surface-2 sm:h-[400px] sm:w-[260px] lg:h-[500px] lg:w-[280px]">
            <p class="font-body text-body font-medium text-text-body-muted">[App Mockup]</p>
          </div>
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
