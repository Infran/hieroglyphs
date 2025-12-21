<template>
  <div class="p-8">
    <h1 class="text-center mb-4">Color Palettes</h1>

    <!-- Full Palettes -->
    <section class="mb-8">
      <h2 class="mt-12 text-2xl text-center mb-4">Full Palettes</h2>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
        <div v-for="palette in palettes" :key="palette.name" class="rounded-lg overflow-hidden shadow-sm border border-outline">
          <h3 class="bg-primary text-on-primary p-4 text-xl border-b border-outline text-center">{{ palette.name }}</h3>
          <div class="grid">
            <div v-for="color in palette.colors" :key="color" class="p-4 flex justify-between items-center" :style="{ backgroundColor: `var(${color})`, color: `var(${Number(color.replace(/\D/g, '')) <= 500 ? '--color-black' : '--color-white'})` }">
              <div class="font-mono text-sm">
                <span class="font-bold text-shadow-lg shadow-black">{{ color }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Semantic Colors -->
    <section class="mb-8">
      <h2 class="mt-12 text-2xl text-center mb-4">Semantic Colors</h2>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
        <div v-for="theme in themes" :key="theme.name" class="rounded-lg overflow-hidden shadow-sm border border-outline">
          <h3 class="bg-primary text-on-primary p-4 text-xl border-b border-outline text-center">{{ theme.name }}</h3>
          <div class="grid" v-bind:class="theme.class">
            <div v-for="color in theme.semanticColors" :key="color" class="p-4 flex justify-between items-center" :style="{ backgroundColor: `var(${color})`, color : `var(${color === '--color-outline' ? '--color-black' : color.includes('-on-') ? color.replace('--color-on-', '--color-') : color.replace('--color-', '--color-on-')})` }">
              <div class="font-mono text-sm">
                <span class="font-bold text-shadow-lg shadow-black">{{ color }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'PaletteExamples',
  data() {
    return {
      palettes: [
  {
    "name": "Primary",
    "colors": [
      "--color-primary-50",
      "--color-primary-100",
      "--color-primary-200",
      "--color-primary-300",
      "--color-primary-400",
      "--color-primary-500",
      "--color-primary-600",
      "--color-primary-700",
      "--color-primary-800",
      "--color-primary-900",
      "--color-primary-950"
    ]
  },
  {
    "name": "Secondary",
    "colors": [
      "--color-secondary-50",
      "--color-secondary-100",
      "--color-secondary-200",
      "--color-secondary-300",
      "--color-secondary-400",
      "--color-secondary-500",
      "--color-secondary-600",
      "--color-secondary-700",
      "--color-secondary-800",
      "--color-secondary-900",
      "--color-secondary-950"
    ]
  },
  {
    "name": "Tertiary",
    "colors": [
      "--color-tertiary-50",
      "--color-tertiary-100",
      "--color-tertiary-200",
      "--color-tertiary-300",
      "--color-tertiary-400",
      "--color-tertiary-500",
      "--color-tertiary-600",
      "--color-tertiary-700",
      "--color-tertiary-800",
      "--color-tertiary-900",
      "--color-tertiary-950"
    ]
  },
  {
    "name": "Surface",
    "colors": [
      "--color-surface-50",
      "--color-surface-100",
      "--color-surface-200",
      "--color-surface-300",
      "--color-surface-400",
      "--color-surface-500",
      "--color-surface-600",
      "--color-surface-700",
      "--color-surface-800",
      "--color-surface-900",
      "--color-surface-950"
    ]
  }
],
      themes: [
  {
    "name": "Light Theme",
    "class": "light",
    "semanticColors": [
      "--color-primary",
      "--color-on-primary",
      "--color-primary-container",
      "--color-on-primary-container",
      "--color-secondary",
      "--color-on-secondary",
      "--color-secondary-container",
      "--color-on-secondary-container",
      "--color-tertiary",
      "--color-on-tertiary",
      "--color-tertiary-container",
      "--color-on-tertiary-container",
      "--color-error",
      "--color-on-error",
      "--color-error-container",
      "--color-on-error-container",
      "--color-background",
      "--color-on-background",
      "--color-surface",
      "--color-on-surface",
      "--color-surface-variant",
      "--color-on-surface-variant",
      "--color-surface-container-lowest",
      "--color-on-surface-container-lowest",
      "--color-surface-container-low",
      "--color-on-surface-container-low",
      "--color-surface-container",
      "--color-on-surface-container",
      "--color-surface-container-high",
      "--color-on-surface-container-high",
      "--color-surface-container-highest",
      "--color-on-surface-container-highest",
      "--color-outline"
    ]
  },
  {
    "name": "Dark Theme",
    "class": "dark",
    "semanticColors": [
      "--color-primary",
      "--color-on-primary",
      "--color-primary-container",
      "--color-on-primary-container",
      "--color-secondary",
      "--color-on-secondary",
      "--color-secondary-container",
      "--color-on-secondary-container",
      "--color-tertiary",
      "--color-on-tertiary",
      "--color-tertiary-container",
      "--color-on-tertiary-container",
      "--color-error",
      "--color-on-error",
      "--color-error-container",
      "--color-on-error-container",
      "--color-background",
      "--color-on-background",
      "--color-surface",
      "--color-on-surface",
      "--color-surface-variant",
      "--color-on-surface-variant",
      "--color-surface-container-lowest",
      "--color-on-surface-container-lowest",
      "--color-surface-container-low",
      "--color-on-surface-container-low",
      "--color-surface-container",
      "--color-on-surface-container",
      "--color-surface-container-high",
      "--color-on-surface-container-high",
      "--color-surface-container-highest",
      "--color-on-surface-container-highest",
      "--color-outline"
    ]
  },
  {
    "name": "High Contrast Light Theme",
    "class": "light high-contrast",
    "semanticColors": [
      "--color-primary",
      "--color-on-primary",
      "--color-primary-container",
      "--color-on-primary-container",
      "--color-secondary",
      "--color-on-secondary",
      "--color-secondary-container",
      "--color-on-secondary-container",
      "--color-tertiary",
      "--color-on-tertiary",
      "--color-tertiary-container",
      "--color-on-tertiary-container",
      "--color-error",
      "--color-on-error",
      "--color-error-container",
      "--color-on-error-container",
      "--color-background",
      "--color-on-background",
      "--color-surface",
      "--color-on-surface",
      "--color-surface-variant",
      "--color-on-surface-variant",
      "--color-surface-container-lowest",
      "--color-on-surface-container-lowest",
      "--color-surface-container-low",
      "--color-on-surface-container-low",
      "--color-surface-container",
      "--color-on-surface-container",
      "--color-surface-container-high",
      "--color-on-surface-container-high",
      "--color-surface-container-highest",
      "--color-on-surface-container-highest",
      "--color-outline"
    ]
  },
  {
    "name": "High Contrast Dark Theme",
    "class": "dark high-contrast",
    "semanticColors": [
      "--color-primary",
      "--color-on-primary",
      "--color-primary-container",
      "--color-on-primary-container",
      "--color-secondary",
      "--color-on-secondary",
      "--color-secondary-container",
      "--color-on-secondary-container",
      "--color-tertiary",
      "--color-on-tertiary",
      "--color-tertiary-container",
      "--color-on-tertiary-container",
      "--color-error",
      "--color-on-error",
      "--color-error-container",
      "--color-on-error-container",
      "--color-background",
      "--color-on-background",
      "--color-surface",
      "--color-on-surface",
      "--color-surface-variant",
      "--color-on-surface-variant",
      "--color-surface-container-lowest",
      "--color-on-surface-container-lowest",
      "--color-surface-container-low",
      "--color-on-surface-container-low",
      "--color-surface-container",
      "--color-on-surface-container",
      "--color-surface-container-high",
      "--color-on-surface-container-high",
      "--color-surface-container-highest",
      "--color-on-surface-container-highest",
      "--color-outline"
    ]
  }
],
    };
  },
};
</script>
