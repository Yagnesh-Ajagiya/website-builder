<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Builder', to: '/builder' },
  { label: 'Templates', to: '/templates' },
  { label: 'Docs', to: '/docs' },
]
</script>

<template>
  <header class="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur sticky top-0 z-50">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-xl">
        <UIcon name="i-heroicons-cube-transparent" class="w-7 h-7 text-primary-500" />
        <span>WebsiteBuilder</span>
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-1">
        <UButton
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          variant="ghost"
          color="gray"
        >
          {{ link.label }}
        </UButton>
      </nav>

      <div class="flex items-center gap-2">
        <UColorModeButton />
        <UButton to="/builder" color="primary">
          Get Started
        </UButton>
      </div>
    </div>
  </header>
</template>
