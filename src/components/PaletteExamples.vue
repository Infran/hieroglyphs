<template>
  <div class="container">
    <div class="title-container">
      <h1>Color Palettes</h1>
      <button @click="refreshPalettes" :disabled="loading" class="refresh-button">
        <span class="material-symbols-outlined" :class="{ 'animate-spin': loading }">refresh</span>
      </button>
    </div>

    <!-- Full Palettes -->
    <section>
      <h2>Full Palettes</h2>
      <div class="palettes-container">
        <div v-for="palette in palettes" :key="palette.name" class="palette border-gray/75!">
          <h3 class="bg-primary! text-on-primary!">{{ palette.name }}</h3>
          <div class="color-grid">
            <div v-for="color in palette.colors" :key="color.name" class="color-swatch" :style="{ backgroundColor: color.hex, color: getTextColor(color.hex) }">
              <div class="color-info border-gray/75!">
                <span class="color-name">{{ color.name }}:</span> {{ color.hex }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Semantic Colors -->
    <section>
      <h2>Semantic Colors</h2>
      <div class="themes-container">
        <div v-for="theme in themes" :key="theme.name" class="theme border-gray/75!">
          <h3 class="bg-primary! text-on-primary!">{{ theme.name }}</h3>
          <div class="semantic-color-grid">
            <div v-for="color in theme.semanticColors" :key="color.name" class="color-swatch" :style="{ backgroundColor: color.hex, color: getTextColor(color.hex) }">
              <div class="color-info border-gray/75!">
                <span class="color-name">{{ color.name }}:</span> {{ color.hex }}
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
      loading: false,
      palettes: [
        {
          "name": "Primary",
          "colors": [
            { "name": "--color-primary-50", "hex": "#fef1f4" },
            { "name": "--color-primary-100", "hex": "#fee3e9" },
            { "name": "--color-primary-200", "hex": "#fecddf" },
            { "name": "--color-primary-300", "hex": "#fea9c8" },
            { "name": "--color-primary-400", "hex": "#fd78ac" },
            { "name": "--color-primary-500", "hex": "#f85596" },
            { "name": "--color-primary-600", "hex": "#e73682" },
            { "name": "--color-primary-700", "hex": "#d0206e" },
            { "name": "--color-primary-800", "hex": "#b01560" },
            { "name": "--color-primary-900", "hex": "#911152" },
            { "name": "--color-primary-950", "hex": "#54002a" }
          ]
        },
        {
          "name": "Secondary",
          "colors": [
            { "name": "--color-secondary-50", "hex": "#FEF6F3" },
            { "name": "--color-secondary-100", "hex": "#FDEEE7" },
            { "name": "--color-secondary-200", "hex": "#FCDDC9" },
            { "name": "--color-secondary-300", "hex": "#FBC4AB" },
            { "name": "--color-secondary-400", "hex": "#F8A98B" },
            { "name": "--color-secondary-500", "hex": "#F48E6E" },
            { "name": "--color-secondary-600", "hex": "#EC7050" },
            { "name": "--color-secondary-700", "hex": "#E05A3A" },
            { "name": "--color-secondary-800", "hex": "#CF4C30" },
            { "name": "--color-secondary-900", "hex": "#B94029" },
            { "name": "--color-secondary-950", "hex": "#A33622" }
          ]
        },
        {
          "name": "Tertiary",
          "colors": [
            { "name": "--color-tertiary-50", "hex": "#FFF0F2" },
            { "name": "--color-tertiary-100", "hex": "#FFE0E5" },
            { "name": "--color-tertiary-200", "hex": "#FFCCD5" },
            { "name": "--color-tertiary-300", "hex": "#FFAEC0" },
            { "name": "--color-tertiary-400", "hex": "#FD8DAA" },
            { "name": "--color-tertiary-500", "hex": "#FC6C85" },
            { "name": "--color-tertiary-600", "hex": "#FA4A6F" },
            { "name": "--color-tertiary-700", "hex": "#F62958" },
            { "name": "--color-tertiary-800", "hex": "#EC1342" },
            { "name": "--color-tertiary-900", "hex": "#D90F3B" },
            { "name": "--color-tertiary-950", "hex": "#C30B34" }
          ]
        },
        {
          "name": "Surface",
          "colors": [
            { "name": "--color-surface-50", "hex": "#FFF0F3" },
            { "name": "--color-surface-100", "hex": "#FFE6EA" },
            { "name": "--color-surface-200", "hex": "#FFD9E0" },
            { "name": "--color-surface-300", "hex": "#FFCAD7" },
            { "name": "--color-surface-400", "hex": "#FFB7C5" },
            { "name": "--color-surface-500", "hex": "#FFACC0" },
            { "name": "--color-surface-600", "hex": "#F49CB0" },
            { "name": "--color-surface-700", "hex": "#E68FA4" },
            { "name": "--color-surface-800", "hex": "#D27F93" },
            { "name": "--color-surface-900", "hex": "#BF7184" },
            { "name": "--color-surface-950", "hex": "#A86274" }
          ]
        }
      ],
      themes: [
        {
          "name": "Light Theme",
          "semanticColors": [
            { "name": "--color-primary", "hex": "#e73682" },
            { "name": "--color-on-primary", "hex": "#fee3e9" },
            { "name": "--color-primary-container", "hex": "#fecddf" },
            { "name": "--color-on-primary-container", "hex": "#911152" },
            { "name": "--color-secondary", "hex": "#EC7050" },
            { "name": "--color-on-secondary", "hex": "#FDEEE7" },
            { "name": "--color-secondary-container", "hex": "#fea9c8" },
            { "name": "--color-on-secondary-container", "hex": "#911152" },
            { "name": "--color-tertiary", "hex": "#FA4A6F" },
            { "name": "--color-on-tertiary", "hex": "#FFE0E5" },
            { "name": "--color-tertiary-container", "hex": "#FFCCD5" },
            { "name": "--color-on-tertiary-container", "hex": "#D90F3B" },
            { "name": "--color-error", "hex": "#ba1a1a" },
            { "name": "--color-on-error", "hex": "#ffffff" },
            { "name": "--color-error-container", "hex": "#ffdad6" },
            { "name": "--color-on-error-container", "hex": "#410002" },
            { "name": "--color-background", "hex": "#fee3e9" },
            { "name": "--color-on-background", "hex": "#911152" },
            { "name": "--color-surface", "hex": "#fef1f4" },
            { "name": "--color-on-surface", "hex": "#911152" },
            { "name": "--color-surface-variant", "hex": "#FFD9E0" },
            { "name": "--color-on-surface-variant", "hex": "#D27F93" },
            { "name": "--color-surface-container-low", "hex": "#fecddf" },
            { "name": "--color-on-surface-container-low", "hex": "#911152" },
            { "name": "--color-outline", "hex": "#FFACC0" }
          ]
        },
        {
          "name": "Dark Theme",
          "semanticColors": [
            { "name": "--color-primary", "hex": "#fd78ac" },
            { "name": "--color-on-primary", "hex": "#54002a" },
            { "name": "--color-primary-container", "hex": "#b01560" },
            { "name": "--color-on-primary-container", "hex": "#fee3e9" },
            { "name": "--color-secondary", "hex": "#F8A98B" },
            { "name": "--color-on-secondary", "hex": "#A33622" },
            { "name": "--color-secondary-container", "hex": "#b01560" },
            { "name": "--color-on-secondary-container", "hex": "#FDEEE7" },
            { "name": "--color-tertiary", "hex": "#FD8DAA" },
            { "name": "--color-on-tertiary", "hex": "#C30B34" },
            { "name": "--color-tertiary-container", "hex": "#EC1342" },
            { "name": "--color-on-tertiary-container", "hex": "#FFE0E5" },
            { "name": "--color-error", "hex": "#ffb4ab" },
            { "name": "--color-on-error", "hex": "#690005" },
            { "name": "--color-error-container", "hex": "#93000a" },
            { "name": "--color-on-error-container", "hex": "#ffdad6" },
            { "name": "--color-background", "hex": "#BF7184" },
            { "name": "--color-on-background", "hex": "#fee3e9" },
            { "name": "--color-surface", "hex": "#A86274" },
            { "name": "--color-on-surface", "hex": "#fee3e9" },
            { "name": "--color-surface-variant", "hex": "#E68FA4" },
            { "name": "--color-on-surface-variant", "hex": "#FFD9E0" },
            { "name": "--color-surface-container-low", "hex": "#D27F93" },
            { "name": "--color-on-surface-container-low", "hex": "#FFCAD7" },
            { "name": "--color-outline", "hex": "#FFACC0" }
          ]
        },
        {
          "name": "High Contrast Light Theme",
          "semanticColors": [
            { "name": "--color-primary", "hex": "#b01560" },
            { "name": "--color-on-primary", "hex": "#FFFFFF" },
            { "name": "--color-primary-container", "hex": "#b01560" },
            { "name": "--color-on-primary-container", "hex": "#FFFFFF" },
            { "name": "--color-secondary", "hex": "#b01560" },
            { "name": "--color-on-secondary", "hex": "#FFFFFF" },
            { "name": "--color-secondary-container", "hex": "#b01560" },
            { "name": "--color-on-secondary-container", "hex": "#FFFFFF" },
            { "name": "--color-tertiary", "hex": "#b01560" },
            { "name": "--color-on-tertiary", "hex": "#FFFFFF" },
            { "name": "--color-tertiary-container", "hex": "#b01560" },
            { "name": "--color-on-tertiary-container", "hex": "#FFFFFF" },
            { "name": "--color-error", "hex": "#b01560" },
            { "name": "--color-on-error", "hex": "#FFFFFF" },
            { "name": "--color-error-container", "hex": "#b01560" },
            { "name": "--color-on-error-container", "hex": "#FFFFFF" },
            { "name": "--color-background", "hex": "#FFFFFF" },
            { "name": "--color-on-background", "hex": "#b01560" },
            { "name": "--color-surface", "hex": "#FFFFFF" },
            { "name": "--color-on-surface", "hex": "#b01560" },
            { "name": "--color-surface-variant", "hex": "#fef1f4" },
            { "name": "--color-on-surface-variant", "hex": "#911152" },
            { "name": "--color-surface-container-low", "hex": "#fef1f4" },
            { "name": "--color-on-surface-container-low", "hex": "#911152" },
            { "name": "--color-outline", "hex": "#b01560" }
          ]
        },
        {
          "name": "High Contrast Dark Theme",
          "semanticColors": [
            { "name": "--color-primary", "hex": "#fecddf" },
            { "name": "--color-on-primary", "hex": "#000000" },
            { "name": "--color-primary-container", "hex": "#fecddf" },
            { "name": "--color-on-primary-container", "hex": "#000000" },
            { "name": "--color-secondary", "hex": "#fecddf" },
            { "name": "--color-on-secondary", "hex": "#000000" },
            { "name": "--color-secondary-container", "hex": "#fecddf" },
            { "name": "--color-on-secondary-container", "hex": "#000000" },
            { "name": "--color-tertiary", "hex": "#fecddf" },
            { "name": "--color-on-tertiary", hex: "#000000" },
            { "name": "--color-tertiary-container", "hex": "#fecddf" },
            { "name": "--color-on-tertiary-container", "hex": "#000000" },
            { "name": "--color-error", "hex": "#fecddf" },
            { "name": "--color-on-error", "hex": "#000000" },
            { "name": "--color-error-container", "hex": "#fecddf" },
            { "name": "--color-on-error-container", "hex": "#000000" },
            { "name": "--color-background", "hex": "#000000" },
            { "name": "--color-on-background", "hex": "#fecddf" },
            { "name": "--color-surface", "hex": "#000000" },
            { "name": "--color-on-surface", "hex": "#fecddf" },
            { "name": "--color-surface-variant", "hex": "#54002a" },
            { "name": "--color-on-surface-variant", "hex": "#fee3e9" },
            { "name": "--color-surface-container-low", "hex": "#54002a" },
            { "name": "--color-on-surface-container-low", "hex": "#fee3e9" },
            { "name": "--color-outline", "hex": "#fecddf" }
          ]
        }
      ]
    };
  },
  methods: {
    getTextColor(hex) {
      if (!hex) return '#000';
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
      return (yiq >= 128) ? '#000' : '#fff';
    },
    async refreshPalettes() {
        try {
            this.loading = true;
            const response = await fetch('/update-palette-examples', {
                method: 'POST',
                headers: {
                    'X-Palette-Update-Token': process.env.VITE_PALETTE_UPDATE_TOKEN,
                },
            });
            if (response.ok) {
                window.location.reload();
            } else {
                console.error('Failed to update palettes');
                alert('Failed to update palettes. Check the console for more details.');
            }
        } catch (error) {
            console.error('Error refreshing palettes:', error);
            alert('An error occurred while refreshing palettes. Check the console for more details.');
        } finally {
            this.loading = false;
        }
    }
  }
};
</script>

<style scoped>
.container {
  padding: 2rem;
}
.title-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
}
.refresh-button {
    background: none;
    border: 1px solid #ccc;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
}
.refresh-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
}
.animate-spin {
    animation: spin 1s linear infinite;
}
@keyframes spin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
h1, h2, h3 {
  text-align: center;
  margin-bottom: 1rem;
}
h2 {
  margin-top: 3rem;
  font-size: 1.5rem;
}
section {
  margin-bottom: 2rem;
}
.palettes-container, .themes-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}
.palette, .theme {
  border: 1px solid #dee2e6;
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
.palette h3, .theme h3 {
  margin: 0;
  padding: 1rem;
  background-color: #e9ecef;
  font-size: 1.25rem;
  border-bottom: 1px solid #dee2e6;
}
.color-grid, .semantic-color-grid {
  display: grid;
  grid-template-columns: 1fr;
}
.color-swatch {
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.color-info {
  font-family: "SF Mono", "Fira Code", "Fira Mono", "Roboto Mono", monospace;
  font-size: 0.9rem;
}
.color-name {
  font-weight: bold;
}
</style>
