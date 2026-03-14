<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const { data: page } = await useAsyncData('home', () => queryContent('/').findOne())
</script>

<template>
  <div class="container mx-auto px-4 py-16">
    <section class="text-center space-y-6">
      <h1 class="text-5xl font-bold tracking-tight">
        Website Builder
      </h1>
      <p class="text-xl text-gray-500 max-w-2xl mx-auto">
        Build stunning websites with ease using our powerful drag-and-drop builder, 
        powered by Nuxt 4 and Vue 3.
      </p>
      <div class="flex gap-4 justify-center">
        <UButton size="xl" to="/builder">
          Start Building
        </UButton>
        <UButton size="xl" variant="ghost" to="/docs">
          Documentation
        </UButton>
      </div>
    </section>

    <section class="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-bolt" class="text-primary-500 w-6 h-6" />
            <h3 class="font-semibold text-lg">Lightning Fast</h3>
          </div>
        </template>
        <p class="text-gray-500">Built on Nuxt 4 with server-side rendering and static generation for blazing-fast performance.</p>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-paint-brush" class="text-primary-500 w-6 h-6" />
            <h3 class="font-semibold text-lg">Fully Customizable</h3>
          </div>
        </template>
        <p class="text-gray-500">Customize every aspect of your website with our intuitive visual editor and theme system.</p>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-device-phone-mobile" class="text-primary-500 w-6 h-6" />
            <h3 class="font-semibold text-lg">Responsive Design</h3>
          </div>
        </template>
        <p class="text-gray-500">Every website you build is automatically optimized for all screen sizes and devices.</p>
      </UCard>
    </section>
  </div>
</template>
