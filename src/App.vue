<script setup>
import { Analytics } from '@vercel/analytics/vue'
import AppNav from '@/components/layout/AppNav.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-surface-1 font-body">
    <AppNav />
    <RouterView />
    <AppFooter />
    <Analytics />
  </div>
</template>
