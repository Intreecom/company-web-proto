<script setup>
import SiteContainer from '@/components/layout/SiteContainer.vue'
import SectionTitle from '@/components/content/SectionTitle.vue'
import BaseAccordion from '@/components/base/BaseAccordion.vue'
import ArrowLink from '@/components/base/ArrowLink.vue'

const faqItems = [
  {
    question: 'What is a Basic Pass?',
    answer: 'A Basic Pass allows you to distribute Treets directly to community members. However, members cannot share Treets from a Basic Pass with others.',
  },
  {
    question: 'What is an Ambassador Pass?',
    answer: 'An Ambassador Pass lets you distribute Treets to community members, who can then share them with their own network, expanding your reach.',
  },
  {
    question: 'What counts as a Pass Claim?',
    answer: "A Pass Claim occurs whenever a unique user joins or purchases an Ambassador Pass. Each unique user is counted toward your plan's claim limit.",
  },
  {
    question: 'What is the difference between standard and advanced sharing?',
    answer: 'Standard Sharing allows members with an Ambassador Pass to share Treets outside your community, while Advanced Sharing lets recipients further share Treets with custom limits set by you.',
  },
  {
    question: 'What are the fees associated with paid Passes?',
    answer: 'Intree charges a 12% transaction fee on all paid Pass purchases, with a minimum Pass price of €2. Additional Stripe fees may occur.',
  },
  {
    question: 'What can I do with the partnership feature?',
    answer: 'The Partnership Feature allows you to share Treets with other Intree Hub users, enabling them to distribute the Treets to their own members.',
  },
]
</script>

<template>
  <section class="w-full bg-surface-1 py-section">
    <SiteContainer>
      <div class="flex flex-col gap-8 lg:flex-row lg:gap-6">
        <div v-reveal class="w-full shrink-0 lg:sticky lg:top-28 lg:w-[var(--grid-col-4)] lg:self-start">
          <SectionTitle
            badge="Support"
            heading="FAQ"
            subheading="Everything you need to know about the product and billing."
            heading-size="h2"
          />
          <div class="mt-6">
            <ArrowLink label="Help center" href="https://support.intreehub.com/" />
          </div>
        </div>
        <div v-reveal="{ delay: 0.15 }" class="flex-1">
          <BaseAccordion :items="faqItems" />
        </div>
      </div>
    </SiteContainer>
  </section>
</template>
