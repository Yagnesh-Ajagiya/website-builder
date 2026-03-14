<script setup lang="ts">
definePageMeta({
  layout: 'blank',
})
</script>

<template>
  <div class="h-screen flex flex-col">
    <div class="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 h-14 flex items-center justify-between px-4">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-lg">
        <UIcon name="i-heroicons-cube-transparent" class="w-6 h-6 text-primary-500" />
        WebsiteBuilder
      </NuxtLink>
      <div class="flex items-center gap-2">
        <UButton variant="ghost" icon="i-heroicons-eye">Preview</UButton>
        <UButton icon="i-heroicons-cloud-arrow-up">Publish</UButton>
      </div>
    </div>

    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar -->
      <aside class="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-y-auto p-4 space-y-4">
        <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Elements</h2>
        <div class="grid grid-cols-2 gap-2">
          <template v-for="block in blocks" :key="block.label">
            <UCard class="cursor-grab hover:ring-2 ring-primary-500 transition-all" :ui="{ body: { padding: 'p-3' } }">
              <div class="flex flex-col items-center gap-1 text-center">
                <UIcon :name="block.icon" class="w-6 h-6 text-gray-400" />
                <span class="text-xs text-gray-600 dark:text-gray-400">{{ block.label }}</span>
              </div>
            </UCard>
          </template>
        </div>
      </aside>

      <!-- Canvas -->
      <main class="flex-1 bg-gray-100 dark:bg-gray-950 overflow-auto flex items-start justify-center p-8">
        <div class="bg-white dark:bg-gray-900 w-full max-w-4xl min-h-[600px] rounded-xl shadow-xl p-8">
          <p class="text-gray-400 text-center mt-32">Drag elements here to start building your website</p>
        </div>
      </main>

      <!-- Properties Panel -->
      <aside class="w-72 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Properties</h2>
        <p class="text-sm text-gray-400">Select an element to edit its properties</p>
      </aside>
    </div>
  </div>
</template>

<script lang="ts">
const blocks = [
  { label: 'Heading', icon: 'i-heroicons-h1' },
  { label: 'Text', icon: 'i-heroicons-bars-3-bottom-left' },
  { label: 'Image', icon: 'i-heroicons-photo' },
  { label: 'Button', icon: 'i-heroicons-cursor-arrow-rays' },
  { label: 'Video', icon: 'i-heroicons-video-camera' },
  { label: 'Divider', icon: 'i-heroicons-minus' },
  { label: 'Card', icon: 'i-heroicons-rectangle-stack' },
  { label: 'Grid', icon: 'i-heroicons-squares-2x2' },
]
</script>
