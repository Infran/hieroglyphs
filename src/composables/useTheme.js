import { ref, watch, onMounted } from 'vue';

export function useTheme() {
  const theme = ref(localStorage.getItem('theme') || 'system');
  const highContrast = ref(JSON.parse(localStorage.getItem('highContrast')) || false);

  const applyTheme = () => {
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    document.documentElement.setAttribute('color-scheme', theme.value === 'system' ? 'light-dark' : theme.value)

    if (theme.value === 'dark' || (theme.value === 'system' && isDarkMode)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    if (highContrast.value) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  onMounted(() => {
    applyTheme();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  });

  watch(theme, (newTheme) => {
    localStorage.setItem('theme', newTheme);
    applyTheme();
  });

  watch(highContrast, (newHighContrast) => {
    localStorage.setItem('highContrast', JSON.stringify(newHighContrast));
    applyTheme();
  });

  return {
    theme,
    highContrast,
  };
}
